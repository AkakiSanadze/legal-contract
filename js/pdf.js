/**
 * PDF & Word Export Engine
 */

export class PDFExporter {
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
    const originalTitle = document.title;
    try {
      const partySafe = this.getPartySafe(state);
      const city = (state && state.meta && state.meta.city) ? state.meta.city.trim().replace(/[\s/\\?%*:|"<>]+/g, '_') : '';
      const date = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
      
      const newTitle = `ხელშეკრულება_${partySafe}${city ? '_' + city : ''}_${date}`;
      document.title = newTitle;

      const restoreTitle = () => {
        document.title = originalTitle;
        window.removeEventListener('afterprint', restoreTitle);
      };

      window.addEventListener('afterprint', restoreTitle);
      setTimeout(restoreTitle, 5000);
    } catch (err) {
      console.warn('Could not set custom document title', err);
    }
  }

  static printCurrentDocument(state) {
    this.prepareDocumentTitle(state);
    window.print();
  }

  static exportPDF(state, templates, mode = 'single') {
    this.prepareDocumentTitle(state);
    window.print();
  }

  static exportWordDocument(state) {
    const container = document.getElementById('preview-paper-container');
    if (!container) return;

    const date = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
    const partySafe = this.getPartySafe(state);

    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>ხელშეკრულება_${partySafe}_${date}</title>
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
          .annex-label {
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            color: #475569;
            margin-bottom: 4px;
          }
          .doc-meta-row {
            display: table;
            width: 100%;
            margin-top: 8px;
            font-size: 10.5pt;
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
          .clause-p {
            margin-bottom: 5px;
            text-align: justify;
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
          .doc-signatures-container {
            margin-top: 25px;
            display: table;
            width: 100%;
            table-layout: fixed;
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
    a.download = `ხელშეკრულება_${partySafe}_${date}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
