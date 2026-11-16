import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import {
  DRAFTS_KEY,
  DraftsManager,
  PRESET_ALIASES,
  PresetsManager,
  StorageManager,
  STORAGE_KEY,
  addMonthsIsoDate,
  deepMerge,
  getStarterModelForDocType
} from '../js/storage.js';
import { LegalTechAPI } from '../js/agent-api.js';
import { escapeHTML, safeImageDataUrl } from '../js/security.js';
import { formatDate, resolveTextForLang } from '../js/i18n.js';
import { isValidGeorgianIBAN } from '../js/form.js';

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

test('resolveTextForLang preserves non-bilingual slashes and splits bilingual strings', () => {
  for (const lang of ['ka', 'en', 'ru']) {
    assert.equal(resolveTextForLang('№ RES-01/2026', lang), '№ RES-01/2026');
    assert.equal(resolveTextForLang('4 / 8', lang), '4 / 8');
  }
  assert.equal(resolveTextForLang('1/2 ავზი', 'ka'), '1/2 ავზი');
  assert.equal(resolveTextForLang('1/2 ავზი', 'en'), '1/2 Avzi');
  assert.equal(resolveTextForLang('1/2 ავზი', 'ru'), '1/2 Авзи');
  assert.equal(resolveTextForLang('ავეჯი/ტექნიკა', 'ka'), 'ავეჯი/ტექნიკა');
  assert.equal(resolveTextForLang('ავეჯი/ტექნიკა', 'en'), 'Aveji/Teknika');
  assert.equal(resolveTextForLang('ავეჯი/ტექნიკა', 'ru'), 'Аведжи/Текника');
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'ka'), 'ბინა');
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'en'), 'Apartment');
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'ru'), 'Квартира');
});

test('formatDate formats ISO dates deterministically in UTC across ka, en, and ru', () => {
  assert.equal(formatDate('2026-05-01', 'ka'), '1 მაისი, 2026 წ.');
  assert.equal(formatDate('2026-05-01', 'en'), 'May 1, 2026');
  assert.equal(formatDate('2026-05-01', 'ru'), '1 мая 2026 г.');
  assert.equal(formatDate('2026-01-01', 'en'), 'January 1, 2026');
  assert.equal(formatDate('2026-12-31', 'en'), 'December 31, 2026');
});

test('short_term preset and getStarterModelForDocType real_estate_sale match expectations', () => {
  const shortTerm = PresetsManager.getPreset('short_term');
  assert.equal(shortTerm.term.duration_months, '6');
  assert.equal(shortTerm.term.end_date, addMonthsIsoDate(shortTerm.term.start_date, 6));

  const reStarter = getStarterModelForDocType('real_estate_sale');
  assert.equal(reStarter.meta?.docType, 'real_estate_sale');
});

test('all PresetsManager presets use valid Georgian IBANs and ISO dates', () => {
  const presetNames = [...new Set([
    'standard', 'short_term', 'pet_friendly', 'premium_residential',
    'commercial_office', 'commercial_retail', 'commercial_premium',
    'vehicle_standard', 'vehicle_advance', 'vehicle_installment', 'vehicle_dealer', 'vehicle_imported',
    'employment_tech', 'employment_sales', 'employment_fixed',
    'real_estate_apartment', 'real_estate_advance', 'real_estate_mortgage', 'real_estate_land', 'real_estate_commercial',
    ...Object.values(PRESET_ALIASES)
  ])];

  for (const name of presetNames) {
    const preset = PresetsManager.getPreset(name);
    assert.ok(preset, `preset ${name} exists`);
    for (const [section, field] of [['rent', 'iban'], ['vehicle', 'iban'], ['employee', 'iban'], ['real_estate', 'iban']]) {
      const val = preset[section]?.[field];
      if (val) {
        assert.equal(isValidGeorgianIBAN(val), true, `${name}.${section}.${field} valid IBAN: ${val}`);
      }
    }
    for (const [section, field] of [
      ['meta', 'agreement_date'],
      ['term', 'start_date'],
      ['term', 'end_date'],
      ['employment', 'start_date'],
      ['employment', 'end_date'],
      ['real_estate', 'extract_date'],
      ['real_estate', 'advance_payment_date'],
      ['real_estate', 'remainder_date'],
      ['vehicle', 'remainder_date']
    ]) {
      const dateVal = preset[section]?.[field];
      if (dateVal) {
        assert.match(dateVal, /^\d{4}-\d{2}-\d{2}$/, `${name}.${section}.${field} ISO date: ${dateVal}`);
      }
    }
  }
});

test('parseEncodedData decodes UTF-8 Base64 containing literal percent characters without URIError', () => {
  const api = Object.create(LegalTechAPI.prototype);
  const payload = { employment: { bonus_conditions: '5%-ით ბონუსი' } };
  const base64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
  const parsed = api.parseEncodedData(base64);
  assert.deepEqual(parsed, payload);
});

test('legacy equipment_list migrates cleanly to employment_equipment and vehicle_equipment', () => {
  const empClean = StorageManager.sanitizeData({
    meta: { docType: 'employment_contract' },
    equipment_list: [{ name: 'MacBook Pro', serial_no: 'C02X', condition: 'ახალი', note: 'Charger' }]
  });
  assert.equal(empClean.employment_equipment.length, 1);
  assert.equal(empClean.employment_equipment[0].name, 'MacBook Pro');
  assert.equal(empClean.vehicle_equipment.length, 0);
  assert.deepEqual(empClean.equipment_list, []);

  const vehClean = StorageManager.sanitizeData({
    meta: { docType: 'vehicle_sale' },
    equipment_list: [{ item: 'სათადარიგო საბურავი', quantity: '1', status: 'არის', note: 'OK' }]
  });
  assert.equal(vehClean.vehicle_equipment.length, 1);
  assert.equal(vehClean.vehicle_equipment[0].item, 'სათადარიგო საბურავი');
  assert.equal(vehClean.employment_equipment.length, 0);
  assert.deepEqual(vehClean.equipment_list, []);
});

test('StorageManager.sanitizeData preserves all [data-path] fields from index.html', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const paths = [...new Set([...html.matchAll(/data-path=["']([^"']+)["']/g)].map(m => m[1]))];
  const draft = {};
  for (const path of paths) {
    const parts = path.split('.');
    let cursor = draft;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (!cursor[part] || typeof cursor[part] !== 'object') cursor[part] = {};
      cursor = cursor[part];
    }
    const last = parts[parts.length - 1];
    if (last.includes('date')) cursor[last] = '2026-06-15';
    else if (last === 'docType') cursor[last] = 'real_estate_sale';
    else if (last === 'previewLanguage') cursor[last] = 'en';
    else if (last === 'uiLanguage') cursor[last] = 'en';
    else if (last.startsWith('has_') || last.startsWith('is_') || last.includes('enabled') || last.includes('allowed') || last.includes('include_') || last.includes('required') || last.includes('prepaid') || last === 'auto_renewal' || last === 'multiple_buyers' || last === 'occupied_by_tenants' || last === 'under_construction' || last === 'preliminary_registration' || last === 'parking_included' || last === 'storage_included' || last === 'advance_is_earnest_money' || last === 'lessor_has_vat' || last === 'lessee_has_vat') {
      cursor[last] = true;
    } else if (path.startsWith('utilities.')) {
      cursor[last] = false;
    } else {
      cursor[last] = 'Test Value';
    }
  }

  const sanitized = StorageManager.sanitizeData(draft);
  for (const path of paths) {
    const parts = path.split('.');
    let cursor = sanitized;
    for (const part of parts) {
      assert.ok(cursor && Object.hasOwn(cursor, part), `missing sanitized field for ${path}`);
      cursor = cursor[part];
    }
    assert.notEqual(cursor, undefined, `undefined value for ${path}`);
  }
});
