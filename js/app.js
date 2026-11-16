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
  DEFAULT_FORM_DATA, 
  DEFAULT_RESIDENTIAL_DATA,
  DEFAULT_COMMERCIAL_DATA,
  DEFAULT_EMPLOYMENT_DATA,
  DEFAULT_VEHICLE_DATA,
  DEFAULT_REAL_ESTATE_DATA,
  EMPTY_FORM_DATA, 
  getEmptyFormData, 
  deepMerge 
} from './storage.js';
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

class App {
  constructor() {
    this.templates = TEMPLATES;
    this.agentAPI = agentAPI;

    // Check if loaded from a share link
    const sharedData = LinkShare.loadFromShareLink();
    if (sharedData) {
      const sharedDocType = sharedData.docType || (sharedData.meta && sharedData.meta.docType) || 'residential_lease';
      const baseDefault = sharedDocType === 'employment_contract'
        ? DEFAULT_EMPLOYMENT_DATA
        : (sharedDocType === 'vehicle_sale'
            ? DEFAULT_VEHICLE_DATA
            : (sharedDocType === 'commercial_lease'
                ? DEFAULT_COMMERCIAL_DATA
                : (sharedDocType === 'real_estate_sale'
                    ? PresetsManager.getPreset('real_estate_apartment')
                    : DEFAULT_RESIDENTIAL_DATA)));
      this.state = deepMerge(JSON.parse(JSON.stringify(baseDefault)), sharedData);
      StorageManager.saveData(this.state);
      this.showToast('ხელშეკრულება ჩაიტვირთა გაზიარებული ბმულიდან!');
    } else {
      this.state = StorageManager.loadData();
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

    // 3. Initialize Form Controller
    this.formController = new FormController(this.state, (updatedState) => {
      this.state = updatedState;
      this.preview.update(this.state);
      this.renderSignatureBoxes();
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
    this.applyTranslations(this.state.meta.uiLanguage || 'ka');
    this.formController.updateDocTypeVisibility();
    this.updateDocTypeUI(this.state.meta.docType || 'residential_lease');
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.initDraftsDropdown();
    this.initThemeManager();
    this.renderPresets();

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
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.backup_exported']);
      });
    }

    const importBackupInput = document.getElementById('import-backup-file');
    const importBackupBtn = document.getElementById('btn-import-backup');
    if (importBackupBtn && importBackupInput) {
      importBackupBtn.addEventListener('click', () => importBackupInput.click());
      importBackupInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          StorageManager.importBackup(e.target.files[0], (err, loadedData) => {
            if (err) {
              alert('Error importing JSON backup');
              return;
            }
            this.state = loadedData;
            this.formController.state = this.state;
            this.formController.updateAllFieldsFromState();
            this.formController.updateDocTypeVisibility();
            this.updateDocTypeUI(this.state.meta?.docType || 'residential_lease');
            this.preview.update(this.state);
            this.renderSignatureBoxes();
            this.renderPhotoThumbnails();
            this.initDraftsDropdown();
            this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.backup_imported']);
          });
        }
      });
    }

    // Photo Upload with Client-Side Compression (800px max, JPEG 0.65)
    const uploadPhotoBtn = document.getElementById('btn-upload-photo');
    const photoFileInput = document.getElementById('photo-file-input');
    if (uploadPhotoBtn && photoFileInput) {
      uploadPhotoBtn.addEventListener('click', () => photoFileInput.click());
      photoFileInput.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!this.state.handover.photos) this.state.handover.photos = [];

        for (const file of files) {
          const lang = this.state.meta.uiLanguage || 'ka';
          const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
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
        StorageManager.saveData(this.state);
        this.renderPhotoThumbnails();
        this.preview.update(this.state);
        photoFileInput.value = '';
      });
    }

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

    const openDrawer = () => {
      if (drawer) {
        drawer.classList.add('open');
        this.syncDrawerStates();
      }
    };

    const closeDrawer = () => {
      if (drawer) drawer.classList.remove('open');
    };

    if (btnOpen) btnOpen.addEventListener('click', openDrawer);
    if (btnClose) btnClose.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }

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

    const drawerLoadSample = document.getElementById('drawer-btn-load-sample');
    if (drawerLoadSample) {
      drawerLoadSample.addEventListener('click', () => {
        closeDrawer();
        const docType = this.state.meta?.docType || 'residential_lease';
        const sampleKey = docType === 'employment_contract' ? 'employment_tech'
          : docType === 'vehicle_sale' ? 'vehicle_standard'
          : docType === 'commercial_lease' ? 'commercial_office'
          : docType === 'real_estate_sale' ? 'real_estate_apartment'
          : 'standard';
        const pData = PresetsManager.getPreset(sampleKey);
        const preservedMeta = {
          uiLanguage: this.state.meta.uiLanguage || 'ka',
          previewLanguage: this.state.meta.previewLanguage || 'ka',
          theme: this.state.meta.theme || 'system'
        };
        this.state = JSON.parse(JSON.stringify(pData));
        this.state.meta = Object.assign({}, this.state.meta, preservedMeta);
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.formController.updateDocTypeVisibility();
        this.updateDocTypeUI(this.state.meta.docType);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.sample_loaded'] || 'სანიმუშო მონაცემები ჩაიტვირთა!');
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
    const allDrafts = DraftsManager.listDrafts();
    
    // Look for the most recently updated draft of the requested type
    let targetDraft = allDrafts
      .filter(d => d.docType === newType || (d.data && d.data.meta && d.data.meta.docType === newType))
      .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))[0];
    
    if (targetDraft) {
      DraftsManager.setActiveDraftId(targetDraft.id);
      const baseData = isEmployment
        ? DEFAULT_EMPLOYMENT_DATA
        : (isVehicle ? DEFAULT_VEHICLE_DATA : (isCommercial ? DEFAULT_COMMERCIAL_DATA : (isRealEstate ? PresetsManager.getPreset('real_estate_apartment') : DEFAULT_RESIDENTIAL_DATA)));
      this.state = deepMerge(baseData, targetDraft.data);
      this.state.meta.docType = newType;
    } else {
      // If user doesn't have ANY draft of this type, create one
      const newName = isEmployment
        ? 'უფროსი დეველოპერი (შრომითი)'
        : (isVehicle ? 'Toyota RAV4 (ავტონასყიდობა)' : (isCommercial ? 'ვაკის კომერციული ფართი' : (isRealEstate ? 'ჭავჭავაძის ბინა (ნასყიდობა)' : 'ვაკის ბინა (საცხოვრებელი)')));
      targetDraft = DraftsManager.createNewDraft(newName, newType);
      this.state = targetDraft.data;
      this.state.meta.docType = newType;
    }

    StorageManager.saveData(this.state);

    this.formController.state = this.state;
    this.formController.updateAllFieldsFromState();
    this.formController.updateDocTypeVisibility();
    this.updateDocTypeUI(newType);
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.initDraftsDropdown();

    const msg = isEmployment
      ? '💼 ჩაიტვირთა შრომითი ხელშეკრულება და დანართები'
      : (isVehicle
          ? '🚗 ჩაიტვირთა ავტომობილის ნასყიდობის ხელშეკრულება'
          : (isCommercial
              ? '🏢 ჩაიტვირთა კომერციული ფართის იჯარის ხელშეკრულება და ველები'
              : (isRealEstate
                  ? '🏡 ჩაიტვირთა უძრავი ქონების ნასყიდობის ხელშეკრულება და დანართები'
                  : '🏠 ჩაიტვირთა საცხოვრებელი ბინის ქირავნობის ხელშეკრულება')));
    this.showToast(msg);
  }

  updateDocTypeUI(docType) {
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const isRealEstate = docType === 'real_estate_sale';
    const uiLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';

    // Update Header Subtitle with full i18n support (ka / en / ru)
    const subtitleEl = document.querySelector('[data-i18n="app.subtitle"]');
    if (subtitleEl) {
      if (uiLang === 'en') {
        subtitleEl.textContent = isEmployment
          ? 'Employment Agreement (Labor Code of Georgia) & Annexes'
          : (isVehicle
              ? 'Vehicle Sale and Purchase Agreement & Annexes'
              : (isCommercial
                  ? 'Commercial Premises Lease Agreement & Annexes'
                  : (isRealEstate
                      ? 'Real Estate Sale and Purchase Agreement (Civil Code, Public Registry) & Annexes'
                      : 'Residential Apartment Lease Agreement & Annexes')));
      } else if (uiLang === 'ru') {
        subtitleEl.textContent = isEmployment
          ? 'Трудовой договор (Трудовой кодекс Грузии) и приложения'
          : (isVehicle
              ? 'Договор купли-продажи автомобиля и приложения'
              : (isCommercial
                  ? 'Договор аренды коммерческого помещения и приложения'
                  : (isRealEstate
                      ? 'Договор купли-продажи недвижимости (Гражданский кодекс, Публичный реестр) и приложения'
                      : 'Договор аренды жилого помещения и приложения')));
      } else {
        subtitleEl.textContent = isEmployment
          ? 'შრომითი ხელშეკრულება (საქართველოს შრომის კოდექსი) და დანართები'
          : (isVehicle
              ? 'ავტომობილის ნასყიდობის ხელშეკრულება და დანართები'
              : (isCommercial
                  ? 'კომერციული ფართის იჯარის ხელშეკრულება და დანართები'
                  : (isRealEstate
                      ? 'უძრავი ქონების ნასყიდობის ხელშეკრულება (სამოქალაქო კოდექსი, საჯარო რეესტრი) და დანართები'
                      : 'საცხოვრებელი ბინის ქირავნობის ხელშეკრულება და დანართები')));
      }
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

    // Update Section Accordion Titles (respecting uiLang)
    const s1Title = document.querySelector('[data-i18n="section.parties"]');
    if (s1Title && uiLang === 'ka') s1Title.textContent = isEmployment ? '1. მხარეები (დამსაქმებელი / დასაქმებული)' : (isVehicle ? '1. ხელშეკრულების მხარეები (გამყიდველი / მყიდველი)' : (isRealEstate ? '1. ხელშეკრულების მხარეები (გამყიდველი / მყიდველი)' : (isCommercial ? '1. ხელშეკრულების მხარეები (მეიჯარე / მოიჯარე)' : '1. ხელშეკრულების მხარეები')));

    const s2Title = document.getElementById('section-2-title') || document.querySelector('[data-i18n="section.property"]');
    if (s2Title && uiLang === 'ka') s2Title.textContent = isEmployment ? '2. თანამდებობა, ფუნქციები და სამუშაო ადგილი' : (isVehicle ? '2. ავტომობილის მონაცემები & იდენტიფიკაცია' : (isRealEstate ? '2. უძრავი ქონების მონაცემები & საკადასტრო კოდი' : (isCommercial ? '2. კომერციული ფართის მონაცემები & საქმიანობის მიზანი' : '2. ბინის მონაცემები')));

    const s2Icon = document.getElementById('section-2-icon');
    if (s2Icon) s2Icon.textContent = isEmployment ? '👔' : (isVehicle ? '🚗' : (isRealEstate ? '🏡' : '🏢'));

    const s3Title = document.getElementById('section-3-title') || document.querySelector('[data-i18n="section.rent"]');
    if (s3Title && uiLang === 'ka') s3Title.textContent = isEmployment ? '3. შრომის ანაზღაურება, გადასახადები & ბონუსი' : (isVehicle ? '3. ავტომობილის ფასი, გადახდის მოდელი და ანგარიშსწორება' : (isRealEstate ? '3. ნასყიდობის ფასი, ანგარიშსწორება & საბანკო რეკვიზიტები' : (isCommercial ? '3. საიჯარო ქირა, დღგ, ინდექსაცია & CAM ხარჯები' : '3. ქირა, წინასწარი გადახდა და გარანტია')));

    const s3Icon = document.getElementById('section-3-icon');
    if (s3Icon) s3Icon.textContent = isEmployment ? '💼' : (isVehicle ? '💰' : (isRealEstate ? '💰' : (isCommercial ? '🏢' : '💳')));

    const s4Title = document.getElementById('section-4-title') || document.querySelector('[data-i18n="section.term"]');
    if (s4Title && uiLang === 'ka') s4Title.textContent = isEmployment ? '4. ხელშეკრულების ვადა, გამოსაცდელი პერიოდი და შვებულება' : (isVehicle ? '4. ტექნიკური მდგომარეობა, შემოწმება & საგარანტიო პირობები' : (isRealEstate ? '4. უფლებრივი უნაკლობა, მფლობელობის გადაცემა & საჯარო რეესტრი' : (isCommercial ? '4. ვადა, დაზღვევა, თავდებობა და შეწყვეტის პირობები' : '4. ხელშეკრულების ვადა')));

    const s4Icon = document.getElementById('section-4-icon');
    if (s4Icon) s4Icon.textContent = isEmployment ? '📅' : (isVehicle ? '🔧' : (isRealEstate ? '⚖️' : '📅'));

    const s6Title = document.getElementById('section-6-title') || document.querySelector('[data-i18n="section.rules"]');
    if (s6Title && uiLang === 'ka') s6Title.textContent = isEmployment ? '6. სამუშაო განრიგი, შესვენება და ზეგანაკვეთური' : (isVehicle ? '6. დამატებითი პირობები & შეთანხმება' : (isRealEstate ? '6. დამატებითი პირობები & გარანტიები' : '6. წესები, პირობები და აკრძალვები'));

    const s6Icon = document.getElementById('section-6-icon');
    if (s6Icon) s6Icon.textContent = isEmployment ? '⏰' : (isVehicle ? '📝' : (isRealEstate ? '📝' : '📜'));

    // Update Annex Toggles (Section 8)
    const tAnn1 = document.getElementById('label-toggle-annex1');
    if (tAnn1) tAnn1.textContent = isEmployment
      ? 'ჩაირთოს დანართი №1 (სამუშაოს აღწერილობა და მოვალეობები)'
      : (isVehicle ? 'ჩაირთოს დანართი №1 (ავტომობილის მიღება-ჩაბარების აქტი)' : (isCommercial ? 'ჩაირთოს დანართი №1 (ფართის მიღება-ჩაბარების აქტი)' : (isRealEstate ? 'ჩაირთოს დანართი №1 (უძრავი ქონების მიღება-ჩაბარების აქტი & ფოტოები)' : 'ჩაირთოს დანართი №1 (მიღება-ჩაბარების აქტი)')));
    
    const tAnn2 = document.getElementById('label-toggle-annex2');
    if (tAnn2) tAnn2.textContent = isEmployment
      ? 'ჩაირთოს დანართი №2 (ტექნიკისა და ინვენტარის გადაცემის აქტი)'
      : (isVehicle ? 'ჩაირთოს დანართი №2 (დოკუმენტაციისა და კომპლექტაციის ნუსხა)' : (isCommercial ? 'ჩაირთოს დანართი №2 (ინვენტარისა და აღჭურვილობის ნუსხა)' : (isRealEstate ? 'ჩაირთოს დანართი №2 (ავეჯისა და ტექნიკის ნუსხა)' : 'ჩაირთოს დანართი №2 (ავეჯის ნუსხა)')));

    const tAnn3 = document.getElementById('label-toggle-annex3');
    if (tAnn3) tAnn3.textContent = isEmployment
      ? 'ჩაირთოს დანართი №3 (კონფიდენციალურობისა და მონაცემთა დაცვა — NDA)'
      : (isVehicle ? 'ჩაირთოს დანართი №3 (განვადება / მინდობილობა / თავდებობა)' : (isCommercial ? 'ჩაირთოს დანართი №3 (სოლიდარული თავდებობის ხელშეკრულება)' : (isRealEstate ? 'ჩაირთოს დანართი №3 (ანგარიშსწორების გრაფიკი / ბე / იპოთეკა)' : 'ჩაირთოს დანართი №3 (მცხოვრებთა ნუსხა)')));

    // Update Annex Accordion Titles
    const titleAnn1 = document.getElementById('title-annex1');
    if (titleAnn1) titleAnn1.textContent = isVehicle ? 'დანართი №1: ავტომობილის მიღება-ჩაბარების აქტი & ფოტოები' : (isCommercial ? 'დანართი №1: ფართის მიღება-ჩაბარების აქტი & ფოტოები' : (isRealEstate ? 'დანართი №1: მიღება-ჩაბარების აქტი, მრიცხველები & ფოტოები' : 'დანართი №1: მიღება-ჩაბარების აქტი & ფოტოები'));

    const iconAnn1 = document.getElementById('icon-annex1');
    if (iconAnn1) iconAnn1.textContent = isVehicle ? '🚗' : (isCommercial ? '🏢' : '📋');

    const titleAnn2 = document.getElementById('title-annex2');
    if (titleAnn2) titleAnn2.textContent = isVehicle ? 'დანართი №2: დოკუმენტაციისა და კომპლექტაციის ნუსხა' : (isCommercial ? 'დანართი №2: ინვენტარისა და აღჭურვილობის ნუსხა' : (isRealEstate ? 'დანართი №2: დარჩენილი ავეჯისა და ტექნიკის ნუსხა' : 'დანართი №2: ავეჯისა და ტექნიკის ნუსხა'));

    const iconAnn2 = document.getElementById('icon-annex2');
    if (iconAnn2) iconAnn2.textContent = isVehicle ? '🔧' : (isCommercial ? '🖨️' : '🛋️');

    const regHint = document.getElementById('hint-registration-clause');
    if (regHint) {
      regHint.textContent = isCommercial
        ? 'თუ გამორთავთ, პუნქტი 15.6 ამოიშლება ხელშეკრულებიდან'
        : 'თუ გამორთავთ, პუნქტი 12.6 ამოიშლება ხელშეკრულებიდან';
    }

    // Re-render presets for this document type
    this.renderPresets();
  }

  renderPresets() {
    const banner = document.querySelector('.presets-banner');
    if (!banner) return;
    const docType = this.state.meta && this.state.meta.docType;
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';

    if (docType === 'employment_contract') {
      banner.innerHTML = `
        <span class="preset-label">სწრაფი შაბლონები:</span>
        <button type="button" class="btn-preset" data-preset="employment_tech">💻 IT დეველოპერი / ინჟინერი (Hybrid)</button>
        <button type="button" class="btn-preset" data-preset="employment_sales">📈 გაყიდვების მენეჯერი (Net + KPI)</button>
        <button type="button" class="btn-preset" data-preset="employment_fixed">📅 1-წლიანი განსაზღვრული ვადა</button>
      `;
    } else if (isVehicle) {
      banner.innerHTML = `
        <span class="preset-label">სწრაფი შაბლონები:</span>
        <button type="button" class="btn-preset" data-preset="vehicle_standard">🚗 სტანდარტული (სრული გადახდა)</button>
        <button type="button" class="btn-preset" data-preset="vehicle_advance">💰 ავანსი + ნარჩენი სააგენტოში</button>
        <button type="button" class="btn-preset" data-preset="vehicle_installment">📅 განვადება (საკუთრების დათქმა)</button>
        <button type="button" class="btn-preset" data-preset="vehicle_dealer">🏢 ავტოდილერი (დღგ + გარანტია)</button>
        <button type="button" class="btn-preset" data-preset="vehicle_imported">🚢 იმპორტირებული / განბაჟებული</button>
      `;
    } else if (isCommercial) {
      banner.innerHTML = `
        <span class="preset-label">სწრაფი შაბლონები:</span>
        <button type="button" class="btn-preset" data-preset="commercial_office">🏢 საოფისე იჯარა</button>
        <button type="button" class="btn-preset" data-preset="commercial_retail">🛍️ სავაჭრო / მაღაზია</button>
        <button type="button" class="btn-preset" data-preset="commercial_premium">🏦 პრემიუმ ბიზნეს იჯარა</button>
      `;
    } else if (docType === 'real_estate_sale') {
      banner.innerHTML = `
        <span class="preset-label">სწრაფი შაბლონები:</span>
        <button type="button" class="btn-preset" data-preset="real_estate_apartment">🏙️ სტანდარტული ბინა</button>
        <button type="button" class="btn-preset" data-preset="real_estate_advance">💰 ავანსი + ბე (რეესტრით)</button>
        <button type="button" class="btn-preset" data-preset="real_estate_mortgage">🏦 საბანკო იპოთეკა</button>
        <button type="button" class="btn-preset" data-preset="real_estate_land">🌱 მიწის ნაკვეთი</button>
        <button type="button" class="btn-preset" data-preset="real_estate_commercial">🏬 კომერციული ფართი</button>
      `;
    } else {
      banner.innerHTML = `
        <span class="preset-label">სწრაფი შაბლონები:</span>
        <button type="button" class="btn-preset" data-preset="standard">🏙️ 1-წლიანი ბინა</button>
        <button type="button" class="btn-preset" data-preset="short_term">⏳ 6-თვიანი მოკლე ვადა</button>
        <button type="button" class="btn-preset" data-preset="pet_friendly">🐾 Pet-Friendly</button>
        <button type="button" class="btn-preset" data-preset="premium_residential">💎 პრემიუმ USD</button>
      `;
    }

    banner.querySelectorAll('.btn-preset').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pType = e.currentTarget.getAttribute('data-preset');
        this.applyPreset(pType);
      });
    });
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
    this.state = JSON.parse(JSON.stringify(pData));
    this.state.meta = Object.assign({}, this.state.meta, preservedMeta);
    StorageManager.saveData(this.state);
    this.formController.state = this.state;
    this.formController.updateAllFieldsFromState();
    this.formController.updateDocTypeVisibility();
    this.updateDocTypeUI(this.state.meta.docType);
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]?.['msg.preset_applied'] || 'შაბლონი ჩაიტვირთა!');
    return true;
  }

  initDraftsDropdown() {
    const draftsSelect = document.getElementById('drafts-select');
    const btnNewDraft = document.getElementById('btn-new-draft');
    if (!draftsSelect) return;

    const drafts = DraftsManager.listDrafts();
    const activeId = DraftsManager.getActiveDraftId();

    draftsSelect.innerHTML = '';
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
        const isEmp = selected.docType === 'employment_contract' || (selected.data && selected.data.meta && selected.data.meta.docType === 'employment_contract');
        const isVeh = selected.docType === 'vehicle_sale' || (selected.data && selected.data.meta && selected.data.meta.docType === 'vehicle_sale');
        const isComm = selected.docType === 'commercial_lease' || (selected.data && selected.data.meta && selected.data.meta.docType === 'commercial_lease');
        const isRE = selected.docType === 'real_estate_sale' || (selected.data && selected.data.meta && selected.data.meta.docType === 'real_estate_sale');
        const baseModel = isEmp ? DEFAULT_EMPLOYMENT_DATA : (isVeh ? DEFAULT_VEHICLE_DATA : (isComm ? DEFAULT_COMMERCIAL_DATA : (isRE ? DEFAULT_REAL_ESTATE_DATA : DEFAULT_RESIDENTIAL_DATA)));
        this.state = deepMerge(baseModel, selected.data);
        this.state.meta.docType = isEmp ? 'employment_contract' : (isVeh ? 'vehicle_sale' : (isComm ? 'commercial_lease' : (isRE ? 'real_estate_sale' : 'residential_lease')));
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.formController.updateDocTypeVisibility();
        this.updateDocTypeUI(this.state.meta.docType);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(`ჩაიტვირთა: ${selected.name}`);
      }
    };

    if (btnNewDraft) {
      btnNewDraft.onclick = () => {
        const currentDocType = this.state.meta?.docType || 'residential_lease';
        const defaultName = currentDocType === 'employment_contract'
          ? `შრომითი ხელშეკრულება #${drafts.length + 1}`
          : (currentDocType === 'vehicle_sale'
              ? `ავტონასყიდობა #${drafts.length + 1}`
              : (currentDocType === 'commercial_lease' 
                  ? `კომერციული იჯარა #${drafts.length + 1}` 
                  : (currentDocType === 'real_estate_sale'
                      ? `უძრავი ქონების ნასყიდობა #${drafts.length + 1}`
                      : `საცხოვრებელი ბინა #${drafts.length + 1}`)));
        const name = prompt('შეიყვანეთ ახალი ხელშეკრულების სახელი:', defaultName);
        if (!name) return;
        const newD = DraftsManager.createNewDraft(name, currentDocType);
        this.state = JSON.parse(JSON.stringify(newD.data));
          
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.formController.updateDocTypeVisibility();
        this.updateDocTypeUI(currentDocType);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.initDraftsDropdown();
        this.showToast(`შეიქმნა: ${newD.name}`);
      };
    }
  }

  renderPhotoThumbnails() {
    const container = document.getElementById('photos-thumbnails-container');
    if (!container) return;
    container.innerHTML = '';

    const photos = this.state.handover.photos || [];
    photos.forEach((src, idx) => {
      const card = document.createElement('div');
      card.className = 'photo-card-item';
      if (typeof src === 'string' && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src)) {
        const image = document.createElement('img');
        image.src = src;
        image.alt = `Attachment ${idx + 1}`;
        card.appendChild(image);
      }

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'btn-del-photo';
      removeButton.title = 'წაშლა';
      removeButton.setAttribute('aria-label', 'წაშლა');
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
  }

  renderSignatureBoxes() {
    const container = document.getElementById('signature-boxes-container');
    if (!container) return;
    container.innerHTML = '';

    const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const docType = this.state.meta && this.state.meta.docType;
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const comm = this.state.commercial || {};
    const veh = this.state.vehicle || {};
    const seller = this.state.seller || {};
    const buyer = this.state.buyer || {};
    const er = this.state.employer || {};
    const ee = this.state.employee || {};

    if (isEmployment) {
      // Employer box
      const erBox = document.createElement('div');
      erBox.className = 'sig-card';
      const erName = esc(er.name || 'დამსაქმებელი');
      erBox.innerHTML = `
        <h4>დამსაქმებლის ხელმოწერა (${erName})</h4>
        <div class="sig-status">${er.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-employer">${dict['sig.open_pad']}</button>
      `;
      erBox.querySelector('#btn-sign-employer').addEventListener('click', () => this.openSignatureModal('employer'));
      container.appendChild(erBox);

      // Employee box
      const eeBox = document.createElement('div');
      eeBox.className = 'sig-card';
      const eeName = esc(ee.name || 'დასაქმებული');
      eeBox.innerHTML = `
        <h4>დასაქმებულის ხელმოწერა (${eeName})</h4>
        <div class="sig-status">${ee.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-employee">${dict['sig.open_pad']}</button>
      `;
      eeBox.querySelector('#btn-sign-employee').addEventListener('click', () => this.openSignatureModal('employee'));
      container.appendChild(eeBox);
    } else if (isVehicle || docType === 'real_estate_sale') {
      // Seller box
      const sBox = document.createElement('div');
      sBox.className = 'sig-card';
      const sName = esc(seller.name || 'გამყიდველი');
      sBox.innerHTML = `
        <h4>გამყიდველის ხელმოწერა (${sName})</h4>
        <div class="sig-status">${seller.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-seller">${dict['sig.open_pad']}</button>
      `;
      sBox.querySelector('#btn-sign-seller').addEventListener('click', () => this.openSignatureModal('seller'));
      container.appendChild(sBox);

      // Buyer box
      const bBox = document.createElement('div');
      bBox.className = 'sig-card';
      const bName = esc(buyer.name || 'მყიდველი');
      bBox.innerHTML = `
        <h4>მყიდველის ხელმოწერა (${bName})</h4>
        <div class="sig-status">${buyer.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-buyer">${dict['sig.open_pad']}</button>
      `;
      bBox.querySelector('#btn-sign-buyer').addEventListener('click', () => this.openSignatureModal('buyer'));
      container.appendChild(bBox);

      // Guarantor box if enabled (Vehicle only)
      if (isVehicle && veh.guarantor_enabled) {
        const gBox = document.createElement('div');
        gBox.className = 'sig-card';
        const gName = esc(veh.guarantor_name || 'თავდები');
        gBox.innerHTML = `
          <h4>თავდების ხელმოწერა (${gName})</h4>
          <div class="sig-status">${veh.guarantor_signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
          <button type="button" class="btn-secondary" id="btn-sign-vehicle-guarantor">${dict['sig.open_pad']}</button>
        `;
        gBox.querySelector('#btn-sign-vehicle-guarantor').addEventListener('click', () => this.openSignatureModal('vehicle_guarantor'));
        container.appendChild(gBox);
      }
    } else if (isCommercial) {
      // Lessor box
      const lBox = document.createElement('div');
      lBox.className = 'sig-card';
      const lessorName = esc(comm.lessor_legal_form || comm.lessor_rep_name || 'მეიჯარე');
      const lessorSig = comm.lessor_signature || this.state.landlord.signature;
      lBox.innerHTML = `
        <h4>მეიჯარის ხელმოწერა (${lessorName})</h4>
        <div class="sig-status">${lessorSig ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-lessor">${dict['sig.open_pad']}</button>
      `;
      lBox.querySelector('#btn-sign-lessor').addEventListener('click', () => this.openSignatureModal('lessor'));
      container.appendChild(lBox);

      // Lessee box
      const lesBox = document.createElement('div');
      lesBox.className = 'sig-card';
      const lesseeName = esc(comm.lessee_legal_form || comm.lessee_rep_name || 'მოიჯარე');
      const lesseeSig = comm.lessee_signature || (this.state.tenants && this.state.tenants[0]?.signature);
      lesBox.innerHTML = `
        <h4>მოიჯარის ხელმოწერა (${lesseeName})</h4>
        <div class="sig-status">${lesseeSig ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-lessee">${dict['sig.open_pad']}</button>
      `;
      lesBox.querySelector('#btn-sign-lessee').addEventListener('click', () => this.openSignatureModal('lessee'));
      container.appendChild(lesBox);

      // Guarantor box if enabled
      if (comm.guarantor_enabled) {
        const gBox = document.createElement('div');
        gBox.className = 'sig-card';
        const gName = esc(comm.guarantor_name || 'თავდები');
        const gSig = comm.guarantor_signature;
        gBox.innerHTML = `
          <h4>თავდების ხელმოწერა (${gName})</h4>
          <div class="sig-status">${gSig ? '✓ ' + dict['sig.has_signature'] : ''}</div>
          <button type="button" class="btn-secondary" id="btn-sign-guarantor">${dict['sig.open_pad']}</button>
        `;
        gBox.querySelector('#btn-sign-guarantor').addEventListener('click', () => this.openSignatureModal('guarantor'));
        container.appendChild(gBox);
      }
    } else {
      // Landlord box
      const lBox = document.createElement('div');
      lBox.className = 'sig-card';
      const landlordName = esc(this.state.landlord.name || '...');
      lBox.innerHTML = `
        <h4>${dict['sig.landlord_sign']} (${landlordName})</h4>
        <div class="sig-status">${this.state.landlord.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-landlord">${dict['sig.open_pad']}</button>
      `;
      lBox.querySelector('#btn-sign-landlord').addEventListener('click', () => this.openSignatureModal('landlord'));
      container.appendChild(lBox);

      // Tenant boxes
      this.state.tenants.forEach((tenant, idx) => {
        const tBox = document.createElement('div');
        tBox.className = 'sig-card';
        const label = this.state.tenants.length > 1 ? `${dict['sig.tenant_sign']} #${idx + 1}` : dict['sig.tenant_sign'];
        tBox.innerHTML = `
          <h4>${label} (${esc(tenant.name || '...')})</h4>
          <div class="sig-status">${tenant.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
          <button type="button" class="btn-secondary" id="btn-sign-tenant-${idx}">${dict['sig.open_pad']}</button>
        `;
        tBox.querySelector(`#btn-sign-tenant-${idx}`).addEventListener('click', () => this.openSignatureModal({ type: 'tenant', idx }));
        container.appendChild(tBox);
      });
    }
  }

  setLanguage(lang) {
    this.state.meta.uiLanguage = lang;
    StorageManager.saveData(this.state);
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect) {
      langSelect.value = lang;
      Array.from(langSelect.options).forEach(opt => {
        if (opt.value === lang) opt.setAttribute('selected', 'selected');
        else opt.removeAttribute('selected');
      });
    }
    this.syncDrawerStates();
    this.applyTranslations(lang);
    this.formController.renderDynamicTenants();
    this.formController.renderDynamicOccupants();
    this.formController.renderDynamicInventory();
    this.formController.renderDynamicDefects();
    this.formController.validateForm();
    this.formController.updateFormProgress();
    this.renderSignatureBoxes();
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
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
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

    const switchTab = (targetId) => {
      tabBtns.forEach(b => {
        if (b.getAttribute('data-target-pane') === targetId) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      tabPanes.forEach(p => {
        if (p.id === targetId) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
    };

    const openAboutBtn = document.getElementById('footer-btn-about');
    if (openAboutBtn) {
      openAboutBtn.addEventListener('click', () => {
        switchTab('pane-about');
        modal.classList.add('open');
      });
    }

    const openFaqBtn = document.getElementById('footer-btn-faq');
    if (openFaqBtn) {
      openFaqBtn.addEventListener('click', () => {
        switchTab('pane-faq');
        modal.classList.add('open');
      });
    }

    const drawerBtn = document.getElementById('drawer-btn-about-faq');
    if (drawerBtn) {
      drawerBtn.addEventListener('click', () => {
        modal.classList.add('open');
        const drawer = document.getElementById('mobile-menu-drawer');
        if (drawer) drawer.classList.remove('open');
      });
    }

    const closeBtn = document.getElementById('btn-close-about-faq');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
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
        header.addEventListener('click', () => {
          const item = header.closest('.faq-accordion-item');
          item.classList.toggle('open');
        });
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
          item.style.display = 'block';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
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
      const preservedMeta = {
        uiLanguage: this.state.meta.uiLanguage || 'ka',
        previewLanguage: this.state.meta.previewLanguage || 'ka',
        theme: this.state.meta.theme || 'system'
      };
      this.state = getEmptyFormData(preservedMeta);
      StorageManager.saveData(this.state);
      this.formController.state = this.state;
      this.formController.updateAllFieldsFromState();
      this.preview.update(this.state);
      this.renderSignatureBoxes();
      this.renderPhotoThumbnails();
      this.showToast(dict['msg.cleared_ok']);
    }
  }

  initSignatureModal() {
    const modal = document.getElementById('signature-modal');
    const canvas = document.getElementById('signature-canvas');
    if (!modal || !canvas) return;

    this.sigPad = new SignaturePad(canvas);
    this.currentSigTarget = null;

    const clearBtn = document.getElementById('modal-sig-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => this.sigPad.clear());

    const saveBtn = document.getElementById('modal-sig-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const dataUrl = this.sigPad.toDataURL();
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
          this.state.tenants[this.currentSigTarget.idx].signature = dataUrl;
        }
        StorageManager.saveData(this.state);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        modal.classList.remove('open');
      });
    }

    const closeBtn = document.getElementById('modal-sig-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    }
  }

  openSignatureModal(target) {
    const modal = document.getElementById('signature-modal');
    if (!modal) return;
    this.currentSigTarget = target;
    modal.classList.add('open');
    setTimeout(() => {
      this.sigPad.setupCanvas();
      const comm = this.state.commercial || {};
      const veh = this.state.vehicle || {};
      const seller = this.state.seller || {};
      const buyer = this.state.buyer || {};
      const er = this.state.employer || {};
      const ee = this.state.employee || {};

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
      } else if (target === 'landlord' && this.state.landlord.signature) {
        this.sigPad.loadDataURL(this.state.landlord.signature);
      } else if (target === 'lessor' && (comm.lessor_signature || this.state.landlord.signature)) {
        this.sigPad.loadDataURL(comm.lessor_signature || this.state.landlord.signature);
      } else if (target === 'lessee' && (comm.lessee_signature || (this.state.tenants && this.state.tenants[0]?.signature))) {
        this.sigPad.loadDataURL(comm.lessee_signature || this.state.tenants[0].signature);
      } else if (target === 'guarantor' && comm.guarantor_signature) {
        this.sigPad.loadDataURL(comm.guarantor_signature);
      } else if (target && target.type === 'tenant' && this.state.tenants[target.idx] && this.state.tenants[target.idx].signature) {
        this.sigPad.loadDataURL(this.state.tenants[target.idx].signature);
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
    setTimeout(() => toast.classList.remove('show'), 3000);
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
    this.applyTheme(savedTheme);

    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
      themeSelect.value = savedTheme;
      themeSelect.addEventListener('change', (e) => {
        const theme = e.target.value;
        this.applyTheme(theme);
      });
    }

    // Listen to system OS theme changes
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const currentTheme = readLocalSetting('legal_contract_theme') || 'system';
        if (currentTheme === 'system') {
          this.applyTheme('system');
        }
      });
    } catch (err) {}
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    writeLocalSetting('legal_contract_theme', theme);
    if (this.state && this.state.meta) {
      this.state.meta.theme = theme;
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

