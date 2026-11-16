import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { dirname, resolve } from 'node:path';
import { UI_TRANSLATIONS } from '../js/i18n.js';
import { StorageManager, getStarterModelForDocType } from '../js/storage.js';
import { PATH_ALIASES } from '../js/agent-api.js';
import { DOCUMENT_TEMPLATES } from '../js/templates.js';
import { DocumentPreview } from '../js/preview.js';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('main page has unique IDs and loads the module entry point', async () => {
  const html = await read('index.html');
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

  assert.deepEqual(duplicates, []);
  assert.match(html, /<script\s+type="module"\s+src="js\/app\.js"/);
  assert.doesNotMatch(html, /js\/bundle\.js/);
});

test('standalone FAQ is module-based and has a restrictive script policy', async () => {
  const html = await read('about.html');
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /<script\s+type="module"\s+src="js\/about\.js"/);
  assert.doesNotMatch(html, /<script\s+type="module">/);
});

test('local JavaScript module imports resolve to checked-in files', async () => {
  const jsFiles = await readdir(new URL('../js/', import.meta.url));
  for (const file of jsFiles.filter(name => name.endsWith('.js'))) {
    const source = await read(`js/${file}`);
    for (const match of source.matchAll(/\bfrom\s+["'](\.\/[^"']+)["']/g)) {
      const imported = resolve(dirname(new URL(`../js/${file}`, import.meta.url).pathname), match[1]);
      assert.equal(existsSync(imported), true, `${file} imports missing ${match[1]}`);
    }
  }
});

test('every service worker precache entry exists locally', async () => {
  const sw = await read('sw.js');
  const assetsBlock = sw.match(/const ASSETS_TO_CACHE = \[([\s\S]*?)\];/);
  assert.ok(assetsBlock, 'service worker cache list is present');
  for (const match of assetsBlock[1].matchAll(/["']\.\/([^"']+)["']/g)) {
    assert.equal(existsSync(new URL(`../${match[1]}`, import.meta.url)), true, `missing precache asset ${match[1]}`);
  }
});

test('HTML translation keys exist in every interface language', async () => {
  const pages = [await read('index.html'), await read('about.html')];
  const keys = new Set(pages.flatMap(html => [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map(match => match[1])));
  const missing = Object.entries(UI_TRANSLATIONS).flatMap(([language, dictionary]) =>
    [...keys].filter(key => !(key in dictionary)).map(key => `${language}:${key}`)
  );
  assert.deepEqual(missing, []);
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

test('all schema.json leaf paths pass StorageManager.sanitizeData or PATH_ALIASES', async () => {
  const schema = JSON.parse(await read('schema.json'));
  const sampleInput = {
    tenants: [{ name: 'T', id: '01001011122', address: 'A', phone: 'P', email: 'e@e.ge', signature: '' }],
    occupants: [{ name: 'O', id: '01001011122', rel: 'Spouse' }],
    inventory: [{ description: 'Table', quantity: '1', serial: 'S1', condition: 'good', note: '' }],
    vehicle_equipment: [{ item: 'Jack', name: 'Jack', quantity: '1', status: 'არის', condition: 'good', note: '' }],
    installments: [{ num: '1', date: '2026-06-01', total: '100', principal: '100', interest: '0', remaining: '0', note: '' }],
    employment_equipment: [{ name: 'Laptop', serial_no: 'SN1', condition: 'good', note: '' }]
  };
  const sanitized = StorageManager.sanitizeData(sampleInput);

  const hasSanitizedPath = (path) => {
    const parts = path.split('.');
    let cursor = sanitized;
    for (const part of parts) {
      if (Array.isArray(cursor)) cursor = cursor[0];
      if (!cursor || typeof cursor !== 'object' || !Object.hasOwn(cursor, part)) return false;
      cursor = cursor[part];
    }
    return true;
  };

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
  const invalid = leaves.filter(path => path !== 'docType' && !hasSanitizedPath(path) && !Object.hasOwn(PATH_ALIASES, path));
  assert.deepEqual(invalid, [], `schema.json leaf paths not in sanitizeData/PATH_ALIASES: ${invalid.join(', ')}`);
});

test('JS dict references exist in ka/en/ru, templates have no ka leakage in en/ru, and previews resolve all tokens', async () => {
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

  const geoRegex = /[\u10A0-\u10FF]/;
  for (const [docType, langs] of Object.entries(DOCUMENT_TEMPLATES)) {
    for (const lang of ['en', 'ru']) {
      assert.equal(geoRegex.test(JSON.stringify(langs[lang])), false, `Georgian character leaked into ${docType}.${lang} template`);
    }
  }

  const prevState = {
    document: globalThis.document,
    window: globalThis.window,
    requestAnimationFrame: globalThis.requestAnimationFrame
  };
  const container = { innerHTML: '', style: {}, querySelectorAll: () => [], appendChild() {} };
  globalThis.requestAnimationFrame = () => {};
  globalThis.document = {
    addEventListener() {},
    body: { classList: { toggle() {}, remove() {} } },
    getElementById: (id) => (id === 'contract-preview-container' ? container : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, classList: { add() {} } })
  };
  globalThis.window = { location: { origin: 'http://localhost' }, innerWidth: 1400, addEventListener() {} };

  try {
    const preview = new DocumentPreview();
    for (const docType of ['residential_lease', 'commercial_lease', 'vehicle_sale', 'employment_contract', 'real_estate_sale']) {
      for (const lang of ['ka', 'en', 'ru', 'ka_en', 'ka_ru']) {
        const data = getStarterModelForDocType(docType);
        data.meta.previewLanguage = lang;
        preview.update(data);
        const unresolved = [...new Set([...container.innerHTML.matchAll(/\{\{[a-zA-Z0-9_.:]+\}\}/g)].map(m => m[0]))];
        assert.deepEqual(unresolved, [], `Unresolved placeholders in ${docType} (${lang})`);
      }
    }
  } finally {
    if (prevState.document === undefined) delete globalThis.document;
    else globalThis.document = prevState.document;
    if (prevState.window === undefined) delete globalThis.window;
    else globalThis.window = prevState.window;
    if (prevState.requestAnimationFrame === undefined) delete globalThis.requestAnimationFrame;
    else globalThis.requestAnimationFrame = prevState.requestAnimationFrame;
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
