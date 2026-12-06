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
import { APPS, DOC_ORDER, UI, HOME, SUPPORT } from '../site/copy.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist');
const RELATIVE = process.argv.includes('--relative');
const APP_DIRS = ['', 'exactake', 'neonroutine', 'kalvenda', 'flatnest', 'wunschkiste'];
const LANG_NAMES = { de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français', ja: '日本語' };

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
const siblings = (d) => docs.filter((x) => x.app === d.app && x.doc === d.doc).sort((a, b) => Object.keys(LANG_NAMES).indexOf(a.lang) - Object.keys(LANG_NAMES).indexOf(b.lang));
const find = (app, doc, lang) => docs.find((x) => x.app === app && x.doc === doc && x.lang === lang);

// ---- shared chrome -----------------------------------------------------
const svg = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  privacy: svg('<path d="M12 3 5 6v5c0 4.5 2.9 8.3 7 10 4.1-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>'),
  terms: svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
  deletion: svg('<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>'),
  accessibility: svg('<circle cx="12" cy="5" r="1.6"/><path d="M5 9h14M12 9v5m0 0-3 6m3-6 3 6"/>'),
  csae: svg('<path d="M12 20s-7-4.3-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.7 12 20 12 20z"/>'),
  help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.300c-.7.4-1 .9-1 1.700M12 17v.01"/>'),
  impressum: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>'),
  chevron: svg('<path d="m9 6 6 6-6 6"/>'),
  back: svg('<path d="m15 6-6 6 6 6"/>'),
  external: svg('<path d="M14 5h5v5M19 5l-8 8M11 6H6v12h12v-5"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
  theme: svg('<circle cx="12" cy="12" r="8"/><path d="M12 4v16a8 8 0 0 0 0-16z" fill="currentColor"/>'),
  list: svg('<path d="M5 7h14M5 12h14M5 17h9"/>'),
};

function shell({ from, lang, title, body, langs, canonical, app = '' }) {
  const t = UI[lang] ?? UI.en;
  const home = lang === 'de' ? '/de/' : '/';
  const support = lang === 'de' ? '/de/support/' : '/support/';
  const imprint = find('', 'impressum', lang) ?? find(app, 'impressum', lang) ?? find('', 'impressum', 'en');
  const sitePrivacy = find('', 'privacy', lang) ?? find('', 'privacy', 'en');
  const L = (to) => link(from, to);
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
<title>${esc(title)} – Timon Polley</title>
${RELATIVE ? '' : `<link rel="canonical" href="https://timonply.com${canonical ?? from}">\n`}<link rel="icon" href="${L('/assets/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${L('/assets/site.css')}">
<script src="${L('/assets/site.js')}"></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <a class="brand" href="${L(home)}">Timon Polley</a>
  <a class="top-link" href="${L(support)}">${t.contact}</a>
  <nav class="seg" aria-label="${t.language}">${langs.map((o) => `<a href="${L(o.href)}" lang="${o.lang}" hreflang="${o.lang}" title="${LANG_NAMES[o.lang]}"${o.lang === lang ? ' aria-current="true"' : ''}>${o.lang.toUpperCase()}</a>`).join('')}</nav>
  <button class="icon-btn" type="button" data-theme-toggle aria-label="${t.theme}">${ICON.theme}</button>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <nav aria-label="${t.footer}">
    <a href="${L(support)}">${t.contact}</a>
    <a href="${L(imprint.permalink)}">${t.imprint}</a>
    <a href="${L(sitePrivacy.permalink)}">${t.sitePrivacy}</a>
  </nav>
</footer>
</body>
</html>
`;
}

// ---- legal document page -------------------------------------------------
function docPage(d) {
  const t = UI[d.lang] ?? UI.en;
  const from = d.permalink;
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
      const id = fixed ? fixed[1] : num ? `s${num[1]}` : slug(text, used);
      used.add(id);
      toc.push({ id, num: num?.[1], label });
      if (open) html += '</section>\n';
      const summary = toc.length === 1 && /kurz gesagt|in short|in brief|en resumen|en bref|要約|概要/i.test(label);
      html += `<section class="sec${summary ? ' sec-summary' : ''}" id="${id}">\n<h2>${num ? `<span class="num">${num[1]}</span>` : ''}${inline(label)}</h2>\n`;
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
  const home = d.lang === 'de' ? '/de/' : '/';
  const labels = (HOME[d.lang] ?? HOME.en).docs;
  const others = DOC_ORDER.map((doc) => find(d.app, doc, d.lang)).filter(Boolean);
  const body = `<div class="progress" data-progress></div>
<article class="doc">
<header class="doc-head">
  ${app ? `<a class="chip" href="${link(from, home + '#' + app.id)}">${ICON.back}<img src="${link(from, `/assets/icons/${app.id}-192.png`)}" alt="" width="24" height="24">${esc(app.name)}</a>` : ''}
  <h1>${inline(h1)}</h1>
  ${meta ? `<p class="meta">${inline(meta)}</p>` : ''}
  ${others.length > 1 ? `<nav class="tabs">${others.map((o) => `<a href="${link(from, o.permalink)}"${o === d ? ' aria-current="page"' : ''}>${ICON[o.doc] ?? ''}${UI[d.lang] && HOME[d.lang] ? labels[o.doc] : esc(o.docType)}</a>`).join('')}</nav>` : ''}
</header>
<div class="doc-grid">
  ${toc.length > 2 ? `<details class="toc" data-toc>
    <summary>${ICON.list}${t.contents}</summary>
    <ol>
${toc.map((s) => `<li><a href="#${s.id}">${s.num ? `<span class="num">${s.num}</span>` : ''}<span>${inline(s.label)}</span></a></li>`).join('\n')}
    </ol>
  </details>` : '<div></div>'}
  <div class="doc-body">
${html}
  </div>
</div>
</article>`;
  return shell({ from, lang: d.lang, app: d.app, title: d.title, body, langs: siblings(d).map((s) => ({ lang: s.lang, href: s.permalink })) });
}

// ---- home ------------------------------------------------------------------
function homePage(lang) {
  const h = HOME[lang];
  const from = lang === 'de' ? '/de/' : '/';
  const body = `<h1 class="page-title">${h.title}</h1>
<div class="apps">
${APPS.map((app) => `<section class="card" id="${app.id}">
  <header>
    <img src="${link(from, `/assets/icons/${app.id}-192.png`)}" alt="" width="64" height="64">
    <div><h2>${esc(app.name)}</h2><p>${app.summary[lang]}</p></div>
  </header>
  <nav aria-label="${esc(app.name)}">
    ${DOC_ORDER.map((doc) => find(app.id, doc, lang) ?? find(app.id, doc, 'en')).filter(Boolean).map((d) => `<a class="row" href="${link(from, d.permalink)}">${ICON[d.doc]}<span>${h.docs[d.doc]}</span>${ICON.chevron}</a>`).join('\n    ')}
  </nav>
  ${app.store ? `<a class="btn" href="${app.store}">App Store${ICON.external}</a>` : ''}
</section>`).join('\n')}
</div>`;
  return shell({ from, lang, title: h.title, body, langs: [{ lang: 'de', href: '/de/' }, { lang: 'en', href: '/' }] });
}

function supportPage(lang) {
  const s = SUPPORT[lang];
  const from = lang === 'de' ? '/de/support/' : '/support/';
  const mail = (r) => `mailto:dev@timonply.com?subject=${encodeURIComponent(r.subject)}&amp;body=${encodeURIComponent(r.body)}`;
  const body = `<h1 class="page-title">${s.title}</h1>
<div class="mailbox">
  <a class="mail" href="mailto:dev@timonply.com">${ICON.mail}dev@timonply.com</a>
  <button class="btn ghost" type="button" data-copy="dev@timonply.com" data-done="${s.copied}">${ICON.copy}<span aria-live="polite">${s.copy}</span></button>
</div>
<div class="reasons">
${s.reasons.map((r) => `<a class="row"${r.id ? ` id="${r.id}"` : ''} href="${mail(r)}"><span><strong>${r.title}</strong><small>${r.hint}</small></span>${ICON.chevron}</a>`).join('\n')}
</div>`;
  return shell({ from, lang, title: s.title, body, langs: [{ lang: 'de', href: '/de/support/' }, { lang: 'en', href: '/support/' }] });
}

// ---- write ---------------------------------------------------------------
rmSync(OUT, { recursive: true, force: true });
const write = (path, content) => {
  const file = join(OUT, path.endsWith('/') ? path + 'index.html' : path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
for (const d of docs) write(d.permalink, docPage(d));
for (const lang of ['en', 'de']) { write(lang === 'de' ? '/de/' : '/', homePage(lang)); write(lang === 'de' ? '/de/support/' : '/support/', supportPage(lang)); }
redirects.push({ source: '/support.html', destination: '/support/' }, { source: '/index.html', destination: '/' });
if (!RELATIVE) {
  for (const r of redirects) {
    if (r.source.endsWith('/') || r.source === '/index.html') continue;
    // Fallback for hosts without redirect rules; the host config uses redirects.json.
    write(r.source, `<!DOCTYPE html><meta charset="utf-8"><title>Redirect</title><link rel="canonical" href="${r.destination}"><meta http-equiv="refresh" content="0; url=${r.destination}"><a href="${r.destination}">${r.destination}</a>\n`);
  }
  writeFileSync(join(OUT, 'redirects.json'), JSON.stringify(redirects, null, 2) + '\n');
  for (const f of ['app-ads.txt', 'googleba074b808e0bf51a.html']) if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(OUT, f));
}
cpSync(join(ROOT, 'site', 'assets'), join(OUT, 'assets'), { recursive: true });
cpSync(join(ROOT, 'assets', 'icons'), join(OUT, 'assets', 'icons'), { recursive: true, filter: (src) => !src.endsWith('.png') || src.endsWith('-192.png') });
cpSync(join(ROOT, 'assets', 'favicon.svg'), join(OUT, 'assets', 'favicon.svg'));
console.log(`built ${docs.length} documents, ${redirects.length} redirects -> dist/ (${RELATIVE ? 'relative' : 'absolute'})`);
