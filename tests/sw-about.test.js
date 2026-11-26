import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import { installDomEnv } from './helpers/dom-mock.js';

function createServiceWorkerContext() {
  const listeners = new Map();
  const cacheStores = new Map();

  const makeCache = (name) => {
    if (!cacheStores.has(name)) cacheStores.set(name, new Map());
    const store = cacheStores.get(name);
    return {
      addAll: async (assets) => {
        for (const a of assets) {
          store.set(new URL(a, 'https://legaltech.example/').toString(), { url: a, status: 200 });
        }
      },
      put: async (req, res) => {
        const key = typeof req === 'string' ? req : req.url;
        store.set(key, res);
      },
      match: async (req, opts) => {
        const key = typeof req === 'string' ? req : req.url;
        if (store.has(key)) return store.get(key);
        if (opts?.ignoreSearch) {
          const clean = key.split('?')[0];
          for (const [k, v] of store.entries()) {
            if (k.split('?')[0] === clean) return v;
          }
        }
        return undefined;
      }
    };
  };

  const cachesMock = {
    open: async (name) => makeCache(name),
    keys: async () => [...cacheStores.keys()],
    delete: async (name) => cacheStores.delete(name),
    match: async (req, opts) => {
      for (const name of cacheStores.keys()) {
        const hit = await makeCache(name).match(req, opts);
        if (hit) return hit;
      }
      return undefined;
    }
  };

  const makeResp = (status = 200, headersMap = {}) => {
    const lower = Object.fromEntries(Object.entries(headersMap).map(([k, v]) => [k.toLowerCase(), v]));
    return {
      status,
      headers: { get: (k) => lower[k.toLowerCase()] ?? null },
      clone() { return makeResp(status, headersMap); }
    };
  };

  class MockResponse {
    static error() { return { status: 0, type: 'error' }; }
  }

  let fetchHandler = async () => makeResp(200);
  const selfMock = {
    location: { origin: 'https://legaltech.example' },
    skipWaiting: () => {},
    clients: { claim: async () => {} },
    addEventListener: (type, fn) => listeners.set(type, fn)
  };

  const ctx = vm.createContext({
    self: selfMock,
    caches: cachesMock,
    URL,
    Response: MockResponse,
    fetch: (req) => fetchHandler(req)
  });

  return {
    ctx,
    listeners,
    cacheStores,
    makeResp,
    setFetch: (fn) => { fetchHandler = fn; }
  };
}

test('sw.js install, activate, and fetch handlers enforce cache rules cleanly', async () => {
  const swSource = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const cacheNameMatch = swSource.match(/const CACHE_NAME\s*=\s*["']([^"']+)["']/);
  assert.ok(cacheNameMatch, 'sw.js declares CACHE_NAME');
  const cacheName = cacheNameMatch[1];

  const sw = createServiceWorkerContext();
  vm.runInContext(swSource, sw.ctx);

  // Install precaches assets including css/utilities.css
  let installPromise;
  sw.listeners.get('install')({ waitUntil: (p) => { installPromise = p; } });
  await installPromise;
  assert.equal(sw.cacheStores.has(cacheName), true);
  const activeCache = sw.cacheStores.get(cacheName);
  assert.equal(activeCache.has('https://legaltech.example/css/utilities.css'), true);

  // Activate deletes old legal-contract-cache-* but keeps current CACHE_NAME & unrelated caches
  const staleCacheName = 'legal-contract-cache-v0-stale';
  sw.cacheStores.set(staleCacheName, new Map());
  sw.cacheStores.set('other-app-cache', new Map());
  let activatePromise;
  sw.listeners.get('activate')({ waitUntil: (p) => { activatePromise = p; } });
  await activatePromise;
  assert.equal(sw.cacheStores.has(staleCacheName), false);
  assert.equal(sw.cacheStores.has(cacheName), true);
  assert.equal(sw.cacheStores.has('other-app-cache'), true);

  const runFetch = async (request) => {
    let respPromise;
    sw.listeners.get('fetch')({
      request,
      respondWith: (p) => { respPromise = p; }
    });
    return respPromise;
  };

  // Never caches ?data=... on navigate/script
  sw.setFetch(async () => sw.makeResp(200));
  await runFetch({ method: 'GET', url: 'https://legaltech.example/index.html?data=secret', mode: 'navigate', destination: 'document' });
  assert.equal(activeCache.has('https://legaltech.example/index.html?data=secret'), false);

  // Never caches Cache-Control: no-store
  sw.setFetch(async () => sw.makeResp(200, { 'Cache-Control': 'no-store' }));
  await runFetch({ method: 'GET', url: 'https://legaltech.example/js/no-store-test.js', mode: 'cors', destination: 'script' });
  assert.equal(activeCache.has('https://legaltech.example/js/no-store-test.js'), false);

  // Caches Google Fonts static asset external origin, rejects arbitrary external origin
  sw.setFetch(async () => sw.makeResp(200));
  await runFetch({ method: 'GET', url: 'https://fonts.gstatic.com/s/noto/v1.woff2', mode: 'cors', destination: 'font' });
  assert.equal(activeCache.has('https://fonts.gstatic.com/s/noto/v1.woff2'), true);

  await runFetch({ method: 'GET', url: 'https://evil.example/tracker.png', mode: 'no-cors', destination: 'image' });
  assert.equal(activeCache.has('https://evil.example/tracker.png'), false);
});

test('js/about.js manages theme, language, FAQ accordion, search, and category chip filtering', async () => {
  const env = installDomEnv();
  try {
    env.localStorage.setItem('legal_contract_theme', 'invalid_theme');
    env.localStorage.setItem('legal_contract_ui_lang', 'xx');

    const metaScheme = env.createElement('meta', { name: 'color-scheme', content: 'light dark' });
    env.document.head.appendChild(metaScheme);

    const themeSelect = env.registerElement(env.createElement('select', { id: 'standalone-theme-select' }));
    const langSelect = env.registerElement(env.createElement('select', { id: 'standalone-lang-select' }));
    const searchInput = env.registerElement(env.createElement('input', { id: 'standalone-faq-search' }));
    const emptyState = env.registerElement(env.createElement('div', { id: 'standalone-faq-empty' }));
    const titleEl = env.registerElement(env.createElement('h1', { 'data-i18n': 'about.hero_title' }));

    const chipAll = env.registerElement(env.createElement('button', { class: 'faq-chip active', 'data-faq-filter': 'all' }));
    const chipPrivacy = env.registerElement(env.createElement('button', { class: 'faq-chip', 'data-faq-filter': 'privacy' }));

    const acc = env.registerElement(env.createElement('div', { id: 'standalone-faq-accordion' }));
    const item1 = env.createElement('div', { class: 'faq-accordion-item', 'data-faq-category': 'privacy' });
    const hdr1 = env.createElement('button', { class: 'faq-accordion-header' });
    hdr1.textContent = 'Privacy and localStorage';
    item1.textContent = 'Privacy and localStorage';
    item1.appendChild(hdr1);
    acc.appendChild(item1);

    const item2 = env.createElement('div', { class: 'faq-accordion-item', 'data-faq-category': 'legal' });
    const hdr2 = env.createElement('button', { class: 'faq-accordion-header' });
    hdr2.textContent = 'Georgian Civil Code';
    item2.textContent = 'Georgian Civil Code';
    item2.appendChild(hdr2);
    acc.appendChild(item2);

    await import(`../js/about.js?test=${Date.now()}`);

    // Invalid stored values fall back cleanly
    assert.equal(themeSelect.value, 'system');
    assert.equal(langSelect.value, 'ka');
    assert.equal(env.document.documentElement.lang, 'ka');

    // Theme change updates attribute + meta + storage
    themeSelect.value = 'dark';
    themeSelect.dispatchEvent({ type: 'change' });
    assert.equal(env.document.documentElement.getAttribute('data-theme'), 'dark');
    assert.equal(metaScheme.getAttribute('content'), 'dark');
    assert.equal(env.localStorage.getItem('legal_contract_theme'), 'dark');

    // Language change updates documentElement.lang & translated elements
    langSelect.value = 'en';
    langSelect.dispatchEvent({ type: 'change' });
    assert.equal(env.document.documentElement.lang, 'en');
    assert.ok(titleEl.textContent.length > 0);

    // Accordion toggle
    hdr1.click();
    assert.equal(item1.classList.contains('open'), true);
    hdr1.click();
    assert.equal(item1.classList.contains('open'), false);

    // Category filter
    chipPrivacy.click();
    assert.equal(item1.classList.contains('faq-search-hidden'), false);
    assert.equal(item2.classList.contains('faq-search-hidden'), true);
    assert.equal(emptyState.classList.contains('visible'), false);

    // Search query with no match shows empty state
    chipAll.click();
    searchInput.value = 'xyznonexistent';
    searchInput.dispatchEvent({ type: 'input' });
    assert.equal(emptyState.classList.contains('visible'), true);
  } finally {
    env.restore();
  }
});
