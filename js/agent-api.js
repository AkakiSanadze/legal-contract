/**
 * LegalTech Agent API & Hermes Agent Integration SDK
 * Version: 2.5.0-agent-ready
 * 
 * Provides:
 * 1. Global JS SDK (window.LegalTechAPI) with Bidirectional Path Aliasing
 * 2. Bi-directional postMessage bridge for iframe / sandboxed agent communication
 * 3. Deep-link URL Query & Hash auto-filler (?docType=...&preset=...&lang=...&uiLang=...&data=...)
 * 4. Contract validation, headless document inspection & export triggers
 */

import { PRESET_ALIASES, getPresetDocType, PresetsManager } from './storage.js';
import { PDFExporter } from './pdf.js';

// Bidirectional Path Aliases mapping agent-friendly / snake_case names to internal DOM data-paths
export const PATH_ALIASES = {
  // Parties
  'seller.fullName': 'seller.name',
  'seller.name': 'seller.fullName',
  'seller.personalId': 'seller.id',
  'seller.id': 'seller.personalId',

  'buyer.fullName': 'buyer.name',
  'buyer.name': 'buyer.fullName',
  'buyer.personalId': 'buyer.id',
  'buyer.id': 'buyer.personalId',

  'landlord.fullName': 'landlord.name',
  'landlord.name': 'landlord.fullName',
  'landlord.personalId': 'landlord.id',
  'landlord.id': 'landlord.personalId',

  'tenant.fullName': 'tenant.name',
  'tenant.name': 'tenant.fullName',
  'tenant.personalId': 'tenant.id',
  'tenant.id': 'tenant.personalId',

  'employer.company_name': 'employer.name',
  'employer.name': 'employer.company_name',
  'employer.tax_id': 'employer.id',
  'employer.id': 'employer.tax_id',

  'employee.fullName': 'employee.name',
  'employee.name': 'employee.fullName',
  'employee.personalId': 'employee.id',
  'employee.id': 'employee.personalId',

  // Specifications
  'real_estate.price_amount': 'real_estate.price',
  'real_estate.price': 'real_estate.price_amount',
  'real_estate.cadastral': 'real_estate.cadastral_code',
  'real_estate.cadastral_code': 'real_estate.cadastral',

  'vehicle.price_amount': 'vehicle.price',
  'vehicle.price': 'vehicle.price_amount',

  'property.cadastral': 'property.cadastral_code',
  'property.cadastral_code': 'property.cadastral',

  'employment.salary_amount': 'employment.salary',
  'employment.salary': 'employment.salary_amount',

  // Meta
  'meta.preview_language': 'meta.previewLanguage',
  'meta.previewLanguage': 'meta.preview_language',
  'meta.ui_language': 'meta.uiLanguage',
  'meta.uiLanguage': 'meta.ui_language'
};

export class LegalTechAPI {
  constructor() {
    this.version = '2.5.0-agent-ready';
    this.eventListeners = new Map();
    this.isReady = false;

    this.init();
  }

  init() {
    if (typeof window === 'undefined') return;

    // Attach to global window
    window.LegalTechAPI = this;

    // Listen for cross-origin / iframe postMessage events from Hermes Agent
    window.addEventListener('message', (event) => this.handlePostMessage(event));

    // Listen for app ready or DOMContentLoaded to parse URL parameters
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.waitForApp().then(() => this.onAppReady());
      });
    } else {
      this.waitForApp().then(() => this.onAppReady());
    }
  }

  /**
   * Waits for window.app to initialize
   */
  waitForApp(timeoutMs = 5000) {
    return new Promise((resolve) => {
      const startTime = Date.now();
      const check = () => {
        if (window.app && window.app.state && (window.app.formController || window.app.formManager)) {
          this.isReady = true;
          resolve(window.app);
        } else if (Date.now() - startTime > timeoutMs) {
          console.warn('[LegalTechAPI] Timeout waiting for window.app');
          this.isReady = true;
          resolve(window.app || null);
        } else {
          setTimeout(check, 20);
        }
      };
      check();
    });
  }

  onAppReady() {
    this.initFromUrl();
    this.emit('ready', { version: this.version });
    window.dispatchEvent(new CustomEvent('legaltech:ready', { detail: { api: this } }));
  }

  // ==========================================
  // Public SDK Methods for Agents & Humans
  // ==========================================

  getVersion() {
    return this.version;
  }

  getDocTypes() {
    return [
      'residential_lease',
      'commercial_lease',
      'vehicle_sale',
      'employment_contract',
      'real_estate_sale'
    ];
  }

  getCurrentDocType() {
    if (!window.app || !window.app.state) return 'residential_lease';
    return (window.app.state.meta && window.app.state.meta.docType) || window.app.currentDocType || 'residential_lease';
  }

  switchDocType(docType) {
    if (!window.app) throw new Error('App not ready');
    const validTypes = this.getDocTypes();
    if (!validTypes.includes(docType)) {
      throw new Error(`Invalid docType: "${docType}". Allowed types: ${validTypes.join(', ')}`);
    }

    window.app.switchDocType(docType);
    this.emit('doctypeChange', { docType });
    return { success: true, currentDocType: docType };
  }

  getPresets(docType = null) {
    const targetType = docType || this.getCurrentDocType();
    const presetMap = {
      real_estate_sale: [
        'real_estate_apartment',
        'real_estate_advance',
        'real_estate_mortgage',
        'real_estate_land',
        'real_estate_commercial'
      ],
      residential_lease: [
        'standard',
        'short_term',
        'pet_friendly',
        'premium_residential'
      ],
      commercial_lease: [
        'commercial_office',
        'commercial_retail',
        'commercial_premium'
      ],
      vehicle_sale: [
        'vehicle_standard',
        'vehicle_advance',
        'vehicle_installment',
        'vehicle_dealer',
        'vehicle_imported'
      ],
      employment_contract: [
        'employment_tech',
        'employment_sales',
        'employment_fixed'
      ]
    };
    return presetMap[targetType] || [];
  }

  applyPreset(presetName) {
    if (!window.app) throw new Error('App not ready');
    if (!presetName) throw new Error('Preset name required');

    const canonical = PRESET_ALIASES[presetName] || presetName;
    const presetDocType = getPresetDocType(canonical);

    // If preset is for a specific docType that differs from active, switch docType first
    if (presetDocType && presetDocType !== this.getCurrentDocType()) {
      window.app.switchDocType(presetDocType);
    }

    const applied = window.app.applyPreset(canonical);
    if (!applied) {
      return { success: false, error: `Unknown preset: "${presetName}" (canonical: "${canonical}")` };
    }

    this.emit('presetApplied', { presetName: canonical, state: this.getState() });
    return { success: true, presetName: canonical, docType: this.getCurrentDocType(), state: this.getState() };
  }

  getState() {
    if (!window.app || !window.app.state) return null;
    return JSON.parse(JSON.stringify(window.app.state));
  }

  getData() {
    return this.getState();
  }

  setState(partialData) {
    if (!window.app) throw new Error('App not ready');
    if (!partialData || typeof partialData !== 'object') {
      throw new Error('Data must be an object');
    }

    // Expand path aliases in incoming partialData
    const normalizedData = this.normalizeAliases(partialData);

    // Deep merge normalizedData into current state
    this.deepMergeInto(window.app.state, normalizedData);

    // If docType changed in data, switch docType
    const targetDocType = normalizedData.docType || (normalizedData.meta && normalizedData.meta.docType);
    if (targetDocType && targetDocType !== this.getCurrentDocType()) {
      window.app.switchDocType(targetDocType);
    }

    // Refresh form UI inputs
    const formCtrl = window.app.formController || window.app.formManager;
    if (formCtrl) {
      formCtrl.state = window.app.state;
      formCtrl.updateAllFieldsFromState();
      formCtrl.updateDocTypeVisibility();
    }

    // Re-render preview
    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    } else if (typeof window.app.updatePreview === 'function') {
      window.app.updatePreview();
    }

    // Save state to storage
    if (window.app.storageManager) {
      window.app.storageManager.saveData(window.app.state);
    }

    this.emit('change', { state: this.getState() });
    return { success: true, state: this.getState() };
  }

  setData(data) {
    return this.setState(data);
  }

  setField(path, value) {
    if (!window.app || !window.app.state) throw new Error('App not ready');
    if (!path || typeof path !== 'string') throw new Error('Path must be a string (e.g. "real_estate.cadastral_code")');

    // 1. Set canonical path
    this.setDeepValue(window.app.state, path, value);

    // 2. Set alias path if defined
    const aliasPath = PATH_ALIASES[path];
    if (aliasPath) {
      this.setDeepValue(window.app.state, aliasPath, value);
    }

    // 3. Update all matching DOM elements for both canonical and alias paths
    const pathsToUpdate = aliasPath ? [path, aliasPath] : [path];
    pathsToUpdate.forEach(p => {
      const elements = document.querySelectorAll(`[data-path="${p}"]`);
      elements.forEach(el => {
        if (el.type === 'checkbox') {
          el.checked = Boolean(value);
        } else if (el.type === 'radio') {
          el.checked = (el.value === String(value));
        } else {
          el.value = value != null ? String(value) : '';
        }
      });
    });

    // 4. Update form visibility / conditional blocks if needed
    const formCtrl = window.app.formController || window.app.formManager;
    if (formCtrl) {
      if (formCtrl.updateRealEstateVisibility) {
        formCtrl.updateRealEstateVisibility();
      }
      if (formCtrl.updateVisibility) {
        formCtrl.updateVisibility();
      }
      if (formCtrl.updateFormProgress) {
        formCtrl.updateFormProgress();
      }
    }

    // 5. Update preview
    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    } else if (typeof window.app.updatePreview === 'function') {
      window.app.updatePreview();
    }

    // 6. Save state
    if (window.app.storageManager) {
      window.app.storageManager.saveData(window.app.state);
    }

    this.emit('fieldChange', { path, value, aliasPath, state: this.getState() });
    return { success: true, path, value };
  }

  getField(path) {
    if (!window.app || !window.app.state) return undefined;
    let val = this.getDeepValue(window.app.state, path);
    if (val === undefined && PATH_ALIASES[path]) {
      val = this.getDeepValue(window.app.state, PATH_ALIASES[path]);
    }
    return val;
  }

  setPreviewLanguage(lang) {
    if (!window.app) throw new Error('App not ready');
    const validLangs = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'];
    if (!validLangs.includes(lang)) {
      throw new Error(`Invalid preview language: "${lang}". Allowed: ${validLangs.join(', ')}`);
    }

    // Use native App method to ensure select and form state update
    if (typeof window.app.setDocumentLanguage === 'function') {
      window.app.setDocumentLanguage(lang);
    } else {
      if (window.app.state && window.app.state.meta) {
        window.app.state.meta.previewLanguage = lang;
        window.app.state.meta.preview_language = lang;
      }
      const select = document.getElementById('preview-lang-select');
      if (select) select.value = lang;
      const previewCtrl = window.app.preview || window.app.previewManager;
      if (previewCtrl && typeof previewCtrl.update === 'function') {
        previewCtrl.update(window.app.state);
      }
    }

    this.emit('previewLanguageChange', { language: lang });
    return { success: true, language: lang };
  }

  getPreviewLanguage() {
    if (!window.app || !window.app.state) return 'ka';
    return window.app.state.meta?.previewLanguage || window.app.state.meta?.preview_language || 'ka';
  }

  setUILanguage(lang) {
    if (!window.app) throw new Error('App not ready');
    const validLangs = ['ka', 'en', 'ru'];
    if (!validLangs.includes(lang)) {
      throw new Error(`Invalid UI language: "${lang}". Allowed: ${validLangs.join(', ')}`);
    }

    if (typeof window.app.setLanguage === 'function') {
      window.app.setLanguage(lang);
    } else if (window.app.i18n && typeof window.app.i18n.setLanguage === 'function') {
      window.app.i18n.setLanguage(lang);
    }

    const select = document.getElementById('ui-lang-select');
    if (select) select.value = lang;

    this.emit('uiLanguageChange', { language: lang });
    return { success: true, language: lang };
  }

  getUILanguage() {
    if (!window.app || !window.app.state) return 'ka';
    return window.app.state.meta?.uiLanguage || window.app.state.meta?.ui_language || 'ka';
  }

  // ==========================================
  // Inspection & Content Extraction for Agents
  // ==========================================

  getPreviewHTML() {
    const container = document.getElementById('preview-paper-container');
    return container ? container.innerHTML : '';
  }

  getPreviewText() {
    const container = document.getElementById('preview-paper-container');
    return container ? (container.innerText || container.textContent || '') : '';
  }

  getDocumentMeta() {
    const state = this.getState() || {};
    const meta = state.meta || {};
    return {
      docType: this.getCurrentDocType(),
      contractNumber: meta.contract_number || '',
      city: meta.city || 'თბილისი',
      agreementDate: meta.agreement_date || '',
      previewLanguage: this.getPreviewLanguage(),
      uiLanguage: this.getUILanguage()
    };
  }

  capabilities() {
    return {
      version: this.version,
      docTypes: this.getDocTypes(),
      previewLanguages: ['ka', 'en', 'ru', 'ka_en', 'ka_ru'],
      uiLanguages: ['ka', 'en', 'ru'],
      exports: ['word', 'pdf', 'json'],
      features: [
        'deep-linking-url-query',
        'deep-linking-url-hash',
        'bidirectional-path-aliases',
        'preset-aliases',
        'postMessage-bridge',
        'offline-pwa-storage',
        'strict-input-html-escaping'
      ]
    };
  }

  validate() {
    const state = this.getState();
    if (!state) return { valid: false, errors: ['App state not available'] };

    const docType = this.getCurrentDocType();
    const errors = [];

    const checkAny = (paths, name) => {
      const val = paths.map(p => this.getDeepValue(state, p)).find(v => v !== undefined && v !== null && String(v).trim() !== '');
      if (!val) {
        errors.push({ field: paths[0], label: name, message: `სავალდებულო ველი "${name}" ცარიელია` });
      }
    };

    if (docType === 'real_estate_sale') {
      checkAny(['seller.name', 'seller.fullName'], 'გამყიდველის სახელი და გვარი');
      checkAny(['seller.id', 'seller.personalId'], 'გამყიდველის პირადი ნომერი / საიდენტიფიკაციო კოდი');
      checkAny(['seller.address'], 'გამყიდველის მისამართი');
      checkAny(['buyer.name', 'buyer.fullName'], 'მყიდველის სახელი და გვარი');
      checkAny(['buyer.id', 'buyer.personalId'], 'მყიდველის პირადი ნომერი / საიდენტიფიკაციო კოდი');
      checkAny(['buyer.address'], 'მყიდველის მისამართი');
      checkAny(['real_estate.cadastral_code', 'real_estate.cadastral'], 'საკადასტრო კოდი');
      checkAny(['real_estate.address'], 'უძრავი ქონების მისამართი');
      checkAny(['real_estate.price', 'real_estate.price_amount'], 'ნასყიდობის ფასი');
    } else if (docType === 'vehicle_sale') {
      checkAny(['seller.name', 'seller.fullName'], 'გამყიდველის სახელი და გვარი');
      checkAny(['seller.id', 'seller.personalId'], 'გამყიდველის პირადი ნომერი');
      checkAny(['buyer.name', 'buyer.fullName'], 'მყიდველის სახელი და გვარი');
      checkAny(['buyer.id', 'buyer.personalId'], 'მყიდველის პირადი ნომერი');
      checkAny(['vehicle.vin'], 'VIN კოდი');
      checkAny(['vehicle.make'], 'მარკა');
      checkAny(['vehicle.model'], 'მოდელი');
      checkAny(['vehicle.price', 'vehicle.price_amount'], 'ავტომობილის ფასი');
    } else if (docType === 'employment_contract') {
      checkAny(['employer.name', 'employer.company_name'], 'დამსაქმებლის დასახელება');
      checkAny(['employer.id', 'employer.tax_id'], 'დამსაქმებლის საიდენტიფიკაციო კოდი');
      checkAny(['employee.name', 'employee.fullName'], 'დასაქმებულის სახელი და გვარი');
      checkAny(['employee.id', 'employee.personalId'], 'დასაქმებულის პირადი ნომერი');
      checkAny(['employment.position'], 'თანამდებობა / პოზიცია');
      checkAny(['employment.salary', 'employment.salary_amount'], 'ხელფასის ოდენობა');
    } else if (docType === 'commercial_lease') {
      checkAny(['landlord.name', 'landlord.fullName'], 'გამქირავებლის სახელი / დასახელება');
      checkAny(['landlord.id', 'landlord.personalId'], 'გამქირავებლის საიდენტიფიკაციო კოდი / პ/ნ');
      checkAny(['tenant.name', 'tenant.fullName', 'tenants.0.name'], 'მოიჯარის სახელი / დასახელება');
      checkAny(['tenant.id', 'tenant.personalId', 'tenants.0.id'], 'მოიჯარის საიდენტიფიკაციო კოდი / პ/ნ');
      checkAny(['property.address'], 'კომერციული ფართის მისამართი');
      checkAny(['rent.amount'], 'საიჯარო ქირის ოდენობა');
    } else {
      // residential_lease
      checkAny(['landlord.name', 'landlord.fullName'], 'გამქირავებლის სახელი და გვარი');
      checkAny(['landlord.id', 'landlord.personalId'], 'გამქირავებლის პირადი ნომერი');
      checkAny(['tenant.name', 'tenant.fullName', 'tenants.0.name'], 'დამქირავებლის სახელი და გვარი');
      checkAny(['tenant.id', 'tenant.personalId', 'tenants.0.id'], 'დამქირავებლის პირადი ნომერი');
      checkAny(['property.address'], 'ბინის მისამართი');
      checkAny(['rent.amount'], 'თვიური ქირის ოდენობა');
    }

    return {
      valid: errors.length === 0,
      docType,
      errorCount: errors.length,
      errors
    };
  }

  exportWord(options = {}) {
    if (!window.app) throw new Error('App not ready');
    PDFExporter.exportWordDocument(window.app.state);
    return { success: true, message: 'Word export triggered' };
  }

  exportPDF(options = {}) {
    if (!window.app) throw new Error('App not ready');
    PDFExporter.exportPDF(window.app.state, window.app.templates, options.mode || 'single');
    return { success: true, message: 'PDF export triggered' };
  }

  exportJSON() {
    return JSON.stringify(this.getState(), null, 2);
  }

  importJSON(jsonOrObject) {
    let data = jsonOrObject;
    if (typeof data === 'string') {
      data = JSON.parse(data);
    }
    return this.setState(data);
  }

  // ==========================================
  // Event Subscription System
  // ==========================================

  on(eventName, callback) {
    if (!this.eventListeners.has(eventName)) {
      this.eventListeners.set(eventName, []);
    }
    this.eventListeners.get(eventName).push(callback);
    return () => this.off(eventName, callback);
  }

  off(eventName, callback) {
    if (!this.eventListeners.has(eventName)) return;
    const list = this.eventListeners.get(eventName).filter(cb => cb !== callback);
    this.eventListeners.set(eventName, list);
  }

  emit(eventName, detail) {
    if (this.eventListeners.has(eventName)) {
      this.eventListeners.get(eventName).forEach(cb => {
        try {
          cb(detail);
        } catch (e) {
          console.error(`[LegalTechAPI] Error in listener for "${eventName}":`, e);
        }
      });
    }
  }

  // ==========================================
  // URL Query & Hash Parameters Auto-filler
  // ==========================================

  initFromUrl() {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      let payloadData = null;

      // 1. Resolve docType & preset
      const docTypeParam = searchParams.get('docType') || searchParams.get('doctype') || searchParams.get('type');
      const presetParam = searchParams.get('preset');

      let targetDocType = null;
      if (docTypeParam && this.getDocTypes().includes(docTypeParam)) {
        targetDocType = docTypeParam;
      }

      // If preset given without explicit docType, infer docType from preset
      if (presetParam && !targetDocType) {
        targetDocType = getPresetDocType(presetParam);
      }

      // Switch docType if required
      if (targetDocType && targetDocType !== this.getCurrentDocType()) {
        if (window.app && window.app.switchDocType) {
          window.app.switchDocType(targetDocType);
        }
      }

      // Apply preset if provided
      if (presetParam) {
        const canonical = PRESET_ALIASES[presetParam] || presetParam;
        const presetBelongsTo = getPresetDocType(canonical);

        // Only apply preset if it matches current docType or no docType conflict
        if (!targetDocType || !presetBelongsTo || presetBelongsTo === targetDocType) {
          this.applyPreset(canonical);
        } else {
          console.warn(`[LegalTechAPI] Preset "${presetParam}" does not match requested docType "${targetDocType}"`);
        }
      }

      // 2. Check preview language
      const lang = searchParams.get('lang') || searchParams.get('previewLang') || searchParams.get('preview_lang');
      if (lang) {
        this.setPreviewLanguage(lang);
      }

      // 3. Check UI language
      const uiLang = searchParams.get('uiLang') || searchParams.get('ui_lang') || searchParams.get('uilang');
      if (uiLang) {
        this.setUILanguage(uiLang);
      }

      // 4. Check encoded data in query (?data=...) or hash (#data=...)
      const rawData = searchParams.get('data') || this.extractHashData();
      if (rawData) {
        payloadData = this.parseEncodedData(rawData);
        if (payloadData && typeof payloadData === 'object') {
          this.setState(payloadData);
        }
      }

      // 5. Check headless export parameter
      const exportType = searchParams.get('export');
      if (exportType && exportType !== 'none') {
        setTimeout(() => {
          if (exportType === 'word') this.exportWord();
          else if (exportType === 'pdf') this.exportPDF();
        }, 400);
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error parsing URL parameters:', e);
    }
  }

  extractHashData() {
    if (!window.location.hash || window.location.hash.length <= 1) return null;
    const hashStr = window.location.hash.substring(1);
    if (hashStr.startsWith('data=')) {
      return hashStr.substring(5);
    }
    if (hashStr.startsWith('{') || hashStr.startsWith('%7B')) {
      return hashStr;
    }
    return null;
  }

  parseEncodedData(raw) {
    try {
      if (raw.startsWith('%') || raw.startsWith('{')) {
        return JSON.parse(decodeURIComponent(raw));
      }
      // Try Base64 UTF-8 decode
      const bin = atob(raw);
      const decoded = decodeURIComponent(escape(bin));
      return JSON.parse(decoded);
    } catch (e) {
      try {
        return JSON.parse(raw);
      } catch (err) {
        console.warn('[LegalTechAPI] Failed to parse encoded data payload:', e);
        return null;
      }
    }
  }

  // ==========================================
  // PostMessage Bridge for Hermes Agent
  // ==========================================

  handlePostMessage(event) {
    const data = event.data;
    if (!data || typeof data !== 'object') return;

    const action = data.action || data.type;
    const requestId = data.requestId || data.id;

    if (!action || (!action.startsWith('legaltech:') && !data.isHermesAgent)) {
      return;
    }

    const command = action.replace(/^legaltech:/, '');
    let result = null;
    let error = null;

    try {
      switch (command) {
        case 'ping':
          result = { pong: true, version: this.version };
          break;
        case 'getDocTypes':
          result = this.getDocTypes();
          break;
        case 'getCurrentDocType':
          result = this.getCurrentDocType();
          break;
        case 'switchDocType':
          result = this.switchDocType(data.payload || data.docType);
          break;
        case 'getPresets':
        case 'listPresets':
          result = this.getPresets(data.payload?.docType || data.docType);
          break;
        case 'applyPreset':
          result = this.applyPreset(data.payload?.presetName || data.presetName || data.payload);
          break;
        case 'getState':
        case 'getData':
          result = this.getState();
          break;
        case 'setState':
        case 'setData':
          result = this.setState(data.payload || data.data);
          break;
        case 'setField':
          result = this.setField(data.payload?.path || data.path, data.payload?.value ?? data.value);
          break;
        case 'getField':
          result = this.getField(data.payload?.path || data.path);
          break;
        case 'setPreviewLanguage':
          result = this.setPreviewLanguage(data.payload?.lang || data.lang || data.payload);
          break;
        case 'getPreviewLanguage':
          result = this.getPreviewLanguage();
          break;
        case 'setUILanguage':
          result = this.setUILanguage(data.payload?.lang || data.lang || data.payload);
          break;
        case 'getUILanguage':
          result = this.getUILanguage();
          break;
        case 'getPreviewHTML':
          result = this.getPreviewHTML();
          break;
        case 'getPreviewText':
          result = this.getPreviewText();
          break;
        case 'getDocumentMeta':
          result = this.getDocumentMeta();
          break;
        case 'capabilities':
          result = this.capabilities();
          break;
        case 'validate':
          result = this.validate();
          break;
        case 'exportWord':
          result = this.exportWord(data.payload);
          break;
        case 'exportPDF':
          result = this.exportPDF(data.payload);
          break;
        case 'exportJSON':
          result = this.exportJSON();
          break;
        case 'importJSON':
          result = this.importJSON(data.payload || data.data);
          break;
        default:
          throw new Error(`Unknown LegalTech command: "${command}"`);
      }
    } catch (err) {
      error = err.message || String(err);
    }

    if (event.source && typeof event.source.postMessage === 'function') {
      event.source.postMessage({
        responseTo: action,
        requestId,
        success: !error,
        data: result,
        error
      }, event.origin || '*');
    }
  }

  // ==========================================
  // Helper Utilities
  // ==========================================

  normalizeAliases(source) {
    if (!source || typeof source !== 'object') return source;
    const cloned = JSON.parse(JSON.stringify(source));

    // Handle party aliases
    const partyTypes = ['seller', 'buyer', 'landlord', 'tenant', 'employee', 'employer'];
    partyTypes.forEach(p => {
      if (cloned[p] && typeof cloned[p] === 'object') {
        if (cloned[p].fullName && !cloned[p].name) cloned[p].name = cloned[p].fullName;
        if (cloned[p].name && !cloned[p].fullName) cloned[p].fullName = cloned[p].name;
        if (cloned[p].personalId && !cloned[p].id) cloned[p].id = cloned[p].personalId;
        if (cloned[p].id && !cloned[p].personalId) cloned[p].personalId = cloned[p].id;
      }
    });

    if (cloned.employer && typeof cloned.employer === 'object') {
      if (cloned.employer.company_name && !cloned.employer.name) cloned.employer.name = cloned.employer.company_name;
      if (cloned.employer.tax_id && !cloned.employer.id) cloned.employer.id = cloned.employer.tax_id;
    }

    if (cloned.real_estate && typeof cloned.real_estate === 'object') {
      if (cloned.real_estate.price_amount && !cloned.real_estate.price) cloned.real_estate.price = cloned.real_estate.price_amount;
      if (cloned.real_estate.cadastral && !cloned.real_estate.cadastral_code) cloned.real_estate.cadastral_code = cloned.real_estate.cadastral;
    }

    if (cloned.vehicle && typeof cloned.vehicle === 'object') {
      if (cloned.vehicle.price_amount && !cloned.vehicle.price) cloned.vehicle.price = cloned.vehicle.price_amount;
    }

    if (cloned.employment && typeof cloned.employment === 'object') {
      if (cloned.employment.salary_amount && !cloned.employment.salary) cloned.employment.salary = cloned.employment.salary_amount;
    }

    if (cloned.property && typeof cloned.property === 'object') {
      if (cloned.property.cadastral && !cloned.property.cadastral_code) cloned.property.cadastral_code = cloned.property.cadastral;
    }

    if (cloned.meta && typeof cloned.meta === 'object') {
      if (cloned.meta.preview_language && !cloned.meta.previewLanguage) cloned.meta.previewLanguage = cloned.meta.preview_language;
      if (cloned.meta.ui_language && !cloned.meta.uiLanguage) cloned.meta.uiLanguage = cloned.meta.ui_language;
    }

    return cloned;
  }

  deepMergeInto(target, source) {
    if (!source || typeof source !== 'object') return target;
    for (const key of Object.keys(source)) {
      if (
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key]) &&
        typeof target[key] === 'object' &&
        target[key] !== null &&
        !Array.isArray(target[key])
      ) {
        this.deepMergeInto(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
    return target;
  }

  setDeepValue(obj, path, value) {
    const parts = path.split('.');
    let curr = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (curr[part] === undefined || curr[part] === null || typeof curr[part] !== 'object') {
        curr[part] = {};
      }
      curr = curr[part];
    }
    curr[parts[parts.length - 1]] = value;
  }

  getDeepValue(obj, path) {
    const parts = path.split('.');
    let curr = obj;
    for (let i = 0; i < parts.length; i++) {
      if (curr === undefined || curr === null) return undefined;
      curr = curr[parts[i]];
    }
    return curr;
  }
}

// Instantiate and expose globally
export const agentAPI = new LegalTechAPI();
if (typeof window !== 'undefined') {
  window.LegalTechAPI = agentAPI;
}
