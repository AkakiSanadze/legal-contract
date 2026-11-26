/**
 * PDF & Word Export Engine
 */

import { escapeHTML } from './security.js';

export class PDFExporter {
  static _titleRestoreTimer = null;
  static _restoreTitleFn = null;

  static getPartySafe(state) {
    const docType = state?.meta?.docType || 'residential_lease';
    let party = 'ხელშეკრულება';
    if (docType === 'vehicle_sale') {
      party = state.seller?.name || state.buyer?.name || 'ავტონასყიდობა';
    } else if (docType === 'commercial_lease') {
      party = state.commercial?.lessor_legal_form || state.commercial?.lessor_rep_name || state.landlord?.name || 'კომერციული_იჯარა';
    } else if (docType === 'employment_contract') {
      party = state.employer?.name || state.employee?.name || 'შრომითი_ხელშეკრულება';
    } else if (docType === 'real_estate_sale') {
      party = state.seller?.name || state.buyer?.name || 'უძრავი_ქონების_ნასყიდობა';
    } else {
      party = state.landlord?.name || (state.tenants && state.tenants[0]?.name) || 'საცხოვრებელი_ბინა';
    }
    return String(party).trim().replace(/[\s/\\?%*:|"<>]+/g, '_');
  }

  static prepareDocumentTitle(state) {
    if (this._restoreTitleFn) {
      this._restoreTitleFn();
    }
    const originalTitle = document.title;
    try {
      const partySafe = this.getPartySafe(state);
      const city = (state && state.meta && state.meta.city) ? state.meta.city.trim().replace(/[\s/\\?%*:|"<>]+/g, '_') : '';
      const rawDate = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
      const date = String(rawDate).trim().replace(/[^0-9A-Za-z._-]+/g, '_') || new Date().toISOString().split('T')[0];

      const newTitle = `ხელშეკრულება_${partySafe}${city ? '_' + city : ''}_${date}`;
      document.title = newTitle;

      const restoreTitle = () => {
        if (this._titleRestoreTimer) {
          clearTimeout(this._titleRestoreTimer);
          this._titleRestoreTimer = null;
        }
        document.title = originalTitle;
        window.removeEventListener('afterprint', restoreTitle);
        if (this._restoreTitleFn === restoreTitle) {
          this._restoreTitleFn = null;
        }
      };

      this._restoreTitleFn = restoreTitle;
      window.addEventListener('afterprint', restoreTitle);
      this._titleRestoreTimer = setTimeout(restoreTitle, 60000);
    } catch (err) {
      console.warn('Could not set custom document title', err);
    }
  }

  static validateDocumentCompleteness() {
    const container = document.getElementById('preview-paper-container');
    if (!container) return { valid: true };

    const text = container.innerText || '';
    const rawTokens = text.match(/\{\{[a-zA-Z0-9_.:]+\}\}/g) || [];
    const missingElements = container.querySelectorAll('.doc-missing');

    const missingList = new Set(rawTokens);
    missingElements.forEach(el => {
      const t = el.innerText?.trim();
      if (t) missingList.add(t);
    });

    if (missingList.size > 0) {
      return {
        valid: false,
        missing: Array.from(missingList)
      };
    }
    return { valid: true };
  }

  static showExportBlockedAlert(missingList, lang) {
    const resolvedLang = lang || (typeof window !== 'undefined' ? window.app?.state?.meta?.uiLanguage : null) || 'ka';
    const missingCount = missingList.length;
    const moreSuffix = resolvedLang === 'en'
      ? `... (+ ${missingCount - 8} more)`
      : (resolvedLang === 'ru'
          ? `... (+ ещё ${missingCount - 8})`
          : `... (+ კიდევ ${missingCount - 8})`);
    const sample = missingList.slice(0, 8).join(', ') + (missingCount > 8 ? moreSuffix : '');

    const msgKa = `დოკუმენტის ექსპორტი დაბლოკილია!\n\nხელშეკრულებაში დარჩენილია ${missingCount} შეუვსებელი ცვლადი:\n${sample}\n\nსაქართველოს სამოქალაქო კოდექსის 327-ე მუხლის თანახმად, ხელშეკრულების არსებითი პირობები უნდა იყოს განსაზღვრული. გთხოვთ შეავსოთ აღნიშნული ველები ფორმაში ექსპორტამდე.`;
    const msgEn = `Export blocked!\n\nThe document contains ${missingCount} unresolved variable(s):\n${sample}\n\nPursuant to Article 327 of the Civil Code of Georgia, material terms of the contract must be determined. Please fill in all required fields before exporting.`;
    const msgRu = `Экспорт заблокирован!\n\nДокумент содержит ${missingCount} незаполненных переменных:\n${sample}\n\nСогласно статье 327 Гражданского кодекса Грузии, существенные условия договора должны быть согласованы. Пожалуйста, заполните обязательные поля перед экспортом.`;

    const msg = resolvedLang === 'en' ? msgEn : (resolvedLang === 'ru' ? msgRu : msgKa);
    alert(msg);
  }

  static printCurrentDocument(state) {
    const check = this.validateDocumentCompleteness();
    if (!check.valid) {
      this.showExportBlockedAlert(check.missing, state?.meta?.uiLanguage);
      return false;
    }
    this.prepareDocumentTitle(state);
    window.print();
    return true;
  }

  static exportPDF(state, templates, mode = 'single') {
    return this.printCurrentDocument(state);
  }

  static exportWordDocument(state) {
    const check = this.validateDocumentCompleteness();
    if (!check.valid) {
      this.showExportBlockedAlert(check.missing, state?.meta?.uiLanguage);
      return false;
    }
    const container = document.getElementById('preview-paper-container');
    if (!container) return false;

    const rawDate = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
    const date = String(rawDate).trim().replace(/[^0-9A-Za-z._-]+/g, '_') || new Date().toISOString().split('T')[0];
    const partySafe = this.getPartySafe(state);
    const docTitle = `ხელშეკრულება_${partySafe}_${date}`;

    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>${escapeHTML(docTitle)}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: 595.3pt 841.9pt; /* A4 */
            margin: 1.0in 1.0in 1.0in 1.0in;
            mso-header-margin: 35.4pt;
            mso-footer-margin: 35.4pt;
            mso-paper-source: 0;
          }
          div.Section1 { page: Section1; }
          body {
            font-family: 'Times New Roman', 'Noto Sans Georgian', Arial, sans-serif;
            font-size: 11pt;
            line-height: 1.4;
            color: #000000;
          }
          .a4-page {
            page-break-before: auto;
            page-break-after: always;
            margin-bottom: 25px;
          }
          .a4-page:last-child {
            page-break-after: auto !important;
          }
          .doc-header-block {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 2px solid #000000;
            padding-bottom: 8px;
          }
          .doc-title {
            text-align: center;
            font-size: 14pt;
            font-weight: bold;
            margin-bottom: 6px;
            text-transform: uppercase;
          }
          .doc-header-block.annex-header {
            margin-top: 0;
            padding-top: 0;
            margin-bottom: 12px;
          }
          .annex-header--spaced {
            margin-top: 24px;
          }
          .annex-label {
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            color: #475569;
            margin-bottom: 4px;
          }
          .annex-title {
            font-size: 13pt;
            font-weight: bold;
            margin: 0 0 6px 0;
            text-transform: uppercase;
          }
          .doc-contract-no, .doc-contract-number {
            font-size: 9.5pt;
            font-weight: bold;
            margin-top: 2px;
          }
          .doc-meta-row {
            display: table;
            width: 100%;
            margin-top: 8px;
            font-size: 10.5pt;
          }
          .doc-meta-row--mt-sm {
            margin-top: 6px;
          }
          .doc-meta-row--mb-sm {
            margin-bottom: 6px;
          }
          .doc-meta-row--mb {
            margin-bottom: 8px;
          }
          .doc-meta-row > div {
            display: table-cell;
            width: 50%;
          }
          .doc-meta-row > div:last-child {
            text-align: right;
          }
          .section-title {
            font-size: 12pt;
            font-weight: bold;
            margin-top: 14px;
            margin-bottom: 6px;
            border-bottom: 1px solid #94a3b8;
            padding-bottom: 2px;
            text-transform: uppercase;
          }
          .section-title--flush {
            margin-top: 0;
          }
          .doc-section--mt {
            margin-top: 15px;
          }
          .doc-section--mt-sm {
            margin-top: 14px;
          }
          .doc-section--special {
            margin-top: 14px;
            padding-top: 10px;
            border-top: 1px solid #e2e8f0;
          }
          .clause-p {
            margin-bottom: 5px;
            text-align: justify;
          }
          .clause-p--mt-sm {
            margin-top: 6px;
          }
          .clause-p--mt {
            margin-top: 10px;
          }
          .clause-p--pre-line {
            white-space: pre-line;
          }
          .clause-p--note {
            font-size: 9pt;
            line-height: 1.5;
            color: #334155;
          }
          .doc-subhead {
            font-size: 9.5pt;
            font-weight: bold;
            margin-top: 14px;
            margin-bottom: 6px;
          }
          .doc-subhead--bi {
            font-size: 9.5pt;
            font-weight: bold;
            margin-bottom: 4px;
          }
          .doc-subhead--upper {
            font-size: 9pt;
            font-weight: bold;
            margin-bottom: 6px;
            text-transform: uppercase;
          }
          .doc-list--flush {
            margin-bottom: 0;
          }
          .doc-notice-box {
            font-size: 9pt;
            color: #475569;
            background-color: #f8fafc;
            border: 1px solid #cbd5e1;
            padding: 6px 10px;
            margin-bottom: 12px;
          }
          .doc-certification-block {
            margin-top: 24px;
            border: 1px dashed #94a3b8;
            padding: 12px 16px;
            font-size: 9pt;
            line-height: 1.5;
            color: #334155;
            page-break-inside: avoid;
          }
          .doc-certification-title {
            font-weight: bold;
            text-align: center;
            margin-bottom: 6px;
            text-transform: uppercase;
          }
          .doc-certification-row {
            display: table;
            width: 100%;
            margin-top: 14px;
            font-size: 9pt;
          }
          .doc-certification-row > span {
            display: table-cell;
            width: 50%;
          }
          .doc-certification-row > span:last-child {
            text-align: right;
          }
          .clause-num {
            font-weight: bold;
          }
          .doc-val {
            font-weight: bold;
          }
          .doc-missing {
            border-bottom: 1px dashed #000000;
            padding: 0 2px;
          }
          .doc-table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 10pt;
          }
          .doc-table th, .doc-table td {
            border: 1px solid #475569;
            padding: 5px 7px;
          }
          .doc-table th {
            background-color: #f1f5f9;
            font-weight: bold;
          }
          .doc-table--equip {
            font-size: 9.5pt;
          }
          .doc-table--equip th {
            padding: 6px 10px;
            border: 1px solid #cbd5e1;
            background-color: #f8fafc;
          }
          .doc-table--equip td {
            padding: 6px 10px;
            border: 1px solid #e2e8f0;
          }
          .doc-table th.doc-cell-right,
          .doc-table td.doc-cell-right {
            text-align: right;
          }
          .doc-table th.doc-cell-center,
          .doc-table td.doc-cell-center {
            text-align: center;
          }
          .doc-table td.doc-cell-mono {
            font-family: 'Courier New', Courier, monospace;
          }
          .doc-table td.doc-cell-empty {
            text-align: center;
            padding: 10px;
          }
          .col-w-25 { width: 25px; }
          .col-w-30 { width: 30px; }
          .col-w-40 { width: 40px; }
          .col-w-50 { width: 50px; }
          .col-w-55 { width: 55px; }
          .col-w-90 { width: 90px; }
          .col-w-120 { width: 120px; }
          .doc-signatures-container {
            margin-top: 25px;
            display: table;
            width: 100%;
            table-layout: fixed;
          }
          .doc-signatures-container--compact {
            margin-top: 25px;
          }
          .doc-signatures-container--wide {
            margin-top: 35px;
          }
          .sig-box {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding: 5px 10px;
            border-top: 1px solid #000000;
          }
          .sig-title {
            font-size: 10pt;
            font-weight: bold;
          }
          .sig-name {
            font-size: 10pt;
            margin-bottom: 6px;
          }
          .sig-sub {
            font-size: 9pt;
            color: #475569;
          }
          .sig-date {
            font-size: 9pt;
            color: #555555;
            margin-top: 6px;
          }
          .sig-space {
            height: 40px;
          }
          .sig-img {
            max-height: 40px;
            max-width: 140px;
          }
          .sig-line {
            border-bottom: 1px dotted #94a3b8;
            height: 20px;
          }
          .bilingual-header-grid, .bilingual-clause-row {
            display: table;
            width: 100%;
            table-layout: fixed;
            margin-bottom: 8px;
          }
          .bilingual-clause-row--mt-sm {
            margin-top: 10px;
          }
          .bilingual-clause-row--mt {
            margin-top: 12px;
          }
          .bilingual-clause-row--mt-md {
            margin-top: 14px;
          }
          .bilingual-clause-row--mt-lg {
            margin-top: 15px;
          }
          .bi-col {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding: 0 10px;
            text-align: justify;
          }
          .annex-photos-grid {
            display: table;
            width: 100%;
            margin-top: 8px;
          }
          .annex-photo-thumb {
            max-height: 100px;
            max-width: 150px;
          }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${container.innerHTML}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + htmlContent], {
      type: 'application/msword;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${docTitle}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }
}
