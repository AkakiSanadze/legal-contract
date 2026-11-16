import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { dirname, resolve } from 'node:path';
import { UI_TRANSLATIONS } from '../js/i18n.js';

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
  const jsFiles = await (await import('node:fs/promises')).readdir(new URL('../js/', import.meta.url));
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
