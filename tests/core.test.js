import assert from 'node:assert/strict';
import test from 'node:test';

import { DRAFTS_KEY, DraftsManager, StorageManager, STORAGE_KEY, deepMerge } from '../js/storage.js';
import { LegalTechAPI } from '../js/agent-api.js';
import { escapeHTML, safeImageDataUrl } from '../js/security.js';

test('deepMerge ignores prototype mutation keys', () => {
  const payload = JSON.parse('{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"meta":{"uiLanguage":"en"}}');
  const merged = deepMerge({ meta: { uiLanguage: 'ka' } }, payload);

  assert.equal(merged.meta.uiLanguage, 'en');
  assert.equal({}.polluted, undefined);
  assert.equal(Object.hasOwn(merged, '__proto__'), false);
});

test('backup sanitization drops unknown fields and normalizes metadata', () => {
  const payload = JSON.parse('{"meta":{"docType":"not-a-contract","uiLanguage":"xx"},"unknown":"drop","landlord":{"name":"  Example  "},"__proto__":{"polluted":true}}');
  const clean = StorageManager.sanitizeData(payload);

  assert.equal(clean.meta.docType, 'residential_lease');
  assert.equal(clean.meta.uiLanguage, 'ka');
  assert.equal(clean.landlord.name, 'Example');
  clean.handover.photos = ['data:image/svg+xml;base64,PHN2Zz4=', 'data:image/png;base64,QUJD'];
  const photos = StorageManager.sanitizeData(clean).handover.photos;
  assert.deepEqual(photos, ['data:image/png;base64,QUJD']);
  assert.equal(Object.hasOwn(clean, 'unknown'), false);
  assert.equal({}.polluted, undefined);
});

test('HTML escaping treats input as text and image URLs allow raster data only', () => {
  assert.equal(escapeHTML('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
  assert.equal(safeImageDataUrl('data:image/png;base64,QUJD'), 'data:image/png;base64,QUJD');
  assert.equal(safeImageDataUrl('data:image/svg+xml;base64,PHN2Zz4='), '');
  assert.equal(safeImageDataUrl('https://attacker.example/image.png'), '');
});

test('postMessage bridge requires parent/opener source and a trusted origin', () => {
  const oldWindow = globalThis.window;
  const oldDocument = globalThis.document;
  const parent = {};
  globalThis.window = { location: { origin: 'https://app.example' }, parent, opener: null };
  globalThis.document = { querySelector: () => ({ content: 'https://agent.example' }) };
  const api = Object.create(LegalTechAPI.prototype);

  try {
    assert.equal(api.isTrustedMessage({ source: parent, origin: 'https://app.example' }), true);
    assert.equal(api.isTrustedMessage({ source: parent, origin: 'https://agent.example' }), true);
    assert.equal(api.isTrustedMessage({ source: parent, origin: 'https://attacker.example' }), false);
    assert.equal(api.isTrustedMessage({ source: {}, origin: 'https://app.example' }), false);
  } finally {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
    if (oldDocument === undefined) delete globalThis.document;
    else globalThis.document = oldDocument;
  }
});

test('postMessage bridge is disabled for opaque file origins', () => {
  const oldWindow = globalThis.window;
  const oldDocument = globalThis.document;
  const parent = {};
  globalThis.window = { location: { origin: 'null' }, parent, opener: null };
  globalThis.document = { querySelector: () => ({ content: 'https://agent.example' }) };
  const api = Object.create(LegalTechAPI.prototype);

  try {
    assert.equal(api.isTrustedMessage({ source: parent, origin: 'null' }), false);
  } finally {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
    if (oldDocument === undefined) delete globalThis.document;
    else globalThis.document = oldDocument;
  }
});

test('Agent API refuses prototype-polluting field paths', () => {
  const api = Object.create(LegalTechAPI.prototype);
  const target = {};
  assert.throws(() => api.setDeepValue(target, '__proto__.polluted', true), /Invalid field path/);
  assert.equal({}.polluted, undefined);
});

function withAppStorage(run) {
  const previousLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const previous = {
    window: globalThis.window,
    document: globalThis.document
  };
  const values = new Map();
  globalThis.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
  globalThis.document = {
    getElementById: () => null,
    querySelectorAll: () => []
  };
  globalThis.window = {
    app: {
      state: StorageManager.sanitizeData({}),
      formController: { updateAllFieldsFromState() {}, updateDocTypeVisibility() {}, updateFormProgress() {} },
      preview: { update() {} },
      updateDocTypeUI() {},
      renderSignatureBoxes() {},
      applyTranslations() {}
    }
  };
  try {
    run(globalThis.window.app, values);
  } finally {
    for (const key of Object.keys(previous)) {
      if (previous[key] === undefined) delete globalThis[key];
      else globalThis[key] = previous[key];
    }
    if (previousLocalStorage) Object.defineProperty(globalThis, 'localStorage', previousLocalStorage);
    else delete globalThis.localStorage;
  }
}

test('Agent API setState persists the sanitized document', () => {
  withAppStorage((app, values) => {
    const api = Object.assign(Object.create(LegalTechAPI.prototype), { eventListeners: new Map() });
    api.setState({ landlord: { name: 'Saved through agent' }, untrusted: 'discarded' });

    const persisted = JSON.parse(values.get(STORAGE_KEY));
    assert.equal(persisted.landlord.name, 'Saved through agent');
    assert.equal(Object.hasOwn(persisted, 'untrusted'), false);
    assert.equal(app.state.landlord.name, 'Saved through agent');
  });
});

test('Agent API setField persists valid fields and rejects unknown paths', () => {
  withAppStorage((app, values) => {
    const api = Object.assign(Object.create(LegalTechAPI.prototype), { eventListeners: new Map() });
    api.setField('landlord.name', 'Saved field');
    assert.equal(JSON.parse(values.get(STORAGE_KEY)).landlord.name, 'Saved field');
    assert.throws(() => api.setField('__proto__.polluted', true), /Unknown field path/);
    assert.throws(() => api.setField('not.a.field', 'ignored'), /Unknown field path/);
    assert.equal({}.polluted, undefined);
  });
});

test('stored state is normalized before it reaches the UI', () => {
  withAppStorage((_app, values) => {
    values.set(STORAGE_KEY, JSON.stringify({ meta: { docType: 'invalid', uiLanguage: 'xx' }, landlord: { name: 'Saved value' }, extra: true }));
    const loaded = StorageManager.loadData();
    assert.equal(loaded.meta.docType, 'residential_lease');
    assert.equal(loaded.meta.uiLanguage, 'ka');
    assert.equal(loaded.landlord.name, 'Saved value');
    assert.equal(Object.hasOwn(loaded, 'extra'), false);
  });
});

test('storage denial does not crash initialization or draft controls', () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const previousError = console.error;
  const previousWarn = console.warn;
  console.error = () => {};
  console.warn = () => {};
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() { throw new Error('Storage blocked'); }
  });
  try {
    assert.ok(StorageManager.loadData().meta);
    assert.equal(StorageManager.saveData({}), false);
    assert.deepEqual(DraftsManager.listDrafts(), []);
    assert.equal(DraftsManager.getActiveDraftId(), 'draft_residential_default');
    assert.equal(DraftsManager.setActiveDraftId('draft_test'), false);
  } finally {
    console.error = previousError;
    console.warn = previousWarn;
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  }
});

test('corrupt saved draft entries are discarded or normalized', () => {
  withAppStorage((_app, values) => {
    values.set(DRAFTS_KEY, JSON.stringify([
      null,
      { id: 42, name: '', docType: 'unknown', data: { meta: { docType: 'vehicle_sale' }, seller: { name: 'Vehicle seller' } } }
    ]));
    const drafts = DraftsManager.listDrafts();
    assert.equal(drafts.length, 2); // the saved draft plus the missing real-estate starter draft
    assert.equal(drafts[0].id, 'draft_recovered_0');
    assert.equal(drafts[0].name, 'Recovered draft 1');
    assert.equal(drafts[0].docType, 'vehicle_sale');
    assert.equal(drafts[0].data.seller.name, 'Vehicle seller');
  });
});
