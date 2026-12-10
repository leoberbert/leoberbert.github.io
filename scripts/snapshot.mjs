// Gera data/github.json (snapshot usado como fallback e como conteúdo inicial).
import { writeFileSync } from "node:fs";
const U = "leoberbert";
const h = { "User-Agent": "leoberbert-portfolio-build", Accept: "application/vnd.github+json" };
const j = async (u) => { const r = await fetch(u, { headers: h }); if (!r.ok) throw new Error(u + " " + r.status); return r.json(); };
const user = await j(`https://api.github.com/users/${U}`);
const repos = (await j(`https://api.github.com/users/${U}/repos?per_page=100&sort=pushed`)).filter(r => !r.fork);
const extra = ["big-comm/ashyterm"];
const featured = new Map();
for (const r of repos) featured.set(r.full_name, r);
for (const f of extra) featured.set(f, await j(`https://api.github.com/repos/${f}`));
const out = { generated: new Date().toISOString(), user: { public_repos: user.public_repos, followers: user.followers }, repos: {} };
for (const [k, r] of featured) {
  let release = null;
  try { release = (await j(`https://api.github.com/repos/${k}/releases/latest`)).tag_name; } catch {}
  out.repos[k] = { name: r.name, stars: r.stargazers_count, language: r.language, pushed: r.pushed_at, description: r.description, release, license: r.license?.spdx_id ?? null, fork: r.fork };
}
writeFileSync(new URL("../data/github.json", import.meta.url), JSON.stringify(out, null, 1));
console.log("repos:", Object.keys(out.repos).length, "stars total:", Object.values(out.repos).filter(r=>!r.fork).reduce((a,r)=>a+r.stars,0));
