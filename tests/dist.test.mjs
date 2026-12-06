// Checks the built site in dist/ (run `node tools/build_site.mjs` first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const served = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  const file = join(DIST, clean);
  if (clean.endsWith('/')) return existsSync(join(file, 'index.html'));
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const redirects = JSON.parse(readFileSync(join(DIST, 'redirects.json'), 'utf8'));

test('fixed URLs the apps and stores link to are served', () => {
  for (const path of [
    '/', '/de/', '/support/', '/de/support/', '/app-ads.txt', '/CNAME', '/.nojekyll', '/googleba074b808e0bf51a.html',
    '/exactake/privacy.de/', '/exactake/privacy.en/', '/exactake/terms.de/', '/exactake/terms.en/', '/exactake/deletion.en/',
    '/exactake/de/', '/exactake/en/', '/exactake/naehrstoffe/', '/exactake/nutrients/', '/exactake/sitemap.xml',
    '/kalvenda/privacy.en/', '/neonroutine/privacy.en/', '/wunschkiste/privacy.de.html', '/wunschkiste/terms.en.html',
  ]) assert.ok(served(path), path);
  assert.match(readFileSync(join(DIST, 'exactake/privacy.de/index.html'), 'utf8'), /id="health-connect"/);
  assert.match(readFileSync(join(DIST, 'support/index.html'), 'utf8'), /id="privacy-requests"[\s\S]*id="safety-reports"[\s\S]*id="accessibility-feedback"/);
});

test('every redirect has a page at its source and a served destination', () => {
  assert.ok(redirects.length >= 200);
  for (const r of redirects) {
    assert.ok(served(r.source), `source ${r.source}`);
    assert.ok(served(r.destination), `destination ${r.destination}`);
  }
});

test('internal links and files resolve; nothing loads from another host', () => {
  const missing = new Set();
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!served(url)) missing.add(url);
    assert.doesNotMatch(html, /<(?:script|img|link rel="stylesheet")[^>]+(?:src|href)="https?:/, file);
  }
  assert.deepEqual([...missing], []);
});

test('the browser stores nothing but the theme', () => {
  const js = readFileSync(join(DIST, 'assets/site.js'), 'utf8');
  assert.deepEqual([...new Set([...js.matchAll(/store\.(?:get|set)\('([^']+)'/g)].map((m) => m[1]))], ['theme']);
  assert.doesNotMatch(js, /document\.cookie|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|sendBeacon/);
});
