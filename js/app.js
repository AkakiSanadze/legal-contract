/**
 * Main Application Orchestrator
 * Integrates Drafts, Presets, Bilingual Preview, Photos, Word Export, and Sharing
 */

import { UI_TRANSLATIONS } from './i18n.js';
import { TEMPLATES } from './templates.js';
import { StorageManager, DraftsManager, PresetsManager, LinkShare, DEFAULT_FORM_DATA, EMPTY_FORM_DATA, getEmptyFormData, deepMerge } from './storage.js';
import { FormController } from './form.js';
import { DocumentPreview } from './preview.js';
import { SignaturePad } from './signature.js';
import { PDFExporter } from './pdf.js';

class App {
  constructor() {
    this.templates = TEMPLATES;

    // Check if loaded from a share link
    const sharedData = LinkShare.loadFromShareLink();
    if (sharedData) {
      this.state = deepMerge(EMPTY_FORM_DATA, sharedData);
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

    // Initial render
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.applyTranslations(this.state.meta.uiLanguage || 'ka');
    this.initDraftsDropdown();
    this.initThemeManager();

    // 4. Quick Presets
    document.querySelectorAll('.btn-preset').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pType = e.currentTarget.getAttribute('data-preset');
        const pData = PresetsManager.getPreset(pType);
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
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.preset_applied']);
      });
    });

    // 5. Header Actions (Share Link, Word Export, Backup, Clear)
    const shareBtn = document.getElementById('btn-share-link');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const link = LinkShare.generateShareLink(this.state);
        navigator.clipboard.writeText(link).then(() => {
          this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.link_copied']);
        }).catch(() => {
          prompt('დააკოპირეთ ბმული:', link);
        });
      });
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
            this.preview.update(this.state);
            this.renderSignatureBoxes();
            this.renderPhotoThumbnails();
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
          if (!file.type.startsWith('image/')) continue;
          if (this.state.handover.photos.length >= 8) {
            const lang = this.state.meta.uiLanguage || 'ka';
            const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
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

    // Mobile Preview Bottom Dock Actions
    const dockPdfBtn = document.getElementById('mobile-dock-pdf');
    if (dockPdfBtn) {
      dockPdfBtn.addEventListener('click', () => PDFExporter.exportPDF(this.state, this.templates, 'single'));
    }

    const dockPrintBtn = document.getElementById('mobile-dock-print');
    if (dockPrintBtn) {
      dockPrintBtn.addEventListener('click', () => PDFExporter.printCurrentDocument(this.state));
    }

    const dockShareBtn = document.getElementById('mobile-dock-share');
    if (dockShareBtn) {
      dockShareBtn.addEventListener('click', () => {
        const link = LinkShare.generateShareLink(this.state);
        navigator.clipboard.writeText(link).then(() => {
          this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.link_copied']);
        }).catch(() => {
          prompt('დააკოპირეთ ბმული:', link);
        });
      });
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
        const pData = PresetsManager.getPreset('standard');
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
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.sample_loaded'] || 'სანიმუშო მონაცემები ჩაიტვირთა!');
      });
    }
  }

  syncDrawerStates() {
    const currentTheme = localStorage.getItem('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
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

  setDocumentLanguage(lang) {
    this.state.meta.previewLanguage = lang;
    StorageManager.saveData(this.state);
    const prevLangSelect = document.getElementById('preview-lang-select');
    if (prevLangSelect && prevLangSelect.value !== lang) {
      prevLangSelect.value = lang;
    }
    const formDocLangSelect = document.querySelector('[data-path="meta.previewLanguage"]');
    if (formDocLangSelect && formDocLangSelect.value !== lang) {
      formDocLangSelect.value = lang;
    }
    this.syncDrawerStates();
    this.preview.update(this.state);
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
      opt.textContent = d.name;
      if (d.id === activeId) opt.selected = true;
      draftsSelect.appendChild(opt);
    });

    draftsSelect.addEventListener('change', (e) => {
      const targetId = e.target.value;
      const allDrafts = DraftsManager.listDrafts();
      const selected = allDrafts.find(d => d.id === targetId);
      if (selected) {
        DraftsManager.setActiveDraftId(targetId);
        this.state = deepMerge(EMPTY_FORM_DATA, selected.data);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(`ჩაიტვირთა: ${selected.name}`);
      }
    });

    if (btnNewDraft) {
      btnNewDraft.addEventListener('click', () => {
        const name = prompt('შეიყვანეთ ახალი ხელშეკრულების სახელი:', `ხელშეკრულება #${drafts.length + 1}`);
        if (!name) return;
        const newD = DraftsManager.createNewDraft(name);
        this.state = getEmptyFormData({
          uiLanguage: this.state.meta.uiLanguage || 'ka',
          previewLanguage: this.state.meta.previewLanguage || 'ka',
          theme: this.state.meta.theme || 'system'
        });
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.initDraftsDropdown();
        this.initThemeManager();
        this.showToast(`შეიქმნა: ${newD.name}`);
      });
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
      card.innerHTML = `
        <img src="${src}" alt="Attachment ${idx + 1}" />
        <button type="button" class="btn-del-photo" title="წაშლა">✕</button>
      `;
      card.querySelector('.btn-del-photo').addEventListener('click', () => {
        this.state.handover.photos.splice(idx, 1);
        StorageManager.saveData(this.state);
        this.renderPhotoThumbnails();
        this.preview.update(this.state);
      });
      container.appendChild(card);
    });
  }

  renderSignatureBoxes() {
    const container = document.getElementById('signature-boxes-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    // Landlord box
    const lBox = document.createElement('div');
    lBox.className = 'sig-card';
    const landlordName = this.state.landlord.name || '...';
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
        <h4>${label} (${tenant.name || '...'})</h4>
        <div class="sig-status">${tenant.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-tenant-${idx}">${dict['sig.open_pad']}</button>
      `;
      tBox.querySelector(`#btn-sign-tenant-${idx}`).addEventListener('click', () => this.openSignatureModal({ type: 'tenant', idx }));
      container.appendChild(tBox);
    });
  }

  setLanguage(lang) {
    this.state.meta.uiLanguage = lang;
    StorageManager.saveData(this.state);
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect && langSelect.value !== lang) {
      langSelect.value = lang;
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
          let width = img.width;
          let height = img.height;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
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
        if (this.currentSigTarget === 'landlord') {
          this.state.landlord.signature = dataUrl;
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
      if (target === 'landlord' && this.state.landlord.signature) {
        this.sigPad.loadDataURL(this.state.landlord.signature);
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
    const savedTheme = localStorage.getItem('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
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
        const currentTheme = localStorage.getItem('legal_contract_theme') || 'system';
        if (currentTheme === 'system') {
          this.applyTheme('system');
        }
      });
    } catch (err) {}
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('legal_contract_theme', theme);
    if (this.state && this.state.meta) {
      this.state.meta.theme = theme;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
  } catch (e) {
    console.error('App initialization error:', e);
  }
});

