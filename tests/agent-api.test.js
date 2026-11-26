import assert from 'node:assert/strict';
import test from 'node:test';
import { LegalTechAPI } from '../js/agent-api.js';
import { PRESETS_BY_DOCTYPE, PresetsManager, StorageManager, getStarterModelForDocType } from '../js/storage.js';
import { installDomEnv } from './helpers/dom-mock.js';

function createWiredApi(env) {
  const calls = {
    switchDocType: [],
    applyPreset: [],
    renderDynamicTenants: 0,
    renderPhotoThumbnails: 0,
    setDocumentLanguage: [],
    setLanguage: []
  };

  const previewSelect = env.registerElement(env.createElement('select', { id: 'preview-lang-select' }));
  const uiSelect = env.registerElement(env.createElement('select', { id: 'ui-lang-select' }));
  const previewContainer = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
  previewContainer.innerHTML = '<div class="a4-page">Preview Text</div>';

  const formController = {
    state: getStarterModelForDocType('residential_lease'),
    updateAllFieldsFromState() {},
    updateDocTypeVisibility() {},
    validateForm() {},
    updateFormProgress() {},
    renderDynamicTenants() { calls.renderDynamicTenants++; },
    renderDynamicOccupants() {},
    renderDynamicInventory() {},
    renderDynamicDefects() {},
    renderDynamicEquipment() {},
    renderEmploymentEquipment() {},
    renderDynamicInstallments() {},
    calculateDatesAndDuration() {}
  };

  const app = {
    state: formController.state,
    formController,
    preview: {
      update(s) {
        previewContainer.innerHTML = `<div class="a4-page">${s.meta.docType}:${s.meta.previewLanguage}</div>`;
      }
    },
    switchDocType(dt) {
      calls.switchDocType.push(dt);
      app.state = getStarterModelForDocType(dt);
      formController.state = app.state;
      app.preview.update(app.state);
    },
    applyPreset(name) {
      calls.applyPreset.push(name);
      const p = PresetsManager.getPreset(name);
      if (!p) return false;
      app.state = p;
      formController.state = p;
      app.preview.update(p);
      return true;
    },
    setDocumentLanguage(lang) {
      calls.setDocumentLanguage.push(lang);
      app.state.meta.previewLanguage = lang;
      previewSelect.value = lang;
      app.preview.update(app.state);
    },
    setLanguage(lang) {
      calls.setLanguage.push(lang);
      app.state.meta.uiLanguage = lang;
      uiSelect.value = lang;
    },
    updateDocTypeUI() {},
    renderSignatureBoxes() {},
    renderPhotoThumbnails() { calls.renderPhotoThumbnails++; }
  };

  env.window.app = app;
  const api = new LegalTechAPI();
  const settle = () => api.waitForApp().then(() => new Promise(r => setTimeout(r, 0)));
  return { api, app, calls, settle };
}

test('LegalTechAPI lifecycle, capabilities, events, and JSON export/import work end to end', async () => {
  const env = installDomEnv();
  try {
    const { api, settle } = createWiredApi(env);
    await settle();
    assert.equal(api.getDocTypes().length, 5);
    assert.equal(api.getCurrentDocType(), 'residential_lease');

    const events = [];
    const listener = (d) => events.push(d);
    api.on('doctypeChange', listener);
    api.switchDocType('vehicle_sale');
    assert.equal(api.getCurrentDocType(), 'vehicle_sale');
    assert.equal(events.length, 1);
    api.off('doctypeChange', listener);

    assert.deepEqual(api.getPresets('vehicle_sale'), PRESETS_BY_DOCTYPE.vehicle_sale);
    const applied = api.applyPreset('real_estate_advance');
    assert.equal(applied.success, true);
    assert.equal(api.getCurrentDocType(), 'real_estate_sale');

    api.setPreviewLanguage('ka_en');
    assert.equal(api.getPreviewLanguage(), 'ka_en');
    api.setUILanguage('en');
    assert.equal(api.getUILanguage(), 'en');
    assert.ok(api.getPreviewHTML().includes('real_estate_sale:ka_en'));
    assert.ok(api.getPreviewText().includes('real_estate_sale:ka_en'));
    assert.equal(api.getDocumentMeta().docType, 'real_estate_sale');
    assert.equal(api.capabilities().exports.includes('pdf'), true);

    const exported = JSON.parse(api.exportJSON());
    assert.equal(exported.meta.docType, 'real_estate_sale');
    const imp = api.importJSON(JSON.stringify({ meta: { docType: 'employment_contract' }, employer: { name: 'Imported Co' } }));
    assert.equal(imp.success, true);
    assert.equal(api.getState().employer.name, 'Imported Co');
  } finally {
    env.restore();
  }
});

test('LegalTechAPI handlePostMessage enforces trusted origin and unwraps structured payload objects', async () => {
  const env = installDomEnv({ origin: 'https://app.example' });
  try {
    const { api, settle } = createWiredApi(env);
    await settle();
    const responses = [];
    const parent = { postMessage: (msg, targetOrigin) => responses.push({ msg, targetOrigin }) };
    env.window.parent = parent;
    env.document.head.appendChild(env.createElement('meta', { name: 'legaltech-trusted-origins', content: 'https://agent.example' }));

    // Untrusted origin is ignored
    api.handlePostMessage({ source: parent, origin: 'https://evil.example', data: { action: 'legaltech:ping', requestId: '1' } });
    assert.equal(responses.length, 0);

    // Structured payload unwrapping
    api.handlePostMessage({
      source: parent,
      origin: 'https://agent.example',
      data: { action: 'legaltech:switchDocType', requestId: '2', payload: { docType: 'commercial_lease' } }
    });
    api.handlePostMessage({
      source: parent,
      origin: 'https://agent.example',
      data: { action: 'legaltech:setPreviewLanguage', requestId: '3', payload: { language: 'ru' } }
    });
    api.handlePostMessage({
      source: parent,
      origin: 'https://agent.example',
      data: { action: 'legaltech:setUILanguage', requestId: '4', payload: { lang: 'en' } }
    });

    assert.equal(responses.length, 3);
    assert.equal(responses[0].msg.success, true);
    assert.equal(responses[0].msg.data.currentDocType, 'commercial_lease');
    assert.equal(api.getPreviewLanguage(), 'ru');
    assert.equal(api.getUILanguage(), 'en');
  } finally {
    env.restore();
  }
});

test('LegalTechAPI initFromUrl handles + in query, isolates invalid lang, and decodes multi-param hash', async () => {
  const payload = { meta: { docType: 'employment_contract' }, employer: { name: 'Alpha+Beta' } };
  // Standard Base64 that intentionally includes '+' character
  const b64 = Buffer.from(JSON.stringify({ employer: { name: '>>>???' } }), 'utf8').toString('base64');
  assert.ok(b64.includes('+') || b64.includes('/'));

  const env = installDomEnv({
    href: `https://legaltech.example/?docType=employment_contract&lang=invalid_lang&uiLang=en&data=${b64.replace(/\+/g, ' ')}`
  });
  try {
    const { api, settle } = createWiredApi(env);
    await settle();
    assert.equal(api.getCurrentDocType(), 'employment_contract');
    assert.equal(api.getUILanguage(), 'en');
    assert.equal(api.getState().employer.name, '>>>???');

    // Multi-param hash
    const hashB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const env2 = installDomEnv({ href: `https://legaltech.example/#utm=1&data=${hashB64}&end=2` });
    try {
      const { api: api2, settle: settle2 } = createWiredApi(env2);
      await settle2();
      assert.equal(api2.getState().employer.name, 'Alpha+Beta');
    } finally {
      env2.restore();
    }
  } finally {
    env.restore();
  }
});

test('LegalTechAPI setField side effects, normalizeAliases, syncCrossModelState, and validate() across all 5 docTypes', async () => {
  const env = installDomEnv();
  try {
    const { api, app, calls, settle } = createWiredApi(env);
    await settle();

    // setField side effects
    api.setField('tenants.0.name', 'Updated Tenant');
    assert.equal(calls.renderDynamicTenants, 1);

    api.setField('meta.docType', 'employment_contract');
    assert.equal(api.getCurrentDocType(), 'employment_contract');

    api.setField('employment.term_type', 'fixed_term');
    assert.equal(api.getField('employment.is_fixed_term'), true);

    api.setField('handover.photos', ['data:image/png;base64,QUJD']);
    assert.equal(calls.renderPhotoThumbnails, 1);

    // normalizeAliases handles payment_plan and preserves 0 / ''
    const norm = api.normalizeAliases({
      real_estate: { payment_plan: 'installments', price_amount: 0, cadastral: '' }
    });
    assert.equal(norm.real_estate.payment_model, 'installments');
    assert.equal(norm.real_estate.price, 0);
    assert.equal(norm.real_estate.cadastral_code, '');

    // syncCrossModelState does not attach non-schema state.tenant and respects commercial overrides
    api.setState({
      meta: { docType: 'commercial_lease' },
      tenant: { name: 'Tenant One', phone: '+995555111222' },
      commercial: { lessor_legal_form: 'Explicit Lessor' },
      landlord: { name: 'Landlord Ignored For Lessor Legal Form', phone: '+995599000111' }
    });
    assert.equal(Object.hasOwn(app.state, 'tenant'), false);
    assert.equal(app.state.tenants[0].name, 'Tenant One');
    assert.equal(app.state.commercial.lessee_phone, '+995555111222');
    assert.equal(app.state.commercial.lessor_legal_form, 'Explicit Lessor');
    assert.equal(app.state.commercial.lessor_phone, '+995599000111');

    // validate() across all 5 docTypes
    for (const dt of api.getDocTypes()) {
      api.switchDocType(dt);
      const validRes = api.validate();
      assert.equal(validRes.valid, true, `starter ${dt} should validate`);
      assert.equal(validRes.errorCount, 0);

      app.state = StorageManager.sanitizeData({ meta: { docType: dt } });
      const invalidRes = api.validate();
      assert.equal(invalidRes.valid, false, `empty ${dt} should fail validation`);
      assert.ok(invalidRes.errorCount >= 4);
    }

    // validate() when app state unavailable
    app.state = null;
    const noStateRes = api.validate();
    assert.equal(noStateRes.valid, false);
    assert.equal(noStateRes.errors[0].field, 'state');
  } finally {
    env.restore();
  }
});
