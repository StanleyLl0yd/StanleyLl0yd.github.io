import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Pure rendering functions
const ruMetadata = {
  "/": [
    "Stanley Lloyd — Приложения, игры и исследования",
    "30 проектов независимого разработчика Stanley Lloyd: приложения, игры и исследования для Android, Windows, macOS и браузеров."
  ],
  "/apps/impulse/": [
    "IMPULSE — Игра о цепных реакциях для Android",
    "Одно касание запускает цепную реакцию. 60 уровней, бесконечный режим, ежедневные испытания и 25 достижений. Играйте без интернета."
  ],
  "/apps/infinite-five/": [
    "Infinite Five — Пять в ряд на бесконечном поле",
    "Игра «Пять в ряд» на практически бесконечном поле. Четыре уровня сложности, игра вдвоём на одном устройстве, история и повторы."
  ],
  "/apps/dots/": [
    "Точки (Dots) — Игра на захват территории",
    "Классическая игра в точки с полными правилами захвата, четырьмя уровнями сложности и режимом для двоих. Веб-версия, PWA и нативные сборки."
  ],
  "/apps/sea-battle/": [
    "SeaBattle — Бесплатный морской бой в браузере",
    "Играйте в классический морской бой: 19 рангов сложности, карьера, ежедневные испытания и серии боёв. Доступна игра без интернета через PWA."
  ],
  "/apps/password-generator/": [
    "Password Generator — Генератор паролей без интернета",
    "Создавайте пароли на Android, Windows и macOS. Системные криптографические генераторы, гибкие правила, оценка стойкости и защита буфера обмена."
  ],
  "/apps/my-cycle/": [
    "My Cycle — Личный дневник менструального цикла",
    "Дневник цикла для Android без интернета: приблизительные прогнозы, история, PDF-отчёты, резервные копии и напоминания."
  ],
  "/apps/biorhythms/": [
    "Biorhythms — Графики биоритмов для Android",
    "Классические физический, эмоциональный и интеллектуальный биоритмы: графики, прогноз на семь дней, виджет и уведомления на устройстве."
  ],
  "/apps/everon/": [
    "Everon — Управление автоматическим сном компьютера",
    "Everon не даст компьютеру уснуть раньше времени. Нативная утилита для Windows x64, ARM64 и macOS: быстрые таймеры, горячие клавиши и учёт батареи."
  ],
  "/apps/refresh-all-tabs/": [
    "Refresh All Tabs — Обновление вкладок Chromium",
    "Четыре режима обновления вкладок вручную или по расписанию, исключения для сайтов и 19 языков. Расширение для браузеров Chromium."
  ],
  "/apps/copyfix/": [
    "CopyFix — Исправление скопированного текста в Windows",
    "Убирайте лишние переносы и пробелы, соединяйте разорванные слова без интернета. Предпросмотр изменений и отмена с проверкой буфера обмена."
  ],
  "/apps/everon/privacy/": [
    "Everon — Политика конфиденциальности",
    "Как Everon работает с локальными настройками, управлением питанием и проверкой обновлений в Windows и macOS."
  ],
  "/apps/password-generator/privacy/": [
    "Password Generator — Политика конфиденциальности",
    "Как Password Generator для Android, Windows и macOS работает с паролями, буфером обмена, настройками и разрешениями."
  ],
  "/apps/my-cycle/privacy/": [
    "My Cycle — Политика конфиденциальности",
    "Как дневник цикла My Cycle для Android хранит данные, создаёт отчёты и резервные копии, и как работает биометрическая блокировка."
  ],
  "/apps/biorhythms/privacy/": [
    "Biorhythms — Политика конфиденциальности",
    "Как Biorhythms для Android хранит дату рождения, выполняет расчёты и создаёт уведомления без интернета, рекламы и аналитики."
  ]
};

const ruAlt = {
  "IMPULSE main menu in Russian": "Главное меню IMPULSE на русском языке",
  "IMPULSE campaign gameplay with an active chain reaction": "Активная цепная реакция в кампании IMPULSE",
  "IMPULSE campaign level selection screen": "Выбор уровня кампании IMPULSE",
  "IMPULSE Endless mode gameplay": "Бесконечный режим IMPULSE",
  "IMPULSE Daily Impulse challenge gameplay": "Ежедневное испытание IMPULSE",
  "IMPULSE achievements screen": "Достижения IMPULSE",
  "IMPULSE game settings panel": "Настройки IMPULSE",
  "Infinite Five v0.6.3 game against Expert AI on the infinite board": "Infinite Five v0.6.3: партия на бесконечном поле против компьютера на экспертном уровне",
  "Infinite Five Settings dialog over the game board": "Настройки Infinite Five поверх игрового поля",
  "Infinite Five local two-player game with X and O moves": "Партия Infinite Five вдвоём на одном устройстве, ходы X и O",
  "Infinite Five About dialog showing version 0.6.3": "О программе Infinite Five версии 0.6.3",
  "Dots gameplay with captured territory": "Игровое поле «Точек» с захваченной территорией",
  "Dots game against the computer": "Игра в точки против компьютера",
  "Dots local play setup": "Настройка игры в точки вдвоём",
  "Password Generator main generator screen": "Главный экран Password Generator",
  "Password Generator About screen": "О программе Password Generator",
  "Password Generator custom password screen": "Настройка пароля Password Generator",
  "My Cycle Today screen with current status and approximate forecast": "Экран «Сегодня» My Cycle с текущим состоянием и приблизительным прогнозом",
  "My Cycle calendar with history and predicted range": "Календарь My Cycle с историей и прогнозируемым диапазоном",
  "My Cycle recent cycle statistics": "Статистика последних циклов My Cycle",
  "My Cycle recurring symptom patterns": "Повторяющиеся симптомы в My Cycle",
  "My Cycle privacy controls and local PDF report": "Настройки конфиденциальности и PDF-отчёт My Cycle",
  "Biorhythms Today screen with current cycle values and interactive chart": "Экран «Сегодня» Biorhythms со значениями циклов и интерактивным графиком",
  "Biorhythms seven-day forecast with cycle trends": "Прогноз Biorhythms на семь дней",
  "Biorhythms local notification settings": "Настройки локальных уведомлений Biorhythms",
  "Biorhythms About screen": "О программе Biorhythms",
  "Biorhythms widget configuration screen": "Настройка виджета Biorhythms",
  "Everon Settings dialog with language, power, timer and hotkey controls": "Настройки Everon: язык, питание, таймеры и горячие клавиши",
  "Everon live Windows tray menu with status and quick actions": "Меню Everon в области уведомлений Windows со статусом и быстрыми действиями",
  "Everon About dialog showing version 2.8.2, author, license and links": "О программе Everon: версия 2.8.2, автор, лицензия и ссылки",
  "Neutral refresh symbol for Refresh All Tabs": "Нейтральный символ обновления для Refresh All Tabs",
  "Official SeaBattle ship icon": "Официальная иконка корабля SeaBattle",
  "Original approved CopyFix application icon": "Официальная иконка CopyFix"
};

function baseRoutes(data){
 const routes=["/",...data.released.flatMap(p=>p.privacyPath?[p.productPath,p.privacyPath]:[p.productPath]),...data.indexedRoutes.map(p=>p.path),...data.projects.map(p=>p.productPath)];
 if(routes.some(r=>!/^\/(?:[a-z0-9-]+\/)*$/.test(r))||new Set(routes).size!==routes.length)throw Error("Invalid or duplicate route");
 return routes;
}

function filePath(r){return r==="/"?"index.html":r.slice(1)+"index.html"}

function escapeHtml(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}

function decodeHtml(s){return s.replace(/&(?:amp|quot|#39|apos|lt|gt);/g,entity=>({"&amp;":"&","&quot;":'"',"&#39;":"'","&apos;":"'","&lt;":"<","&gt;":">"})[entity])}

function parseTranslations(source){
 const output={en:{},ru:{}};let lang=null;
 const start=source.indexOf("const translations = {");if(start<0)throw Error("Missing translation table");
 for(const line of source.slice(start).split("\n").slice(1)){
  const section=line.match(/^    (en|ru): \{$/);if(section){lang=section[1];continue}
  if(/^  \};$/.test(line))break;
  if(/^    \},?$/.test(line)){lang=null;continue}
  if(!lang)throw Error("Unexpected translation table line: "+line);
  const m=line.match(/^      (\w+): (["'])(.*)\2,?$/);if(!m)throw Error("Unsupported translation: "+line);
  let value;
  if(m[2]==='"')value=JSON.parse('"'+m[3]+'"');
  else value=m[3].replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|['"\\nrtbfv])/g,(_,v)=>v[0]==="u"||v[0]==="x"?String.fromCharCode(parseInt(v.slice(1),16)):({n:"\n",r:"\r",t:"\t",b:"\b",f:"\f",v:"\v"}[v]??v));
  output[lang][m[1]]=value;
 }
 if(!Object.keys(output.en).length||Object.keys(output.en).some(k=>!(k in output.ru)))throw Error("Incomplete translations");
 return output;
}

function localePath(route,lang){return `/${lang}${route}`}

function alternates(origin,route){return ["en","ru","x-default"].map(lang=>`  <link rel="alternate" hreflang="${lang}" href="${origin}${lang==="x-default"?(route==="/" ? "/" : localePath(route,"en")):localePath(route,lang)}">`).join("\n")}

function metadata(html,origin,route,canonical){
 const canonicalUrl=origin+canonical;
 html=html.replace(/\n?[ \t]*<link rel="alternate" hreflang="(?:en|ru|x-default)" href="[^"]+">/g,"");
 if(!/<link rel="canonical" href="[^"]+">/.test(html))throw Error("Missing canonical: "+route);
 html=html.replace(/<link rel="canonical" href="[^"]+">/,()=>`<link rel="canonical" href="${canonicalUrl}">\n${alternates(origin,route)}`);
 html=html.replace(/(<meta property="og:url" content=")[^"]+(")/,(_,a,b)=>a+canonicalUrl+b);
 html=html.replace(/(<meta itemprop="url" content=")[^"]+(")/,(_,a,b)=>a+canonicalUrl+b);
 return html;
}

function compactPageTitle(title){
 const suffix=" | Stanley Lloyd";
 return title.length>60&&title.endsWith(suffix)?title.slice(0,-suffix.length):title;
}

function localizedLinks(html,origin,routes,lang,legacy=false){
 return html.replace(/<a\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi,tag=>{
  const match=tag.match(/\bhref="([^"]+)"/);if(!match)return tag;
  const marked=tag.includes(' data-localized-link=""');
  const value=match[1],raw=value.startsWith(origin)?value.slice(origin.length):value;
  const [path]=raw.split(/[?#]/),base=marked?path.replace(/^\/(?:en|ru)(?=\/)/,""):path;
  if(!routes.has(base)){if(marked)throw Error("Invalid localized link: "+value);return tag}
  const href=`/${lang}${base}`+raw.slice(path.length);
  const updated=tag.replace(match[0],()=>`href="${href}"`).replace(' data-localized-link=""',"");
  return legacy?updated.replace(`href="${href}"`,()=>`href="${href}" data-localized-link=""`):updated;
 });
}

function legacyMetadata(html,origin,route,data){
 html=metadata(html,origin,route,route==="/" ? "/" : localePath(route,"en"));
 if(route!=="/"){
  const match=html.match(/<title>([\s\S]*?)<\/title>/);
  if(match){
   const oldTitle=decodeHtml(match[1]),title=compactPageTitle(oldTitle);
   if(title!==oldTitle){
    html=html.replace(match[0],()=>`<title>${escapeHtml(title)}</title>`);
    html=html.replace(/(<meta property="og:title" content=")([^"]+)(")/,(_,a,value,b)=>a+(decodeHtml(value)===oldTitle?escapeHtml(title):value)+b);
   }
  }
 }
 html=localizedLinks(html,origin,new Set(baseRoutes(data)),"en",true);
 if(route==="/"){
  const pair='<a class="control-btn" href="/en/" lang="en" hreflang="en">EN</a><a class="control-btn" href="/ru/" lang="ru" hreflang="ru">RU</a>';
  if(!html.includes(pair))html=html.replace(/<button\b[^>]*id="lang-toggle"[^>]*>[\s\S]*?<\/button>/,pair);
 }
 return html;
}

function stripLanguage(html,lang){
 const unwanted=lang==="en"?"ru":"en";const stack=[];let result="",end=0;
 for(const m of html.matchAll(/<\/?span\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)){
  const skipping=stack.includes(true);if(!skipping)result+=html.slice(end,m.index);
  if(/^<\//.test(m[0])){
   if(!stack.length)throw Error("Unbalanced span");
   stack.pop();if(!skipping)result+=m[0];
  }else{
   const cls=m[0].match(/\bclass="([^"]*)"/)?.[1]??"";
   const removed=skipping||cls.split(/\s+/).includes("lang-"+unwanted);stack.push(removed);if(!removed)result+=m[0];
  }
  end=m.index+m[0].length;
 }
 if(stack.length)throw Error("Unclosed span");return result+html.slice(end);
}

function translateText(html,table){
 let count=0;const expected=[...html.matchAll(/\bdata-i18n="([^"]+)"/g)].length;
 html=html.replace(/(<([a-z][\w-]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/gi,(_,open,tag,key,text,close)=>{if(!(key in table))throw Error("Missing translation "+key);count++;return open+escapeHtml(table[key])+close});
 if(count!==expected)throw Error(`Unsupported translated element: ${count}/${expected}`);
 for(const [dataKey,attr] of [["data-i18n-placeholder","placeholder"],["data-i18n-aria-label","aria-label"]]){
  html=html.replace(/<[a-z][\w-]*\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi,tag=>{
   const m=tag.match(new RegExp(`\\b${dataKey}="([^"]+)"`));if(!m)return tag;
   if(!(m[1] in table))throw Error("Missing attribute translation "+m[1]);
   return tag.replace(new RegExp(`\\b${attr}="[^"]*"`),()=>`${attr}="${escapeHtml(table[m[1]])}"`);
  })
 }
 return html;
}

function localizedPage(html,route,lang,data,tables){
 const origin=data.siteOrigin,canonical=localePath(route,lang),other=lang==="en"?"ru":"en",suno=route==="/tools/suno/";
 const project=data.projects.find(p=>p.productPath===route);
 const product=project??data.released.find(p=>p.productPath===route);
 const table=(suno?tables.suno:tables.site)[lang];
 html=stripLanguage(html,lang);
 html=html.replace(/<html lang="[^"]+"/,`<html lang="${lang}" data-fixed-lang="${lang}"`);
 html=translateText(html,table);
 let title,description;
 if(suno){title=table.pageTitle;description=table.pageDescription}
 else if(lang==="ru"){
  if(project){title=`${project.name} — ${project.title.ru} | Stanley Lloyd`;description=project.summary.ru}
  else {const m=ruMetadata[route];if(!m)throw Error("Missing Russian metadata: "+route);[title,description]=m;if(route!=="/")title+=" | Stanley Lloyd"}
 }else{
  title=decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/)[1]);description=decodeHtml(html.match(/<meta name="description" content="([^"]+)"/)[1]);
 }
 if(route!=="/")title=compactPageTitle(title);
 html=html.replace(/<title>[\s\S]*?<\/title>/,()=>`<title>${escapeHtml(title)}</title>`);
 html=html.replace(/<meta name="description" content="[^"]+">/,()=>`<meta name="description" content="${escapeHtml(description)}">`);
 const ogFields={"og:title":title,"og:description":description,"og:url":origin+canonical,"og:type":"website","og:locale":lang==="ru"?"ru_RU":"en_US","og:locale:alternate":lang==="ru"?"en_US":"ru_RU"};
 for(const [key,value] of Object.entries(ogFields)){
  const re=new RegExp(`<meta property="${key}" content="[^"]*">`),tag=`<meta property="${key}" content="${escapeHtml(value)}">`;
  if(re.test(html))html=html.replace(re,()=>tag);else html=html.replace("</head>",`  ${tag}\n</head>`);
 }
 if (product && product.socialImage) {
  const alt=lang==="ru"?(project?`Иконка ${product.name}`:`${product.name} — изображение приложения`):(project?(project.iconAlt||product.name):`${product.name} — application preview`);
  const tag=`<meta property="og:image:alt" content="${escapeHtml(alt)}">`;
  if (/<meta property="og:image:alt" content="[^"]*">/.test(html)) html=html.replace(/<meta property="og:image:alt" content="[^"]*">/,()=>tag);
  else html=html.replace("</head>",`  ${tag}\n</head>`);
 }
 html=metadata(html,origin,route,canonical);
 const switchLink=`<a class="${suno?"language-toggle":"control-btn"}" href="${localePath(route,other)}" lang="${other}" hreflang="${other}" aria-label="${lang==="ru"?"Переключить на английский":"Switch to Russian"}">${other.toUpperCase()}</a>`;
 const pair=/<a class="control-btn" href="\/en\/" lang="en" hreflang="en">EN<\/a><a class="control-btn" href="\/ru\/" lang="ru" hreflang="ru">RU<\/a>/;
 if(route==="/"&&pair.test(html))html=html.replace(pair,switchLink);
 else {
  if(!/<button\b[^>]*id="lang-toggle"/.test(html))throw Error("Missing language control "+route);
  html=html.replace(/<button\b[^>]*id="lang-toggle"[^>]*>[\s\S]*?<\/button>/,switchLink);
 }
 html=localizedLinks(html,origin,new Set(baseRoutes(data)),lang);
 if(suno){
  html=html.replace(/((?:href|src)=")\.\//g,"$1/tools/suno/");
  if(lang==="ru")html=html.replace("<strong>Original</strong>","<strong>Оригинал</strong>").replace("</code> and <code>","</code> и <code>");
 }
 if(lang==="ru"){
  const aria={"Stanley Lloyd home":"На главную страницу Stanley Lloyd","Primary navigation":"Основная навигация","Toggle color theme":"Переключить тему","Stanley Lloyd product ecosystem":"Приложения и игры Stanley Lloyd","Portfolio summary":"Кратко о портфолио","Password Generator interface preview":"Пример интерфейса Password Generator"};
  html=html.replace(/\baria-label="([^"]+)"/g,(_,a)=>`aria-label="${escapeHtml(aria[a]??(a.endsWith(" screenshots")?"Скриншоты "+a.slice(0,-12):decodeHtml(a)))}"`);
  html=html.replace(/\balt="([^"]*)"/g,(_,a)=>{const v=decodeHtml(a),translated=ruAlt[v]??v.replace(/^(.+?) (?:official |app )?icon$/,"Иконка $1").replace(/^(.+?) project mark$/,"Знак проекта $1");return `alt="${escapeHtml(translated)}"`});
 }
 if(html.includes(`class="lang-${other}"`)||!html.includes(`data-fixed-lang="${lang}"`))throw Error("Language rendering failed: "+route);
 return html;
}

// Filesystem entry point
export { legacyMetadata, localizedPage, baseRoutes, filePath, parseTranslations };

function run() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const read = path => readFileSync(resolve(root, path), 'utf8');
  const data = JSON.parse(read('data/products.json'));
  const tables = { site: parseTranslations(read('script.js')), suno: parseTranslations(read('tools/suno/i18n.js')) };
  const check = process.argv[2] === '--check';
  if (process.argv.length !== (check ? 3 : 2)) throw new Error('Usage: node scripts/localize-site.mjs [--check]');
  function emit(path, content) {
    const target = resolve(root, path);
    if (check) {
      if (read(path) !== content) throw new Error('Stale localized output: ' + path);
    } else {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    }
  }
  for (const route of baseRoutes(data)) {
    const legacy = legacyMetadata(read(filePath(route)), data.siteOrigin, route, data);
    emit(filePath(route), legacy);
    for (const lang of ['en', 'ru']) emit(filePath(localePath(route, lang)), localizedPage(legacy, route, lang, data, tables));
  }
  console.log('Localized pages: ' + baseRoutes(data).length * 2 + (check ? ' verified' : ' generated'));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
