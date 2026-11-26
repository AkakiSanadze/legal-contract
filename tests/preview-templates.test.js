import assert from 'node:assert/strict';
import test from 'node:test';
import { DOCUMENT_TEMPLATES } from '../js/templates.js';
import { DocumentPreview } from '../js/preview.js';
import {
  PRESETS_BY_DOCTYPE,
  PresetsManager,
  StorageManager,
  getStarterModelForDocType
} from '../js/storage.js';
import { installDomEnv } from './helpers/dom-mock.js';

const TINY_PNG = 'data:image/png;base64,QUJD';
const ALL_DOCTYPES = ['residential_lease', 'commercial_lease', 'vehicle_sale', 'employment_contract', 'real_estate_sale'];
const ALL_LANGS = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'];

test('DocumentPreview renders all 5 docTypes x 5 languages with >1KB HTML and 0 unresolved tokens', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    for (const docType of ALL_DOCTYPES) {
      for (const lang of ALL_LANGS) {
        const data = getStarterModelForDocType(docType);
        data.meta.previewLanguage = lang;
        preview.update(data);
        assert.ok(container.innerHTML.length > 1000, `${docType} (${lang}) rendered HTML > 1KB`);
        const unresolved = [...new Set([...container.innerHTML.matchAll(/\{\{[a-zA-Z0-9_.:]+\}\}/g)].map(m => m[0]))];
        assert.deepEqual(unresolved, [], `Unresolved tokens in ${docType} (${lang})`);
      }
    }
  } finally {
    env.restore();
  }
});

test('DocumentPreview renders all 20 presets x 5 languages with >1KB HTML and 0 unresolved tokens', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);
    const allPresets = Object.values(PRESETS_BY_DOCTYPE).flat();

    for (const presetName of allPresets) {
      for (const lang of ALL_LANGS) {
        const data = PresetsManager.getPreset(presetName);
        data.meta.previewLanguage = lang;
        preview.update(data);
        assert.ok(container.innerHTML.length > 1000, `${presetName} (${lang}) rendered HTML > 1KB`);
        const unresolved = [...new Set([...container.innerHTML.matchAll(/\{\{[a-zA-Z0-9_.:]+\}\}/g)].map(m => m[0]))];
        assert.deepEqual(unresolved, [], `Unresolved tokens in preset ${presetName} (${lang})`);
      }
    }
  } finally {
    env.restore();
  }
});

test('DocumentPreview escapes XSS in occupants, spousal_consent_basis, and currency fields', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    const resData = getStarterModelForDocType('residential_lease');
    resData.meta.previewLanguage = 'en';
    resData.occupants = [{ name: '<img src=x onerror="alert(1)">', id: '01001011122', rel: 'Spouse' }];
    resData.rent.currency = '"><svg onload=alert(1)>';
    preview.update(resData);
    assert.equal(container.innerHTML.includes('<img src=x'), false);
    assert.equal(container.innerHTML.includes('<svg onload='), false);
    assert.equal(container.innerHTML.includes('&lt;img'), true);

    const reData = getStarterModelForDocType('real_estate_sale');
    reData.meta.previewLanguage = 'en';
    reData.real_estate.spousal_consent_required = false;
    reData.real_estate.spousal_consent_basis = '<script>alert(1)</script>';
    reData.real_estate.currency = '<b>GEL</b>';
    preview.update(reData);
    assert.equal(container.innerHTML.includes('<script>alert(1)</script>'), false);
    assert.equal(container.innerHTML.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
    assert.equal(container.innerHTML.includes('<b>GEL</b>'), false);

    const vehData = getStarterModelForDocType('vehicle_sale');
    vehData.meta.previewLanguage = 'en';
    vehData.vehicle.currency = '<iframe src=x>';
    preview.update(vehData);
    assert.equal(container.innerHTML.includes('<iframe'), false);
  } finally {
    env.restore();
  }
});

test('DocumentPreview binds bank details by docType (real_estate_sale ignores rent bank details)', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);
    const data = getStarterModelForDocType('real_estate_sale');
    data.meta.previewLanguage = 'en';
    data.rent.bank_name = 'WRONG_RENT_BANK';
    data.real_estate.bank_name = 'RE_BANK_OVERRIDE';
    data.real_estate.iban = 'GE29NB0000000101904917';
    data.real_estate.account_holder = 'RE_BENEFICIARY_NAME';
    preview.update(data);
    assert.equal(container.innerHTML.includes('RE_BANK_OVERRIDE'), true);
    assert.equal(container.innerHTML.includes('RE_BENEFICIARY_NAME'), true);
    assert.equal(container.innerHTML.includes('WRONG_RENT_BANK'), false);
  } finally {
    env.restore();
  }
});

test('DocumentPreview renders commercial signatures in Annex 1 & 2, damaged inventory condition, and RE meters from handover.meters', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    const comm = getStarterModelForDocType('commercial_lease');
    comm.meta.previewLanguage = 'en';
    comm.landlord.signature = TINY_PNG;
    comm.tenants[0].signature = TINY_PNG;
    comm.commercial.guarantor_enabled = true;
    comm.commercial.guarantor_signature = TINY_PNG;
    comm.inventory = [{ description: 'HVAC Unit', quantity: '1', serial: 'HV-1', condition: 'damaged', note: '' }];
    preview.update(comm);

    const sigMatches = container.innerHTML.match(/data:image\/png;base64,QUJD/g) || [];
    assert.ok(sigMatches.length >= 6, 'commercial signatures (including guarantor) rendered in main doc + Annex 1 & 2');
    assert.equal(container.innerHTML.includes('Damaged / Needs repair'), true);
    assert.equal(container.innerHTML.includes('HVAC Unit'), true);

    const re = getStarterModelForDocType('real_estate_sale');
    re.meta.previewLanguage = 'ka';
    re.real_estate.el_meter_no = '';
    re.real_estate.el_meter_reading = '';
    re.real_estate.gas_meter_no = '';
    re.real_estate.gas_meter_reading = '';
    re.real_estate.water_meter_no = '';
    re.real_estate.water_meter_reading = '';
    re.handover.meters = {
      electricity: { number: 'EL-9988', reading: '4321' },
      gas: { number: 'GAS-7766', reading: '987' },
      cold_water: { number: 'WAT-5544', reading: '654' }
    };
    preview.update(re);
    assert.equal(container.innerHTML.includes('EL-9988'), true);
    assert.equal(container.innerHTML.includes('4321'), true);
    assert.equal(container.innerHTML.includes('GAS-7766'), true);
    assert.equal(container.innerHTML.includes('WAT-5544'), true);
  } finally {
    env.restore();
  }
});

test('DocumentPreview ka_ru renders Russian notary certification and bilingual vehicle installment headers', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    const re = getStarterModelForDocType('real_estate_sale');
    re.meta.previewLanguage = 'ka_ru';
    preview.update(re);
    assert.equal(container.innerHTML.includes('Удостоверительная надпись'), true);

    const veh = PresetsManager.getPreset('vehicle_installment');
    veh.meta.previewLanguage = 'ka_ru';
    preview.update(veh);
    assert.equal(container.innerHTML.includes('График'), true);
    assert.equal(container.innerHTML.includes('Дата платежа'), true);
    assert.equal(container.innerHTML.includes('Взнос'), true);
  } finally {
    env.restore();
  }
});

test('DocumentPreview empty-state renders .doc-missing pills without fake hardcoded sample numbers', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);
    const emptyRe = StorageManager.sanitizeData({
      meta: { docType: 'real_estate_sale', previewLanguage: 'ka' },
      real_estate: {
        ownership_basis: '',
        extract_number: '',
        price_per_sqm: '',
        cadastral_code: '',
        address: '',
        price: '',
        mortgage_bank_name: ''
      }
    });
    preview.update(emptyRe);
    assert.equal(container.innerHTML.includes('doc-missing'), true);
    assert.equal(container.innerHTML.includes('1820491'), false);
    assert.equal(container.innerHTML.includes('882026-091422'), false);
    assert.equal(container.innerHTML.includes('1698'), false);
  } finally {
    env.restore();
  }
});

test('Phase 2 Employment Agreement legal & dynamic template checks', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    for (const lang of ['ka', 'en', 'ru']) {
      const data = getStarterModelForDocType('employment_contract');
      data.meta.previewLanguage = lang;
      data.employment.paid_vacation_days = '28';
      data.employment.unpaid_vacation_days = '20';
      data.employment.salary_pay_day = 'last_day';
      preview.update(data);
      const html = container.innerHTML;

      // Labor Code Arts. 47, 48, 12; no stale Arts. 37/38
      assert.equal(html.includes('47'), true, `employment (${lang}) must cite Art. 47`);
      assert.equal(html.includes('48'), true, `employment (${lang}) must cite Art. 48`);
      assert.equal(html.includes('12'), true, `employment (${lang}) must cite Art. 12`);
      assert.equal(/\b(?:37|38)-ე|\bArts?\.?\s*37\b|\bст\.?\s*37\b|\bстать(?:и|ей|е)\s*37\b/i.test(html), false, `employment (${lang}) must not cite stale Arts. 37/38`);

      // Dynamic vacation day words (not hardcoded 24 / 15)
      if (lang === 'ka') {
        assert.equal(html.includes('ოცდარვა'), true);
        assert.equal(html.includes('ოცი'), true);
        assert.equal(html.includes('ოცდაოთხი'), false);
        assert.equal(html.includes('ქონებრივი უფლებები'), true);
        assert.equal(html.includes('თბილისის საქალაქო'), false);
        assert.equal(html.includes('საანგარიშო თვის ბოლო სამუშაო დღეს'), true);
      } else if (lang === 'en') {
        assert.equal(html.includes('twenty-eight'), true);
        assert.equal(html.includes('twenty)'), true);
        assert.equal(html.includes('twenty-four'), false);
        assert.equal(html.includes('economic (property) rights'), true);
        assert.equal(html.includes('Tbilisi City Court'), false);
        assert.equal(html.includes('last working day of the reporting month'), true);
      } else {
        assert.equal(html.includes('имущественные права'), true);
        assert.equal(html.includes('Тбилисский городской'), false);
        assert.equal(html.includes('в последний рабочий день расчетного месяца'), true);
      }
    }
  } finally {
    env.restore();
  }
});

test('Phase 2 Real Estate, Vehicle, Commercial, and Residential legal & conditional checks', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    // 1) Real Estate: GCC 505-508 (no Art. 188), 2.6(b) parity, 2.2 conditional VAT warranty, Annex 3 505-508
    for (const lang of ['ka', 'en', 'ru']) {
      const reInst = PresetsManager.getPreset('real_estate_apartment');
      reInst.meta.previewLanguage = lang;
      reInst.real_estate.payment_model = 'installment';
      reInst.annexes.include_annex_3 = true;
      reInst.installments = [{ num: '1', date: '2026-06-01', total: '10000', principal: '10000', interest: '0', remaining: '40000', note: '' }];
      reInst.real_estate.tax_condition = 'includes_vat';
      preview.update(reInst);
      const htmlInst = container.innerHTML;
      assert.equal(htmlInst.includes('505–508'), true, `RE installment (${lang}) must cite GCC Arts. 505–508`);
      assert.equal(/\b188-ე|\bArt\.?\s*188\b|\bст\.?\s*188\b/i.test(htmlInst), false, `RE (${lang}) must not cite Art. 188`);
      // Under includes_vat, VAT warranty clause is omitted
      assert.equal(htmlInst.includes('არ წარმოადგენს სამეწარმეო საქმიანობის აქტივს'), false);
      assert.equal(htmlInst.includes('does not constitute a business asset'), false);
      assert.equal(htmlInst.includes('не является активом предпринимательской деятельности'), false);

      // Advance/earnest 2.6(b) parity + vat_exempt shows warranty clause
      const reAdv = PresetsManager.getPreset('real_estate_advance');
      reAdv.meta.previewLanguage = lang;
      reAdv.real_estate.tax_condition = 'vat_exempt';
      preview.update(reAdv);
      const htmlAdv = container.innerHTML;
      if (lang === 'ka') {
        assert.equal(htmlAdv.includes('უფლებრივად უნაკლო საკუთრების უფლების რეგისტრაციის'), true);
        assert.equal(htmlAdv.includes('არ წარმოადგენს სამეწარმეო საქმიანობის აქტივს'), true);
      } else if (lang === 'en') {
        assert.equal(htmlAdv.includes('unencumbered Public Registry extract'), true);
        assert.equal(htmlAdv.includes('does not constitute a business asset'), true);
      } else {
        assert.equal(htmlAdv.includes('подтверждающей регистрацию права собственности Покупателя без обременений'), true);
        assert.equal(htmlAdv.includes('не является активом предпринимательской деятельности'), true);
      }
    }

    // 2) Vehicle: Annex 3 Arts. 188 & 505 (no 509), 6.4 notarized POA + გადანდობის, 6.6 -> 8.2, 3.6 no duplicate
    const vehInst = PresetsManager.getPreset('vehicle_installment');
    vehInst.meta.previewLanguage = 'ka';
    vehInst.vehicle.poa_enabled = true;
    vehInst.vehicle.warranty_enabled = true;
    vehInst.vehicle.warranty_units = 'engine and transmission';
    preview.update(vehInst);
    assert.equal(container.innerHTML.includes('188-ე და 505-ე'), true);
    assert.equal(container.innerHTML.includes('509'), false);
    assert.equal(container.innerHTML.includes('სანოტარო წესით დამოწმებულ მინდობილობას'), true);
    assert.equal(container.innerHTML.includes('გადანდობის'), true);
    assert.equal(container.innerHTML.includes('გადადომის'), false);
    assert.equal(container.innerHTML.includes('პირგასამტეხლოს 8.2 პუნქტით'), true);

    vehInst.meta.previewLanguage = 'en';
    preview.update(vehInst);
    assert.equal(container.innerHTML.includes('188 &amp; 505'), true);
    assert.equal(container.innerHTML.includes('notarized Power of Attorney'), true);
    assert.equal(container.innerHTML.includes('Clause 8.2'), true);
    assert.equal(container.innerHTML.includes('engine, transmission, and engine and transmission'), false);

    // 3) Commercial: მოწყობა (no მოგება in section 7), 11.2 !insurance_required, 15.6 მოიჯარე/Lessee, 3.8 no double ყოველ 12 თვეში
    const comm = PresetsManager.getPreset('commercial_office');
    comm.meta.previewLanguage = 'ka';
    comm.commercial.insurance_required = false;
    comm.term.registration_cost_bearer = 'tenant';
    comm.commercial.indexation_method = 'ყოველ 12 თვეში 5%-ით გაზრდა';
    preview.update(comm);
    const commKa = container.innerHTML;
    const commKaText = commKa.replace(/<[^>]+>/g, '');
    assert.equal(commKa.includes('მოწყობა-გადაკეთება'), true);
    assert.equal(commKa.includes('რემონტი, მოგება'), false);
    assert.equal(commKa.includes('დაზღვევას'), false);
    assert.equal(commKa.includes('სარეგისტრაციო ხარჯს ფარავს მოიჯარე'), true);
    assert.equal(commKaText.includes('ყოველ 12 თვეში ერთხელ ქირა იზრდება ყოველ 12 თვეში'), false);
    assert.equal(commKaText.includes('ყოველ 12 თვეში ერთხელ ქირა იზრდება 5%-ით'), true);

    comm.meta.previewLanguage = 'en';
    preview.update(comm);
    assert.equal(container.innerHTML.includes('Registration costs shall be borne by the Lessee'), true);
    assert.equal(container.innerHTML.includes('fails to provide insurance under Clause'), false);

    // 4) Residential: 5.3 balcony non-contradiction, 10.3 first_last, 2.4/2.5 ordinals
    const res = getStarterModelForDocType('residential_lease');
    res.meta.previewLanguage = 'ka';
    res.rules.smoking_allowed = true;
    res.rent.guarantee_type = 'first_last';
    for (const [m, expKa, expEn] of [
      ['1', '1-ლი', '1st'],
      ['2', 'მე-2', '2nd'],
      ['3', 'მე-3', '3rd'],
      ['6', 'მე-6', '6th'],
      ['11', 'მე-11', '11th'],
      ['12', 'მე-12', '12th'],
      ['21', '21-ე', '21st']
    ]) {
      res.term.duration_months = m;
      res.meta.previewLanguage = 'ka';
      preview.update(res);
      const resKaText = container.innerHTML.replace(/<[^>]+>/g, '');
      assert.equal(resKaText.includes(`(${expKa})`), true, `ka ordinal for ${m} should be ${expKa}`);
      assert.equal(container.innerHTML.includes('დაშვებულია მხოლოდ აივანზე/ტერასაზე'), true);
      assert.equal(container.innerHTML.includes('ბოლო თვის წინასწარ გადახდილი გამოუყენებელი ქირა დამქირავებელს უბრუნდება სრულად'), true);

      res.meta.previewLanguage = 'en';
      preview.update(res);
      const resEnText = container.innerHTML.replace(/<[^>]+>/g, '');
      assert.equal(resEnText.includes(`(${expEn})`), true, `en ordinal for ${m} should be ${expEn}`);
      assert.equal(container.innerHTML.includes('permitted only on the balcony/terrace'), true);
      assert.equal(container.innerHTML.includes("unused prepaid last month's rent shall be refunded to the Tenant in full"), true);
    }
  } finally {
    env.restore();
  }
});

test('Phase 2 bilingual {{contract_language_clause}}, normative Georgian preambles, and all 11 wired form fields render', () => {
  const env = installDomEnv();
  try {
    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const preview = new DocumentPreview(container, DOCUMENT_TEMPLATES);

    // Bilingual contract_language_clause & normative Georgian preambles across all 5 docTypes
    for (const docType of ALL_DOCTYPES) {
      const kaData = getStarterModelForDocType(docType);
      kaData.meta.previewLanguage = 'ka';
      preview.update(kaData);
      assert.equal(container.innerHTML.includes('ერთი მხრივ'), true, `${docType} ka preamble missing ერთი მხრივ`);
      assert.equal(container.innerHTML.includes('მეორე მხრივ'), true, `${docType} ka preamble missing მეორე მხრივ`);

      for (const biLang of ['ka_en', 'ka_ru']) {
        const biData = getStarterModelForDocType(docType);
        biData.meta.previewLanguage = biLang;
        preview.update(biData);
        const html = container.innerHTML;
        assert.equal(html.includes('უპირატესობა ენიჭება ქართულ ტექსტს'), true, `${docType} ${biLang} missing Georgian prevails clause`);
        if (biLang === 'ka_en') {
          assert.equal(html.includes('Georgian text shall prevail'), true, `${docType} ka_en missing English prevails clause`);
        } else {
          assert.equal(html.includes('преимущественную силу имеет текст на грузинском языке'), true, `${docType} ka_ru missing Russian prevails clause`);
        }
        if (docType === 'real_estate_sale') {
          assert.equal(html.includes('3 (სამ) იდენტურ ეგზემპლარად'), true);
        } else {
          assert.equal(html.includes('2 (ორ) იდენტურ ეგზემპლარად'), true);
        }
      }
    }

    // All 11 newly wired form fields render when populated
    const re = getStarterModelForDocType('real_estate_sale');
    re.meta.previewLanguage = 'en';
    re.real_estate.hoa_debt_status = 'HOA_ZERO_DEBT_CERT_77';
    re.real_estate.has_existing_mortgage = true;
    re.real_estate.existing_mortgage_details = 'MORTGAGE_REC_8899';
    re.real_estate.is_under_construction = true;
    re.real_estate.construction_permit_no = 'PERMIT_NO_4455';
    re.seller.legal_form = 'llc';
    re.buyer.legal_form = 'jsc';
    re.seller.rep_basis = 'SELLER_POA_BASIS_11';
    re.buyer.rep_basis = 'BUYER_CHARTER_BASIS_22';
    preview.update(re);
    const reHtml = container.innerHTML;
    for (const marker of [
      'HOA_ZERO_DEBT_CERT_77',
      'MORTGAGE_REC_8899',
      'PERMIT_NO_4455',
      'Limited Liability Company (LLC)',
      'Joint Stock Company (JSC)',
      'SELLER_POA_BASIS_11',
      'BUYER_CHARTER_BASIS_22'
    ]) {
      assert.equal(reHtml.includes(marker), true, `RE preview missing wired field marker: ${marker}`);
    }

    const veh = getStarterModelForDocType('vehicle_sale');
    veh.meta.previewLanguage = 'en';
    veh.vehicle.spare_keys = 'SPARE_KEY_FOB_2';
    veh.vehicle.defects_list = 'REAR_BUMPER_SCUFF_99';
    preview.update(veh);
    assert.equal(container.innerHTML.includes('SPARE_KEY_FOB_2'), true);
    assert.equal(container.innerHTML.includes('REAR_BUMPER_SCUFF_99'), true);

    const comm = getStarterModelForDocType('commercial_lease');
    comm.meta.previewLanguage = 'en';
    comm.commercial.guarantor_enabled = true;
    comm.commercial.guarantor_address = 'GUAR_ADDR_RUSTAVELI_10';
    comm.commercial.guarantor_phone = '+995599112233';
    preview.update(comm);
    assert.equal(container.innerHTML.includes('GUAR_ADDR_RUSTAVELI_10'), true);
    assert.equal(container.innerHTML.includes('+995599112233'), true);
  } finally {
    env.restore();
  }
});
