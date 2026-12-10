// Gera .cache/cv-{pt,en}.html (A4, uma coluna, ATS-friendly). O PDF é impresso a partir daí (scripts/pdf.md).
import { writeFileSync, mkdirSync } from "node:fs";
import { SITE, UI, EXP, EARLIER, EDU, PROJECTS, STACK, CERTS, CLOUDS } from "./content.mjs";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const T = {
  pt: { sum: "Resumo", exp: "Experiência", earlier: "Experiências anteriores", proj: "Projetos open source e produtos", stack: "Competências técnicas", edu: "Formação", lang: "Idiomas", langs: "Inglês · Espanhol", cert: "Cursos e certificações", title: "Software Engineer III · Site Reliability & Platform Engineer" },
  en: { sum: "Summary", exp: "Experience", earlier: "Earlier experience", proj: "Open source projects and products", stack: "Technical skills", edu: "Education", lang: "Languages", langs: "English · Spanish", cert: "Courses and certifications", title: "Software Engineer III · Site Reliability & Platform Engineer" },
};
const SUM = {
  pt: "Engenheiro de software (Java, Maven, Spring), SRE e Platform Engineer com mais de 15 anos em ambientes corporativos de alta complexidade (telecom e banco): microserviços na AWS e na Azure, operações 24x7, Kubernetes, OpenShift, API Gateways, mensageria e observabilidade. Criador de ferramentas open source como Zash Terminal, Ashy Terminal, Yetty e Niriun.",
  en: "Software engineer (Java, Maven, Spring), SRE and Platform Engineer with 15+ years in highly complex enterprise environments (telecom and banking): microservices on AWS and Azure, 24x7 operations, Kubernetes, OpenShift, API gateways, messaging and observability. Creator of open source tools such as Zash Terminal, Ashy Terminal, Yetty and Niriun.",
};
mkdirSync(new URL("../.cache/", import.meta.url), { recursive: true });
for (const lang of ["pt", "en"]) {
  const t = T[lang];
  const exp = EXP.map((e) => {
    const imp = Array.isArray(e.impact[lang]) ? e.impact[lang] : [e.impact[lang]];
    return `<div class="job"><div class="row"><b>${esc(e.role[lang])} — ${esc(e.co)}</b><span>${esc(e.per[lang])}</span></div><p class="ch">${esc(e.challenge[lang])}</p><ul>${imp.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="tech">${esc(e.tech.join(" · "))}</p></div>`;
  }).join("");
  const earlier = EARLIER.map((e) => `<div class="row sm"><span><b>${esc(e.role[lang])}</b> — ${esc(e.co)}. ${esc(e.note[lang])}</span><span>${e.per}</span></div>`).join("");
  const proj = PROJECTS.map((p) => `<li><b>${esc(p.name)}</b> — ${esc(p.tagline[lang])} ${p.repo ? `<span class="u">github.com/${p.repo}</span>` : ""}</li>`).join("");
  const stack = STACK.map(([a, , it]) => `<div class="sk"><b>${a}:</b> ${esc(it.map((x) => x[0]).join(", "))}</div>`).join("") + CLOUDS.map((c) => `<div class="sk"><b>${c.name}:</b> ${esc(c.services.join(", "))}</div>`).join("");
  const edu = EDU[lang].map(([a, b, c]) => `<div class="row sm"><span><b>${esc(a)}</b> — ${esc(b)}</span><span>${c}</span></div>`).join("");
  const html = `<!doctype html><html lang="${UI[lang].htmlLang}"><head><meta charset="utf-8"><title>${SITE.name} — ${lang === "pt" ? "Currículo" : "Résumé"}</title>
<style>
@font-face{font-family:"IBM Plex Sans";src:url(../assets/fonts/ibm-plex-sans-latin.woff2) format("woff2");font-weight:100 700}
@page{size:A4;margin:14mm 15mm}
*{box-sizing:border-box}body{margin:0;font:9.6pt/1.42 "IBM Plex Sans",Calibri,Arial,sans-serif;color:#111827}
h1{font-size:21pt;margin:0;letter-spacing:-.02em}.sub{color:#1d4ed8;font-weight:600;margin:2px 0 4px}.ct{color:#374151;font-size:9pt}
h2{font-size:9.5pt;text-transform:uppercase;letter-spacing:.09em;color:#1d4ed8;border-bottom:1px solid #d1d5db;padding-bottom:2px;margin:12px 0 6px}
.row{display:flex;justify-content:space-between;gap:12px}.row span:last-child{color:#4b5563;white-space:nowrap}.row.sm{margin-bottom:3px}
.job{margin-bottom:8px;break-inside:avoid}.ch{margin:1px 0 2px;color:#374151;font-style:italic}.tech{margin:2px 0 0;color:#4b5563;font-size:8.6pt}
ul{margin:2px 0 0;padding-left:14px}li{margin-bottom:1.5px}.u{color:#6b7280;font-size:8.4pt}.sk{margin-bottom:1.5px}p{margin:0}
</style></head><body>
<h1>${SITE.name}</h1><div class="sub">${t.title}</div>
<div class="ct">Santo André, SP, Brasil · ${SITE.email} · linkedin.com/in/leoberbert · github.com/leoberbert · leoberbert.github.io</div>
<h2>${t.sum}</h2><p>${esc(SUM[lang])}</p>
<h2>${t.exp}</h2>${exp}
<h2>${t.earlier}</h2>${earlier}
<h2>${t.proj}</h2><ul>${proj}</ul>
<h2>${t.stack}</h2>${stack}
<h2>${t.edu}</h2>${edu}
<h2>${t.cert}</h2><p>${esc(CERTS.map((c) => c[0]).join(" · "))} (Full Cycle, SETA)</p>
<h2>${t.lang}</h2><p>${t.langs}</p>
</body></html>`;
  writeFileSync(new URL(`../.cache/cv-${lang}.html`, import.meta.url), html);
}
console.log("resume html ok");
