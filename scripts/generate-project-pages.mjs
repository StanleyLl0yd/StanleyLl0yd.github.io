import { legacyMetadata } from './localize-site.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function renderHomeCards(home,projects){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
 const bi=(en,ru)=>`<span class="lang-en">${esc(en)}</span><span class="lang-ru">${esc(ru)}</span>`;
 const seen=new Set();
 const result=home.replace(/<a class="development-card"[\s\S]*?<\/a>/g,card=>{
  const href=card.match(/\bhref="([^"]+)"/)?.[1],p=projects.find(item=>item.productPath===href);
  if(!p||seen.has(p.id))throw Error("Unknown or duplicate portfolio card: "+href);
  seen.add(p.id);
  const icon=p.icon?`<img src="${esc(p.icon)}" alt="${esc(p.iconAlt||p.name)}" width="76" height="76" loading="lazy" decoding="async">`:`<span class="development-mark" aria-hidden="true">${esc(p.mark||p.name.slice(0,2))}</span>`;
  return `<a class="development-card" href="${esc(p.productPath)}">\n            ${icon}\n            <div class="development-copy"><div class="development-topline"><h3>${esc(p.name)}</h3><span class="development-stage">${bi(p.status.en,p.status.ru)}</span></div><p>${bi(p.description.en,p.description.ru)}</p><div class="development-meta">${bi(p.platform.en,p.platform.ru)}</div></div><span class="development-arrow" aria-hidden="true">→</span>\n          </a>`;
 });
 if(seen.size!==projects.length)throw Error("Portfolio card coverage mismatch");
 return result;
}

function renderProject(p,origin,csp){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
 const bi=(en,ru)=>`<span class="lang-en">${esc(en)}</span><span class="lang-ru">${esc(ru)}</span>`;
 const title=`${p.name} — ${p.title.en} | Stanley Lloyd`,url=origin+p.productPath;
 const icon=p.icon?`<img class="product-icon" itemprop="image" src="${esc(p.icon)}" alt="${esc(p.iconAlt||p.name)}" width="108" height="108">`:`<span class="development-mark" aria-hidden="true">${esc(p.mark||p.name.slice(0,2))}</span>`;
 const related={rarog:"/apps/zorya/",zorya:"/apps/rarog/"}[p.id];
 return `<!doctype html>
<html lang="en" data-theme="auto">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(p.summary.en)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(p.summary.en)}">
  <meta property="og:url" content="${esc(url)}">
  ${p.socialImage?`<meta property="og:image" content="${esc(origin+p.socialImage)}">\n  <meta property="og:image:alt" content="${esc(p.iconAlt||p.name)}">`:""}
  <link rel="canonical" href="${esc(url)}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/portfolio.css">
  <link rel="stylesheet" href="/app-cards.css">
  <script src="/script.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="skip">Skip to content</a>
  <header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="/" aria-label="Stanley Lloyd home"><span class="brand-mark" aria-hidden="true">SL</span><span>Stanley Lloyd</span></a>
    <nav class="nav" aria-label="Primary navigation">
      <a href="/#games">${bi("Games","Игры")}</a><a href="/#apps">${bi("Apps","Приложения")}</a>
      <a href="/#development">${bi("In development","В разработке")}</a><a href="/#research">${bi("Research & tools","Исследования и инструменты")}</a>
    </nav>
    <div class="controls"><button class="control-btn" id="lang-toggle" type="button" aria-label="Switch language">RU</button><button class="control-btn icon-btn" id="theme-toggle" type="button" aria-label="Toggle color theme"><span aria-hidden="true">◐</span></button></div>
  </div></header>
  <main id="main" itemscope itemtype="https://schema.org/CreativeWork">
    <meta itemprop="url" content="${esc(url)}">
    <meta itemprop="author" content="Stanley Lloyd">
    <section class="section"><div class="container">
      <a class="back-link" href="/#${p.type==="research"?"research":"development"}">${bi("← All projects","← Все проекты")}</a>
      <div class="product-heading">${icon}<div>
        <div class="product-meta">${bi(p.status.en,p.status.ru)}</div>
        <h1 itemprop="name">${esc(p.name)}</h1>
        <p class="game-tagline">${bi(p.title.en,p.title.ru)}</p>
      </div></div>
      <p class="screenshot-note" itemprop="description">${bi(p.summary.en,p.summary.ru)}</p>
      <div class="game-actions"><a class="btn primary" itemprop="sameAs" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${bi("Official GitHub project ↗","Официальный проект GitHub ↗")}</a></div>
    </div></section>
    <section class="section"><div class="container">
      <h2>${bi("What the project is for","Назначение проекта")}</h2>
      <ul>${p.capabilities.map(item=>`<li>${bi(item.en,item.ru)}</li>`).join("")}</ul>
      ${p.overview?`<h2>${bi("How it works","Как это работает")}</h2>\n      <p>${bi(p.overview.en,p.overview.ru)}</p>\n      `:""}<div class="section-heading compact"><div><p class="eyebrow">${bi("Project information","О проекте")}</p><h2>${bi("Current status","Текущее состояние")}</h2></div></div>
      <div class="detail-cards">
        <article class="detail-card"><h3>${bi("Development and availability","Разработка и доступность")}</h3><p>${bi(p.description.en,p.description.ru)}</p></article>
        <article class="detail-card"><h3>${bi("Platform and technology","Платформа и технологии")}</h3><p>${bi(p.platform.en,p.platform.ru)}</p></article>
      </div>
      <p class="screenshot-note">${bi("See the official repository for current source code, documentation and any published release. Availability and release status are described above.","Актуальный исходный код, документация и опубликованные сборки при их наличии доступны в официальном репозитории. Статус и доступность описаны выше.")}</p>
      ${related?`<p><a class="back-link" href="${related}">${bi(p.id==="rarog"?"Related project: Zorya browser":"Related project: Rarog engine",p.id==="rarog"?"Связанный проект: браузер Zorya":"Связанный проект: движок Rarog")}</a></p>`:""}
    </div></section>
  </main>
  <footer class="site-footer"><div class="container footer-wrap"><p>© <span id="year">2026</span> Stanley Lloyd</p><div class="footer-links"><a href="/">${bi("All products","Все продукты")}</a><a href="https://github.com/StanleyLl0yd" target="_blank" rel="noopener noreferrer">GitHub</a></div></div></footer>
</body>
</html>
`;
}

const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(readFileSync(resolve(root, 'data/products.json'), 'utf8'));
const homePath = resolve(root, 'index.html');
const home = readFileSync(homePath, 'utf8');
const renderedHome = renderHomeCards(home, data.projects);
const csp = renderedHome.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
const check = process.argv[2] === '--check';
if (process.argv.length !== (check ? 3 : 2)) throw new Error('Usage: node scripts/generate-project-pages.mjs [--check]');
if (check) {
  if (home !== renderedHome) throw new Error('Stale portfolio cards');
} else {
  writeFileSync(homePath, renderedHome);
}
for (const project of data.projects) {
  if (!/^[a-z0-9-]+$/.test(project.id) || !['development', 'research'].includes(project.type) || project.productPath !== `/${project.type === 'development' ? 'apps' : 'research'}/${project.id}/`) throw new Error('Invalid project path: ' + project.id);
  const target = resolve(root, project.productPath.slice(1), 'index.html');
  const content = legacyMetadata(renderProject(project, data.siteOrigin, csp), data.siteOrigin, project.productPath);
  if (check) {
    if (readFileSync(target, 'utf8') !== content) throw new Error('Stale project page: ' + project.productPath);
  } else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}
console.log('Project pages: ' + data.projects.length + (check ? ' verified' : ' generated'));
