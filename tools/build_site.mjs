// Static site build for timonply.com. No dependencies, Node 22+.
//
//   node tools/build_site.mjs            -> dist/ with absolute links (hosting)
//   node tools/build_site.mjs --relative -> dist/ with relative links and
//                                           explicit index.html (file preview)
//
// Sources: the generated/hand-written `*.md` legal documents (front matter +
// Markdown) and `site/` (styles, script, fonts, copy). Output keeps every
// canonical URL `/<app>/<document>.<language>/`; aliases from `redirect_from`
// and `redirect_to` are written to dist/redirects.json for the host config and
// as small redirect pages so they also work on a plain file host.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APPS, DOC_ORDER, LANGS, SITE_LANGS, STORES, UI, SUPPORT } from '../site/copy.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist');
const RELATIVE = process.argv.includes('--relative');
const APP_DIRS = ['', 'exactake', 'neonroutine', 'kalvenda', 'flatnest', 'wunschkiste'];
const LANG_NAMES = LANGS;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function frontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return null;
  const data = {};
  let list = null;
  for (const line of m[1].split(/\r?\n/)) {
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && list) { data[list].push(item[1].trim()); continue; }
    const kv = /^([a-z_]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const value = kv[2].trim().replace(/^"(.*)"$/, '$1');
    if (value === '') { list = kv[1]; data[list] = []; } else { list = null; data[kv[1]] = value; }
  }
  return { data, body: text.slice(m[0].length) };
}

function inline(text) {
  // Raw <br> is the only HTML the sources use; everything else is escaped.
  let s = esc(text).replace(/&lt;br\s*\/?&gt;/g, '<br>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${url}">${label}</a>`);
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:])/g, (m, pre, url) => (/href="$/.test(pre) ? m : `${pre}<a href="${url}">${url}</a>`));
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s;
}

// Markdown subset used by the documents: headings, paragraphs, flat lists.
function markdown(body) {
  const blocks = [];
  let para = [];
  let list = null;
  const flush = () => {
    if (para.length) { blocks.push({ type: 'p', text: para.join('\n') }); para = []; }
    if (list) { blocks.push(list); list = null; }
  };
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trimEnd();
    let m;
    if (!line.trim()) { flush(); continue; }
    if ((m = /^(#{1,4})\s+(.*)$/.exec(line))) { flush(); blocks.push({ type: 'h', level: m[1].length, text: m[2] }); continue; }
    if ((m = /^[-*]\s+(.*)$/.exec(line))) { if (para.length || (list && list.type !== 'ul')) flush(); (list ??= { type: 'ul', items: [] }).items.push(m[1]); continue; }
    if ((m = /^\d+\.\s+(.*)$/.exec(line))) { if (para.length || (list && list.type !== 'ol')) flush(); (list ??= { type: 'ol', items: [] }).items.push(m[1]); continue; }
    if (list) { list.items[list.items.length - 1] += '\n' + line.trim(); continue; }
    para.push(line);
  }
  flush();
  return blocks;
}

const slug = (s, used) => {
  let base = s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
  let id = base; let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
};

function link(from, to) {
  if (/^(https?:|mailto:|#)/.test(to)) return to;
  if (!RELATIVE) return to;
  const [path, hash = ''] = to.split('#');
  const depth = from.split('/').filter(Boolean).length;
  let rel = '../'.repeat(depth) + path.replace(/^\//, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  return rel + (hash ? `#${hash}` : '');
}

// ---- collect documents -------------------------------------------------
const docs = [];
const redirects = [];
for (const dir of APP_DIRS) {
  for (const file of readdirSync(join(ROOT, dir || '.'))) {
    if (!file.endsWith('.md')) continue;
    const fm = frontMatter(readFileSync(join(ROOT, dir, file), 'utf8'));
    if (!fm || fm.data.layout !== 'legal' || !fm.data.permalink) continue;
    const d = fm.data;
    if (d.redirect_to) { redirects.push({ source: d.permalink, destination: d.redirect_to }); continue; }
    const name = /^([a-z]+)\.([a-z]{2})\.md$/.exec(file);
    if (!name) continue;
    for (const alias of d.redirect_from ?? []) redirects.push({ source: alias, destination: d.permalink });
    docs.push({ app: dir, doc: name[1], lang: name[2], permalink: d.permalink, title: d.title, docType: d.doc_type, appName: d.app_name, blocks: markdown(fm.body) });
  }
}
// Hand-written HTML pages with front matter (app landing sections, articles).
const pages = [];
const walk = (dir) => readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
for (const dir of APP_DIRS.filter(Boolean)) {
  for (const file of walk(dir)) {
    if (!/\.(html|xml)$/.test(file)) continue;
    const fm = frontMatter(readFileSync(join(ROOT, file), 'utf8'));
    if (!fm?.data.permalink) continue;
    const d = fm.data;
    if (file.endsWith('.xml')) { pages.push({ app: dir, raw: true, permalink: d.permalink, body: fm.body }); continue; }
    for (const alias of d.redirect_from ?? []) redirects.push({ source: alias, destination: d.permalink });
    pages.push({ app: dir, lang: d.language_code, permalink: d.permalink, title: d.title.replace(/ \| [^|]+$/, ''), description: d.description, altLang: d.alt_code, altUrl: d.alt_url, home: d.home_url, note: d.footnote, body: fm.body });
  }
}
const landing = (app, lang) => pages.find((x) => x.permalink === `/${app.id}/${lang}/`);
// Root-relative links inside page bodies follow the same rules as the chrome.
const relink = (from, html) => html.replace(/(href|src)="(\/[^"]*)"/g, (_, attr, to) => `${attr}="${link(from, to)}"`);

const siblings = (d) => docs.filter((x) => x.app === d.app && x.doc === d.doc).sort((a, b) => Object.keys(LANG_NAMES).indexOf(a.lang) - Object.keys(LANG_NAMES).indexOf(b.lang));
const find = (app, doc, lang) => docs.find((x) => x.app === app && x.doc === doc && x.lang === lang);

// ---- shared chrome -----------------------------------------------------
// Icons: Lucide (ISC licence), inlined.
const svg = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SHIELD = '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>';
const ICON = {
  privacy: svg(`${SHIELD}<path d="m9 12 2 2 4-4"/>`),
  terms: svg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'),
  deletion: svg('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>'),
  accessibility: svg('<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>'),
  csae: svg(`${SHIELD}<path d="M12 8v4"/><path d="M12 16h.01"/>`),
  help: svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/>'),
  impressum: svg('<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>'),
  right: svg('<path d="m9 18 6-6-6-6"/>'),
  left: svg('<path d="m15 18-6-6 6-6"/>'),
  down: svg('<path d="m6 9 6 6 6-6"/>'),
  external: svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
  mail: svg('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  copy: svg('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  globe: svg('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
  moon: svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  book: svg('<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'),
  list: svg('<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>'),
  close: svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
};

const siteLang = (lang) => (SITE_LANGS.includes(lang) ? lang : SITE_LANGS[0]);
const sitePath = (lang, sub = '/') => (siteLang(lang) === SITE_LANGS[0] ? '' : `/${siteLang(lang)}`) + sub;
const appPath = (app, lang) => (landing(app, siteLang(lang)) ? `/${app.id}/${siteLang(lang)}/` : sitePath(lang, `/${app.id}/`));
const media = (from, path) => link(from, `/media/${path}`);
const appIcon = (from, app, size, cls = '') => `<img class="app-icon ${cls}" src="${media(from, `icons/${app.id}.png`)}" alt="" width="${size}" height="${size}" style="view-transition-name: icon-${app.id}">`;

function shell({ from, lang, title, description = '', body, langs, canonical, app = '', nav = '' }) {
  const t = { ...UI.en, ...UI[lang] };
  const imprint = find('', 'impressum', lang) ?? find(app, 'impressum', lang) ?? find('', 'impressum', 'en');
  const sitePrivacy = find('', 'privacy', lang) ?? find('', 'privacy', 'en');
  const L = (to) => link(from, to);
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
${description ? `<meta name="description" content="${esc(description)}">\n` : ''}<title>${esc(title)} – Timon Polley</title>
${RELATIVE ? '' : `<link rel="canonical" href="https://timonply.com${canonical ?? from}">\n${langs.map((o) => `<link rel="alternate" hreflang="${o.lang}" href="https://timonply.com${o.href}">`).join('\n')}\n`}<link rel="icon" href="${L('/assets/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${L('/assets/site.css')}">
<script src="${L('/assets/site.js')}"></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="${L(sitePath(lang))}">Timon Polley</a>
    <nav class="top-nav" aria-label="Timon Polley">
      <a href="${L(sitePath(lang))}"${nav === 'apps' ? ' aria-current="page"' : ''}>${t.apps}</a>
      <a href="${L(sitePath(lang, '/support/'))}"${nav === 'contact' ? ' aria-current="page"' : ''}>${t.contact}</a>
    </nav>
    <details class="menu" data-menu>
      <summary aria-label="${t.language}: ${LANGS[lang]}">${ICON.globe}<span class="menu-name">${LANGS[lang]}</span><span class="menu-code">${lang.toUpperCase()}</span>${ICON.down}</summary>
      <ul>
        ${langs.map((o) => `<li><a href="${L(o.href)}" lang="${o.lang}" hreflang="${o.lang}" data-lang-link${o.lang === lang ? ' aria-current="true"' : ''}>${LANGS[o.lang]}${o.lang === lang ? ICON.check : ''}</a></li>`).join('\n        ')}
      </ul>
    </details>
    <button class="icon-btn" type="button" data-theme-toggle aria-label="${t.theme}"><span class="when-dark">${ICON.sun}</span><span class="when-light">${ICON.moon}</span></button>
  </div>
</header>
<main id="main" class="wrap">
${body}
</main>
<footer class="foot">
  <nav class="wrap" aria-label="${t.footer}">
    <a href="${L(sitePath(lang, '/support/'))}">${t.contact}</a>
    <a href="${L(imprint.permalink)}">${t.imprint}</a>
    <a href="${L(sitePrivacy.permalink)}">${t.sitePrivacy}</a>
  </nav>
</footer>
</body>
</html>
`;
}

// ---- legal document page -------------------------------------------------
function docPage(d, from = d.permalink) {
  const t = { ...UI.en, ...UI[d.lang] };
  const blocks = [...d.blocks];
  let h1 = d.title;
  if (blocks[0]?.type === 'h' && blocks[0].level === 1) h1 = blocks.shift().text;
  let meta = '';
  if (blocks[0]?.type === 'p' && blocks[0].text.length < 140 && !blocks[0].text.includes('\n')) meta = blocks.shift().text;

  const used = new Set();
  const toc = [];
  let html = '';
  let open = false;
  for (const b of blocks) {
    if (b.type === 'h' && b.level === 2) {
      // `## Title {#id}` keeps a fixed anchor; the app links to some of them.
      const fixed = /\s*\{#([A-Za-z0-9_-]+)\}\s*$/.exec(b.text);
      const text = fixed ? b.text.slice(0, fixed.index) : b.text;
      const num = /^(\d+[a-z]?)\.\s+(.*)$/.exec(text);
      const label = num ? num[2] : text;
      // Unnumbered sections get a position-based id so it is the same in every language.
      const id = fixed ? fixed[1] : num ? `s${num[1]}` : `p${toc.length + 1}`;
      used.add(id);
      toc.push({ id, num: num?.[1], label });
      if (open) html += '</section>\n';
      const summary = toc.length === 1 && /kurz gesagt|in short|in brief|en resumen|en bref|要約|概要/i.test(label);
      html += `<section class="sec${summary ? ' sec-summary' : ''}" id="${id}">\n<h2>${num ? `<span class="num">${num[1]}</span>` : ''}<span>${inline(label)}</span></h2>\n`;
      open = true;
    } else if (b.type === 'h') {
      html += `<h${b.level}>${inline(b.text)}</h${b.level}>\n`;
    } else if (b.type === 'p') {
      html += `<p>${inline(b.text)}</p>\n`;
    } else {
      html += `<${b.type}>${b.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${b.type}>\n`;
    }
  }
  if (open) html += '</section>\n';

  const app = APPS.find((a) => a.id === d.app);
  const others = DOC_ORDER.map((doc) => find(d.app, doc, d.lang)).filter(Boolean);
  const body = `<div class="progress" data-progress></div>
<article class="doc">
<header class="page-head">
  ${app ? `<a class="chip" href="${link(from, appPath(app, d.lang))}">${ICON.left}${appIcon(from, app, 24)}${esc(app.name)}</a>` : `<a class="chip" href="${link(from, sitePath(d.lang))}">${ICON.left}${t.apps}</a>`}
  <h1>${inline(h1)}</h1>
  ${meta ? `<p class="sub">${inline(meta)}</p>` : ''}
  ${others.length > 1 ? `<nav class="tabs" aria-label="${t.documents ?? ''}">${others.map((o) => `<a href="${link(from, o.permalink)}"${o === d ? ' aria-current="page"' : ''}>${ICON[o.doc] ?? ''}${t.docs[o.doc] ?? esc(o.docType)}</a>`).join('')}</nav>` : ''}
</header>
<div class="doc-grid">
  ${toc.length > 2 ? `<details class="toc" data-toc>
    <summary>${ICON.list}<span>${t.contents}</span>${ICON.down}</summary>
    <ol>
${toc.map((s) => `<li><a href="#${s.id}">${s.num ? `<span class="num">${s.num}</span>` : ''}<span>${inline(s.label)}</span></a></li>`).join('\n')}
    </ol>
  </details>` : ''}
  <div class="doc-body">
${html}
  </div>
</div>
</article>`;
  return shell({ from, lang: d.lang, app: d.app, title: d.title, body, canonical: d.permalink, langs: siblings(d).map((s) => ({ lang: s.lang, href: s.permalink })) });
}

// ---- home ------------------------------------------------------------------
const storeState = (app, t) => Object.entries(STORES).map(([key, name]) => (app.stores[key]
  ? `<a class="btn" href="${app.stores[key]}">${name}${ICON.external}</a>`
  : `<span class="btn soon">${name}<small>${t.soon}</small></span>`)).join('');

function homePage(lang) {
  const t = UI[lang];
  const from = sitePath(lang);
  const body = `<header class="page-head"><h1>${t.apps}</h1></header>
<div class="apps">
${APPS.map((app) => `<a class="app-card" id="${app.id}" href="${link(from, appPath(app, lang))}">
  <div class="app-card-shots" aria-hidden="true">
    ${[1, 2, 3].map((n) => `<img src="${media(from, `${app.id}/${lang}/${n}.jpg`)}" alt="" width="540" height="1170" loading="lazy">`).join('')}
  </div>
  <div class="app-card-text">
    ${appIcon(from, app, 52)}
    <h2>${esc(app.name)}<small>${Object.keys(STORES).filter((k) => app.stores[k]).map((k) => STORES[k]).join(', ') || t.soon}</small></h2>
    <p>${app.tagline[lang]}</p>
  </div>
</a>`).join('\n')}
</div>`;
  return shell({ from, lang, nav: 'apps', title: t.apps, body, langs: SITE_LANGS.map((l) => ({ lang: l, href: sitePath(l) })) });
}

function appPage(app, lang) {
  const t = UI[lang];
  const from = appPath(app, lang);
  const more = landing(app, lang);
  const index = more && pages.find((x) => x.app === app.id && x.lang === lang && /^\/[a-z]+\/[a-z]+\/$/.test(x.permalink) && x !== more);
  const docsFor = DOC_ORDER.map((doc) => find(app.id, doc, lang) ?? find(app.id, doc, 'en')).filter(Boolean);
  const shots = Array.from({ length: app.shots }, (_, i) => i + 1);
  const body = `<header class="page-head app-head">
  <a class="chip" href="${link(from, sitePath(lang) + '#' + app.id)}">${ICON.left}${t.apps}</a>
  <div class="app-title">
    ${appIcon(from, app, 88)}
    <div>
      <h1>${esc(app.name)}</h1>
      <p class="sub">${app.tagline[lang]}</p>
    </div>
  </div>
  <p class="about">${app.about[lang]}</p>
  <div class="stores">${storeState(app, t)}</div>
</header>
<section class="shots" data-shots>
  <ul>
    ${shots.map((i) => `<li><button type="button" data-shot="${i - 1}" aria-label="${t.screenshot} ${i}"><img src="${media(from, `${app.id}/${lang}/${i}.jpg`)}" alt="${esc(app.name)} ${t.screenshot} ${i}" width="540" height="1170"${i > 2 ? ' loading="lazy"' : ''}></button></li>`).join('\n    ')}
  </ul>
  <div class="shots-nav"><button class="icon-btn" type="button" data-shots-prev aria-label="${t.previous}">${ICON.left}</button><button class="icon-btn" type="button" data-shots-next aria-label="${t.next}">${ICON.right}</button></div>
</section>
${more ? `<div class="story">\n${relink(from, more.body.slice(more.body.indexOf('<section')))}</div>` : ''}
<section class="block">
  <h2>${t.documents}</h2>
  <div class="tiles">
    ${docsFor.map((d) => `<a class="tile" href="${link(from, d.permalink)}">${ICON[d.doc]}<span>${t.docs[d.doc]}</span>${ICON.right}</a>`).join('\n    ')}${index ? `\n    <a class="tile" href="${link(from, index.permalink)}">${ICON.book}<span>${t.articles}</span>${ICON.right}</a>` : ''}
  </div>
  ${more?.note ? `<p class="note">${esc(more.note)}</p>` : ''}
</section>
<dialog class="lightbox" data-lightbox aria-label="${t.screenshot}">
  <button class="icon-btn" type="button" data-lb-close aria-label="${t.close}">${ICON.close}</button>
  <button class="icon-btn" type="button" data-lb-prev aria-label="${t.previous}">${ICON.left}</button>
  <img alt="">
  <button class="icon-btn" type="button" data-lb-next aria-label="${t.next}">${ICON.right}</button>
</dialog>`;
  return shell({ from, lang, nav: 'apps', title: app.name, description: more?.description ?? app.tagline[lang], body, langs: SITE_LANGS.map((l) => ({ lang: l, href: appPath(app, l) })) });
}

// Article and index pages that belong to an app.
function articlePage(pg) {
  const app = APPS.find((a) => a.id === pg.app);
  const from = pg.permalink;
  const body = `<header class="page-head"><a class="chip" href="${link(from, pg.home)}">${ICON.left}${appIcon(from, app, 24)}${esc(app.name)}</a></header>
${relink(from, pg.body)}
${pg.note ? `<p class="note">${esc(pg.note)}</p>` : ''}`;
  return shell({ from, lang: pg.lang, app: pg.app, nav: 'apps', title: pg.title, description: pg.description, body, langs: [{ lang: pg.lang, href: pg.permalink }, { lang: pg.altLang, href: pg.altUrl }].sort((a, b) => Object.keys(LANGS).indexOf(a.lang) - Object.keys(LANGS).indexOf(b.lang)) });
}

function supportPage(lang) {
  const t = UI[lang];
  const from = sitePath(lang, '/support/');
  const mail = (r) => `mailto:dev@timonply.com?subject=${encodeURIComponent(r.subject)}&amp;body=${encodeURIComponent(r.body)}`;
  const body = `<header class="page-head">
  <h1>${t.contact}</h1>
  <div class="mailbox">
    <a class="mail" href="mailto:dev@timonply.com">${ICON.mail}dev@timonply.com</a>
    <button class="btn ghost" type="button" data-copy="dev@timonply.com" data-done="${t.copied}">${ICON.copy}<span aria-live="polite">${t.copy}</span></button>
  </div>
</header>
<div class="tiles tiles-wide">
${SUPPORT[lang].map((r) => `<a class="tile"${r.id ? ` id="${r.id}"` : ''} href="${mail(r)}"><span><strong>${r.title}</strong><small>${r.hint}</small></span>${ICON.right}</a>`).join('\n')}
</div>`;
  return shell({ from, lang, nav: 'contact', title: t.contact, body, langs: SITE_LANGS.map((l) => ({ lang: l, href: sitePath(l, '/support/') })) });
}

// ---- write ---------------------------------------------------------------
rmSync(OUT, { recursive: true, force: true });
const write = (path, content) => {
  const file = join(OUT, path.endsWith('/') ? path + 'index.html' : path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
for (const d of docs) write(d.permalink, docPage(d));
for (const lang of SITE_LANGS) {
  write(sitePath(lang), homePage(lang));
  write(sitePath(lang, '/support/'), supportPage(lang));
  for (const app of APPS) write(appPath(app, lang), appPage(app, lang));
}
for (const pg of pages) {
  if (pg.raw) { if (!RELATIVE) write(pg.permalink, pg.body); continue; }
  if (!APPS.some((a) => landing(a, pg.lang) === pg)) write(pg.permalink, articlePage(pg));
}
redirects.push({ source: '/support.html', destination: '/support/' }, { source: '/index.html', destination: '/' });
if (!RELATIVE) {
  // Wunschkiste's store-linked URLs end in .html; serve the page itself there, not a redirect.
  for (const d of docs.filter((x) => x.app === 'wunschkiste')) write(`/wunschkiste/${d.doc}.${d.lang}.html`, docPage(d));
  for (const r of redirects) {
    if (r.source === '/index.html' || existsSync(join(OUT, r.source.endsWith('/') ? r.source + 'index.html' : r.source))) continue;
    // Fallback for hosts without redirect rules.
    write(r.source, `<!DOCTYPE html><meta charset="utf-8"><title>Redirect</title><link rel="canonical" href="${r.destination}"><meta http-equiv="refresh" content="0; url=${r.destination}"><a href="${r.destination}">${r.destination}</a>\n`);
  }
  writeFileSync(join(OUT, 'redirects.json'), JSON.stringify(redirects, null, 2) + '\n');
  for (const f of ['app-ads.txt', 'googleba074b808e0bf51a.html', 'CNAME']) if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(OUT, f));
  writeFileSync(join(OUT, '.nojekyll'), '');
}
cpSync(join(ROOT, 'site', 'assets'), join(OUT, 'assets'), { recursive: true });
for (const app of APPS) if (existsSync(join(ROOT, 'assets', app.id))) cpSync(join(ROOT, 'assets', app.id), join(OUT, 'assets', app.id), { recursive: true });
cpSync(join(ROOT, 'site', 'media'), join(OUT, 'media'), { recursive: true });
cpSync(join(ROOT, 'assets', 'favicon.svg'), join(OUT, 'assets', 'favicon.svg'));
console.log(`built ${docs.length} documents, ${APPS.length} apps, ${redirects.length} redirects -> dist/ (${RELATIVE ? 'relative' : 'absolute'})`);
