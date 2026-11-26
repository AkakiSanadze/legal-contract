import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { UI_TRANSLATIONS } from '../js/i18n.js';
import { StorageManager } from '../js/storage.js';
import { PATH_ALIASES, LegalTechAPI } from '../js/agent-api.js';
import { DOCUMENT_TEMPLATES } from '../js/templates.js';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('main page and FAQ page have unique IDs and valid module entry points', async () => {
  const indexHtml = await read('index.html');
  const indexIds = [...indexHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const indexDuplicates = indexIds.filter((id, index) => indexIds.indexOf(id) !== index);

  assert.deepEqual(indexDuplicates, []);
  assert.match(indexHtml, /<script\s+type="module"\s+src="js\/app\.js"/);
  assert.doesNotMatch(indexHtml, /js\/bundle\.js/);

  const aboutHtml = await read('about.html');
  const aboutIds = [...aboutHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const aboutDuplicates = aboutIds.filter((id, index) => aboutIds.indexOf(id) !== index);
  assert.deepEqual(aboutDuplicates, []);
});

test('standalone FAQ is module-based and has a restrictive script policy', async () => {
  const html = await read('about.html');
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /<script\s+type="module"\s+src="js\/about\.js"/);
  assert.doesNotMatch(html, /<script\s+type="module">/);
});

test('local JavaScript module imports and HTML module scripts resolve to checked-in files', async () => {
  const jsFiles = await readdir(new URL('../js/', import.meta.url));
  const importRegex = /(?:from\s+|import\s+)["'](\.\.?\/[^"']+)["']/g;
  for (const file of jsFiles.filter(name => name.endsWith('.js'))) {
    const source = await read(`js/${file}`);
    const baseUrl = new URL(`../js/${file}`, import.meta.url);
    for (const match of source.matchAll(importRegex)) {
      const targetUrl = new URL(match[1], baseUrl);
      assert.equal(existsSync(targetUrl), true, `${file} imports missing ${match[1]}`);
    }
  }

  for (const htmlFile of ['index.html', 'about.html']) {
    const html = await read(htmlFile);
    const htmlBase = new URL(`../${htmlFile}`, import.meta.url);
    for (const match of html.matchAll(/<script[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["']/gi)) {
      const src = match[1].split(/[?#]/)[0];
      assert.equal(existsSync(new URL(src, htmlBase)), true, `${htmlFile} module script missing ${match[1]}`);
    }
  }
});

test('every service worker precache entry exists locally and all core assets are precached', async () => {
  const sw = await read('sw.js');
  const assetsBlock = sw.match(/const ASSETS_TO_CACHE = \[([\s\S]*?)\];/);
  assert.ok(assetsBlock, 'service worker cache list is present');

  const cachedEntries = new Set();
  for (const match of assetsBlock[1].matchAll(/["']\.\/([^"']*)["']/g)) {
    const rel = match[1];
    cachedEntries.add(rel);
    if (rel !== '') {
      assert.equal(existsSync(new URL(`../${rel}`, import.meta.url)), true, `missing precache asset ${rel}`);
    }
  }

  const jsFiles = (await readdir(new URL('../js/', import.meta.url))).filter(f => f.endsWith('.js')).map(f => `js/${f}`);
  const cssFiles = (await readdir(new URL('../css/', import.meta.url))).filter(f => f.endsWith('.css')).map(f => `css/${f}`);
  const required = [...jsFiles, ...cssFiles, 'index.html', 'about.html', 'manifest.json', 'schema.json'];
  const missingFromCache = required.filter(rel => !cachedEntries.has(rel));
  assert.deepEqual(missingFromCache, [], `assets missing from sw.js ASSETS_TO_CACHE: ${missingFromCache.join(', ')}`);
});

test('HTML translation keys exist in every interface language', async () => {
  const pages = [await read('index.html'), await read('about.html')];
  const keys = new Set(pages.flatMap(html => [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map(match => match[1])));
  const missing = Object.entries(UI_TRANSLATIONS).flatMap(([language, dictionary]) =>
    [...keys].filter(key => !(key in dictionary)).map(key => `${language}:${key}`)
  );
  assert.deepEqual(missing, []);
});

test('UI_TRANSLATIONS has identical key parity across ka, en, and ru', () => {
  const kaKeys = Object.keys(UI_TRANSLATIONS.ka).sort();
  const enKeys = Object.keys(UI_TRANSLATIONS.en).sort();
  const ruKeys = Object.keys(UI_TRANSLATIONS.ru).sort();
  assert.deepEqual(enKeys, kaKeys, 'en translation keys do not match ka');
  assert.deepEqual(ruKeys, kaKeys, 'ru translation keys do not match ka');
});

test('index.html and about.html have balanced div, section, and main tags', async () => {
  for (const file of ['index.html', 'about.html']) {
    const html = await read(file);
    for (const tag of ['div', 'section', 'main']) {
      const opens = (html.match(new RegExp(`<${tag}(?:\\s|>)`, 'gi')) || []).length;
      const closes = (html.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
      assert.equal(opens, closes, `${file} has unbalanced <${tag}> tags (${opens} open vs ${closes} close)`);
    }
  }
});

test('every index.html [data-path] survives StorageManager.sanitizeData', async () => {
  const html = await read('index.html');
  const paths = [...new Set([...html.matchAll(/data-path=["']([^"']+)["']/g)].map(m => m[1]))];
  const sanitized = StorageManager.sanitizeData({});

  for (const path of paths) {
    const parts = path.split('.');
    let cursor = sanitized;
    for (const part of parts) {
      assert.ok(cursor && Object.hasOwn(cursor, part), `sanitizeData missing index.html data-path: ${path}`);
      cursor = cursor[part];
    }
  }
});

function createSanitizedSample() {
  return StorageManager.sanitizeData({
    tenants: [{ name: 'T', id: '01001011122', address: 'A', phone: 'P', email: 'e@e.ge', signature: '' }],
    occupants: [{ name: 'O', id: '01001011122', rel: 'Spouse' }],
    inventory: [{ description: 'Table', quantity: '1', serial: 'S1', condition: 'good', note: '' }],
    vehicle_equipment: [{ item: 'Jack', name: 'Jack', quantity: '1', status: 'არის', condition: 'good', note: '' }],
    installments: [{ num: '1', date: '2026-06-01', total: '100', principal: '100', interest: '0', remaining: '0', note: '' }],
    employment_equipment: [{ name: 'Laptop', serial_no: 'SN1', condition: 'good', note: '' }],
    handover: { defects: [{ description: 'Scratch' }] }
  });
}

function hasSanitizedPath(sanitized, path) {
  const parts = path.split('.');
  let cursor = sanitized;
  for (const part of parts) {
    if (Array.isArray(cursor)) cursor = cursor[0];
    if (!cursor || typeof cursor !== 'object' || !Object.hasOwn(cursor, part)) return false;
    cursor = cursor[part];
  }
  return true;
}

test('all schema.json leaf paths pass StorageManager.sanitizeData or PATH_ALIASES', async () => {
  const schema = JSON.parse(await read('schema.json'));
  const sanitized = createSanitizedSample();

  function collectLeafPaths(propObj, prefix = '') {
    const out = [];
    for (const [key, def] of Object.entries(propObj || {})) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (def?.type === 'object' && def.properties) {
        out.push(...collectLeafPaths(def.properties, path));
      } else if (def?.type === 'array') {
        out.push(path);
        if (def.items?.properties) {
          out.push(...collectLeafPaths(def.items.properties, path));
        }
      } else {
        out.push(path);
      }
    }
    return out;
  }

  const leaves = collectLeafPaths(schema.properties);
  const invalid = leaves.filter(path => path !== 'docType' && !hasSanitizedPath(sanitized, path) && !Object.hasOwn(PATH_ALIASES, path));
  assert.deepEqual(invalid, [], `schema.json leaf paths not in sanitizeData/PATH_ALIASES: ${invalid.join(', ')}`);
});

test('all PATH_ALIASES entries resolve to valid sanitized model paths', () => {
  const sanitized = createSanitizedSample();
  const api = Object.create(LegalTechAPI.prototype);
  const invalidTargets = [];
  for (const [alias, target] of Object.entries(PATH_ALIASES)) {
    const candidates = [alias, target, ...api.getRelatedPaths(alias)];
    if (!candidates.some(c => hasSanitizedPath(sanitized, c))) {
      invalidTargets.push(`${alias} -> ${target}`);
    }
    if (!hasSanitizedPath(sanitized, alias)) {
      const targetResolves = hasSanitizedPath(sanitized, target) || api.getRelatedPaths(alias).some(c => hasSanitizedPath(sanitized, c));
      if (!targetResolves) {
        invalidTargets.push(`${alias} -> ${target}`);
      }
    }
  }
  assert.deepEqual(invalidTargets, [], `PATH_ALIASES targets missing in sanitizeData: ${invalidTargets.join(', ')}`);
});

test('JS dict references exist in ka, en, and ru UI_TRANSLATIONS', async () => {
  const jsFiles = (await readdir(new URL('../js/', import.meta.url))).filter(name => name.endsWith('.js'));
  const missingKeys = [];
  for (const file of jsFiles) {
    const src = await read(`js/${file}`);
    for (const match of src.matchAll(/\bdict\[['"]([a-zA-Z0-9_.-]+)['"]\]/g)) {
      const key = match[1];
      for (const lang of ['ka', 'en', 'ru']) {
        if (!Object.hasOwn(UI_TRANSLATIONS[lang], key)) {
          missingKeys.push(`${file}:${lang}:${key}`);
        }
      }
    }
  }
  assert.deepEqual(missingKeys, []);
});

test('templates have no Georgian character leakage in en or ru', () => {
  const geoRegex = /[\u10A0-\u10FF]/;
  for (const [docType, langs] of Object.entries(DOCUMENT_TEMPLATES)) {
    for (const lang of ['en', 'ru']) {
      assert.equal(geoRegex.test(JSON.stringify(langs[lang])), false, `Georgian character leaked into ${docType}.${lang} template`);
    }
  }
});

test('no legacy marketing.html or templates/ references remain in active files', async () => {
  const jsFiles = (await readdir(new URL('../js/', import.meta.url))).filter(name => name.endsWith('.js'));
  const files = ['index.html', 'about.html', 'sw.js', 'README.md', ...jsFiles.map(file => `js/${file}`)];
  for (const file of files) {
    const content = await read(file);
    assert.equal(content.includes('marketing.html'), false, `${file} still references marketing.html`);
    assert.equal(content.includes('templates/'), false, `${file} still references templates/`);
  }
});

test('Phase 2 CSP, inline-style removal, manifest id, and preview.css print order', async () => {
  for (const file of ['index.html', 'about.html', 'js/preview.js', 'js/form.js', 'js/app.js']) {
    const src = await read(file);
    assert.equal(/\bstyle\s*=\s*["']/i.test(src), false, `${file} must not contain inline style="..." attributes`);
  }

  for (const htmlFile of ['index.html', 'about.html']) {
    const html = await read(htmlFile);
    const cspMatch = html.match(/http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"/i);
    assert.ok(cspMatch, `${htmlFile} must declare Content-Security-Policy`);
    const styleSrc = cspMatch[1].match(/style-src\s+([^;]+)/i);
    assert.ok(styleSrc, `${htmlFile} CSP must declare style-src`);
    assert.equal(styleSrc[1].includes("'unsafe-inline'"), false, `${htmlFile} CSP style-src must not allow 'unsafe-inline'`);
  }

  const manifest = JSON.parse(await read('manifest.json'));
  assert.equal(manifest.id, './index.html');

  const previewCss = await read('css/preview.css');
  const previewCssNoComments = previewCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const screenRuleIdx = previewCssNoComments.search(/^\.a4-bilingual-page\b/m);
  const printRuleIdx = previewCssNoComments.search(/^\s*@media\s+print\b/m);
  assert.ok(screenRuleIdx !== -1 && printRuleIdx !== -1, 'css/preview.css must define .a4-bilingual-page and @media print');
  assert.ok(screenRuleIdx < printRuleIdx, '.a4-bilingual-page screen rule must appear before @media print');
});

test('Phase 2 HTML accessibility, FAQ Q20-Q21 parity, button SVG preservation, and target=_blank security', async () => {
  const indexHtml = await read('index.html');
  const aboutHtml = await read('about.html');

  // FAQ Q20 & Q21 in index.html #about-faq-modal and about.html (21 FAQs each)
  const indexModalStart = indexHtml.indexOf('id="about-faq-modal"');
  assert.ok(indexModalStart !== -1, 'index.html must contain #about-faq-modal');
  const indexModalSlice = indexHtml.slice(indexModalStart);
  const indexFaqCount = (indexModalSlice.match(/class=["'][^"']*\bfaq-accordion-item\b[^"']*["']/g) || []).length;
  const aboutFaqCount = (aboutHtml.match(/class=["'][^"']*\bfaq-accordion-item\b[^"']*["']/g) || []).length;
  assert.equal(indexFaqCount, 21, 'index.html #about-faq-modal must contain 21 FAQ items');
  assert.equal(aboutFaqCount, 21, 'about.html must contain 21 FAQ items');
  assert.match(indexModalSlice, /data-i18n=["']faq\.q20_title["']/);
  assert.match(indexModalSlice, /data-i18n=["']faq\.q21_title["']/);

  // No <button ... data-i18n="..."> wrapping <svg> in index.html
  for (const match of indexHtml.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    if (/\bdata-i18n=/.test(match[1])) {
      assert.equal(/<svg\b/i.test(match[2]), false, `<button data-i18n> must not wrap <svg>: ${match[0].slice(0, 120)}`);
    }
  }

  // rel="noopener noreferrer" on all target="_blank" links
  for (const [name, html] of [['index.html', indexHtml], ['about.html', aboutHtml]]) {
    for (const match of html.matchAll(/<a\b[^>]*>/gi)) {
      if (/\btarget=["']_blank["']/i.test(match[0])) {
        const rel = match[0].match(/\brel=["']([^"']+)["']/i)?.[1] || '';
        const tokens = rel.toLowerCase().split(/\s+/);
        assert.ok(tokens.includes('noopener') && tokens.includes('noreferrer'), `${name} target="_blank" link missing rel="noopener noreferrer": ${match[0]}`);
      }
    }
  }

  // Every non-wrapping <label> in index.html has a `for` attribute pointing to an existing unique id
  const idCounts = new Map();
  for (const m of indexHtml.matchAll(/\bid=["']([^"']+)["']/g)) {
    idCounts.set(m[1], (idCounts.get(m[1]) || 0) + 1);
  }
  for (const m of indexHtml.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
    if (/<(?:input|select|textarea)\b/i.test(m[2])) continue;
    const forAttr = m[1].match(/\bfor=["']([^"']+)["']/i);
    assert.ok(forAttr, `Non-wrapping <label> missing for attribute: ${m[0]}`);
    assert.equal(idCounts.get(forAttr[1]), 1, `<label for="${forAttr[1]}"> must reference an existing unique id`);
  }

  // Accordion/FAQ headers are <button> or have role="button", and have aria-expanded + aria-controls
  for (const [name, html] of [['index.html', indexHtml], ['about.html', aboutHtml]]) {
    const headerTags = [...html.matchAll(/<([a-z0-9]+)\b([^>]*\bclass=["'][^"']*\b(?:accordion-header|faq-accordion-header)\b[^"']*["'][^>]*)>/gi)];
    assert.ok(headerTags.length > 0, `${name} must have accordion headers`);
    for (const [, tag, attrs] of headerTags) {
      const isButtonOrRole = tag.toLowerCase() === 'button' || /\brole=["']button["']/i.test(attrs);
      assert.equal(isButtonOrRole, true, `${name} accordion header must be <button> or role="button": <${tag} ${attrs}>`);
      assert.match(attrs, /\baria-expanded=["'](?:true|false)["']/i, `${name} accordion header missing aria-expanded`);
      assert.match(attrs, /\baria-controls=["'][^"']+["']/i, `${name} accordion header missing aria-controls`);
    }
  }

  // Dialogs have role="dialog" and aria-modal="true"
  for (const dialogId of ['signature-modal', 'about-faq-modal', 'mobile-menu-drawer']) {
    const m = indexHtml.match(new RegExp(`<div\\b[^>]*\\bid=["']${dialogId}["'][^>]*>`, 'i'));
    assert.ok(m, `#${dialogId} must exist in index.html`);
    assert.match(m[0], /\brole=["']dialog["']/i, `#${dialogId} missing role="dialog"`);
    assert.match(m[0], /\baria-modal=["']true["']/i, `#${dialogId} missing aria-modal="true"`);
  }
});
