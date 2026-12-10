(() => {
  "use strict";
  const s = document.currentScript, lang = s.dataset.lang, user = s.dataset.user;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const root = document.documentElement;

  /* tema */
  $("#theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    $('meta[name="theme-color"]').content = next === "dark" ? "#07090d" : "#f6f7f9";
  });

  /* menu mobile */
  const menu = $("#menu"), nav = $("#nav");
  const setMenu = (o) => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", String(o)); };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* diálogos de projeto */
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => {
    const d = document.getElementById(b.dataset.open);
    if (d?.showModal) { d.showModal(); d.dataset.opener = b.id || ""; d._opener = b; }
  }));
  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => d._opener?.focus());
  });

  /* scroll spy + reveal */
  const links = new Map($$("#nav a").map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { links.forEach((a) => a.removeAttribute("aria-current")); links.get(e.target.id)?.setAttribute("aria-current", "true"); }
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section[id]").forEach((x) => spy.observe(x));
    const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".card, .tli, .sec h2").forEach((x) => { x.classList.add("rv"); rv.observe(x); });
  }

  /* GitHub: API pública, cache de 1 h, fallback para snapshot do build */
  const TTL = 3600e3, KEY = "gh-cache-v1";
  const snap = JSON.parse($("#gh-snapshot").textContent);
  const status = $("#oss-status");
  const T = lang === "pt"
    ? { live: "ao vivo", stale: "cache (API indisponível)", snap: "Instantâneo de", upd: "Atualizado", none: "Sem atividade pública recente.", push: "push", pr: "pull request", issue: "issue", rel: "release", star: "estrelas" }
    : { live: "live", stale: "cached (API unavailable)", snap: "Snapshot from", upd: "Updated", none: "No recent public activity.", push: "push", pr: "pull request", issue: "issue", rel: "release", star: "stars" };
  const rtf = new Intl.RelativeTimeFormat(lang === "pt" ? "pt-BR" : "en", { numeric: "auto" });
  const ago = (iso) => { const sec = (new Date(iso) - Date.now()) / 1e3; for (const [u, n] of [["year", 31536e3], ["month", 2592e3], ["day", 864e2], ["hour", 36e2], ["minute", 60]]) if (Math.abs(sec) >= n) return rtf.format(Math.round(sec / n), u); return rtf.format(0, "minute"); };
  const esc = (x) => String(x ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m12 2 3 6.9 7.5.7-5.7 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.5 9.6 9 8.9z"/></svg>';

  const api = async (path) => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    try {
      const r = await fetch("https://api.github.com" + path, { headers: { Accept: "application/vnd.github+json" }, signal: c.signal });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  };
  const load = async () => {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY)); } catch {}
    if (cached && Date.now() - cached.ts < TTL) return { data: cached.data, state: "live", ts: cached.ts };
    try {
      const [u, repos, events] = await Promise.all([api(`/users/${user}`), api(`/users/${user}/repos?per_page=100&sort=pushed`), api(`/users/${user}/events/public?per_page=30`)]);
      const data = { user: { public_repos: u.public_repos, followers: u.followers }, repos: repos.filter((r) => !r.fork).map((r) => ({ full: r.full_name, d: r.description, lang: r.language, stars: r.stargazers_count })), events };
      try { localStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), data })); } catch {}
      return { data, state: "live", ts: Date.now() };
    } catch {
      if (cached) return { data: cached.data, state: "stale", ts: cached.ts };
      return null;
    }
  };
  const evText = (e) => {
    const r = e.repo.name, p = e.payload;
    switch (e.type) {
      case "PushEvent": { const n = p.size ?? p.commits?.length ?? 0; return `${T.push} · ${r}${n ? ` (${n})` : ""}`; }
      case "PullRequestEvent": return `${T.pr} ${p.action} · ${r}#${p.number}`;
      case "IssuesEvent": return `${T.issue} ${p.action} · ${r}#${p.issue.number}`;
      case "ReleaseEvent": return `${T.rel} ${p.release.tag_name} · ${r}`;
      default: return null;
    }
  };
  const render = (res) => {
    if (!res) { status.textContent = `${T.snap} ${new Date(snap.generated).toLocaleDateString(lang === "pt" ? "pt-BR" : "en")}`; return; }
    const { data, state, ts } = res;
    $("#s-repos").textContent = data.user.public_repos;
    $("#s-fol").textContent = data.user.followers;
    // Repositórios em destaque: mantém releases do snapshot; estrelas ao vivo
    const rel = Object.fromEntries(Object.entries(snap.repos).map(([k, v]) => [k, v.release]));
    const top = [...data.repos].sort((a, b) => b.stars - a.stars).slice(0, 6);
    if (top.length) $("#oss-repos").innerHTML = top.map((r) => `<li><a class="repo" href="https://github.com/${esc(r.full)}" rel="noopener"><span class="rn">${esc(r.full)}</span><span class="rd">${esc(r.d)}</span><span class="rm">${r.lang ? `<span>${esc(r.lang)}</span>` : ""}<span>${star}${r.stars}</span>${rel[r.full] ? `<span>${esc(rel[r.full])}</span>` : ""}</span></a></li>`).join("");
    const acts = (data.events || []).map((e) => ({ t: evText(e), at: e.created_at })).filter((x) => x.t).slice(0, 6);
    $("#oss-act").innerHTML = acts.length ? acts.map((a) => `<li><span>${esc(a.t)}</span><span class="when2">${ago(a.at)}</span></li>`).join("") : `<li class="muted">${T.none}</li>`;
    status.textContent = `${T.upd} ${ago(new Date(ts).toISOString())} · ${state === "live" ? T.live : T.stale}`;
  };
  // só consulta a API quando a seção Open Source se aproxima da tela
  const ossSec = $("#oss");
  const start = () => load().then(render);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "600px 0px" });
    io.observe(ossSec);
  } else start();
})();
