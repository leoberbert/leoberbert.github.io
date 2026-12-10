# leoberbert.github.io

Portfólio de Leonardo Berbert — https://leoberbert.github.io

Site estático, sem framework e sem dependências de runtime. As páginas (`/` em PT e `/en/` em EN) são geradas por um script Node sem pacotes.

```bash
node scripts/snapshot.mjs   # atualiza data/github.json (estrelas, releases) via API pública do GitHub
node scripts/build.mjs      # gera index.html, en/index.html, sitemap.xml, robots.txt
node scripts/resume.mjs     # gera .cache/cv-*.html (o PDF é impresso a partir deles)
```

- Conteúdo: `scripts/content.mjs` (única fonte, PT/EN).
- Design system: tokens em `assets/css/styles.css` (`:root`, `[data-theme]`).
- Seção Open Source: API pública do GitHub com cache de 1 h em `localStorage`, fallback para o snapshot do build.
- Ícones de tecnologia: [Simple Icons](https://simpleicons.org) (CC0). Fontes: IBM Plex Sans e JetBrains Mono (OFL).
- Screenshots: dos repositórios oficiais de cada projeto.
