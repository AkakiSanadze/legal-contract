import assert from 'node:assert/strict';
import test from 'node:test';
import { FormController, isValidGeorgianIBAN } from '../js/form.js';
import { PDFExporter } from '../js/pdf.js';
import { SignaturePad } from '../js/signature.js';
import { StorageManager } from '../js/storage.js';
import { createMockCanvas, installDomEnv } from './helpers/dom-mock.js';

test('isValidGeorgianIBAN accepts valid Georgian IBANs (and empty) and rejects invalid IBANs', () => {
  assert.equal(isValidGeorgianIBAN(''), true);
  assert.equal(isValidGeorgianIBAN('GE29NB0000000101904917'), true);
  assert.equal(isValidGeorgianIBAN('GE29 NB00 0000 0101 9049 17'), true);
  assert.equal(isValidGeorgianIBAN('GE00NB0000000101904917'), false);
  assert.equal(isValidGeorgianIBAN('DE89370400440532013000'), false);
  assert.equal(isValidGeorgianIBAN('GE29NB123'), false);
});

test('FormController handles dates/rollover, quick-nav ID lookup, visibility toggles, and validation', () => {
  const env = installDomEnv();
  try {
    // Register quick-nav pill + accordion + visibility elements + validated inputs
    const acc1 = env.registerElement(env.createElement('div', { id: 'section-1-accordion', class: 'accordion-item' }));
    const acc6 = env.registerElement(env.createElement('div', { id: 'section-6-accordion', class: 'accordion-item' }));
    const pill = env.registerElement(env.createElement('button', { class: 'quick-nav-pill', 'data-target-acc': 'section-6-accordion' }));
    const notReEl = env.registerElement(env.createElement('div', { class: 'not-real-estate' }));
    const leaseOnlyEl = env.registerElement(env.createElement('div', { class: 'lease-only' }));

    const makeGroupInput = (path) => {
      const grp = env.registerElement(env.createElement('div', { class: 'form-group' }));
      const inp = env.createElement('input', { 'data-path': path });
      grp.appendChild(inp);
      return { grp, inp };
    };
    const ibanGrp = makeGroupInput('rent.iban');
    const reIbanGrp = makeGroupInput('real_estate.iban');
    const vinGrp = makeGroupInput('vehicle.vin');
    const yearGrp = makeGroupInput('vehicle.year');
    const mileageGrp = makeGroupInput('vehicle.mileage');

    const state = StorageManager.sanitizeData({
      meta: { docType: 'residential_lease', uiLanguage: 'en' },
      term: { start_date: '2026-01-31', duration_months: '1' },
      rent: { iban: 'BAD_IBAN' },
      real_estate: { iban: 'BAD_RE_IBAN' },
      vehicle: { vin: 'SHORT', year: '1900', mileage: '1000000' }
    });

    const fc = new FormController(state, () => {});
    assert.equal(acc1.classList.contains('open'), true);

    // Date rollover rejection
    assert.equal(fc.parseLocalIsoDate('2026-02-31'), null);
    assert.equal(fc.parseLocalIsoDate('2026-04-31'), null);
    assert.ok(fc.parseLocalIsoDate('2026-05-01') instanceof Date);
    assert.equal(state.term.end_date, '2026-02-28');

    // Quick-nav pill click opens #section-6-accordion
    pill.click();
    assert.equal(acc6.classList.contains('open'), true);
    assert.equal(pill.classList.contains('active'), true);

    // Validation on residential_lease flags rent.iban
    assert.equal(ibanGrp.grp.classList.contains('has-error'), true);

    // Visibility toggles across docTypes
    assert.equal(notReEl.classList.contains('hidden'), false);
    assert.equal(leaseOnlyEl.classList.contains('hidden'), false);

    fc.state.meta.docType = 'real_estate_sale';
    fc.updateDocTypeVisibility();
    fc.validateForm();
    assert.equal(notReEl.classList.contains('hidden'), true);
    assert.equal(leaseOnlyEl.classList.contains('hidden'), true);
    assert.equal(acc6.classList.contains('hidden'), true);
    assert.equal(reIbanGrp.grp.classList.contains('has-error'), true);

    fc.state.meta.docType = 'vehicle_sale';
    fc.updateDocTypeVisibility();
    fc.validateForm();
    assert.equal(notReEl.classList.contains('hidden'), false);
    assert.equal(leaseOnlyEl.classList.contains('hidden'), true);
    assert.equal(vinGrp.grp.classList.contains('has-error'), true);
    assert.equal(yearGrp.grp.classList.contains('has-error'), true);
    assert.equal(mileageGrp.grp.classList.contains('has-error'), true);
  } finally {
    env.restore();
  }
});

test('PDFExporter getPartySafe, completeness check, title restore timer, and Word .doc export work properly', async () => {
  const env = installDomEnv();
  try {
    assert.equal(PDFExporter.getPartySafe({ meta: { docType: 'vehicle_sale' }, seller: { name: 'A / B?' } }), 'A_B_');
    assert.equal(PDFExporter.getPartySafe({ meta: { docType: 'commercial_lease' }, commercial: { lessor_legal_form: 'Ltd Acme' } }), 'Ltd_Acme');
    assert.equal(PDFExporter.getPartySafe({ meta: { docType: 'employment_contract' }, employer: { name: 'Tech Corp' } }), 'Tech_Corp');
    assert.equal(PDFExporter.getPartySafe({ meta: { docType: 'real_estate_sale' }, buyer: { name: 'Nino' } }), 'Nino');
    assert.equal(PDFExporter.getPartySafe({ meta: { docType: 'residential_lease' }, tenants: [{ name: 'Ana' }] }), 'Ana');

    const container = env.registerElement(env.createElement('div', { id: 'preview-paper-container' }));
    const pMissing = env.createElement('p');
    pMissing.textContent = 'Valid {{missing_var}}';
    const spanMissing = env.createElement('span', { class: 'doc-missing' });
    spanMissing.textContent = 'Field X';
    container.appendChild(pMissing);
    container.appendChild(spanMissing);
    container.innerText = 'Valid {{missing_var}} Field X';

    const blocked = PDFExporter.validateDocumentCompleteness();
    assert.equal(blocked.valid, false);
    assert.deepEqual(blocked.missing, ['{{missing_var}}', 'Field X']);
    assert.equal(PDFExporter.exportWordDocument({ meta: { uiLanguage: 'en' } }), false);
    assert.equal(env.alerts.length, 1);
    assert.ok(env.alerts[0].includes('Export blocked!'));

    // Now valid content -> Word export emits UTF-8 BOM & escaped <title>
    container.innerHTML = '<div class="a4-page">Contract body</div>';
    const okWord = PDFExporter.exportWordDocument({
      meta: { docType: 'residential_lease', agreement_date: '2026-05-01', uiLanguage: 'en' },
      landlord: { name: 'Bob<&>Alice' }
    });
    assert.equal(okWord, true);
    assert.equal(env.URL._createdBlobs.length, 1);
    const blob = env.URL._createdBlobs[0];
    const bytes = new Uint8Array(await blob.arrayBuffer());
    assert.deepEqual([...bytes.slice(0, 3)], [0xef, 0xbb, 0xbf]);
    const wordText = await blob.text();
    assert.equal(wordText.includes('<title>ხელშეკრულება_Bob_&amp;_Alice_2026-05-01</title>'), true);

    const styleMatch = wordText.match(/<style>([\s\S]*?)<\/style>/);
    assert.ok(styleMatch, 'Word .doc export must embed a <style> block');
    for (const helperClass of [
      '.doc-certification-block',
      '.doc-certification-title',
      '.doc-certification-row',
      '.doc-notice-box',
      '.doc-cell-right',
      '.doc-cell-center',
      '.doc-cell-mono',
      '.doc-cell-empty',
      '.clause-p--pre-line',
      '.doc-subhead',
      '.doc-subhead--bi',
      '.doc-table--equip',
      '.sig-date',
      '.sig-sub'
    ]) {
      assert.equal(styleMatch[1].includes(helperClass), true, `Word .doc <style> must include rule for ${helperClass}`);
    }

    // prepareDocumentTitle sets title, restores on afterprint, and clears timer
    env.document.title = 'Original Doc';
    PDFExporter.prepareDocumentTitle({ meta: { docType: 'residential_lease', city: 'Tbilisi', agreement_date: '2026-05-01' }, landlord: { name: 'Giorgi' } });
    assert.equal(env.document.title, 'ხელშეკრულება_Giorgi_Tbilisi_2026-05-01');
    assert.ok(PDFExporter._titleRestoreTimer !== null);
    env.window.dispatchEvent({ type: 'afterprint' });
    assert.equal(env.document.title, 'Original Doc');
    assert.equal(PDFExporter._titleRestoreTimer, null);
  } finally {
    env.restore();
  }
});

test('SignaturePad supports incremental draw, clear, isEmpty, touchcancel, and resize aspect preservation', async () => {
  const env = installDomEnv();
  try {
    const modal = env.registerElement(env.createElement('div', { id: 'signature-modal', class: 'open' }));
    assert.ok(modal);
    const canvas = createMockCanvas(400, 200);
    const pad = new SignaturePad(canvas);

    assert.equal(pad.isEmpty(), true);
    canvas.dispatchEvent({ type: 'mousedown', button: 2, clientX: 50, clientY: 50 });
    assert.equal(pad.isEmpty(), true);

    canvas.dispatchEvent({ type: 'mousedown', button: 0, clientX: 20, clientY: 30 });
    canvas.dispatchEvent({ type: 'mousemove', clientX: 30, clientY: 40 });
    canvas.dispatchEvent({ type: 'mousemove', clientX: 40, clientY: 50 });
    assert.ok(canvas._ctx.ops.some(op => op[0] === 'quadraticCurveTo'));
    canvas.dispatchEvent({ type: 'touchcancel' });
    assert.equal(pad.isDrawing, false);
    assert.equal(pad.isEmpty(), false);

    // Trigger window resize while modal is open and check drawImage preserves 2:1 aspect ratio
    canvas._ctx.ops.length = 0;
    env.window.dispatchEvent({ type: 'resize' });
    await new Promise(resolve => setTimeout(resolve, 160));
    const drawOp = canvas._ctx.ops.find(op => op[0] === 'drawImage');
    assert.ok(drawOp, 'resize reloads image onto canvas');
    assert.equal(drawOp[4], 400);
    assert.equal(drawOp[5], 200);

    pad.clear();
    assert.equal(pad.isEmpty(), true);
    assert.equal(pad.toDataURL(), '');
  } finally {
    env.restore();
  }
});
