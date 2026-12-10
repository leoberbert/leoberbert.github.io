// Gerador estático sem dependências: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { SITE, UI, EXP, EARLIER, EDU, PROJECTS, MORE, STACK, ARTICLES, CERTS, CLOUDS, DEPTH } from "./content.mjs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const write = (p, s) => { const u = new URL(p, root); mkdirSync(new URL(".", u), { recursive: true }); writeFileSync(u, s); };
const gh = JSON.parse(read("data/github.json"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtDate = (iso, lang) => new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(iso));

// ícones: SVG da Simple Icons (CC0) inline, herdando currentColor
const icon = (name) => {
  const f = new URL(`assets/icons/tech/${name}.svg`, root);
  if (!name || !existsSync(f)) return "";
  const body = readFileSync(f, "utf8").replace(/<title>.*?<\/title>/, "").replace(/<svg[^>]*>/, "").replace("</svg>", "");
  return `<svg class="ti" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">${body}</svg>`;
};
const I = {
  sun: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`,
  gh: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  in: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  dl: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m12 2 3 6.9 7.5.7-5.7 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.5 9.6 9 8.9z"/></svg>`,
  ext: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
};

const topo = (cap) => `
<figure class="topo">
  <svg viewBox="0 0 420 250" role="img" aria-label="${esc(cap)}" fill="none">
    <g class="wire" stroke-width="1.4"><path d="M120 62H150Q165 62 165 77V113Q165 128 180 128H200"/><path d="M165 128V173Q165 188 180 188H196"/><path d="M320 128H340Q355 128 355 113V77Q355 62 340 62H320"/><path d="M290 190H304"/></g>
    <g class="node"><rect x="20" y="44" width="100" height="36" rx="9"/><rect x="200" y="110" width="120" height="36" rx="9"/><rect x="196" y="172" width="94" height="36" rx="9"/><rect x="304" y="172" width="96" height="36" rx="9" class="ok"/><rect x="320" y="44" width="80" height="36" rx="9"/></g>
    <g class="lbl" text-anchor="middle"><text x="70" y="66">api gateway</text><text x="260" y="132">kubernetes</text><text x="243" y="194">prometheus</text><text x="352" y="194">grafana</text><text x="360" y="66">kafka</text></g>
    <circle class="pulse" r="3.2" cx="120" cy="62"/>
  </svg>
  <figcaption>${esc(cap)}</figcaption>
</figure>`;

function projectCard(p, L, lang, base, detailId) {
  const d = p.repo ? gh.repos[p.repo] : null;
  const stars = d?.stars ? `<span class="meta-i" title="${L.oss.stars}">${I.star}${d.stars}</span>` : "";
  const rel = d?.release ? `<span class="meta-i">${esc(d.release)}</span>` : "";
  const shot = p.shots[0];
  const img = !shot ? `<div class="ph"><img src="${base}assets/img/icons/${p.icon}" alt="" width="96" height="96" loading="lazy"><span>${esc(p.name)}</span></div>` : existsSync(new URL(`assets/img/projects/${shot}.webp`, root))
    ? `<img src="${base}assets/img/projects/${shot}.webp" alt="${esc(L.projLabels.shotOf)} ${esc(p.name)}" width="${p.phone ? 540 : 1200}" height="${p.phone ? 960 : 750}" loading="lazy" decoding="async">` : "";
  return `
<article class="card proj${p.phone ? " phone" : ""}" id="p-${p.id}">
  <div class="shot"><div class="frame">${img}</div></div>
  <div class="body">
    <div class="head"><img class="pi" src="${base}assets/img/icons/${p.icon}" alt="" width="36" height="36" loading="lazy"><div><h3>${esc(p.name)}</h3><p class="tag">${esc(p.tag[lang])}</p></div></div>
    <p class="tl">${esc(p.tagline[lang])}</p>
    <div class="meta">${stars}${rel}<span class="meta-i">${esc(p.tech[0])}</span>${p.lic ? `<span class="meta-i">${esc(p.lic)}</span>` : ""}</div>
    <div class="acts">
      <button class="btn sm" type="button" data-open="${detailId}" aria-haspopup="dialog">${lang === "pt" ? "Detalhes" : "Details"}</button>
      ${p.play ? `<a class="btn sm primary" href="${p.play}" rel="noopener">${I.ext}Google Play</a>` : ""}
      ${p.repo ? `<a class="btn sm ghost" href="https://github.com/${p.repo}" rel="noopener">${I.gh}GitHub</a>` : ""}
      ${p.site ? `<a class="btn sm ghost" href="${p.site}" rel="noopener">${I.ext}${p.siteLabel ? esc(p.siteLabel[lang]) : L.projLabels.site}</a>` : ""}
    </div>
  </div>
</article>`;
}

function projectDialog(p, L, lang, base, id) {
  const P = L.projLabels;
  const shots = p.shots.map((s) => `<img src="${base}assets/img/projects/${s}.webp" alt="${esc(P.shotOf)} ${esc(p.name)}" loading="lazy" decoding="async">`).join("");
  return `
<dialog id="${id}" class="dlg" aria-labelledby="${id}-t">
  <form method="dialog" class="dlg-bar"><h3 id="${id}-t"><img src="${base}assets/img/icons/${p.icon}" alt="" width="28" height="28"> ${esc(p.name)}</h3><button class="icon-btn" aria-label="${lang === "pt" ? "Fechar" : "Close"}">${I.x}</button></form>
  <div class="dlg-body${p.shots.length ? "" : " solo"}">
    ${p.shots.length ? `<div class="dlg-shots${p.phone ? " phones" : ""}">${shots}</div>` : ""}
    <div class="dlg-text">
      <p class="lead">${esc(p.tagline[lang])}</p>
      ${p.note ? `<p class="note">${esc(p.note[lang])}</p>` : ""}
      <h4>${P.problem}</h4><p>${esc(p.problem[lang])}</p>
      <h4>${P.features}</h4><ul>${p.features[lang].map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <h4>${P.stack}</h4><p class="chips">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</p>
      <div class="acts">
        ${p.play ? `<a class="btn primary" href="${p.play}" rel="noopener">${I.ext}Google Play</a>` : ""}
        ${p.repo ? `<a class="btn" href="https://github.com/${p.repo}" rel="noopener">${I.gh}${P.repo}</a>` : ""}
        ${p.second ? `<a class="btn ghost" href="https://github.com/${p.second.repo}" rel="noopener">${I.gh}${esc(p.second.label[lang])}</a>` : ""}
        ${p.site ? `<a class="btn ghost" href="${p.site}" rel="noopener">${I.ext}${p.siteLabel ? esc(p.siteLabel[lang]) : P.site}</a>` : ""}
        ${p.press ? `<a class="btn ghost" href="${p.press}" rel="noopener">${I.ext}${esc(p.pressLabel[lang])}</a>` : ""}
      </div>
    </div>
  </div>
</dialog>`;
}

const relTime = (iso, lang) => {
  const s = (new Date(iso) - Date.now()) / 1000, f = new Intl.RelativeTimeFormat(lang === "pt" ? "pt-BR" : "en", { numeric: "auto" });
  for (const [u, n] of [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600]]) if (Math.abs(s) >= n) return f.format(Math.round(s / n), u);
  return f.format(0, "day");
};

function ossRepos(L, lang) {
  const top = Object.entries(gh.repos).filter(([k, r]) => !r.fork && k.startsWith("leoberbert/")).sort((a, b) => b[1].stars - a[1].stars || (a[1].pushed < b[1].pushed ? 1 : -1)).slice(0, 6);
  return top.map(([k, r]) => `<li><a class="repo" href="https://github.com/${k}" rel="noopener"><span class="rn">${esc(k)}</span><span class="rd">${esc(r.description || "")}</span><span class="rm">${r.language ? `<span>${esc(r.language)}</span>` : ""}<span>${I.star}${r.stars}</span>${r.release ? `<span>${esc(r.release)}</span>` : ""}</span></a></li>`).join("");
}

function page(lang) {
  const L = UI[lang], base = lang === "pt" ? "" : "../", url = SITE.url + (lang === "pt" ? "/" : "/en/");
  const alt = L.other, altUrl = SITE.url + (alt === "pt" ? "/" : "/en/");
  const cv = base + SITE.cv[lang].slice(1);
  const sec = (id) => `<p class="eyebrow">${L.sections[id][0]}</p><h2>${L.sections[id][1]}</h2>`;
  const ids = PROJECTS.map((p) => `d-${p.id}`);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": SITE.url + "/#person", name: SITE.name, url: SITE.url + "/", image: SITE.url + "/assets/og.png", jobTitle: "Software Engineer III (Java, SRE)", description: L.desc, worksFor: { "@type": "Organization", name: "Bradesco" }, alumniOf: [{ "@type": "CollegeOrUniversity", name: "Estácio" }, { "@type": "CollegeOrUniversity", name: "Universidade do Grande ABC" }], address: { "@type": "PostalAddress", addressLocality: "Santo André", addressRegion: "SP", addressCountry: "BR" }, sameAs: [SITE.linkedin, SITE.github], knowsLanguage: ["pt", "en", "es"], knowsAbout: ["Java", "Spring", "Maven", "Microservices", "Google Cloud", "Microsoft Azure", "Oracle Cloud Infrastructure", "Amazon Web Services", "Rust", "Linux", "Site Reliability Engineering", "Platform Engineering", "Observability", "Kubernetes", "DevOps", "Distributed systems", "Open source software"] },
      { "@type": "WebSite", "@id": SITE.url + "/#site", url: SITE.url + "/", name: SITE.name, inLanguage: ["pt-BR", "en"], publisher: { "@id": SITE.url + "/#person" } },
      ...PROJECTS.map((p) => ({ "@type": p.repo ? "SoftwareSourceCode" : "SoftwareApplication", name: p.name, description: p.tagline[lang], ...(p.play ? { downloadUrl: p.play } : {}), ...(p.repo ? { codeRepositoryUrl: `https://github.com/${p.repo}` } : {}), programmingLanguage: p.tech[0], author: { "@id": SITE.url + "/#person" } })),
    ],
  };

  const exp = EXP.map((e) => {
    const imp = Array.isArray(e.impact[lang]) ? `<ul>${e.impact[lang].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(e.impact[lang])}</p>`;
    const inner = `<div class="cols"><div><h4>${L.expLabels.challenge}</h4><p>${esc(e.challenge[lang])}</p></div><div><h4>${L.expLabels.impact}</h4>${imp}</div></div><p class="chips" aria-label="${L.expLabels.tech}">${e.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</p>`;
    return `<li class="tli"><div class="when">${esc(e.per[lang])}<br><span>${esc(e.loc[lang])}</span></div><div class="what"><h3>${esc(e.role[lang])} <span class="at">· ${esc(e.co)}</span></h3>${e.open ? inner : `<details><summary>${lang === "pt" ? "Ver desafios e contribuições" : "View challenges and contributions"}</summary>${inner}</details>`}</div></li>`;
  }).join("");

  const earlier = EARLIER.map((e) => `<li><span class="y">${e.per}</span><div><b>${esc(e.role[lang])}</b> · ${esc(e.co)}<p>${esc(e.note[lang])}</p></div></li>`).join("");
  const edu = EDU[lang].map(([a, b, c]) => `<li><span class="y">${c}</span><div><b>${esc(a)}</b><p>${esc(b)}</p></div></li>`).join("");

  const stack = STACK.map(([a, , items]) => `<div class="card dom"><h3>${a}</h3><ul class="tech">${items.map(([n, i]) => `<li>${icon(i) || '<span class="ti dot" aria-hidden="true"></span>'}<span>${esc(n)}</span></li>`).join("")}</ul></div>`).join("");

  const arts = ARTICLES.map((a) => `<li>${a.u ? `<a href="${a.u}" rel="noopener">${esc(a.t)}</a>` : `<span>${esc(a.t)}</span>`}<span class="src">${esc(a.s)} · ${a.y}</span></li>`).join("");
  const certs = CERTS.map(([a, b]) => `<li><span>${esc(a)}</span><span class="src">${esc(b)}</span></li>`).join("");
  const snapDate = fmtDate(gh.generated, lang);

  return `<!doctype html>
<html lang="${L.htmlLang}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(L.title)}</title>
<meta name="description" content="${esc(L.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${SITE.url}/"><link rel="alternate" hreflang="en" href="${SITE.url}/en/"><link rel="alternate" hreflang="x-default" href="${SITE.url}/">
<meta name="author" content="${SITE.name}"><meta name="theme-color" content="#07090d">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}"><meta property="og:title" content="${esc(L.title)}"><meta property="og:description" content="${esc(L.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${lang === "pt" ? "pt_BR" : "en_US"}"><meta property="og:image" content="${SITE.url}/assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${SITE.name} — ${esc(L.heroKicker)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(L.title)}"><meta name="twitter:description" content="${esc(L.desc)}"><meta name="twitter:image" content="${SITE.url}/assets/og.png">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/ibm-plex-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="${base}assets/css/styles.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#main">${L.skip}</a>
<header class="hdr"><div class="bar">
  <a class="logo" href="#top" aria-label="leoberbert · ${SITE.name}"><span class="mark" aria-hidden="true">LB</span><span class="logo-t">leoberbert</span></a>
  <nav id="nav" class="nav" aria-label="${lang === "pt" ? "Principal" : "Main"}">
    ${["about", "exp", "proj", "stack", "oss", "pubs", "contact"].map((k) => `<a href="#${k}">${L.nav[k]}</a>`).join("")}
  </nav>
  <div class="tools">
    <a class="icon-btn lang" href="${alt === "pt" ? base.length ? "../" : "./" : base + "en/"}" hreflang="${alt === "pt" ? "pt-BR" : "en"}" lang="${alt === "pt" ? "pt-BR" : "en"}" aria-label="${L.otherLabel}: ${L.langSwitch}">${L.otherLabel}</a>
    <button class="icon-btn" id="theme" type="button" aria-label="${L.theme}"><span class="i-sun">${I.sun}</span><span class="i-moon">${I.moon}</span></button>
    <button class="icon-btn menu" id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="${L.menu}">${I.menu}</button>
  </div>
</div></header>

<main id="main">
<section class="hero" id="top"><div class="wrap hero-grid">
  <div>
    <p class="pill"><span class="live" aria-hidden="true"></span>${L.heroPill}</p>
    <h1>${L.heroH1a} <span class="soft">${L.heroH1b}</span></h1>
    <p class="lead">${L.heroP}</p>
    <p class="kicker">${L.heroKicker}</p>
    <div class="acts">
      <a class="btn primary" href="${SITE.linkedin}" rel="noopener">${I.in}LinkedIn</a>
      <a class="btn" href="${SITE.github}" rel="noopener">${I.gh}GitHub</a>
      <a class="btn" href="${cv}" download aria-label="${L.cvLabel}">${I.dl}${L.cvBtn}</a>
    </div>
    <dl class="facts">${L.heroFacts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  </div>
  ${topo(L.topoCap)}
</div></section>

<section id="about" class="sec"><div class="wrap">${sec("about")}
  <div class="about-grid">
    <div class="prose"><p class="big">${esc(L.about[0])}</p>${L.about.slice(1).map((t) => `<p>${esc(t)}</p>`).join("")}<blockquote>${esc(L.aboutQuote)}</blockquote></div>
    <div class="vals">${L.values.map(([a, b]) => `<div class="card"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>
  </div></div></section>

<section id="exp" class="sec"><div class="wrap">${sec("exp")}
  <ol class="tline">${exp}</ol>
  <details class="more"><summary>${L.expLabels.earlier} <span class="hint">· ${L.expLabels.earlierHint}</span></summary>
    <div class="two"><ul class="plain">${earlier}</ul><div><h4 class="sub">${lang === "pt" ? "Formação" : "Education"}</h4><ul class="plain">${edu}</ul></div></div>
  </details>
</div></section>

<section id="proj" class="sec"><div class="wrap">${sec("proj")}
  <div class="catalog">${PROJECTS.map((p, i) => projectCard(p, L, lang, base, ids[i])).join("")}</div>
  <h3 class="sub-h">${L.projLabels.more}</h3>
  <ul class="minis">${MORE.map((m) => { const d = gh.repos[m.repo]; return `<li><a class="card mini" href="https://github.com/${m.repo}" rel="noopener"><b>${esc(m.name)}</b><span>${esc(m.d[lang])}</span><em>${esc(m.tech)}${d?.stars ? ` · ★ ${d.stars}` : ""}${d?.release ? ` · ${esc(d.release)}` : ""}</em></a></li>`; }).join("")}</ul>
  ${PROJECTS.map((p, i) => projectDialog(p, L, lang, base, ids[i])).join("")}
</div></section>

<section id="stack" class="sec"><div class="wrap">${sec("stack")}
  <div class="stack">${stack}</div><p class="fine">${L.stackNote}</p>
  <h3 class="sub-h">${DEPTH[lang].heading} · ${DEPTH[lang].cloudTitle}</h3>
  <p class="lead sm">${DEPTH[lang].cloudNote}</p>
  <div class="clouds">${CLOUDS.map((c) => `<div class="card cloud"><h4>${icon(c.icon)}${esc(c.name)}</h4><p class="chips">${c.services.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</p></div>`).join("")}</div>
  <div class="depth">${["java", "rust", "linux"].map((k) => { const d = DEPTH[lang][k]; return `<div class="card"><h4>${icon(d.icon)}${d.title}</h4><ul>${d.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`; }).join("")}</div>
</div></section>

<section id="oss" class="sec"><div class="wrap">${sec("oss")}
  <p class="fine intro">${L.oss.intro}</p>
  <div class="oss-grid">
    <div class="card oss-stats" id="oss-stats"><dl><div><dt>${L.oss.repos}</dt><dd id="s-repos">${gh.user.public_repos}</dd></div><div><dt>${L.oss.followers}</dt><dd id="s-fol">${gh.user.followers}</dd></div></dl>
      <p class="fine" id="oss-status" role="status">${L.oss.snapshot} ${snapDate}</p></div>
    <div class="card"><h3>${L.oss.top}</h3><ul class="repos" id="oss-repos">${ossRepos(L, lang)}</ul></div>
    <div class="card"><h3>${L.oss.recent}</h3><ul class="acty" id="oss-act"><li class="muted"><a href="${SITE.github}" rel="noopener">github.com/${SITE.ghUser}</a></li></ul></div>
    <div class="card"><h3>${L.oss.contrib}</h3><ul class="plain tight">${L.oss.contribItems.map(([a, b, u]) => `<li><a href="${u}" rel="noopener"><b>${esc(a)}</b></a><p>${esc(b)}</p></li>`).join("")}</ul></div>
  </div>
  <script type="application/json" id="gh-snapshot">${JSON.stringify({ user: gh.user, repos: gh.repos, generated: gh.generated })}</script>
</div></section>

<section id="pubs" class="sec"><div class="wrap">${sec("pubs")}
  <article class="card press">
    <p class="eyebrow sm">${L.pubs.featured} · It's FOSS · 2026</p>
    <h3>${esc(L.pubs.pressTitle)}</h3>
    <p>${esc(L.pubs.pressBody)}</p>
    <p class="fine">${esc(L.pubs.credit)}</p>
    <div class="acts"><a class="btn primary" href="https://itsfoss.com/ashy-terminal" rel="noopener">${I.ext}${L.pubs.read}</a><a class="btn ghost" href="https://www.neoteo.com/en/ashy-terminal-review-what-its-ssh-and-file-features-offer-linux-users" rel="noopener">${I.ext}${L.pubs.press2Src}</a></div>
  </article>
  <div class="two pubs">
    <div><h3 class="sub-h">${L.pubs.articles}</h3><ul class="list">${arts}</ul><p><a class="more-l" href="https://www.linkedin.com/in/leoberbert/details/publications/" rel="noopener">${L.pubs.all} →</a></p></div>
    <div><h3 class="sub-h">${L.pubs.other}</h3><ul class="list">${certs}</ul></div>
  </div>
</div></section>

<section id="contact" class="sec last"><div class="wrap">${sec("contact")}
  <p class="lead">${L.contact.p}</p>
  <div class="acts big">
    <a class="btn primary" href="${SITE.linkedin}" rel="noopener">${I.in}${L.contact.ln}</a>
    <a class="btn" href="${SITE.github}" rel="noopener">${I.gh}${L.contact.gh}</a>
    <a class="btn" href="mailto:${SITE.email}">${I.mail}${SITE.email}</a>
    <a class="btn" href="${cv}" download>${I.dl}${L.contact.cv}</a>
  </div>
</div></section>
</main>

<footer class="ftr"><div class="wrap"><span>© 2026 ${SITE.name}</span><span>${L.footer}</span></div></footer>
<script src="${base}assets/js/main.js" defer data-lang="${lang}" data-user="${SITE.ghUser}"></script>
</body></html>`;
}

write("index.html", page("pt"));
write("en/index.html", page("en"));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${["", "en/"].map((p) => `<url><loc>${SITE.url}/${p}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE.url}/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE.url}/en/"/><lastmod>${gh.generated.slice(0, 10)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log("built index.html + en/index.html");
