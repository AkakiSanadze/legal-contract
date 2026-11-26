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

import { PRESET_ALIASES, PRESETS_BY_DOCTYPE, getPresetDocType, StorageManager } from './storage.js';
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
  'tenant.address': 'tenants.0.address',
  'tenant.phone': 'tenants.0.phone',
  'tenant.email': 'tenants.0.email',

  'employer.company_name': 'employer.name',
  'employer.name': 'employer.company_name',
  'employer.tax_id': 'employer.id',
  'employer.id': 'employer.tax_id',
  'employer.legal_address': 'employer.address',
  'employer.address': 'employer.legal_address',

  'employee.fullName': 'employee.name',
  'employee.name': 'employee.fullName',
  'employee.personalId': 'employee.id',
  'employee.id': 'employee.personalId',

  // Specifications — Commercial
  'commercial.insurance_days': 'commercial.insurance_proof_days',
  'commercial.insurance_proof_days': 'commercial.insurance_days',
  'commercial.insurance_liability_limit': 'commercial.liability_insurance_amount',
  'commercial.liability_insurance_amount': 'commercial.insurance_liability_limit',

  // Specifications — Real Estate
  'real_estate.price_amount': 'real_estate.price',
  'real_estate.price': 'real_estate.price_amount',
  'real_estate.price_currency': 'real_estate.currency',
  'real_estate.currency': 'real_estate.price_currency',
  'real_estate.cadastral': 'real_estate.cadastral_code',
  'real_estate.cadastral_code': 'real_estate.cadastral',
  'real_estate.area': 'real_estate.total_area',
  'real_estate.total_area': 'real_estate.area',
  'real_estate.earnest_amount': 'real_estate.advance_amount',
  'real_estate.advance_amount': 'real_estate.earnest_amount',
  'real_estate.has_mortgage': 'real_estate.has_existing_mortgage',
  'real_estate.has_existing_mortgage': 'real_estate.has_mortgage',
  'real_estate.mortgage_relief_days': 'real_estate.existing_mortgage_release_days',
  'real_estate.existing_mortgage_release_days': 'real_estate.mortgage_relief_days',
  'real_estate.keys_count': 'real_estate.keys_main_count',
  'real_estate.keys_main_count': 'real_estate.keys_count',
  'real_estate.co_sellers_details': 'real_estate.co_sellers_info',
  'real_estate.co_sellers_info': 'real_estate.co_sellers_details',
  'real_estate.co_buyers_details': 'real_estate.co_buyers_info',
  'real_estate.co_buyers_info': 'real_estate.co_buyers_details',
  'real_estate.remainder_payment_date': 'real_estate.remainder_date',
  'real_estate.remainder_date': 'real_estate.remainder_payment_date',
  'real_estate.own_equity_amount': 'real_estate.mortgage_own_funds',
  'real_estate.mortgage_own_funds': 'real_estate.own_equity_amount',
  'real_estate.mortgage_approval_deadline_days': 'real_estate.mortgage_disbursement_days',
  'real_estate.mortgage_disbursement_days': 'real_estate.mortgage_approval_deadline_days',
  'real_estate.registration_bearer': 'real_estate.registration_fee_payer',
  'real_estate.registration_fee_payer': 'real_estate.registration_bearer',
  'real_estate.payment_model': 'real_estate.payment_plan',
  'real_estate.payment_plan': 'real_estate.payment_model',

  // Specifications — Vehicle, Property, Employment
  'vehicle.price_amount': 'vehicle.price',
  'vehicle.price': 'vehicle.price_amount',

  'property.cadastral': 'property.cadastral_code',
  'property.cadastral_code': 'property.cadastral',

  'employment.salary_amount': 'employment.salary',
  'employment.salary': 'employment.salary_amount',
  'employment.workplace': 'employment.workplace_address',
  'employment.workplace_address': 'employment.workplace',
  'employment.working_hours': 'employment.work_hours_per_week',
  'employment.work_hours_per_week': 'employment.working_hours',

  // Meta
  'meta.preview_language': 'meta.previewLanguage',
  'meta.previewLanguage': 'meta.preview_language',
  'meta.ui_language': 'meta.uiLanguage',
  'meta.uiLanguage': 'meta.ui_language'
};

const RELATED_PATHS = {
  'tenant.name': ['tenant.fullName', 'tenants.0.name', 'commercial.lessee_legal_form'],
  'tenant.fullName': ['tenant.name', 'tenants.0.name', 'commercial.lessee_legal_form'],
  'tenants.0.name': ['tenant.name', 'tenant.fullName', 'commercial.lessee_legal_form'],
  'commercial.lessee_legal_form': ['tenant.name', 'tenant.fullName', 'tenants.0.name'],

  'tenant.id': ['tenant.personalId', 'tenants.0.id', 'commercial.lessee_id'],
  'tenant.personalId': ['tenant.id', 'tenants.0.id', 'commercial.lessee_id'],
  'tenants.0.id': ['tenant.id', 'tenant.personalId', 'commercial.lessee_id'],
  'commercial.lessee_id': ['tenant.id', 'tenant.personalId', 'tenants.0.id'],

  'tenant.address': ['tenants.0.address', 'commercial.lessee_address'],
  'tenants.0.address': ['tenant.address', 'commercial.lessee_address'],
  'commercial.lessee_address': ['tenant.address', 'tenants.0.address'],

  'tenant.phone': ['tenants.0.phone', 'commercial.lessee_phone'],
  'tenants.0.phone': ['tenant.phone', 'commercial.lessee_phone'],
  'commercial.lessee_phone': ['tenant.phone', 'tenants.0.phone'],

  'tenant.email': ['tenants.0.email', 'commercial.lessee_email'],
  'tenants.0.email': ['tenant.email', 'commercial.lessee_email'],
  'commercial.lessee_email': ['tenant.email', 'tenants.0.email'],

  'landlord.name': ['landlord.fullName', 'commercial.lessor_legal_form'],
  'landlord.fullName': ['landlord.name', 'commercial.lessor_legal_form'],
  'commercial.lessor_legal_form': ['landlord.name', 'landlord.fullName'],

  'landlord.id': ['landlord.personalId', 'commercial.lessor_id'],
  'landlord.personalId': ['landlord.id', 'commercial.lessor_id'],
  'commercial.lessor_id': ['landlord.id', 'landlord.personalId'],

  'landlord.address': ['commercial.lessor_address'],
  'commercial.lessor_address': ['landlord.address'],

  'landlord.phone': ['commercial.lessor_phone'],
  'commercial.lessor_phone': ['landlord.phone'],

  'landlord.email': ['commercial.lessor_email'],
  'commercial.lessor_email': ['landlord.email']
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
    return (window.app.state.meta && window.app.state.meta.docType) || 'residential_lease';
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
    return PRESETS_BY_DOCTYPE[targetType] ? [...PRESETS_BY_DOCTYPE[targetType]] : [];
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

    const stateSnapshot = this.getState();
    this.emit('presetApplied', { presetName: canonical, state: stateSnapshot });
    return { success: true, presetName: canonical, docType: this.getCurrentDocType(), state: stateSnapshot };
  }

  getState() {
    if (!window.app || !window.app.state) return null;
    return structuredClone(window.app.state);
  }

  getData() {
    return this.getState();
  }

  setState(partialData) {
    if (!window.app) throw new Error('App not ready');
    if (!partialData || typeof partialData !== 'object') {
      throw new Error('Data must be an object');
    }

    // 1. Detect targetDocType BEFORE mutating window.app.state so switchDocType does not wipe incoming fields
    const requestedDocType = partialData.docType || (partialData.meta && partialData.meta.docType);
    if (requestedDocType && this.getDocTypes().includes(requestedDocType)) {
      if (requestedDocType !== this.getCurrentDocType()) {
        window.app.switchDocType(requestedDocType);
      }
    }

    // 2. Expand path aliases in incoming partialData
    const normalizedData = this.normalizeAliases(partialData);
    if (requestedDocType && this.getDocTypes().includes(requestedDocType)) {
      if (!normalizedData.meta || typeof normalizedData.meta !== 'object') {
        normalizedData.meta = {};
      }
      normalizedData.meta.docType = requestedDocType;
    }

    // 3. Merge into the current model, sync cross-model party structures, then constrain to schema.
    const nextState = structuredClone(window.app.state);
    this.deepMergeInto(nextState, normalizedData);
    this.syncCrossModelState(nextState, normalizedData);
    window.app.state = StorageManager.sanitizeData(nextState);

    // 4. Sync languages if passed in meta
    if (normalizedData.meta?.previewLanguage !== undefined) {
      const prevSelect = document.getElementById('preview-lang-select');
      if (prevSelect) prevSelect.value = window.app.state.meta.previewLanguage;
    }
    if (normalizedData.meta?.uiLanguage !== undefined && typeof window.app.applyTranslations === 'function') {
      window.app.applyTranslations(window.app.state.meta.uiLanguage);
    }

    // 5. Refresh form UI inputs & dynamic lists (updateAllFieldsFromState runs visibility, validation & progress)
    const formCtrl = window.app.formController || window.app.formManager;
    if (formCtrl) {
      formCtrl.state = window.app.state;
      formCtrl.updateAllFieldsFromState();
    }
    if (typeof window.app.updateDocTypeUI === 'function') {
      window.app.updateDocTypeUI(this.getCurrentDocType());
    }
    if (typeof window.app.renderSignatureBoxes === 'function') {
      window.app.renderSignatureBoxes();
    }

    // 6. Re-render preview
    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    }

    // 7. Save state to storage
    StorageManager.saveData(window.app.state);

    const stateSnapshot = this.getState();
    this.emit('change', { state: stateSnapshot });
    return { success: true, state: stateSnapshot };
  }

  setData(data) {
    return this.setState(data);
  }

  setField(path, value) {
    if (!window.app || !window.app.state) throw new Error('App not ready');
    if (!path || typeof path !== 'string') throw new Error('Path must be a string (e.g. "real_estate.cadastral_code")');

    const aliasPath = PATH_ALIASES[path];
    if (path === 'meta.docType') {
      this.switchDocType(value);
      const sanitizedValue = this.getDeepValue(window.app.state, 'meta.docType') ?? value;
      this.emit('fieldChange', { path, value: sanitizedValue, aliasPath, state: this.getState() });
      return { success: true, path, value: sanitizedValue };
    }
    if (path === 'meta.previewLanguage' || path === 'meta.preview_language') {
      this.setPreviewLanguage(value);
      const sanitizedValue = this.getDeepValue(window.app.state, 'meta.previewLanguage') ?? value;
      this.emit('fieldChange', { path, value: sanitizedValue, aliasPath, state: this.getState() });
      return { success: true, path, value: sanitizedValue };
    }
    if (path === 'meta.uiLanguage' || path === 'meta.ui_language') {
      this.setUILanguage(value);
      const sanitizedValue = this.getDeepValue(window.app.state, 'meta.uiLanguage') ?? value;
      this.emit('fieldChange', { path, value: sanitizedValue, aliasPath, state: this.getState() });
      return { success: true, path, value: sanitizedValue };
    }

    const extraPaths = this.getRelatedPaths(path);
    const pathsToUpdate = Array.from(new Set([path, aliasPath, ...extraPaths].filter(Boolean)));
    const targetPath = pathsToUpdate.find(candidate => this.getDeepValue(window.app.state, candidate) !== undefined);
    if (!targetPath) throw new Error(`Unknown field path: "${path}"`);

    const currentValue = this.getDeepValue(window.app.state, targetPath);
    let safeValue = value;
    if (typeof currentValue === 'string') {
      if (value !== null && typeof value === 'object') throw new Error('Field value must be text or a number');
      safeValue = value == null ? '' : String(value);
    } else if (typeof currentValue === 'boolean') {
      if (typeof value !== 'boolean') throw new Error('Field value must be true or false');
    } else if (typeof currentValue === 'number') {
      safeValue = Number(value);
      if (!Number.isFinite(safeValue)) throw new Error('Field value must be a finite number');
    } else if (Array.isArray(currentValue)) {
      if (!Array.isArray(value)) throw new Error('Field value must be an array');
    } else if (currentValue && typeof currentValue === 'object') {
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Field value must be an object');
    }

    this.setDeepValue(window.app.state, targetPath, safeValue);
    for (const candidate of pathsToUpdate) {
      if (candidate !== targetPath && this.getDeepValue(window.app.state, candidate) !== undefined) {
        this.setDeepValue(window.app.state, candidate, safeValue);
      }
    }
    if (targetPath === 'employment.term_type') {
      const isFixed = (safeValue === 'fixed_term' || safeValue === 'fixed');
      this.setDeepValue(window.app.state, 'employment.is_fixed_term', isFixed);
      pathsToUpdate.push('employment.is_fixed_term');
    }
    window.app.state = StorageManager.sanitizeData(window.app.state);
    const sanitizedValue = this.getDeepValue(window.app.state, targetPath);

    // 4. Update all matching DOM elements for canonical, alias, and related paths
    pathsToUpdate.forEach(p => {
      const domVal = this.getDeepValue(window.app.state, p);
      const val = domVal !== undefined ? domVal : sanitizedValue;
      const escP = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(p) : p.replace(/["\\]/g, '\\$&');
      const elements = document.querySelectorAll(`[data-path="${escP}"]`);
      elements.forEach(el => {
        if (el.type === 'checkbox') {
          el.checked = Boolean(val);
        } else if (el.type === 'radio') {
          el.checked = (el.value === String(val));
        } else {
          el.value = val != null ? String(val) : '';
        }
      });
    });

    // 5. Update form visibility, date sync, dynamic lists, validation & signature boxes
    const formCtrl = window.app.formController || window.app.formManager;
    if (formCtrl) {
      formCtrl.state = window.app.state;
      if (pathsToUpdate.some(p => p === 'tenants' || p.startsWith('tenants.')) && typeof formCtrl.renderDynamicTenants === 'function') {
        formCtrl.renderDynamicTenants();
      }
      if (pathsToUpdate.some(p => p.startsWith('occupants')) && typeof formCtrl.renderDynamicOccupants === 'function') {
        formCtrl.renderDynamicOccupants();
      }
      if (pathsToUpdate.some(p => p.startsWith('inventory')) && typeof formCtrl.renderDynamicInventory === 'function') {
        formCtrl.renderDynamicInventory();
      }
      if (pathsToUpdate.some(p => p.startsWith('handover.defects')) && typeof formCtrl.renderDynamicDefects === 'function') {
        formCtrl.renderDynamicDefects();
      }
      if (pathsToUpdate.some(p => p.includes('equipment')) && typeof formCtrl.renderDynamicEquipment === 'function') {
        formCtrl.renderDynamicEquipment();
        if (typeof formCtrl.renderEmploymentEquipment === 'function') formCtrl.renderEmploymentEquipment();
      }
      if (pathsToUpdate.some(p => p.startsWith('installments')) && typeof formCtrl.renderDynamicInstallments === 'function') {
        formCtrl.renderDynamicInstallments();
      }
      if (pathsToUpdate.some(p => p.startsWith('term.')) && typeof formCtrl.calculateDatesAndDuration === 'function') {
        const src = pathsToUpdate.includes('term.end_date') ? 'end' : (pathsToUpdate.includes('term.start_date') ? 'start' : (pathsToUpdate.includes('term.duration_months') ? 'duration' : 'auto'));
        formCtrl.calculateDatesAndDuration(src);
      }
      if (typeof formCtrl.updateDocTypeVisibility === 'function') {
        formCtrl.updateDocTypeVisibility();
      }
      if (typeof formCtrl.validateForm === 'function') {
        formCtrl.validateForm();
      }
      if (typeof formCtrl.updateFormProgress === 'function') {
        formCtrl.updateFormProgress();
      }
    }
    if (pathsToUpdate.some(p => p === 'handover.photos' || p.startsWith('handover.photos.'))) {
      window.app.renderPhotoThumbnails?.();
    }
    if (typeof window.app.renderSignatureBoxes === 'function') {
      window.app.renderSignatureBoxes();
    }

    // 6. Update preview
    const previewCtrl = window.app.preview || window.app.previewManager;
    if (previewCtrl && typeof previewCtrl.update === 'function') {
      previewCtrl.update(window.app.state);
    }

    // 7. Save state
    StorageManager.saveData(window.app.state);

    this.emit('fieldChange', { path, value: sanitizedValue, aliasPath, state: this.getState() });
    return { success: true, path, value: sanitizedValue };
  }

  getField(path) {
    if (!window.app || !window.app.state) return undefined;
    let val = this.getDeepValue(window.app.state, path);
    if (val === undefined && PATH_ALIASES[path]) {
      val = this.getDeepValue(window.app.state, PATH_ALIASES[path]);
    }
    if (val === undefined) {
      for (const rel of this.getRelatedPaths(path)) {
        val = this.getDeepValue(window.app.state, rel);
        if (val !== undefined) break;
      }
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
    if (!state) {
      return {
        valid: false,
        docType: this.getCurrentDocType(),
        errorCount: 1,
        errors: [{ field: 'state', label: 'State', message: 'App state not available' }]
      };
    }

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
      checkAny(['commercial.lessor_legal_form', 'commercial.lessor_rep_name', 'landlord.name', 'landlord.fullName'], 'გამქირავებლის სახელი / დასახელება');
      checkAny(['commercial.lessor_id', 'landlord.id', 'landlord.personalId'], 'გამქირავებლის საიდენტიფიკაციო კოდი / პ/ნ');
      checkAny(['commercial.lessee_legal_form', 'commercial.lessee_rep_name', 'tenant.name', 'tenant.fullName', 'tenants.0.name'], 'მოიჯარის სახელი / დასახელება');
      checkAny(['commercial.lessee_id', 'tenant.id', 'tenant.personalId', 'tenants.0.id'], 'მოიჯარის საიდენტიფიკაციო კოდი / პ/ნ');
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
    let searchParams;
    try {
      searchParams = new URLSearchParams(window.location.search);
    } catch (e) {
      console.warn('[LegalTechAPI] Error parsing URL query string:', e);
      return;
    }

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

    // 1. Switch docType if required
    try {
      if (targetDocType && targetDocType !== this.getCurrentDocType()) {
        if (window.app && typeof window.app.switchDocType === 'function') {
          window.app.switchDocType(targetDocType);
        }
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error switching docType from URL:', e);
    }

    // 2. Apply preset if provided
    try {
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
    } catch (e) {
      console.warn('[LegalTechAPI] Error applying preset from URL:', e);
    }

    // 3. Check preview language
    try {
      const lang = searchParams.get('lang') || searchParams.get('previewLang') || searchParams.get('preview_lang');
      if (lang) {
        this.setPreviewLanguage(lang);
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error setting preview language from URL:', e);
    }

    // 4. Check UI language
    try {
      const uiLang = searchParams.get('uiLang') || searchParams.get('ui_lang') || searchParams.get('uilang');
      if (uiLang) {
        this.setUILanguage(uiLang);
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error setting UI language from URL:', e);
    }

    // 5. Check encoded data in query (?data=...) or hash (#data=...)
    try {
      const rawData = searchParams.get('data') || this.extractHashData();
      if (rawData) {
        const payloadData = this.parseEncodedData(rawData);
        if (payloadData && typeof payloadData === 'object') {
          this.setState(payloadData);
        }
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error applying data from URL:', e);
    }

    // 6. Check headless export parameter
    try {
      const exportType = searchParams.get('export');
      if (exportType && exportType !== 'none') {
        setTimeout(() => {
          try {
            if (exportType === 'word') this.exportWord();
            else if (exportType === 'pdf') this.exportPDF();
          } catch (e) {
            console.warn('[LegalTechAPI] Error running URL export:', e);
          }
        }, 400);
      }
    } catch (e) {
      console.warn('[LegalTechAPI] Error scheduling export from URL:', e);
    }
  }

  extractHashData() {
    if (!window.location.hash || window.location.hash.length <= 1) return null;
    const hashStr = window.location.hash.substring(1);
    const dataPart = hashStr.split('&').find(p => p.startsWith('data='));
    if (dataPart) {
      return dataPart.substring(5);
    }
    if (hashStr.startsWith('{') || hashStr.startsWith('%7B')) {
      return hashStr;
    }
    return null;
  }

  parseEncodedData(raw) {
    if (typeof raw !== 'string' || !raw) return null;
    try {
      const trimmed = raw.trim();
      if (trimmed.startsWith('{')) {
        try {
          return JSON.parse(trimmed);
        } catch {
          return JSON.parse(decodeURIComponent(trimmed));
        }
      }
      if (trimmed.startsWith('%')) {
        return JSON.parse(decodeURIComponent(trimmed));
      }

      // Restore '+' from ?data=... query-string decoding and convert Base64URL to standard Base64
      let b64 = raw.replace(/ /g, '+').replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '');
      const pad = b64.length % 4;
      if (pad === 2) b64 += '==';
      else if (pad === 3) b64 += '=';
      else if (pad === 1) throw new Error('Invalid base64 string');

      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      try {
        return JSON.parse(decoded);
      } catch {
        return JSON.parse(decodeURIComponent(decoded));
      }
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
    if (!this.isTrustedMessage(event)) return;

    const data = event.data;
    if (!data || typeof data !== 'object') return;

    const action = data.action || data.type;
    const requestId = data.requestId || data.id;

    if (typeof action !== 'string' || (!action.startsWith('legaltech:') && !data.isHermesAgent)) {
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
        case 'switchDocType': {
          const docType = typeof data.payload === 'string' ? data.payload : (data.payload?.docType || data.docType);
          result = this.switchDocType(docType);
          break;
        }
        case 'getPresets':
        case 'listPresets': {
          const docType = typeof data.payload === 'string' ? data.payload : (data.payload?.docType || data.docType);
          result = this.getPresets(docType);
          break;
        }
        case 'applyPreset': {
          const presetName = typeof data.payload === 'string' ? data.payload : (data.payload?.presetName || data.payload?.preset || data.presetName || data.preset);
          result = this.applyPreset(presetName);
          break;
        }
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
        case 'setPreviewLanguage': {
          const lang = typeof data.payload === 'string' ? data.payload : (data.payload?.lang || data.payload?.language || data.lang || data.language);
          result = this.setPreviewLanguage(lang);
          break;
        }
        case 'getPreviewLanguage':
          result = this.getPreviewLanguage();
          break;
        case 'setUILanguage': {
          const uiLang = typeof data.payload === 'string' ? data.payload : (data.payload?.lang || data.payload?.language || data.lang || data.language);
          result = this.setUILanguage(uiLang);
          break;
        }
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
      }, event.origin);
    }
  }

  isTrustedMessage(event) {
    if (!event || !event.source || typeof window === 'undefined' || window.location.origin === 'null') return false;
    if (event.source !== window.parent && event.source !== window.opener) return false;

    const trustedOrigins = new Set([window.location.origin]);
    const config = document.querySelector('meta[name="legaltech-trusted-origins"]')?.content || '';
    for (const value of config.split(/[\s,]+/).filter(Boolean)) {
      try {
        const parsed = new URL(value);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          trustedOrigins.add(parsed.origin);
        }
      } catch {
        // Ignore malformed entries; a bad configuration must not widen access.
      }
    }

    return trustedOrigins.has(event.origin);
  }

  // ==========================================
  // Helper Utilities
  // ==========================================

  normalizeAliases(source) {
    if (!source || typeof source !== 'object') return source;
    const cloned = structuredClone(source);

    // Handle party aliases (non-canonical -> canonical)
    const partyTypes = ['seller', 'buyer', 'landlord', 'tenant', 'employee', 'employer'];
    partyTypes.forEach(p => {
      if (cloned[p] && typeof cloned[p] === 'object') {
        if (cloned[p].fullName !== undefined && cloned[p].name === undefined) cloned[p].name = cloned[p].fullName;
        if (cloned[p].personalId !== undefined && cloned[p].id === undefined) cloned[p].id = cloned[p].personalId;
      }
    });

    if (cloned.employer && typeof cloned.employer === 'object') {
      if (cloned.employer.company_name !== undefined && cloned.employer.name === undefined) cloned.employer.name = cloned.employer.company_name;
      if (cloned.employer.tax_id !== undefined && cloned.employer.id === undefined) cloned.employer.id = cloned.employer.tax_id;
      if (cloned.employer.legal_address !== undefined && cloned.employer.address === undefined) cloned.employer.address = cloned.employer.legal_address;
    }

    if (cloned.commercial && typeof cloned.commercial === 'object') {
      const comm = cloned.commercial;
      if (comm.insurance_days !== undefined && comm.insurance_proof_days === undefined) comm.insurance_proof_days = comm.insurance_days;
      if (comm.insurance_liability_limit !== undefined && comm.liability_insurance_amount === undefined) comm.liability_insurance_amount = comm.insurance_liability_limit;
    }

    if (cloned.real_estate && typeof cloned.real_estate === 'object') {
      const re = cloned.real_estate;
      if (re.price_amount !== undefined && re.price === undefined) re.price = re.price_amount;
      if (re.price_currency !== undefined && re.currency === undefined) re.currency = re.price_currency;
      if (re.cadastral !== undefined && re.cadastral_code === undefined) re.cadastral_code = re.cadastral;
      if (re.area !== undefined && re.total_area === undefined) re.total_area = re.area;
      if (re.earnest_amount !== undefined && re.advance_amount === undefined) re.advance_amount = re.earnest_amount;
      if (re.has_mortgage !== undefined && re.has_existing_mortgage === undefined) re.has_existing_mortgage = re.has_mortgage;
      if (re.mortgage_relief_days !== undefined && re.existing_mortgage_release_days === undefined) re.existing_mortgage_release_days = re.mortgage_relief_days;
      if (re.keys_count !== undefined && re.keys_main_count === undefined) re.keys_main_count = re.keys_count;
      if (re.co_sellers_details !== undefined && re.co_sellers_info === undefined) re.co_sellers_info = re.co_sellers_details;
      if (re.co_buyers_details !== undefined && re.co_buyers_info === undefined) re.co_buyers_info = re.co_buyers_details;
      if (re.remainder_payment_date !== undefined && re.remainder_date === undefined) re.remainder_date = re.remainder_payment_date;
      if (re.own_equity_amount !== undefined && re.mortgage_own_funds === undefined) re.mortgage_own_funds = re.own_equity_amount;
      if (re.mortgage_approval_deadline_days !== undefined && re.mortgage_disbursement_days === undefined) re.mortgage_disbursement_days = re.mortgage_approval_deadline_days;
      if (re.registration_bearer !== undefined && re.registration_fee_payer === undefined) re.registration_fee_payer = re.registration_bearer;
      // Both payment_model and payment_plan exist in EMPTY_FORM_DATA, so keep bidirectional sync
      if (re.payment_model !== undefined && re.payment_plan === undefined) re.payment_plan = re.payment_model;
      if (re.payment_plan !== undefined && re.payment_model === undefined) re.payment_model = re.payment_plan;
    }

    if (cloned.vehicle && typeof cloned.vehicle === 'object') {
      if (cloned.vehicle.price_amount !== undefined && cloned.vehicle.price === undefined) cloned.vehicle.price = cloned.vehicle.price_amount;
    }

    if (cloned.employment && typeof cloned.employment === 'object') {
      const emp = cloned.employment;
      if (emp.salary_amount !== undefined && emp.salary === undefined) emp.salary = emp.salary_amount;
      if (emp.workplace !== undefined && emp.workplace_address === undefined) emp.workplace_address = emp.workplace;
      if (emp.working_hours !== undefined && emp.work_hours_per_week === undefined) emp.work_hours_per_week = emp.working_hours;
    }

    if (cloned.property && typeof cloned.property === 'object') {
      if (cloned.property.cadastral !== undefined && cloned.property.cadastral_code === undefined) cloned.property.cadastral_code = cloned.property.cadastral;
    }

    if (cloned.meta && typeof cloned.meta === 'object') {
      if (cloned.meta.preview_language !== undefined && cloned.meta.previewLanguage === undefined) cloned.meta.previewLanguage = cloned.meta.preview_language;
      if (cloned.meta.ui_language !== undefined && cloned.meta.uiLanguage === undefined) cloned.meta.uiLanguage = cloned.meta.ui_language;
    }

    return cloned;
  }

  syncCrossModelState(state, incomingNormalized = {}) {
    if (!state || typeof state !== 'object') return;
    if (!Array.isArray(state.tenants) || state.tenants.length === 0) {
      state.tenants = [{ name: '', id: '', address: '', phone: '', email: '', signature: '' }];
    }
    if (!state.commercial || typeof state.commercial !== 'object') {
      state.commercial = {};
    }

    const incComm = (incomingNormalized.commercial && typeof incomingNormalized.commercial === 'object')
      ? incomingNormalized.commercial
      : {};

    // If incoming had tenant.*, sync into tenants[0] and commercial.lessee_* (without attaching state.tenant)
    if (incomingNormalized.tenant && typeof incomingNormalized.tenant === 'object') {
      const t = incomingNormalized.tenant;
      const t0 = state.tenants[0];
      const incT0 = Array.isArray(incomingNormalized.tenants) ? incomingNormalized.tenants[0] : undefined;
      if (t.name !== undefined) {
        if (incT0?.name === undefined) t0.name = t.name;
        if (incComm.lessee_legal_form === undefined) state.commercial.lessee_legal_form = t.name;
      }
      if (t.id !== undefined) {
        if (incT0?.id === undefined) t0.id = t.id;
        if (incComm.lessee_id === undefined) state.commercial.lessee_id = t.id;
      }
      if (t.address !== undefined) {
        if (incT0?.address === undefined) t0.address = t.address;
        if (incComm.lessee_address === undefined) state.commercial.lessee_address = t.address;
      }
      if (t.phone !== undefined) {
        if (incT0?.phone === undefined) t0.phone = t.phone;
        if (incComm.lessee_phone === undefined) state.commercial.lessee_phone = t.phone;
      }
      if (t.email !== undefined) {
        if (incT0?.email === undefined) t0.email = t.email;
        if (incComm.lessee_email === undefined) state.commercial.lessee_email = t.email;
      }
    }

    // If incoming had landlord.*, sync into commercial.lessor_* unless explicitly overridden
    if (incomingNormalized.landlord && typeof incomingNormalized.landlord === 'object') {
      const l = incomingNormalized.landlord;
      if (l.name !== undefined && incComm.lessor_legal_form === undefined) state.commercial.lessor_legal_form = l.name;
      if (l.id !== undefined && incComm.lessor_id === undefined) state.commercial.lessor_id = l.id;
      if (l.address !== undefined && incComm.lessor_address === undefined) state.commercial.lessor_address = l.address;
      if (l.phone !== undefined && incComm.lessor_phone === undefined) state.commercial.lessor_phone = l.phone;
      if (l.email !== undefined && incComm.lessor_email === undefined) state.commercial.lessor_email = l.email;
    }
  }

  getRelatedPaths(path) {
    return RELATED_PATHS[path] || [];
  }

  deepMergeInto(target, source) {
    if (!source || typeof source !== 'object') return target;
    for (const key of Object.keys(source)) {
      if (key === '__proto__' || key === 'prototype' || key === 'constructor') continue;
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
    if (parts.some(part => part === '__proto__' || part === 'prototype' || part === 'constructor')) {
      throw new Error('Invalid field path');
    }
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
    if (parts.some(part => part === '__proto__' || part === 'prototype' || part === 'constructor')) return undefined;
    let curr = obj;
    for (let i = 0; i < parts.length; i++) {
      if (curr === undefined || curr === null) return undefined;
      curr = curr[parts[i]];
    }
    return curr;
  }
}

// Instantiate and expose globally via init()
export const agentAPI = new LegalTechAPI();
