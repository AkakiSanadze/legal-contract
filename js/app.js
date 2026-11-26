/**
 * Main Application Orchestrator
 * Integrates Drafts, Presets, Bilingual Preview, Photos, Word Export, and Sharing
 */

import { UI_TRANSLATIONS } from './i18n.js';
import { TEMPLATES } from './templates.js';
import {
  StorageManager,
  DraftsManager,
  PresetsManager,
  LinkShare,
  getStarterModelForDocType,
  getEmptyFormData,
  deepMerge
} from './storage.js';
import { escapeHTML, safeImageDataUrl } from './security.js';
import { FormController } from './form.js';
import { DocumentPreview } from './preview.js';
import { SignaturePad } from './signature.js';
import { PDFExporter } from './pdf.js';
import { agentAPI } from './agent-api.js';

function readLocalSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocalSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Theme selection remains usable when browser storage is unavailable.
  }
}

const VALID_LANGS = ['ka', 'en', 'ru'];

const DOCTYPE_SHORT_KEY = {
  residential_lease: 'residential',
  commercial_lease: 'commercial',
  vehicle_sale: 'vehicle',
  employment_contract: 'employment',
  real_estate_sale: 'real_estate'
};

class App {
  constructor() {
    this.templates = TEMPLATES;
    this.agentAPI = agentAPI;
    this._previewRaf = null;
    this._lastSigBoxKey = '';
    this._sigModalTimer = null;
    this.toastTimeout = null;

    const storedLang = readLocalSetting('legal_contract_ui_lang');
    const validStoredLang = VALID_LANGS.includes(storedLang) ? storedLang : null;

    // Check if loaded from a share link
    const sharedData = LinkShare.loadFromShareLink();
    if (sharedData) {
      const sharedDocType = sharedData.docType || (sharedData.meta && sharedData.meta.docType) || 'residential_lease';
      const baseDefault = getStarterModelForDocType(sharedDocType);
      this.state = StorageManager.sanitizeData(deepMerge(baseDefault, sharedData));
      if (validStoredLang && !sharedData.meta?.uiLanguage) {
        this.state.meta.uiLanguage = validStoredLang;
      }
      StorageManager.saveData(this.state);
      const uiLang = this.state.meta?.uiLanguage || 'ka';
      this.showToast(UI_TRANSLATIONS[uiLang]?.['msg.share_loaded'] || 'ხელშეკრულება ჩაიტვირთა გაზიარებული ბმულიდან!');
    } else {
      this.state = StorageManager.loadData();
      if (validStoredLang && this.state?.meta) {
        this.state.meta.uiLanguage = validStoredLang;
      }
    }

    this.init();
  }

  init() {
    this.initUI();
    this.initSignatureModal();
    this.initAboutFaqModal();
    this.initServiceWorker();
  }

  initUI() {
    // 1. Language selector
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect) {
      langSelect.value = this.state.meta.uiLanguage || 'ka';
      langSelect.addEventListener('change', (e) => {
        this.setLanguage(e.target.value);
      });
    }

    // 2. Initialize Document Preview
    const previewContainer = document.getElementById('preview-paper-container');
    this.preview = new DocumentPreview(previewContainer, this.templates);

    // 3. Initialize Form Controller (coalesce preview + signature re-renders via rAF)
    this.formController = new FormController(this.state, (updatedState) => {
      this.state = updatedState;
      if (!this._previewRaf) {
        this._previewRaf = requestAnimationFrame(() => {
          this._previewRaf = null;
          this.preview.update(this.state);
          this.renderSignatureBoxes();
        });
      }
    });
    this.accessibleControlId = 0;
    this.syncAccessibleFormControls();
    this.formAccessibilityObserver = new MutationObserver((records) => {
      records.flatMap(record => Array.from(record.addedNodes))
        .filter(node => node.nodeType === Node.ELEMENT_NODE)
        .forEach(node => this.syncAccessibleFormControls(node));
    });
    this.formAccessibilityObserver.observe(document.getElementById('form-column') || document.body, { childList: true, subtree: true });
    this.formManager = this.formController;
    this.previewManager = this.preview;

    // 4. Document Type Switcher Dropdown in Header
    const docTypeSelect = document.getElementById('doctype-select');
    if (docTypeSelect) {
      docTypeSelect.value = this.state.meta.docType || 'residential_lease';
      docTypeSelect.addEventListener('change', (e) => {
        this.switchDocType(e.target.value);
      });
    }

    // Initial render & sync
    const initLang = this.state.meta.uiLanguage || 'ka';
    document.documentElement.lang = initLang;
    this.applyTranslations(initLang);
    this.formController.updateDocTypeVisibility();
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.initDraftsDropdown();
    this.initThemeManager();

    // Sync --app-header-height for sticky mobile tabs
    const appHeader = document.querySelector('.app-header');
    if (appHeader) {
      const syncHeaderHeight = () => {
        document.documentElement.style.setProperty('--app-header-height', `${appHeader.offsetHeight}px`);
      };
      syncHeaderHeight();
      if (typeof ResizeObserver !== 'undefined') {
        this._headerResizeObserver = new ResizeObserver(syncHeaderHeight);
        this._headerResizeObserver.observe(appHeader);
      }
      window.addEventListener('resize', syncHeaderHeight);
    }

    // Ensure preview fits width gracefully on load
    requestAnimationFrame(() => {
      setTimeout(() => this.preview && this.preview.fitToWidth(), 40);
      setTimeout(() => this.preview && this.preview.fitToWidth(), 200);
    });

    // 5. Header Actions (Share Link, Word Export, Backup, Clear)
    const shareBtn = document.getElementById('btn-share-link');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => this.shareCurrentDocument());
    }

    const wordBtn = document.getElementById('btn-export-word');
    if (wordBtn) {
      wordBtn.addEventListener('click', () => {
        PDFExporter.exportWordDocument(this.state);
      });
    }

    const clearBtn = document.getElementById('btn-clear-data');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.handleClearData());
    }

    const exportBackupBtn = document.getElementById('btn-export-backup');
    if (exportBackupBtn) {
      exportBackupBtn.addEventListener('click', () => {
        StorageManager.exportBackup(this.state);
        const dict = UI_TRANSLATIONS[this.state.meta.uiLanguage || 'ka'] || UI_TRANSLATIONS.ka;
        this.showToast(dict['msg.backup_exported']);
      });
    }

    const importBackupInput = document.getElementById('import-backup-file');
    const importBackupBtn = document.getElementById('btn-import-backup');
    if (importBackupBtn && importBackupInput) {
      importBackupBtn.addEventListener('click', () => importBackupInput.click());
      importBackupInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        StorageManager.importBackup(file, (err, loadedData) => {
          importBackupInput.value = '';
          const uiLang = this.state.meta?.uiLanguage || 'ka';
          const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
          if (err) {
            this.showToast(dict['msg.backup_error'] || 'Error importing JSON backup');
            return;
          }
          this.state = loadedData;
          const importedLang = VALID_LANGS.includes(this.state.meta?.uiLanguage) ? this.state.meta.uiLanguage : 'ka';
          const importedTheme = this.state.meta?.theme || 'system';
          writeLocalSetting('legal_contract_ui_lang', importedLang);
          const langSelect = document.getElementById('ui-lang-select');
          if (langSelect) langSelect.value = importedLang;
          const themeSelect = document.getElementById('theme-select');
          if (themeSelect) themeSelect.value = importedTheme;
          this.applyTheme(importedTheme, false);
          this.applyTranslations(importedLang);
          this.syncUIFromState({ skipDocTypeUI: true });
          this.syncDrawerStates();
          this.initDraftsDropdown();
          const newDict = UI_TRANSLATIONS[importedLang] || UI_TRANSLATIONS.ka;
          this.showToast(newDict['msg.backup_imported']);
        });
      });
    }

    // Photo Upload with Client-Side Compression (Residential/Commercial/RE + Vehicle inputs)
    const wirePhotoUpload = (btnId, inputId) => {
      const btn = document.getElementById(btnId);
      const input = document.getElementById(inputId);
      if (btn && input) {
        btn.addEventListener('click', () => input.click());
        input.addEventListener('change', async (e) => {
          await this.handlePhotoFilesSelected(e.target.files);
          input.value = '';
        });
      }
    };
    wirePhotoUpload('btn-upload-photo', 'photo-file-input');
    wirePhotoUpload('btn-vehicle-upload-photo', 'vehicle-photo-file-input');

    // Export PDF & Print
    const printBtn = document.getElementById('btn-print-doc');
    if (printBtn) {
      printBtn.addEventListener('click', () => PDFExporter.printCurrentDocument(this.state));
    }

    const pdfBtn = document.getElementById('btn-export-pdf');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => PDFExporter.exportPDF(this.state, this.templates, 'single'));
    }

    // Mobile tabs switching
    const tabFormBtn = document.getElementById('tab-form-btn');
    const tabPrevBtn = document.getElementById('tab-preview-btn');
    const formCol = document.getElementById('form-column');
    const prevCol = document.getElementById('preview-column');
    const floatingFab = document.getElementById('floating-preview-fab');

    const activateFormTab = () => {
      if (tabFormBtn) tabFormBtn.classList.add('active');
      if (tabPrevBtn) tabPrevBtn.classList.remove('active');
      if (formCol) formCol.classList.add('active-tab');
      if (prevCol) prevCol.classList.remove('active-tab');
    };

    const activatePreviewTab = () => {
      if (tabPrevBtn) tabPrevBtn.classList.add('active');
      if (tabFormBtn) tabFormBtn.classList.remove('active');
      if (prevCol) prevCol.classList.add('active-tab');
      if (formCol) formCol.classList.remove('active-tab');
      requestAnimationFrame(() => {
        setTimeout(() => this.preview.fitToWidth(), 40);
        setTimeout(() => this.preview.fitToWidth(), 150);
      });
    };

    if (tabFormBtn) tabFormBtn.addEventListener('click', activateFormTab);
    if (tabPrevBtn) tabPrevBtn.addEventListener('click', activatePreviewTab);
    if (floatingFab) floatingFab.addEventListener('click', activatePreviewTab);

    // Initial Mobile View: Default to Document/Draft preview
    if (window.innerWidth <= 768) {
      activatePreviewTab();
    }

    // Mobile Preview Bottom Dock Actions
    const dockPdfBtn = document.getElementById('mobile-dock-pdf');
    if (dockPdfBtn) {
      dockPdfBtn.addEventListener('click', () => PDFExporter.exportPDF(this.state, this.templates, 'single'));
    }

    const dockPrintBtn = document.getElementById('mobile-dock-print');
    if (dockPrintBtn) {
      dockPrintBtn.addEventListener('click', () => PDFExporter.printCurrentDocument(this.state));
    }

    const dockFullscreenBtn = document.getElementById('mobile-dock-fullscreen');
    if (dockFullscreenBtn) {
      dockFullscreenBtn.addEventListener('click', () => {
        if (this.preview) this.preview.toggleFullscreen();
      });
    }

    const dockShareBtn = document.getElementById('mobile-dock-share');
    if (dockShareBtn) {
      dockShareBtn.addEventListener('click', () => this.shareCurrentDocument());
    }

    // Mobile Action Drawer / Bottom Sheet
    this.initMobileDrawer();
  }

  initMobileDrawer() {
    const drawer = document.getElementById('mobile-menu-drawer');
    const btnOpen = document.getElementById('btn-mobile-menu');
    const btnClose = document.getElementById('btn-close-drawer');
    let lastFocused = null;

    const openDrawer = () => {
      if (drawer) {
        lastFocused = document.activeElement;
        drawer.classList.add('open');
        this.syncDrawerStates();
        if (btnClose && typeof btnClose.focus === 'function') {
          requestAnimationFrame(() => btnClose.focus());
        }
      }
    };

    const closeDrawer = ({ restoreFocus = true } = {}) => {
      if (drawer && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus();
        }
        lastFocused = null;
      }
    };

    if (btnOpen) btnOpen.addEventListener('click', openDrawer);
    if (btnClose) btnClose.addEventListener('click', () => closeDrawer());
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    // Theme selector in drawer
    document.querySelectorAll('.drawer-btn-theme').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme-val');
        this.applyTheme(theme);
        const themeSelect = document.getElementById('theme-select');
        if (themeSelect) themeSelect.value = theme;
        this.syncDrawerStates();
      });
    });

    // Language selector in drawer
    document.querySelectorAll('.drawer-btn-lang').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-val');
        this.setLanguage(lang);
        const langSelect = document.getElementById('ui-lang-select');
        if (langSelect) langSelect.value = lang;
        this.syncDrawerStates();
      });
    });

    // Document Language selector in drawer (5 variants)
    document.querySelectorAll('.drawer-btn-doc-lang').forEach(btn => {
      btn.addEventListener('click', () => {
        const dLang = btn.getAttribute('data-doc-lang-val');
        this.setDocumentLanguage(dLang);
      });
    });

    // Drawer action buttons
    const drawerFullscreen = document.getElementById('drawer-btn-fullscreen');
    if (drawerFullscreen) {
      drawerFullscreen.addEventListener('click', () => {
        closeDrawer();
        if (this.preview) this.preview.toggleFullscreen(true);
      });
    }

    const drawerShare = document.getElementById('drawer-btn-share');
    if (drawerShare) {
      drawerShare.addEventListener('click', () => {
        closeDrawer();
        const shareBtn = document.getElementById('btn-share-link');
        if (shareBtn) shareBtn.click();
      });
    }

    const drawerWord = document.getElementById('drawer-btn-word');
    if (drawerWord) {
      drawerWord.addEventListener('click', () => {
        closeDrawer();
        const wordBtn = document.getElementById('btn-export-word');
        if (wordBtn) wordBtn.click();
      });
    }

    const drawerExportBackup = document.getElementById('drawer-btn-export-backup');
    if (drawerExportBackup) {
      drawerExportBackup.addEventListener('click', () => {
        closeDrawer();
        const expBtn = document.getElementById('btn-export-backup');
        if (expBtn) expBtn.click();
      });
    }

    const drawerImportBackup = document.getElementById('drawer-btn-import-backup');
    if (drawerImportBackup) {
      drawerImportBackup.addEventListener('click', () => {
        closeDrawer();
        const impBtn = document.getElementById('btn-import-backup');
        if (impBtn) impBtn.click();
      });
    }

    const drawerClear = document.getElementById('drawer-btn-clear');
    if (drawerClear) {
      drawerClear.addEventListener('click', () => {
        closeDrawer();
        this.handleClearData();
      });
    }

    const wireDrawerDraft = (id, fn) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          closeDrawer();
          fn.call(this);
        });
      }
    };
    wireDrawerDraft('drawer-btn-new-draft', this.handleNewDraft);
    wireDrawerDraft('drawer-btn-duplicate-draft', this.handleDuplicateDraft);
    wireDrawerDraft('drawer-btn-rename-draft', this.handleRenameDraft);
    wireDrawerDraft('drawer-btn-delete-draft', this.handleDeleteDraft);

    const drawerLoadSample = document.getElementById('drawer-btn-load-sample');
    if (drawerLoadSample) {
      drawerLoadSample.addEventListener('click', () => {
        closeDrawer();
        const docType = this.state?.meta?.docType || 'residential_lease';
        const sampleKey = docType === 'employment_contract' ? 'employment_tech'
          : docType === 'vehicle_sale' ? 'vehicle_standard'
          : docType === 'commercial_lease' ? 'commercial_office'
          : docType === 'real_estate_sale' ? 'real_estate_apartment'
          : 'standard';
        if (sampleKey) {
          this.applyPreset(sampleKey);
        }
      });
    }
  }

  syncDrawerStates() {
    const currentTheme = readLocalSetting('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
    document.querySelectorAll('.drawer-btn-theme').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme-val') === currentTheme);
    });

    const currentLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';
    document.querySelectorAll('.drawer-btn-lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-val') === currentLang);
    });

    const currentDocLang = (this.state && this.state.meta && this.state.meta.previewLanguage) || 'ka';
    document.querySelectorAll('.drawer-btn-doc-lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-doc-lang-val') === currentDocLang);
    });
  }

  syncAccessibleFormControls(root = document) {
    const selector = 'input:not([type="hidden"]), select, textarea';
    const controls = [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
    controls.forEach((control) => {
      if (control.hasAttribute('aria-label') || control.hasAttribute('aria-labelledby')) return;

      const toggleLabel = control.closest('.toggle-group')?.querySelector('.toggle-label');
      if (toggleLabel) {
        if (!toggleLabel.id) toggleLabel.id = `accessible-label-${++this.accessibleControlId}`;
        control.setAttribute('aria-labelledby', toggleLabel.id);
        return;
      }
      if (control.labels?.length) return;

      const group = control.closest('.form-group');
      const label = group?.querySelector('label');
      const groupControls = group ? group.querySelectorAll(selector) : [];
      if (label && groupControls.length === 1) {
        if (!control.id) control.id = `accessible-control-${++this.accessibleControlId}`;
        label.htmlFor = control.id;
        return;
      }

      const cellLabel = control.closest('td')?.getAttribute('data-label');
      const fallback = cellLabel || control.getAttribute('placeholder');
      if (fallback) control.setAttribute('aria-label', fallback);
    });
  }

  setDocumentLanguage(lang) {
    this.state.meta.previewLanguage = lang;
    StorageManager.saveData(this.state);
    const prevLangSelect = document.getElementById('preview-lang-select');
    if (prevLangSelect) {
      prevLangSelect.value = lang;
      Array.from(prevLangSelect.options).forEach(opt => {
        if (opt.value === lang) opt.setAttribute('selected', 'selected');
        else opt.removeAttribute('selected');
      });
    }
    const formDocLangSelect = document.querySelector('[data-path="meta.previewLanguage"]');
    if (formDocLangSelect) {
      formDocLangSelect.value = lang;
      Array.from(formDocLangSelect.options).forEach(opt => {
        if (opt.value === lang) opt.setAttribute('selected', 'selected');
        else opt.removeAttribute('selected');
      });
    }
    this.syncDrawerStates();
    this.preview.update(this.state);
  }

  switchDocType(newType) {
    const isCommercial = newType === 'commercial_lease';
    const isVehicle = newType === 'vehicle_sale';
    const isEmployment = newType === 'employment_contract';
    const isRealEstate = newType === 'real_estate_sale';
    const uiLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';
    const currentTheme = (this.state && this.state.meta && this.state.meta.theme) || 'system';
    const allDrafts = DraftsManager.listDrafts();

    // Look for the most recently updated draft of the requested type
    let targetDraft = allDrafts
      .filter(d => d.docType === newType || (d.data && d.data.meta && d.data.meta.docType === newType))
      .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))[0];

    if (targetDraft) {
      DraftsManager.setActiveDraftId(targetDraft.id);
      const baseData = getStarterModelForDocType(newType);
      this.state = StorageManager.sanitizeData(deepMerge(baseData, targetDraft.data));
      this.state.meta.docType = newType;
    } else {
      const defaultNames = {
        employment_contract: uiLang === 'en' ? 'Senior Developer (Employment)' : (uiLang === 'ru' ? 'Старший разработчик (Трудовой)' : 'უფროსი დეველოპერი (შრომითი)'),
        vehicle_sale: uiLang === 'en' ? 'Toyota RAV4 (Vehicle Sale)' : (uiLang === 'ru' ? 'Toyota RAV4 (Авто)' : 'Toyota RAV4 (ავტონასყიდობა)'),
        commercial_lease: uiLang === 'en' ? 'Vake Commercial Space' : (uiLang === 'ru' ? 'Коммерческое помещение' : 'ვაკის კომერციული ფართი'),
        real_estate_sale: uiLang === 'en' ? 'Chavchavadze Apartment (Sale)' : (uiLang === 'ru' ? 'Квартира (Купля-продажа)' : 'ჭავჭავაძის ბინა (ნასყიდობა)'),
        residential_lease: uiLang === 'en' ? 'Vake Apartment (Lease)' : (uiLang === 'ru' ? 'Жилая квартира (Аренда)' : 'ვაკის ბინა (საცხოვრებელი)')
      };
      targetDraft = DraftsManager.createNewDraft(defaultNames[newType] || defaultNames.residential_lease, newType);
      this.state = structuredClone(targetDraft.data);
      this.state.meta.docType = newType;
      this.state.meta.uiLanguage = uiLang;
      this.state.meta.theme = currentTheme;
      DraftsManager.updateDraftData(targetDraft.id, this.state);
    }

    StorageManager.saveData(this.state);
    this.syncUIFromState();
    this.initDraftsDropdown();

    const tr = (ka, en, ru) => (uiLang === 'en' ? en : (uiLang === 'ru' ? ru : ka));
    const msg = isEmployment
      ? tr('💼 ჩაიტვირთა შრომითი ხელშეკრულება და დანართები', '💼 Employment Agreement loaded', '💼 Загружен трудовой договор')
      : (isVehicle
          ? tr('🚗 ჩაიტვირთა ავტომობილის ნასყიდობის ხელშეკრულება', '🚗 Vehicle Sale Agreement loaded', '🚗 Загружен договор купли-продажи авто')
          : (isCommercial
              ? tr('🏢 ჩაიტვირთა კომერციული ფართის იჯარის ხელშეკრულება და ველები', '🏢 Commercial Lease Agreement loaded', '🏢 Загружен договор коммерческой аренды')
              : (isRealEstate
                  ? tr('🏡 ჩაიტვირთა უძრავი ქონების ნასყიდობის ხელშეკრულება და დანართები', '🏡 Real Estate Sale Agreement loaded', '🏡 Загружен договор купли-продажи недвижимости')
                  : tr('🏠 ჩაიტვირთა საცხოვრებელი ბინის ქირავნობის ხელშეკრულება', '🏠 Residential Lease Agreement loaded', '🏠 Загружен договор аренды квартиры'))));
    this.showToast(msg);
  }

  updateDocTypeUI(docType) {
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const isRealEstate = docType === 'real_estate_sale';
    const uiLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const typeKey = isEmployment ? 'employment' : (isVehicle ? 'vehicle' : (isRealEstate ? 'real_estate' : (isCommercial ? 'commercial' : 'residential')));
    const tr = (ka, en, ru) => (uiLang === 'en' ? en : (uiLang === 'ru' ? ru : ka));

    // Update Header Subtitle with full i18n support (ka / en / ru)
    const subtitleEl = document.querySelector('[data-i18n="app.subtitle"]');
    if (subtitleEl) {
      subtitleEl.textContent = isEmployment
        ? tr('შრომითი ხელშეკრულება (საქართველოს შრომის კოდექსი) და დანართები', 'Employment Agreement (Labor Code of Georgia) & Annexes', 'Трудовой договор (Трудовой кодекс Грузии) и приложения')
        : (isVehicle
            ? tr('ავტომობილის ნასყიდობის ხელშეკრულება და დანართები', 'Vehicle Sale and Purchase Agreement & Annexes', 'Договор купли-продажи автомобиля и приложения')
            : (isCommercial
                ? tr('კომერციული ფართის იჯარის ხელშეკრულება და დანართები', 'Commercial Premises Lease Agreement & Annexes', 'Договор аренды коммерческого помещения и приложения')
                : (isRealEstate
                    ? tr('უძრავი ქონების ნასყიდობის ხელშეკრულება (სამოქალაქო კოდექსი, საჯარო რეესტრი) და დანართები', 'Real Estate Sale and Purchase Agreement (Civil Code, Public Registry) & Annexes', 'Договор купли-продажи недвижимости (Гражданский кодекс, Публичный реестр) и приложения')
                    : tr('საცხოვრებელი ბინის ქირავნობის ხელშეკრულება და დანართები', 'Residential Apartment Lease Agreement & Annexes', 'Договор аренды жилого помещения и приложения'))));
    }

    // Update Doctype Dropdown value and <option selected> attribute
    const docTypeSelect = document.getElementById('doctype-select');
    if (docTypeSelect) {
      docTypeSelect.value = docType;
      Array.from(docTypeSelect.options).forEach(opt => {
        if (opt.value === docType) opt.setAttribute('selected', 'selected');
        else opt.removeAttribute('selected');
      });
    }

    // Update Section Accordion Titles using localized UI_TRANSLATIONS
    const s1Title = document.querySelector('[data-i18n="section.parties"]');
    if (s1Title && dict[`section.parties.${typeKey}`]) s1Title.textContent = dict[`section.parties.${typeKey}`];

    const s2Title = document.getElementById('section-2-title') || document.querySelector('[data-i18n="section.property"]');
    if (s2Title && dict[`section.property.${typeKey}`]) s2Title.textContent = dict[`section.property.${typeKey}`];

    const s2Icon = document.getElementById('section-2-icon');
    if (s2Icon) s2Icon.textContent = isEmployment ? '👔' : (isVehicle ? '🚗' : (isRealEstate ? '🏡' : '🏢'));

    const s3Title = document.getElementById('section-3-title') || document.querySelector('[data-i18n="section.rent"]');
    if (s3Title && dict[`section.finance.${typeKey}`]) s3Title.textContent = dict[`section.finance.${typeKey}`];

    const s3Icon = document.getElementById('section-3-icon');
    if (s3Icon) s3Icon.textContent = isEmployment ? '💼' : (isVehicle ? '💰' : (isRealEstate ? '💰' : (isCommercial ? '🏢' : '💳')));

    const s4Title = document.getElementById('section-4-title') || document.querySelector('[data-i18n="section.term"]');
    if (s4Title && dict[`section.term.${typeKey}`]) s4Title.textContent = dict[`section.term.${typeKey}`];

    const s4Icon = document.getElementById('section-4-icon');
    if (s4Icon) s4Icon.textContent = isEmployment ? '📅' : (isVehicle ? '🔧' : (isRealEstate ? '⚖️' : '📅'));

    const s6Title = document.getElementById('section-6-title') || document.querySelector('[data-i18n="section.rules"]');
    if (s6Title && dict[`section.rules.${typeKey}`]) s6Title.textContent = dict[`section.rules.${typeKey}`];

    const s6Icon = document.getElementById('section-6-icon');
    if (s6Icon) s6Icon.textContent = isEmployment ? '⏰' : (isVehicle ? '📝' : (isRealEstate ? '📝' : '📜'));

    // Update Annex Toggles (Section 8)
    const tAnn1 = document.getElementById('label-toggle-annex1');
    if (tAnn1) {
      tAnn1.textContent = isEmployment
        ? tr('ჩაირთოს დანართი №1 (სამუშაოს აღწერილობა და მოვალეობები)', 'Include Annex No. 1 (Job Description)', 'Включить Приложение №1 (Должностная инструкция)')
        : (isVehicle
            ? tr('ჩაირთოს დანართი №1 (ავტომობილის მიღება-ჩაბარების აქტი)', 'Include Annex No. 1 (Vehicle Handover Act)', 'Включить Приложение №1 (Акт приёма-передачи авто)')
            : (isCommercial
                ? tr('ჩაირთოს დანართი №1 (ფართის მიღება-ჩაბარების აქტი)', 'Include Annex No. 1 (Premises Handover Act)', 'Включить Приложение №1 (Акт приёма-передачи помещения)')
                : (isRealEstate
                    ? tr('ჩაირთოს დანართი №1 (უძრავი ქონების მიღება-ჩაბარების აქტი & ფოტოები)', 'Include Annex No. 1 (Property Handover Act & Photos)', 'Включить Приложение №1 (Акт приёма-передачи и фото)')
                    : (dict['annexes.toggle_1'] || 'Include Annex No. 1 (Handover Act)'))));
    }

    const tAnn2 = document.getElementById('label-toggle-annex2');
    if (tAnn2) {
      tAnn2.textContent = isEmployment
        ? tr('ჩაირთოს დანართი №2 (ტექნიკისა და ინვენტარის გადაცემის აქტი)', 'Include Annex No. 2 (Equipment Handover Act)', 'Включить Приложение №2 (Акт передачи оборудования)')
        : (isVehicle
            ? tr('ჩაირთოს დანართი №2 (დოკუმენტაციისა და კომპლექტაციის ნუსხა)', 'Include Annex No. 2 (Documents & Equipment)', 'Включить Приложение №2 (Документы и комплектация)')
            : (isCommercial
                ? tr('ჩაირთოს დანართი №2 (ინვენტარისა და აღჭურვილობის ნუსხა)', 'Include Annex No. 2 (Inventory & Equipment List)', 'Включить Приложение №2 (Опись имущества и оборудования)')
                : (isRealEstate
                    ? tr('ჩაირთოს დანართი №2 (ავეჯისა და ტექნიკის ნუსხა)', 'Include Annex No. 2 (Furniture & Appliances)', 'Включить Приложение №2 (Опись мебели и техники)')
                    : (dict['annexes.toggle_2'] || 'Include Annex No. 2 (Inventory List)'))));
    }

    const tAnn3 = document.getElementById('label-toggle-annex3');
    if (tAnn3) {
      tAnn3.textContent = isEmployment
        ? tr('ჩაირთოს დანართი №3 (კონფიდენციალურობისა და მონაცემთა დაცვა — NDA)', 'Include Annex No. 3 (NDA & Data Protection)', 'Включить Приложение №3 (Соглашение о конфиденциальности)')
        : (isVehicle
            ? tr('ჩაირთოს დანართი №3 (განვადება / მინდობილობა / თავდებობა)', 'Include Annex No. 3 (Installments / POA / Guarantee)', 'Включить Приложение №3 (Рассрочка / Доверенность / Поручительство)')
            : (isCommercial
                ? tr('ჩაირთოს დანართი №3 (სოლიდარული თავდებობის ხელშეკრულება)', 'Include Annex No. 3 (Guarantee Agreement)', 'Включить Приложение №3 (Договор поручительства)')
                : (isRealEstate
                    ? tr('ჩაირთოს დანართი №3 (ანგარიშსწორების გრაფიკი / ბე / იპოთეკა)', 'Include Annex No. 3 (Settlement / Earnest Money / Mortgage)', 'Включить Приложение №3 (График расчетов / Задаток / Ипотека)')
                    : (dict['annexes.toggle_3'] || 'Include Annex No. 3 (Occupants List)'))));
    }

    // Update Annex Accordion Titles
    const titleAnn1 = document.getElementById('title-annex1');
    if (titleAnn1) {
      titleAnn1.textContent = isVehicle
        ? tr('დანართი №1: ავტომობილის მიღება-ჩაბარების აქტი & ფოტოები', 'Annex No. 1: Vehicle Handover Act & Photos', 'Приложение №1: Акт приёма-передачи авто и фото')
        : (isCommercial
            ? tr('დანართი №1: ფართის მიღება-ჩაბარების აქტი & ფოტოები', 'Annex No. 1: Premises Handover Act & Photos', 'Приложение №1: Акт приёма-передачи помещения и фото')
            : (isRealEstate
                ? tr('დანართი №1: მიღება-ჩაბარების აქტი, მრიცხველები & ფოტოები', 'Annex No. 1: Property Handover, Meters & Photos', 'Приложение №1: Акт приёма-передачи, счетчики и фото')
                : (dict['section.annex1'] || 'Annex No. 1: Handover Act')));
    }

    const iconAnn1 = document.getElementById('icon-annex1');
    if (iconAnn1) iconAnn1.textContent = isVehicle ? '🚗' : (isCommercial ? '🏢' : '📋');

    const titleAnn2 = document.getElementById('title-annex2');
    if (titleAnn2) {
      titleAnn2.textContent = isVehicle
        ? tr('დანართი №2: დოკუმენტაციისა და კომპლექტაციის ნუსხა', 'Annex No. 2: Vehicle Docs & Equipment List', 'Приложение №2: Документы и комплектация')
        : (isCommercial
            ? tr('დანართი №2: ინვენტარისა და აღჭურვილობის ნუსხა', 'Annex No. 2: Commercial Inventory List', 'Приложение №2: Опись оборудования')
            : (isRealEstate
                ? tr('დანართი №2: დარჩენილი ავეჯისა და ტექნიკის ნუსხა', 'Annex No. 2: Included Furniture & Fixtures', 'Приложение №2: Опись оставляемого имущества')
                : (dict['section.annex2'] || 'Annex No. 2: Inventory List')));
    }

    const iconAnn2 = document.getElementById('icon-annex2');
    if (iconAnn2) iconAnn2.textContent = isVehicle ? '🔧' : (isCommercial ? '🖨️' : '🛋️');

    const regHint = document.getElementById('hint-registration-clause');
    if (regHint) {
      if (isCommercial) {
        regHint.textContent = tr('თუ გამორთავთ, პუნქტი 15.6 ამოიშლება ხელშეკრულებიდან', 'If unchecked, Clause 15.6 will be omitted from the contract', 'Если отключить, пункт 15.6 будет исключен из договора');
      } else {
        regHint.textContent = dict['hint.include_reg'] || 'თუ გამორთავთ, პუნქტი 12.6 ამოიშლება ხელშეკრულებიდან';
      }
    }

    // Re-render presets for this document type
    this.renderPresets();
  }

  renderPresets() {
    const banner = document.querySelector('.presets-banner');
    if (!banner) return;
    const docType = this.state.meta && this.state.meta.docType;
    const uiLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const labelText = dict['preset.label'] || dict['preset.title'] || '⚡ სწრაფი შაბლონები:';

    let presets = [];
    if (docType === 'employment_contract') {
      presets = [
        { id: 'employment_tech', label: dict['preset.emp_tech'] || '💻 IT / Tech' },
        { id: 'employment_sales', label: dict['preset.emp_sales'] || '📈 Sales (+KPI)' },
        { id: 'employment_fixed', label: dict['preset.emp_fixed'] || '📅 1-Year Fixed' }
      ];
    } else if (docType === 'vehicle_sale') {
      presets = [
        { id: 'vehicle_standard', label: dict['preset.veh_standard'] || '🚗 Standard' },
        { id: 'vehicle_advance', label: dict['preset.veh_advance'] || '💰 Advance + Balance' },
        { id: 'vehicle_installment', label: dict['preset.veh_installment'] || '📑 Installment' },
        { id: 'vehicle_dealer', label: dict['preset.veh_dealer'] || '🏢 Dealer' },
        { id: 'vehicle_imported', label: dict['preset.veh_imported'] || '🚢 Imported' }
      ];
    } else if (docType === 'commercial_lease') {
      presets = [
        { id: 'commercial_office', label: dict['preset.comm_office'] || '💼 Office' },
        { id: 'commercial_retail', label: dict['preset.comm_retail'] || '🏪 Retail' },
        { id: 'commercial_premium', label: dict['preset.comm_premium'] || '🏢 Class-A (+Guarantor)' }
      ];
    } else if (docType === 'real_estate_sale') {
      const advFallback = uiLang === 'en' ? '💰 Advance + Earnest' : (uiLang === 'ru' ? '💰 Аванс + задаток' : '💰 ავანსი + ბე');
      presets = [
        { id: 'real_estate_apartment', label: dict['preset.re_apartment'] || '🏢 Apartment' },
        { id: 'real_estate_advance', label: dict['preset.re_advance'] || advFallback },
        { id: 'real_estate_mortgage', label: dict['preset.re_mortgage'] || '🏦 Bank Mortgage' },
        { id: 'real_estate_land', label: dict['preset.re_land'] || '🏡 House / Land' },
        { id: 'real_estate_commercial', label: dict['preset.re_commercial'] || '🏗️ Under Construction' }
      ];
    } else {
      presets = [
        { id: 'standard', label: dict['preset.res_standard'] || '🏙️ Standard 1-Year' },
        { id: 'short_term', label: dict['preset.res_short'] || '📅 6-Month Short Term' },
        { id: 'pet_friendly', label: dict['preset.res_pet'] || '🐾 Pet-Friendly' },
        { id: 'premium_residential', label: dict['preset.res_premium'] || '✨ Premium' }
      ];
    }

    const buttonsHtml = presets
      .map(p => `<button type="button" class="btn-preset" data-preset="${escapeHTML(p.id)}">${escapeHTML(p.label)}</button>`)
      .join('');
    banner.innerHTML = `<span class="preset-label">${escapeHTML(labelText)}</span>${buttonsHtml}`;

    banner.querySelectorAll('.btn-preset').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pType = e.currentTarget.getAttribute('data-preset');
        this.applyPreset(pType);
      });
    });
  }

  syncUIFromState({ skipDocTypeUI = false, resetSigKey = false } = {}) {
    this.formController.state = this.state;
    this.formController.updateAllFieldsFromState();
    if (!skipDocTypeUI) {
      this.updateDocTypeUI(this.state.meta?.docType || 'residential_lease');
    }
    this.preview.update(this.state);
    if (resetSigKey) {
      this._lastSigBoxKey = '';
    }
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
  }

  applyPreset(pType) {
    const pData = PresetsManager.getPreset(pType);
    if (!pData) {
      console.warn(`[LegalTech] Cannot apply unknown preset: "${pType}"`);
      return false;
    }
    const preservedMeta = {
      uiLanguage: this.state?.meta?.uiLanguage || 'ka',
      previewLanguage: this.state?.meta?.previewLanguage || 'ka',
      theme: this.state?.meta?.theme || 'system'
    };
    this.state = structuredClone(pData);
    this.state.meta = Object.assign({}, this.state.meta, preservedMeta);
    StorageManager.saveData(this.state);
    this.syncUIFromState();
    this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]?.['msg.preset_applied'] || 'შაბლონი ჩაიტვირთა!');
    return true;
  }

  loadDraftObject(selected) {
    if (!selected) return;
    const isEmp = selected.docType === 'employment_contract' || (selected.data && selected.data.meta && selected.data.meta.docType === 'employment_contract');
    const isVeh = selected.docType === 'vehicle_sale' || (selected.data && selected.data.meta && selected.data.meta.docType === 'vehicle_sale');
    const isComm = selected.docType === 'commercial_lease' || (selected.data && selected.data.meta && selected.data.meta.docType === 'commercial_lease');
    const isRE = selected.docType === 'real_estate_sale' || (selected.data && selected.data.meta && selected.data.meta.docType === 'real_estate_sale');
    const resolvedDocType = isEmp ? 'employment_contract' : (isVeh ? 'vehicle_sale' : (isComm ? 'commercial_lease' : (isRE ? 'real_estate_sale' : 'residential_lease')));
    const baseModel = getStarterModelForDocType(resolvedDocType);
    this.state = StorageManager.sanitizeData(deepMerge(baseModel, selected.data || {}));
    this.state.meta.docType = resolvedDocType;
    StorageManager.saveData(this.state);
    this.syncUIFromState();
  }

  handleNewDraft() {
    const uiLang = this.state.meta?.uiLanguage || 'ka';
    const currentTheme = this.state.meta?.theme || 'system';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const drafts = DraftsManager.listDrafts();
    const currentDocType = this.state.meta?.docType || 'residential_lease';
    const typeKey = DOCTYPE_SHORT_KEY[currentDocType] || 'residential';
    const defaultName = `${dict[`doctype.${typeKey}`] || currentDocType} #${drafts.length + 1}`;
    const name = prompt(dict['drafts.prompt_new'] || 'Enter new draft name:', defaultName);
    if (!name || !name.trim()) return;
    const newD = DraftsManager.createNewDraft(name.trim(), currentDocType);
    this.state = structuredClone(newD.data);
    if (!this.state.meta) this.state.meta = {};
    this.state.meta.uiLanguage = uiLang;
    this.state.meta.theme = currentTheme;
    DraftsManager.updateDraftData(newD.id, this.state);
    StorageManager.saveData(this.state);
    this.syncUIFromState();
    this.initDraftsDropdown();
    this.showToast(newD.name);
  }

  handleDuplicateDraft() {
    const activeId = DraftsManager.getActiveDraftId();
    if (!activeId) return;
    const uiLang = this.state.meta?.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const current = DraftsManager.listDrafts().find(d => d.id === activeId);
    const dupName = `${current?.name || 'Draft'} (${dict['draft.copy_suffix'] || 'Copy'})`;
    const dup = DraftsManager.duplicateDraft(activeId, dupName);
    if (dup) {
      DraftsManager.setActiveDraftId(dup.id);
      this.loadDraftObject(dup);
      this.initDraftsDropdown();
      this.showToast(dup.name);
    }
  }

  handleRenameDraft() {
    const activeId = DraftsManager.getActiveDraftId();
    if (!activeId) return;
    const drafts = DraftsManager.listDrafts();
    const current = drafts.find(d => d.id === activeId);
    const uiLang = this.state.meta?.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const newName = prompt(dict['drafts.prompt_rename'] || 'Rename draft:', current?.name || '');
    if (!newName || !newName.trim()) return;
    if (DraftsManager.renameDraft(activeId, newName.trim())) {
      this.initDraftsDropdown();
      this.showToast(newName.trim());
    }
  }

  handleDeleteDraft() {
    const activeId = DraftsManager.getActiveDraftId();
    if (!activeId) return;
    const uiLang = this.state.meta?.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
    const drafts = DraftsManager.listDrafts();
    if (drafts.length <= 1) {
      this.showToast(dict['drafts.min_one_error'] || 'Cannot delete the last remaining draft.');
      return;
    }
    if (!confirm(dict['drafts.confirm_delete'] || 'Delete this draft?')) return;
    if (!DraftsManager.deleteDraft(activeId)) return;
    const remaining = DraftsManager.listDrafts();
    const nextActiveId = DraftsManager.getActiveDraftId();
    const nextDraft = remaining.find(d => d.id === nextActiveId) || remaining[0];
    if (nextDraft) {
      this.loadDraftObject(nextDraft);
    }
    this.initDraftsDropdown();
  }

  initDraftsDropdown() {
    const draftsSelect = document.getElementById('drafts-select');
    const btnNewDraft = document.getElementById('btn-new-draft');
    const btnDuplicateDraft = document.getElementById('btn-duplicate-draft');
    const btnRenameDraft = document.getElementById('btn-rename-draft');
    const btnDeleteDraft = document.getElementById('btn-delete-draft');
    if (!draftsSelect) return;

    const drafts = DraftsManager.listDrafts();
    const activeId = DraftsManager.getActiveDraftId();

    draftsSelect.replaceChildren();
    drafts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      const isEmp = d.docType === 'employment_contract' || (d.data && d.data.meta && d.data.meta.docType === 'employment_contract');
      const isVeh = d.docType === 'vehicle_sale' || (d.data && d.data.meta && d.data.meta.docType === 'vehicle_sale');
      const isComm = d.docType === 'commercial_lease' || (d.data && d.data.meta && d.data.meta.docType === 'commercial_lease');
      const isRE = d.docType === 'real_estate_sale' || (d.data && d.data.meta && d.data.meta.docType === 'real_estate_sale');
      const icon = isEmp ? '💼' : (isVeh ? '🚗' : (isComm ? '🏢' : (isRE ? '🏡' : '🏠')));
      opt.textContent = `${icon} ${d.name}`;
      if (d.id === activeId) opt.selected = true;
      draftsSelect.appendChild(opt);
    });

    draftsSelect.onchange = (e) => {
      const targetId = e.target.value;
      const allDrafts = DraftsManager.listDrafts();
      const selected = allDrafts.find(d => d.id === targetId);
      if (selected) {
        DraftsManager.setActiveDraftId(targetId);
        this.loadDraftObject(selected);
        this.showToast(selected.name);
      }
    };

    if (btnNewDraft) btnNewDraft.onclick = () => this.handleNewDraft();
    if (btnDuplicateDraft) btnDuplicateDraft.onclick = () => this.handleDuplicateDraft();
    if (btnRenameDraft) btnRenameDraft.onclick = () => this.handleRenameDraft();
    if (btnDeleteDraft) btnDeleteDraft.onclick = () => this.handleDeleteDraft();
  }

  async handlePhotoFilesSelected(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (!this.state.handover) this.state.handover = {};
    if (!Array.isArray(this.state.handover.photos)) this.state.handover.photos = [];

    const lang = this.state.meta?.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const prevCount = this.state.handover.photos.length;

    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type.toLowerCase()) || file.size > 20 * 1024 * 1024) {
        this.showToast(dict['msg.photo_invalid']);
        continue;
      }
      if (this.state.handover.photos.length >= 8) {
        this.showToast(dict['msg.photo_limit_reached']);
        break;
      }
      try {
        const compressedBase64 = await this.compressImage(file, 800, 0.65);
        this.state.handover.photos.push(compressedBase64);
      } catch (err) {
        console.error('Photo compression error', err);
      }
    }

    const saved = StorageManager.saveData(this.state);
    if (saved === false) {
      this.state.handover.photos.length = prevCount;
      this.showToast(dict['msg.storage_quota_warning'] || 'Storage quota exceeded');
      return;
    }

    this.renderPhotoThumbnails();
    this.preview.update(this.state);
  }

  renderPhotoThumbnails() {
    const photos = this.state.handover?.photos || [];
    const uiLang = this.state.meta?.uiLanguage || 'ka';
    const delTitle = uiLang === 'en' ? 'Remove' : (uiLang === 'ru' ? 'Удалить' : 'წაშლა');

    ['photos-counter-badge', 'vehicle-photos-counter-badge'].forEach(badgeId => {
      const badge = document.getElementById(badgeId);
      if (badge) badge.textContent = `${photos.length}/8`;
    });

    ['photos-thumbnails-container', 'vehicle-photos-thumbnails-container'].forEach(containerId => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.replaceChildren();

      photos.forEach((src, idx) => {
        const card = document.createElement('div');
        card.className = 'photo-card-item';
        const safeSrc = safeImageDataUrl(src);
        if (safeSrc) {
          const image = document.createElement('img');
          image.src = safeSrc;
          image.alt = `Attachment ${idx + 1}`;
          card.appendChild(image);
        }

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'btn-del-photo';
        removeButton.title = delTitle;
        removeButton.setAttribute('aria-label', delTitle);
        removeButton.textContent = '✕';
        removeButton.addEventListener('click', () => {
          this.state.handover.photos.splice(idx, 1);
          StorageManager.saveData(this.state);
          this.renderPhotoThumbnails();
          this.preview.update(this.state);
        });
        card.appendChild(removeButton);
        container.appendChild(card);
      });
    });
  }

  renderSignatureBoxes() {
    const container = document.getElementById('signature-boxes-container');
    if (!container) return;

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const docType = (this.state.meta && this.state.meta.docType) || 'residential_lease';
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const comm = this.state.commercial || {};
    const veh = this.state.vehicle || {};
    const seller = this.state.seller || {};
    const buyer = this.state.buyer || {};
    const er = this.state.employer || {};
    const ee = this.state.employee || {};

    const sigStateParts = [lang, docType];
    if (isEmployment) {
      sigStateParts.push(er.name || '', er.signature?.length || 0, ee.name || '', ee.signature?.length || 0);
    } else if (isVehicle || docType === 'real_estate_sale') {
      sigStateParts.push(seller.name || '', seller.signature?.length || 0, buyer.name || '', buyer.signature?.length || 0, Boolean(veh.guarantor_enabled), veh.guarantor_name || '', veh.guarantor_signature?.length || 0);
    } else if (isCommercial) {
      const lSig = comm.lessor_signature || this.state.landlord?.signature || '';
      const lesSig = comm.lessee_signature || (this.state.tenants && this.state.tenants[0]?.signature) || '';
      sigStateParts.push(comm.lessor_legal_form || comm.lessor_rep_name || '', lSig.length, comm.lessee_legal_form || comm.lessee_rep_name || '', lesSig.length, Boolean(comm.guarantor_enabled), comm.guarantor_name || '', comm.guarantor_signature?.length || 0);
    } else {
      sigStateParts.push(this.state.landlord?.name || '', this.state.landlord?.signature?.length || 0);
      (this.state.tenants || []).forEach(t => sigStateParts.push(t.name || '', t.signature?.length || 0));
    }
    const sigKey = sigStateParts.join('|');
    if (this._lastSigBoxKey === sigKey && container.children.length > 0) {
      return;
    }
    this._lastSigBoxKey = sigKey;
    container.replaceChildren();

    const makeCard = (titleText, hasSig, btnId, onOpen) => {
      const box = document.createElement('div');
      box.className = 'sig-card';
      box.innerHTML = `
        <h4>${escapeHTML(titleText)}</h4>
        <div class="sig-status">${hasSig ? escapeHTML(dict['sig.has_signature']) : ''}</div>
        <button type="button" class="btn-secondary" id="${escapeHTML(btnId)}">${escapeHTML(dict['sig.open_pad'])}</button>
      `;
      box.querySelector(`#${btnId}`).addEventListener('click', onOpen);
      container.appendChild(box);
    };

    if (isEmployment) {
      makeCard(`${dict['sig.employer_sign']} (${er.name || '...'})`, Boolean(er.signature), 'btn-sign-employer', () => this.openSignatureModal('employer'));
      makeCard(`${dict['sig.employee_sign']} (${ee.name || '...'})`, Boolean(ee.signature), 'btn-sign-employee', () => this.openSignatureModal('employee'));
    } else if (isVehicle || docType === 'real_estate_sale') {
      makeCard(`${dict['sig.seller_sign']} (${seller.name || '...'})`, Boolean(seller.signature), 'btn-sign-seller', () => this.openSignatureModal('seller'));
      makeCard(`${dict['sig.buyer_sign']} (${buyer.name || '...'})`, Boolean(buyer.signature), 'btn-sign-buyer', () => this.openSignatureModal('buyer'));
      if (isVehicle && veh.guarantor_enabled) {
        makeCard(`${dict['sig.guarantor_sign']} (${veh.guarantor_name || '...'})`, Boolean(veh.guarantor_signature), 'btn-sign-vehicle-guarantor', () => this.openSignatureModal('vehicle_guarantor'));
      }
    } else if (isCommercial) {
      const lessorName = comm.lessor_legal_form || comm.lessor_rep_name || '...';
      const lessorSig = comm.lessor_signature || this.state.landlord?.signature;
      const lesseeName = comm.lessee_legal_form || comm.lessee_rep_name || '...';
      const lesseeSig = comm.lessee_signature || (this.state.tenants && this.state.tenants[0]?.signature);
      makeCard(`${dict['sig.lessor_sign']} (${lessorName})`, Boolean(lessorSig), 'btn-sign-lessor', () => this.openSignatureModal('lessor'));
      makeCard(`${dict['sig.lessee_sign']} (${lesseeName})`, Boolean(lesseeSig), 'btn-sign-lessee', () => this.openSignatureModal('lessee'));
      if (comm.guarantor_enabled) {
        makeCard(`${dict['sig.guarantor_sign']} (${comm.guarantor_name || '...'})`, Boolean(comm.guarantor_signature), 'btn-sign-guarantor', () => this.openSignatureModal('guarantor'));
      }
    } else {
      makeCard(`${dict['sig.landlord_sign']} (${this.state.landlord?.name || '...'})`, Boolean(this.state.landlord?.signature), 'btn-sign-landlord', () => this.openSignatureModal('landlord'));
      (this.state.tenants || []).forEach((tenant, idx) => {
        const label = this.state.tenants.length > 1 ? `${dict['sig.tenant_sign']} #${idx + 1}` : dict['sig.tenant_sign'];
        makeCard(`${label} (${tenant.name || '...'})`, Boolean(tenant.signature), `btn-sign-tenant-${idx}`, () => this.openSignatureModal({ type: 'tenant', idx }));
      });
    }
  }

  setLanguage(lang) {
    const validLang = VALID_LANGS.includes(lang) ? lang : 'ka';
    this.state.meta.uiLanguage = validLang;
    document.documentElement.lang = validLang;
    writeLocalSetting('legal_contract_ui_lang', validLang);
    StorageManager.saveData(this.state);
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect) {
      langSelect.value = validLang;
      Array.from(langSelect.options).forEach(opt => {
        if (opt.value === validLang) opt.setAttribute('selected', 'selected');
        else opt.removeAttribute('selected');
      });
    }
    this.syncDrawerStates();
    this.applyTranslations(validLang);
    this.formController.renderDynamicTenants();
    this.formController.renderDynamicOccupants();
    this.formController.renderDynamicInventory();
    this.formController.renderDynamicDefects();
    this.formController.renderDynamicEquipment();
    this.formController.renderEmploymentEquipment();
    this.formController.renderDynamicInstallments();
    this.formController.updateDocTypeVisibility();
    this.formController.validateForm();
    this.formController.updateFormProgress();
    this._lastSigBoxKey = '';
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
  }

  compressImage(file, maxDimension = 800, quality = 0.65) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          try {
            let width = img.width;
            let height = img.height;
            if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
              reject(new Error('Invalid image dimensions'));
              return;
            }
            if (width > maxDimension || height > maxDimension) {
              if (width > height) {
                height = Math.max(1, Math.round((height * maxDimension) / width));
                width = maxDimension;
              } else {
                width = Math.max(1, Math.round((width * maxDimension) / height));
                height = maxDimension;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              reject(new Error('Canvas is unavailable'));
              return;
            }
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', quality));
          } catch (error) {
            reject(error);
          }
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  applyTranslations(lang) {
    const resolvedLang = VALID_LANGS.includes(lang) ? lang : 'ka';
    document.documentElement.lang = resolvedLang;
    const dict = UI_TRANSLATIONS[resolvedLang] || UI_TRANSLATIONS.ka;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
    const toggleAllLabel = document.getElementById('label-toggle-accordions');
    if (toggleAllLabel) {
      const hasOpen = document.querySelectorAll('.accordion-item:not(.hidden).open').length > 0;
      toggleAllLabel.textContent = hasOpen
        ? (dict['btn.collapse_all'] || 'ყველას ჩაკეცვა')
        : (dict['btn.expand_all'] || 'ყველას გახსნა');
    }
    if (this.preview && this.preview.isFullscreen) {
      const fsLabel = document.querySelector('#btn-fullscreen-toggle .fullscreen-label');
      if (fsLabel && dict['btn.exit_fullscreen']) {
        fsLabel.textContent = dict['btn.exit_fullscreen'];
      }
      const fsBtn = document.getElementById('btn-fullscreen-toggle');
      if (fsBtn) {
        fsBtn.setAttribute('title', (dict['btn.exit_fullscreen'] || 'ჩაკეცვა') + ' (Esc)');
      }
    }
    if (this.state && this.state.meta) {
      this.updateDocTypeUI(this.state.meta.docType || 'residential_lease');
    }
  }

  initAboutFaqModal() {
    const modal = document.getElementById('about-faq-modal');
    if (!modal) return;

    const tabBtns = modal.querySelectorAll('.about-tab-btn');
    const tabPanes = modal.querySelectorAll('.about-tab-pane');
    const closeBtn = document.getElementById('btn-close-about-faq');
    let lastFocused = null;

    const switchTab = (targetId) => {
      tabBtns.forEach(b => {
        const isActive = b.getAttribute('data-target-pane') === targetId;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      tabPanes.forEach(p => {
        p.classList.toggle('active', p.id === targetId);
      });
    };

    const openModal = (triggerEl) => {
      lastFocused = (triggerEl && triggerEl.offsetParent !== null)
        ? triggerEl
        : (document.getElementById('btn-mobile-menu') || document.activeElement);
      modal.classList.add('open');
      if (closeBtn && typeof closeBtn.focus === 'function') {
        requestAnimationFrame(() => closeBtn.focus());
      }
    };

    const closeModal = () => {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;
    };

    const openAboutBtn = document.getElementById('footer-btn-about');
    if (openAboutBtn) {
      openAboutBtn.addEventListener('click', () => {
        switchTab('pane-about');
        openModal(openAboutBtn);
      });
    }

    const openFaqBtn = document.getElementById('footer-btn-faq');
    if (openFaqBtn) {
      openFaqBtn.addEventListener('click', () => {
        switchTab('pane-faq');
        openModal(openFaqBtn);
      });
    }

    const drawerBtn = document.getElementById('drawer-btn-about-faq');
    if (drawerBtn) {
      drawerBtn.addEventListener('click', () => {
        const drawer = document.getElementById('mobile-menu-drawer');
        if (drawer) drawer.classList.remove('open');
        openModal(document.getElementById('btn-mobile-menu'));
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    // Tab switching inside modal
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = e.currentTarget.getAttribute('data-target-pane');
        switchTab(targetId);
      });
    });

    // FAQ Accordion Toggles
    const accordionContainer = document.getElementById('faq-accordion-container');
    if (accordionContainer) {
      accordionContainer.querySelectorAll('.faq-accordion-header').forEach(header => {
        const syncFaqAria = (item) => {
          header.setAttribute('aria-expanded', String(Boolean(item && item.classList.contains('open'))));
        };
        const toggleFaq = () => {
          const item = header.closest('.faq-accordion-item');
          if (!item) return;
          item.classList.toggle('open');
          syncFaqAria(item);
        };
        header.addEventListener('click', toggleFaq);
        if (header.tagName !== 'BUTTON') {
          header.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFaq();
            }
          });
        }
        syncFaqAria(header.closest('.faq-accordion-item'));
      });
    }

    // FAQ Search & Filter
    const searchInput = document.getElementById('faq-search-input');
    const filterChips = modal.querySelectorAll('.faq-chip');
    const emptyState = document.getElementById('faq-empty-state');
    let activeFilter = 'all';

    const runFilter = () => {
      const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
      const items = accordionContainer ? accordionContainer.querySelectorAll('.faq-accordion-item') : [];
      let visibleCount = 0;

      items.forEach(item => {
        const cat = item.getAttribute('data-faq-category');
        const text = item.textContent.toLowerCase();
        const matchesCategory = activeFilter === 'all' || cat === activeFilter;
        const matchesQuery = !query || text.includes(query);

        if (matchesCategory && matchesQuery) {
          item.classList.remove('faq-search-hidden');
          visibleCount++;
        } else {
          item.classList.add('faq-search-hidden');
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('visible', visibleCount === 0);
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', runFilter);
    }

    filterChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        filterChips.forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
        activeFilter = e.currentTarget.getAttribute('data-faq-filter');
        runFilter();
      });
    });
  }

  handleClearData() {
    const dict = UI_TRANSLATIONS[this.state.meta.uiLanguage] || UI_TRANSLATIONS.ka;
    if (confirm(dict['msg.confirm_clear'])) {
      const activeDocType = this.state.meta?.docType || 'residential_lease';
      const preservedMeta = {
        docType: activeDocType,
        uiLanguage: this.state.meta.uiLanguage || 'ka',
        previewLanguage: this.state.meta.previewLanguage || 'ka',
        theme: this.state.meta.theme || 'system'
      };
      this.state = getEmptyFormData(preservedMeta);
      StorageManager.saveData(this.state);
      this.syncUIFromState({ resetSigKey: true });
      this.showToast(dict['msg.cleared_ok']);
    }
  }

  initSignatureModal() {
    const modal = document.getElementById('signature-modal');
    const canvas = document.getElementById('signature-canvas');
    if (!modal || !canvas) return;

    this.sigPad = new SignaturePad(canvas);
    this.currentSigTarget = null;
    this._lastFocusedBeforeSig = null;

    const closeModal = () => {
      if (this._sigModalTimer) {
        clearTimeout(this._sigModalTimer);
        this._sigModalTimer = null;
      }
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      if (this._lastFocusedBeforeSig && typeof this._lastFocusedBeforeSig.focus === 'function') {
        this._lastFocusedBeforeSig.focus();
      }
      this._lastFocusedBeforeSig = null;
    };

    const clearBtn = document.getElementById('modal-sig-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => this.sigPad.clear());

    const saveBtn = document.getElementById('modal-sig-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const dataUrl = this.sigPad.toDataURL();
        if (!this.state.landlord) this.state.landlord = {};
        if (!this.state.commercial) this.state.commercial = {};
        if (!this.state.vehicle) this.state.vehicle = {};
        if (!this.state.seller) this.state.seller = {};
        if (!this.state.buyer) this.state.buyer = {};
        if (!this.state.employer) this.state.employer = {};
        if (!this.state.employee) this.state.employee = {};

        if (this.currentSigTarget === 'seller') {
          this.state.seller.signature = dataUrl;
        } else if (this.currentSigTarget === 'buyer') {
          this.state.buyer.signature = dataUrl;
        } else if (this.currentSigTarget === 'employer') {
          this.state.employer.signature = dataUrl;
        } else if (this.currentSigTarget === 'employee') {
          this.state.employee.signature = dataUrl;
        } else if (this.currentSigTarget === 'vehicle_guarantor') {
          this.state.vehicle.guarantor_signature = dataUrl;
        } else if (this.currentSigTarget === 'landlord') {
          this.state.landlord.signature = dataUrl;
        } else if (this.currentSigTarget === 'lessor') {
          this.state.landlord.signature = dataUrl;
          this.state.commercial.lessor_signature = dataUrl;
        } else if (this.currentSigTarget === 'lessee') {
          if (this.state.tenants && this.state.tenants[0]) {
            this.state.tenants[0].signature = dataUrl;
          }
          this.state.commercial.lessee_signature = dataUrl;
        } else if (this.currentSigTarget === 'guarantor') {
          this.state.commercial.guarantor_signature = dataUrl;
        } else if (this.currentSigTarget && this.currentSigTarget.type === 'tenant') {
          if (this.state.tenants?.[this.currentSigTarget.idx]) {
            this.state.tenants[this.currentSigTarget.idx].signature = dataUrl;
          }
        }
        StorageManager.saveData(this.state);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        closeModal();
      });
    }

    const closeBtn = document.getElementById('modal-sig-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  openSignatureModal(target) {
    const modal = document.getElementById('signature-modal');
    if (!modal) return;
    if (this._sigModalTimer) {
      clearTimeout(this._sigModalTimer);
      this._sigModalTimer = null;
    }
    this.currentSigTarget = target;
    this._lastFocusedBeforeSig = document.activeElement;
    modal.classList.add('open');
    const firstSigControl = document.getElementById('modal-sig-close') || document.getElementById('modal-sig-clear');
    if (firstSigControl && typeof firstSigControl.focus === 'function') {
      requestAnimationFrame(() => firstSigControl.focus());
    }
    this._sigModalTimer = setTimeout(() => {
      this._sigModalTimer = null;
      if (!modal.classList.contains('open')) return;
      this.sigPad.setupCanvas();
      const comm = this.state.commercial || {};
      const veh = this.state.vehicle || {};
      const seller = this.state.seller || {};
      const buyer = this.state.buyer || {};
      const er = this.state.employer || {};
      const ee = this.state.employee || {};
      const landlord = this.state.landlord || {};
      const tenants = this.state.tenants || [];

      if (target === 'seller' && seller.signature) {
        this.sigPad.loadDataURL(seller.signature);
      } else if (target === 'buyer' && buyer.signature) {
        this.sigPad.loadDataURL(buyer.signature);
      } else if (target === 'employer' && er.signature) {
        this.sigPad.loadDataURL(er.signature);
      } else if (target === 'employee' && ee.signature) {
        this.sigPad.loadDataURL(ee.signature);
      } else if (target === 'vehicle_guarantor' && veh.guarantor_signature) {
        this.sigPad.loadDataURL(veh.guarantor_signature);
      } else if (target === 'landlord' && landlord.signature) {
        this.sigPad.loadDataURL(landlord.signature);
      } else if (target === 'lessor' && (comm.lessor_signature || landlord.signature)) {
        this.sigPad.loadDataURL(comm.lessor_signature || landlord.signature);
      } else if (target === 'lessee' && (comm.lessee_signature || tenants[0]?.signature)) {
        this.sigPad.loadDataURL(comm.lessee_signature || tenants[0].signature);
      } else if (target === 'guarantor' && comm.guarantor_signature) {
        this.sigPad.loadDataURL(comm.guarantor_signature);
      } else if (target && target.type === 'tenant' && tenants[target.idx]?.signature) {
        this.sigPad.loadDataURL(tenants[target.idx].signature);
      } else {
        this.sigPad.clear();
      }
    }, 100);
  }

  showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast-alert';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  shareCurrentDocument() {
    const messages = UI_TRANSLATIONS[this.state.meta?.uiLanguage] || UI_TRANSLATIONS.ka;
    if (!window.confirm(messages['msg.share_warning'])) return;

    const link = LinkShare.generateShareLink(this.state);
    const fallback = () => window.prompt(messages['msg.copy_link_prompt'], link);
    if (!navigator.clipboard?.writeText) {
      fallback();
      return;
    }

    navigator.clipboard.writeText(link)
      .then(() => this.showToast(messages['msg.link_copied']))
      .catch(fallback);
  }

  initServiceWorker() {
    // Only register ServiceWorker and Web Manifest if hosted via HTTP/HTTPS (file:// doesn't support SW/Manifest)
    if (window.location.protocol.startsWith('http')) {
      // Dynamically attach manifest if not already present in HTML
      if (!document.querySelector('link[rel="manifest"]')) {
        const manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        manifestLink.href = 'manifest.json';
        document.head.appendChild(manifestLink);
      }

      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js').catch(() => {
            // Silently ignore if offline
          });
        });
      }
    }
  }

  initThemeManager() {
    const savedTheme = readLocalSetting('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
    this.applyTheme(savedTheme, false);

    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
      themeSelect.value = savedTheme;
      themeSelect.addEventListener('change', (e) => {
        const theme = e.target.value;
        this.applyTheme(theme, true);
      });
    }

    // Listen to system OS theme changes
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const currentTheme = readLocalSetting('legal_contract_theme') || 'system';
        if (currentTheme === 'system') {
          this.applyTheme('system', false);
        }
      });
    } catch (err) {}
  }

  applyTheme(theme, persist = true) {
    document.documentElement.setAttribute('data-theme', theme);
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) {
      metaScheme.setAttribute('content', theme === 'light' ? 'light' : (theme === 'dark' ? 'dark' : 'light dark'));
    }
    writeLocalSetting('legal_contract_theme', theme);
    if (this.state && this.state.meta) {
      this.state.meta.theme = theme;
      if (persist) {
        StorageManager.saveData(this.state);
      }
    }
  }

  exportWord() {
    PDFExporter.exportWordDocument(this.state);
  }

  exportPDF(mode = 'single') {
    PDFExporter.exportPDF(this.state, this.templates, mode);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
  } catch (e) {
    console.error('App initialization error:', e);
  }
});

