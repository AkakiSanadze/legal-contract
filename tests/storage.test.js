import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DRAFTS_KEY,
  DraftsManager,
  LinkShare,
  PRESETS_BY_DOCTYPE,
  PRESET_ALIASES,
  PresetsManager,
  StorageManager,
  addMonthsIsoDate,
  getPresetDocType
} from '../js/storage.js';
import { installDomEnv } from './helpers/dom-mock.js';

const TINY_PNG = 'data:image/png;base64,QUJD';

test('DraftsManager CRUD creates unique IDs, renames, duplicates, updates, and does not resurrect deleted RE draft', () => {
  const env = installDomEnv();
  try {
    const initial = DraftsManager.listDrafts();
    assert.equal(initial.length, 5);
    assert.ok(initial.some(d => d.id === 'draft_real_estate_default'));

    // Delete RE starter draft and verify it does not resurrect on subsequent listDrafts()
    assert.equal(DraftsManager.deleteDraft('draft_real_estate_default'), true);
    const afterDelete = DraftsManager.listDrafts();
    assert.equal(afterDelete.some(d => d.id === 'draft_real_estate_default'), false);
    assert.equal(afterDelete.length, 4);

    // Create two new drafts and ensure unique IDs
    const d1 = DraftsManager.createNewDraft('Draft One', 'residential_lease');
    const d2 = DraftsManager.createNewDraft('Draft Two', 'vehicle_sale');
    assert.notEqual(d1.id, d2.id);
    assert.equal(DraftsManager.getActiveDraftId(), d2.id);

    // Rename
    assert.equal(DraftsManager.renameDraft(d1.id, 'Renamed One'), true);
    assert.equal(DraftsManager.renameDraft('non_existent_id', 'Nope'), false);
    assert.equal(DraftsManager.listDrafts().find(d => d.id === d1.id).name, 'Renamed One');

    // Duplicate
    const dup = DraftsManager.duplicateDraft(d1.id, 'Copy of One');
    assert.ok(dup);
    assert.notEqual(dup.id, d1.id);
    assert.equal(dup.name, 'Copy of One');

    // Update draft data
    const updatedData = StorageManager.sanitizeData({ meta: { docType: 'employment_contract' }, employer: { name: 'Acme LLC' } });
    assert.equal(DraftsManager.updateDraftData(d1.id, updatedData), true);
    const loaded = DraftsManager.listDrafts().find(d => d.id === d1.id);
    assert.equal(loaded.docType, 'employment_contract');
    assert.equal(loaded.data.employer.name, 'Acme LLC');

    // Cannot delete last remaining draft
    while (DraftsManager.listDrafts().length > 1) {
      const list = DraftsManager.listDrafts();
      assert.equal(DraftsManager.deleteDraft(list[list.length - 1].id), true);
    }
    assert.equal(DraftsManager.deleteDraft(DraftsManager.listDrafts()[0].id), false);
    assert.ok(JSON.parse(env.localStorage.getItem(DRAFTS_KEY)).length === 1);
  } finally {
    env.restore();
  }
});

test('LinkShare encodes Base64URL, strips photos and all 10 signatures, and decodes Base64URL + legacy formats', () => {
  const env = installDomEnv({ href: 'https://legaltech.example/' });
  try {
    const payload = StorageManager.sanitizeData({
      meta: { docType: 'commercial_lease', contract_number: '№ 5%-test' },
      landlord: { name: 'გიორგი', signature: TINY_PNG },
      tenants: [{ name: 'ანა', signature: TINY_PNG }],
      commercial: { lessor_signature: TINY_PNG, lessee_signature: TINY_PNG, guarantor_signature: TINY_PNG },
      seller: { signature: TINY_PNG },
      buyer: { signature: TINY_PNG },
      vehicle: { guarantor_signature: TINY_PNG },
      employer: { signature: TINY_PNG },
      employee: { signature: TINY_PNG },
      handover: { photos: [TINY_PNG] }
    });

    const urlStr = LinkShare.generateShareLink(payload);
    const parsedUrl = new URL(urlStr);
    assert.ok(parsedUrl.hash.startsWith('#share='));
    assert.equal(parsedUrl.hash.includes('+'), false);
    assert.equal(parsedUrl.hash.includes('/'), false);

    env.window.location.hash = parsedUrl.hash;
    const roundtripped = LinkShare.loadFromShareLink();
    assert.equal(roundtripped.meta.docType, 'commercial_lease');
    assert.equal(roundtripped.meta.contract_number, '№ 5%-test');
    assert.equal(roundtripped.landlord.name, 'გიორგი');
    assert.deepEqual(roundtripped.handover.photos, []);
    assert.equal(roundtripped.landlord.signature, '');
    assert.equal(roundtripped.tenants[0].signature, '');
    assert.equal(roundtripped.commercial.lessor_signature, '');
    assert.equal(roundtripped.commercial.lessee_signature, '');
    assert.equal(roundtripped.commercial.guarantor_signature, '');
    assert.equal(roundtripped.seller.signature, '');
    assert.equal(roundtripped.buyer.signature, '');
    assert.equal(roundtripped.vehicle.guarantor_signature, '');
    assert.equal(roundtripped.employer.signature, '');
    assert.equal(roundtripped.employee.signature, '');

    // Legacy #data= encodeURIComponent(JSON) wrapped in Base64
    const legacyB64 = Buffer.from(encodeURIComponent(JSON.stringify({ meta: { docType: 'vehicle_sale' }, vehicle: { make: 'BMW' } })), 'utf8').toString('base64');
    env.window.location.hash = `#foo=1&data=${legacyB64}`;
    const legacyLoaded = LinkShare.loadFromShareLink();
    assert.equal(legacyLoaded.meta.docType, 'vehicle_sale');
    assert.equal(legacyLoaded.vehicle.make, 'BMW');
  } finally {
    env.restore();
  }
});

test('StorageManager.sanitizeData preserves 0 and false strings, normalizes legacy aliases, handover.defects strings, and all 10 signatures', () => {
  const clean = StorageManager.sanitizeData({
    rent: { deposit_amount: '0', amount: 0 },
    utilities: { electricity: 'false', water: false, gas: 'true', internet: '1' },
    commercial: { insurance_days: '14', insurance_liability_limit: '50000' },
    real_estate: {
      keys_count: '3',
      remainder_payment_date: '2026-09-15',
      own_equity_amount: '25000',
      mortgage_approval_deadline_days: '20',
      co_sellers_details: 'Co-Seller A',
      co_buyers_details: 'Co-Buyer B'
    },
    employment: { term_type: 'fixed' },
    handover: { defects: ['Broken hinge', { description: '  Scuff mark  ' }] },
    landlord: { signature: TINY_PNG },
    tenants: [{ name: 'T', signature: TINY_PNG }],
    commercial_extra: 'ignored',
    seller: { signature: TINY_PNG },
    buyer: { signature: 'javascript:alert(1)' },
    vehicle: { guarantor_signature: TINY_PNG, test_drive: 'refused' },
    employer: { signature: TINY_PNG },
    employee: { signature: TINY_PNG }
  });

  assert.equal(clean.rent.deposit_amount, '0');
  assert.equal(clean.rent.amount, '0');
  assert.equal(clean.utilities.electricity, false);
  assert.equal(clean.utilities.water, false);
  assert.equal(clean.utilities.gas, true);
  assert.equal(clean.utilities.internet, true);
  assert.equal(clean.commercial.insurance_proof_days, '14');
  assert.equal(clean.commercial.liability_insurance_amount, '50000');
  assert.equal(clean.real_estate.keys_main_count, '3');
  assert.equal(clean.real_estate.remainder_date, '2026-09-15');
  assert.equal(clean.real_estate.mortgage_own_funds, '25000');
  assert.equal(clean.real_estate.mortgage_disbursement_days, '20');
  assert.equal(clean.real_estate.co_sellers_info, 'Co-Seller A');
  assert.equal(clean.real_estate.co_buyers_info, 'Co-Buyer B');
  assert.equal(clean.employment.term_type, 'fixed_term');
  assert.deepEqual(clean.handover.defects, [{ description: 'Broken hinge' }, { description: 'Scuff mark' }]);
  assert.equal(clean.landlord.signature, TINY_PNG);
  assert.equal(clean.tenants[0].signature, TINY_PNG);
  assert.equal(clean.seller.signature, TINY_PNG);
  assert.equal(clean.buyer.signature, '');
  assert.equal(clean.vehicle.guarantor_signature, TINY_PNG);
  assert.equal(clean.vehicle.test_drive, 'waived');
  assert.equal(clean.employer.signature, TINY_PNG);
  assert.equal(clean.employee.signature, TINY_PNG);

  // Commercial signatures
  const commClean = StorageManager.sanitizeData({
    commercial: {
      lessor_signature: TINY_PNG,
      lessee_signature: 'data:image/svg+xml;base64,PHN2Zz4=',
      guarantor_signature: TINY_PNG
    }
  });
  assert.equal(commClean.commercial.lessor_signature, TINY_PNG);
  assert.equal(commClean.commercial.lessee_signature, '');
  assert.equal(commClean.commercial.guarantor_signature, TINY_PNG);
});

test('PRESETS_BY_DOCTYPE, PRESET_ALIASES, and real_estate_apartment vs real_estate_advance behave correctly', () => {
  const allPresets = Object.values(PRESETS_BY_DOCTYPE).flat();
  assert.equal(allPresets.length, 20);
  for (const [docType, list] of Object.entries(PRESETS_BY_DOCTYPE)) {
    for (const presetName of list) {
      assert.equal(getPresetDocType(presetName), docType);
      const data = PresetsManager.getPreset(presetName);
      assert.equal(data.meta.docType, docType);
    }
  }
  for (const [alias, canonical] of Object.entries(PRESET_ALIASES)) {
    assert.ok(PresetsManager.getPreset(alias), `alias ${alias} resolves`);
    assert.equal(getPresetDocType(alias), getPresetDocType(canonical));
  }
  const apt = PresetsManager.getPreset('real_estate_apartment');
  const adv = PresetsManager.getPreset('real_estate_advance');
  assert.equal(apt.real_estate.payment_model, 'full');
  assert.equal(adv.real_estate.payment_model, 'advance_earnest');
});

test('addMonthsIsoDate handles month-end clamping and invalid inputs safely', () => {
  assert.equal(addMonthsIsoDate('2026-01-31', 1), '2026-02-28');
  assert.equal(addMonthsIsoDate('2024-01-31', 1), '2024-02-29');
  assert.equal(addMonthsIsoDate('2026-05-15', 12), '2027-05-15');
  assert.equal(addMonthsIsoDate('2026-05-15', 0), '2026-05-15');
  assert.equal(addMonthsIsoDate('2026-05-15', 'abc'), '');
  assert.equal(addMonthsIsoDate('2026-05-15', NaN), '');
  assert.equal(addMonthsIsoDate('invalid', 3), '');
});
