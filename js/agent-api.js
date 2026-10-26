/**
 * LegalTech Agent API & Hermes Agent Integration SDK
 * Version: 2.0.0-agent-ready
 * 
 * Provides:
 * 1. Global JS SDK (window.LegalTechAPI) for programmatic contract generation & manipulation
 * 2. Bi-directional postMessage bridge for iframe / sandboxed agent communication
 * 3. Deep-link URL Query & Hash auto-filler (?docType=...&preset=...&lang=...&data=...)
 * 4. Contract validation & headless document export triggers
 */

export class LegalTechAPI {
  constructor() {
    this.version = '2.0.0-agent-ready';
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
        'real_estate_house',
        'real_estate_commercial',
        'real_estate_installment'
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
        'vehicle_installment',
        'vehicle_dealer',
        'vehicle_imported'
      ],
      employment_contract: [
        'employment_tech',
        'employment_sales'
      ]
    };
    return presetMap[targetType] || [];
  }

  applyPreset(presetName) {
    if (!window.app) throw new Error('App not ready');
    window.app.applyPreset(presetName);
    this.emit('presetApplied', { presetName, state: this.getState() });
    return { success: true, presetName, state: this.getState() };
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

    // Deep merge partialData into current state
    this.deepMergeInto(window.app.state, partialData);

    // If docType changed in data, switch docType
    if (partialData.docType && partialData.docType !== window.app.currentDocType) {
      window.app.switchDocType(partialData.docType);
    }

    // Refresh form UI inputs
    const formCtrl = window.app.formController || window.app.formManager;
    if (formCtrl) {
      formCtrl.updateAllFieldsFromState();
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

    // Set value deeply in state
    this.setDeepValue(window.app.state, path, value);

    // Update all matching DOM elements
    const elements = document.querySelectorAll(`[data-path="${path}"]`);
    elements.forEach(el => {
      if (el.type === 'checkbox') {
        el.checked = Boolean(value);
      } else if (el.type === 'radio') {
        el.checked = (el.value === String(value));
      } else {
        el.value = value != null ? String(value) : '';
      }
    });

    // Update form visibility / conditional blocks if needed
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

    // Update preview
    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    } else if (typeof window.app.updatePreview === 'function') {
      window.app.updatePreview();
    }

    // Save state
    if (window.app.storageManager) {
      window.app.storageManager.saveData(window.app.state);
    }

    this.emit('fieldChange', { path, value, state: this.getState() });
    return { success: true, path, value };
  }

  getField(path) {
    if (!window.app || !window.app.state) return undefined;
    return this.getDeepValue(window.app.state, path);
  }

  setPreviewLanguage(lang) {
    if (!window.app) throw new Error('App not ready');
    const validLangs = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'];
    if (!validLangs.includes(lang)) {
      throw new Error(`Invalid preview language: "${lang}". Allowed: ${validLangs.join(', ')}`);
    }

    window.app.currentPreviewLang = lang;
    if (window.app.state && window.app.state.meta) {
      window.app.state.meta.preview_language = lang;
    }

    // Update radio button if present in UI
    const radio = document.querySelector(`input[name="preview-language"][value="${lang}"]`);
    if (radio) radio.checked = true;

    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    } else if (typeof window.app.updatePreview === 'function') {
      window.app.updatePreview();
    }

    if (window.app.storageManager) {
      window.app.storageManager.saveData(window.app.state);
    }

    this.emit('previewLanguageChange', { language: lang });
    return { success: true, language: lang };
  }

  getPreviewLanguage() {
    return window.app ? window.app.currentPreviewLang : 'ka';
  }

  setUILanguage(lang) {
    if (!window.app) throw new Error('App not ready');
    const validLangs = ['ka', 'en', 'ru'];
    if (!validLangs.includes(lang)) {
      throw new Error(`Invalid UI language: "${lang}". Allowed: ${validLangs.join(', ')}`);
    }

    if (window.app.i18n && typeof window.app.i18n.setLanguage === 'function') {
      window.app.i18n.setLanguage(lang);
    } else if (typeof window.app.applyLanguage === 'function') {
      window.app.applyLanguage(lang);
    }

    const select = document.getElementById('lang-select');
    if (select) select.value = lang;

    this.emit('uiLanguageChange', { language: lang });
    return { success: true, language: lang };
  }

  validate() {
    const state = this.getState();
    if (!state) return { valid: false, errors: ['App state not available'] };

    const docType = state.docType || (state.meta && state.meta.docType) || 'residential_lease';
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
      checkAny(['real_estate.cadastral_code'], 'საკადასტრო კოდი');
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

  exportWord() {
    if (!window.app) throw new Error('App not ready');
    if (typeof window.app.exportWord === 'function') {
      window.app.exportWord();
      return { success: true, message: 'Word export triggered' };
    }
    return { success: false, error: 'Word export method not available' };
  }

  exportPDF() {
    if (!window.app) throw new Error('App not ready');
    if (typeof window.app.exportPDF === 'function') {
      window.app.exportPDF();
      return { success: true, message: 'PDF print dialog triggered' };
    }
    return { success: false, error: 'PDF export method not available' };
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

      // 1. Check docType parameter
      const docType = searchParams.get('docType') || searchParams.get('doctype') || searchParams.get('type');
      if (docType && this.getDocTypes().includes(docType)) {
        if (window.app && window.app.switchDocType) {
          window.app.switchDocType(docType);
        }
      }

      // 2. Check preset parameter
      const preset = searchParams.get('preset');
      if (preset && window.app && window.app.applyPreset) {
        window.app.applyPreset(preset);
      }

      // 3. Check preview language
      const lang = searchParams.get('lang') || searchParams.get('previewLang');
      if (lang) {
        this.setPreviewLanguage(lang);
      }

      // 4. Check UI language
      const uiLang = searchParams.get('uiLang');
      if (uiLang) {
        this.setUILanguage(uiLang);
      }

      // 5. Check encoded data in query (?data=...) or hash (#data=...)
      const rawData = searchParams.get('data') || this.extractHashData();
      if (rawData) {
        payloadData = this.parseEncodedData(rawData);
        if (payloadData && typeof payloadData === 'object') {
          this.setState(payloadData);
        }
      }

      // 6. Check headless export parameter
      const exportType = searchParams.get('export');
      if (exportType) {
        setTimeout(() => {
          if (exportType === 'word') this.exportWord();
          else if (exportType === 'pdf') this.exportPDF();
        }, 300);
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

    // Support both Hermes Agent action naming and standard actions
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
        case 'validate':
          result = this.validate();
          break;
        case 'exportWord':
          result = this.exportWord();
          break;
        case 'exportPDF':
          result = this.exportPDF();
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
