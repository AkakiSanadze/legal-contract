/**
 * Live A4 Document Renderer Engine
 * Full 12-Section Legal parsing with Dynamic Clause Filtering,
 * Cash/Bank Payment Adaptivity, and Seamless Auto-Renumbering
 */

import { UI_TRANSLATIONS, numberToWords, formatDate, resolveTextForLang } from './i18n.js';
import { DOCUMENT_TEMPLATES } from './templates.js';
import { StorageManager } from './storage.js';
import { escapeHTML, safeImageDataUrl } from './security.js';

export class DocumentPreview {
  constructor(previewContainer, templates) {
    this.container = previewContainer;
    this.templates = templates;
    this.zoomLevel = 1.0;
    this.userManualZoom = false;
    this.currentLang = 'ka';
    this.isFullscreen = false;
    this.initControls();
  }

  initControls() {
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const zoomResetBtn = document.getElementById('zoom-reset-btn');
    const fitWidthBtn = document.getElementById('fit-width-btn');
    const fullscreenBtn = document.getElementById('btn-fullscreen-toggle');
    const exitFullscreenQuickBtn = document.getElementById('btn-exit-fullscreen-quick');
    const langSelect = document.getElementById('preview-lang-select');
    const viewport = document.getElementById('preview-viewport');

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => {
      this.userManualZoom = true;
      this.setZoom(this.zoomLevel + 0.15);
    });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => {
      this.userManualZoom = true;
      this.setZoom(this.zoomLevel - 0.15);
    });
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => {
      this.userManualZoom = false;
      this.setZoom(1.0);
    });
    if (fitWidthBtn) fitWidthBtn.addEventListener('click', () => {
      this.userManualZoom = false;
      this.fitToWidth();
    });
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
    if (exitFullscreenQuickBtn) exitFullscreenQuickBtn.addEventListener('click', () => this.toggleFullscreen(false));

    // Delegated missing-field pill click handler
    const paperContainer = document.getElementById('preview-paper-container');
    if (paperContainer) {
      paperContainer.addEventListener('click', (e) => {
        const pill = e.target.closest('.doc-missing');
        if (!pill) return;
        const path = pill.getAttribute('data-focus-path');
        if (!path) return;
        const safePath = typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(path) : path.replace(/["\\]/g, '\\$&');
        const matches = Array.from(document.querySelectorAll(`[data-path="${safePath}"]`));
        const targetInput = matches.find(el => !el.closest('.hidden')) || matches[0];
        if (targetInput) {
          const accItem = targetInput.closest('.accordion-item');
          if (accItem && !accItem.classList.contains('open')) {
            accItem.classList.add('open');
          }
          targetInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetInput.focus();
          targetInput.classList.add('input-highlight-flash');
          setTimeout(() => targetInput.classList.remove('input-highlight-flash'), 1500);
        }
      });
    }

    // Keyboard shortcut: Escape exits fullscreen mode, F toggles fullscreen
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isFullscreen) {
        this.toggleFullscreen(false);
      } else if ((e.key === 'f' || e.key === 'F') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        this.toggleFullscreen();
      }
    });

    // Native browser fullscreen sync
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && this.isFullscreen) {
        this.toggleFullscreen(false);
      }
    });

    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        this.currentLang = e.target.value;
        if (this.state && this.state.meta) {
          this.state.meta.previewLanguage = e.target.value;
          StorageManager.saveData(this.state);
          const formDocLang = document.querySelector('[data-path="meta.previewLanguage"]');
          if (formDocLang && formDocLang.value !== e.target.value) {
            formDocLang.value = e.target.value;
          }
          document.querySelectorAll('.drawer-btn-doc-lang').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-doc-lang-val') === e.target.value);
          });
        }
        this.render();
      });
    }

    // Touch gesture: Pinch-to-zoom & Double-tap
    if (viewport) {
      let initialDistance = 0;
      let initialZoom = 1.0;
      let lastTapTime = 0;

      viewport.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          initialDistance = Math.hypot(dx, dy);
          initialZoom = this.zoomLevel;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTapTime < 300) {
            // Double-tap detected
            if (Math.abs(this.zoomLevel - 1.0) < 0.15) {
              this.fitToWidth();
            } else {
              this.setZoom(1.0);
            }
          }
          lastTapTime = now;
        }
      }, { passive: true });

      viewport.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && initialDistance > 0) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const currentDistance = Math.hypot(dx, dy);
          const scaleChange = currentDistance / initialDistance;
          this.setZoom(initialZoom * scaleChange);
        }
      }, { passive: true });

      viewport.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) {
          initialDistance = 0;
        }
      }, { passive: true });
    }

    // ResizeObserver for reliable tab switching & orientation changes
    if (viewport && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (viewport.clientWidth > 0 && !this.userManualZoom && !this.isFullscreen) {
          this.fitToWidth();
        } else {
          this.updateScaleWrapperDimensions();
        }
      });
      ro.observe(viewport);
    }

    // Dynamic sync: match preview-viewport height exactly with form-column height on desktop
    const formCol = document.getElementById('form-column');
    const prevToolbar = document.querySelector('.preview-toolbar');
    if (formCol && viewport && typeof ResizeObserver !== 'undefined') {
      const formObserver = new ResizeObserver((entries) => {
        if (this.isFullscreen) return;
        if (window.innerWidth > 768) {
          for (const entry of entries) {
            const formHeight = entry.contentRect.height;
            const tbHeight = prevToolbar ? prevToolbar.offsetHeight : 42;
            viewport.style.height = `${Math.max(600, Math.round(formHeight - tbHeight))}px`;
          }
        } else {
          viewport.style.height = '';
        }
      });
      formObserver.observe(formCol);
    }

    let resizeTimer = null;
    let resizeRaf = null;
    window.addEventListener('resize', () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        if (window.innerWidth <= 768 && !this.isFullscreen && viewport) {
          viewport.style.height = '';
        }
        this.updateScaleWrapperDimensions();
        if (!this.userManualZoom && !this.isFullscreen) {
          this.fitToWidth();
        }
      });
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!this.userManualZoom && !this.isFullscreen) {
          this.fitToWidth();
        }
      }, 150);
    });
  }

  toggleFullscreen(forceState) {
    const previewCol = document.getElementById('preview-column');
    const viewport = document.getElementById('preview-viewport');
    if (!previewCol) return;

    const shouldBeFullscreen = typeof forceState === 'boolean'
      ? forceState
      : !previewCol.classList.contains('fullscreen-mode');

    this.isFullscreen = shouldBeFullscreen;

    const fullscreenBtn = document.getElementById('btn-fullscreen-toggle');
    const labelSpan = fullscreenBtn ? fullscreenBtn.querySelector('.fullscreen-label') : null;
    const currentUiLang = (window.app && window.app.state && window.app.state.meta && window.app.state.meta.uiLanguage) || 'ka';
    const t = UI_TRANSLATIONS[currentUiLang] || UI_TRANSLATIONS.ka;

    if (shouldBeFullscreen) {
      previewCol.classList.add('fullscreen-mode');
      document.body.classList.add('preview-fullscreen-active');
      if (viewport) viewport.style.height = '';
      if (labelSpan) labelSpan.textContent = t['btn.exit_fullscreen'] || 'ჩაკეცვა';
      if (fullscreenBtn) fullscreenBtn.setAttribute('title', (t['btn.exit_fullscreen'] || 'ჩაკეცვა') + ' (Esc)');

      // If mobile, ensure preview tab is active
      const formCol = document.getElementById('form-column');
      const tabFormBtn = document.getElementById('tab-form-btn');
      const tabPrevBtn = document.getElementById('tab-preview-btn');
      if (tabPrevBtn) tabPrevBtn.classList.add('active');
      if (tabFormBtn) tabFormBtn.classList.remove('active');
      if (previewCol) previewCol.classList.add('active-tab');
      if (formCol) formCol.classList.remove('active-tab');

      // Request browser native fullscreen if available
      try {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } catch (err) {
        // Safe fallback
      }
    } else {
      previewCol.classList.remove('fullscreen-mode');
      document.body.classList.remove('preview-fullscreen-active');
      if (labelSpan) labelSpan.textContent = t['btn.fullscreen'] || 'სრული ეკრანი';
      if (fullscreenBtn) fullscreenBtn.setAttribute('title', (t['btn.fullscreen'] || 'სრული ეკრანი') + ' (F)');

      // Exit browser native fullscreen if active
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch (err) {
        // Safe fallback
      }
    }

    // Adapt document scale smoothly
    requestAnimationFrame(() => {
      this.updateScaleWrapperDimensions();
      this.fitToWidth();
      setTimeout(() => {
        this.updateScaleWrapperDimensions();
        this.fitToWidth();
      }, 80);
      setTimeout(() => {
        this.updateScaleWrapperDimensions();
        this.fitToWidth();
      }, 200);
    });
  }

  setZoom(level) {
    this.zoomLevel = Math.max(0.2, Math.min(2.5, level));
    const paperContainer = document.getElementById('preview-paper-container');
    if (paperContainer) {
      paperContainer.style.transform = `scale(${this.zoomLevel})`;
    }
    this.updateScaleWrapperDimensions();
    const zoomResetBtn = document.getElementById('zoom-reset-btn');
    if (zoomResetBtn) {
      zoomResetBtn.textContent = `${Math.round(this.zoomLevel * 100)}%`;
    }
  }

  updateScaleWrapperDimensions() {
    const wrapper = document.getElementById('paper-scale-wrapper');
    const paperContainer = document.getElementById('preview-paper-container');
    if (!wrapper || !paperContainer) return;

    const isBilingual = (this.currentLang || '').includes('_');
    const baseWidth = isBilingual ? 920 : 794;
    
    // Strategy 1: container's own scrollHeight
    const containerHeight = paperContainer.scrollHeight || 0;
    
    // Strategy 2: sum individual pages (more reliable when flex stretching distorts container)
    let pagesHeight = 0;
    const pages = paperContainer.querySelectorAll('.a4-page');
    pages.forEach(p => {
      pagesHeight += Math.max(p.scrollHeight, p.offsetHeight, 1123);
    });
    // Add flex gaps between pages (gap: 1.75rem ≈ 28px)
    if (pages.length > 1) {
      pagesHeight += (pages.length - 1) * 28;
    }
    
    // Take the larger measurement for safety
    const totalHeight = Math.max(containerHeight, pagesHeight, 1500);

    wrapper.style.width = `${baseWidth * this.zoomLevel}px`;
    wrapper.style.height = `${(totalHeight * this.zoomLevel) + 120}px`;
  }

  fitToWidth() {
    const wrapper = document.getElementById('preview-viewport');
    if (!wrapper || wrapper.clientWidth === 0) return;
    const isBilingual = (this.currentLang || '').includes('_');
    const baseWidth = isBilingual ? 920 : 794;
    const margin = window.innerWidth <= 640 ? 16 : 36;
    const availableWidth = wrapper.clientWidth - margin;
    if (availableWidth > 0) {
      const targetScale = Math.min(1.0, Math.max(0.2, availableWidth / baseWidth));
      this.setZoom(targetScale);
    }
  }

  update(state) {
    this.state = state;
    this.currentLang = state?.meta?.previewLanguage || 'ka';
    const langSelect = document.getElementById('preview-lang-select');
    if (langSelect) langSelect.value = this.currentLang;
    const formDocLang = document.querySelector('[data-path="meta.previewLanguage"]');
    if (formDocLang && formDocLang.value !== this.currentLang) {
      formDocLang.value = this.currentLang;
    }
    this.render();
    if (!this.userManualZoom && !this.isFullscreen) {
      requestAnimationFrame(() => this.fitToWidth());
    }
  }

  render() {
    if (!this.state || !this.templates) return;
    const langMode = this.currentLang || 'ka';
    const paperContainer = document.getElementById('preview-paper-container');
    if (!paperContainer) return;

    const isBilingual = langMode.includes('_');
    paperContainer.className = isBilingual ? 'bilingual-mode' : 'single-mode';
    paperContainer.style.width = isBilingual ? '920px' : '794px';

    paperContainer.replaceChildren();

    if (isBilingual) {
      const [lang1, lang2] = langMode.split('_');
      this.renderBilingualAgreement(paperContainer, lang1, lang2);
    } else {
      this.renderSingleAgreement(paperContainer, langMode);
    }

    // Defer dimension calculation until after browser has completed layout.
    // Double-rAF ensures the DOM is fully laid out before measuring heights.
    if (this._measureRaf1) cancelAnimationFrame(this._measureRaf1);
    if (this._measureRaf2) cancelAnimationFrame(this._measureRaf2);
    if (this._measureTimeout) clearTimeout(this._measureTimeout);

    this._measureRaf1 = requestAnimationFrame(() => {
      this._measureRaf1 = null;
      this._measureRaf2 = requestAnimationFrame(() => {
        this._measureRaf2 = null;
        this.updateScaleWrapperDimensions();
        if (!this.userManualZoom && !this.isFullscreen) {
          this.fitToWidth();
        }
        this._measureTimeout = setTimeout(() => {
          this._measureTimeout = null;
          this.updateScaleWrapperDimensions();
          if (!this.userManualZoom && !this.isFullscreen) {
            this.fitToWidth();
          }
        }, 300);
      });
    });
  }

  // Helper to create HTML span for missing or existing values
  createPlaceholder(val, fallbackPath, label, lang = 'ka') {
    const resolvedVal = resolveTextForLang(val, lang);
    if (resolvedVal !== undefined && resolvedVal !== null && String(resolvedVal).trim() !== '') {
      return `<span class="doc-val">${escapeHTML(resolvedVal)}</span>`;
    }
    const emptyNotice = lang === 'en' ? 'Click to fill: ' : (lang === 'ru' ? 'Нажмите для заполнения: ' : 'დააკლიკეთ შესავსებად: ');
    const safeLabel = escapeHTML(label || '');
    const safePath = escapeHTML(fallbackPath || '');
    return `<span class="doc-missing" data-focus-path="${safePath}" title="${escapeHTML(emptyNotice)}${safeLabel}">[ ${safeLabel || '...'} ]</span>`;
  }

  getActiveTemplateBundle() {
    const docType = this.state?.meta?.docType || 'residential_lease';
    return DOCUMENT_TEMPLATES[docType] || DOCUMENT_TEMPLATES['residential_lease'];
  }

  // Dynamic Clause Filter: checks if an optional clause is active
  isClauseActive(sectionId, clauseId, data = null, clauseObj = null) {
    if (typeof sectionId === 'object' && sectionId !== null && !clauseObj) {
      clauseObj = sectionId;
      if (typeof clauseId === 'object' && clauseId !== null) {
        data = clauseId;
      }
      clauseId = clauseObj.id;
    }
    data = data || this.state || {};
    // Check explicit clause condition string if present
    if (clauseObj && clauseObj.condition) {
      const cond = clauseObj.condition;
      if (cond === 'commercial.fitout_enabled') return Boolean(data.commercial && data.commercial.fitout_enabled);
      if (cond === 'commercial.indexation_enabled') return Boolean(data.commercial && data.commercial.indexation_enabled);
      if (cond === 'commercial.cam_enabled') return Boolean(data.commercial && data.commercial.cam_enabled);
      if (cond === 'commercial.insurance_required') return Boolean(data.commercial && data.commercial.insurance_required);
      if (cond === 'commercial.guarantor_enabled') return Boolean(data.commercial && data.commercial.guarantor_enabled);
      if (cond === 'commercial.early_exit_enabled') return Boolean(data.commercial && data.commercial.early_exit_enabled);
      if (cond === 'multiple_tenants') return Boolean(data.tenants && data.tenants.length > 1);

      // Vehicle sale conditions
      if (cond === 'vehicle.has_co_sellers') return Boolean(data.vehicle && data.vehicle.has_co_sellers);
      if (cond === 'vehicle.is_foreign_currency') return Boolean(data.vehicle && data.vehicle.currency && data.vehicle.currency !== 'GEL');
      if (cond === 'vehicle.payment_full') return (!data.vehicle || !data.vehicle.payment_model || data.vehicle.payment_model === 'full');
      if (cond === 'vehicle.payment_advance') return Boolean(data.vehicle && data.vehicle.payment_model === 'advance_remainder');
      if (cond === 'vehicle.payment_installment') return Boolean(data.vehicle && data.vehicle.payment_model === 'installment');
      if (cond === 'vehicle.warranty_as_is') return (!data.vehicle || !data.vehicle.warranty_model || data.vehicle.warranty_model === 'as_is');
      if (cond === 'vehicle.warranty_limited') return Boolean(data.vehicle && data.vehicle.warranty_model === 'limited');
      if (cond === 'vehicle.poa_enabled') return Boolean(data.vehicle && data.vehicle.poa_enabled);
      if (cond === 'vehicle.multiple_buyers') return Boolean(data.vehicle && data.vehicle.multiple_buyers);
      if (cond === 'vehicle.guarantor_enabled') return Boolean(data.vehicle && data.vehicle.guarantor_enabled);

      // Employment conditions
      if (cond === 'employment.is_fixed_term') return Boolean(data.employment && (data.employment.term_type === 'fixed' || data.employment.term_type === 'fixed_term' || data.employment.is_fixed_term));
      if (cond === 'employment.is_foreign_currency') return Boolean(data.employment && data.employment.currency && data.employment.currency !== 'GEL');
      if (cond === 'employment.bonus_enabled') return Boolean(data.employment && data.employment.bonus_enabled);

      // Real estate sale conditions
      if (cond.startsWith('real_estate.')) {
        const re = data.real_estate || {};
        const pm = re.payment_model || re.payment_plan || 'full';
        if (cond === 'real_estate.parking_or_storage') {
          return Boolean(re.has_parking || re.parking_included || re.has_storage || re.storage_included || re.has_parking_or_storage);
        }
        if (cond === 'real_estate.has_co_sellers') return Boolean(re.has_co_sellers || re.multiple_sellers);
        if (cond === 'real_estate.multiple_buyers') return Boolean(re.multiple_buyers || re.has_co_buyers);
        if (cond === 'real_estate.is_under_construction') {
          return Boolean(re.is_under_construction || re.under_construction || re.property_type === 'მშენებარე' || re.property_type === 'under_construction');
        }
        if (cond === 'real_estate.is_foreign_currency') return Boolean(re.currency && re.currency !== 'GEL');
        if (cond === 'real_estate.payment_full') return pm === 'full';
        if (cond === 'real_estate.payment_advance') return pm === 'advance_earnest' || pm === 'advance' || pm === 'advance_remainder';
        if (cond === 'real_estate.payment_mortgage') return pm === 'mortgage' || pm === 'bank_mortgage';
        if (cond === 'real_estate.payment_installments') return pm === 'installments' || pm === 'installment';
        if (cond === 'real_estate.has_existing_mortgage') return Boolean(re.has_existing_mortgage);
        if (cond === 'real_estate.occupied_by_tenants') return Boolean(re.is_occupied_by_tenants || re.occupied_by_tenants || re.has_tenants);
        if (cond === 'real_estate.preliminary_registration') return Boolean(re.preliminary_registration);
      }
    }

    const docType = data.meta?.docType || 'residential_lease';
    if (docType === 'residential_lease') {
      // 1.3 Additional space
      if (clauseId === '1.3') {
        return data.property?.has_additional_space !== false &&
               data.property?.additional_space &&
               data.property.additional_space.trim() !== '';
      }

      // 2.3 Wire transfer fee (only if bank transfer)
      if (clauseId === '2.3') {
        return data.rent?.payment_method !== 'cash';
      }

      const gType = data.rent?.guarantee_type || 'first_last';

      // 2.5: Active for first_last, deposit, first_last_deposit
      if (clauseId === '2.5') {
        return gType !== 'first_only';
      }

      // 2.6: Active for first_last, deposit, first_last_deposit
      if (clauseId === '2.6') {
        return gType !== 'first_only';
      }

      // 2.7, 2.8: Active only when there is a security deposit
      if (['2.7', '2.8'].includes(clauseId)) {
        return gType === 'deposit' || gType === 'first_last_deposit';
      }

      // 8.5 Retention on early exit
      if (clauseId === '8.5') {
        return gType !== 'first_only';
      }

      // 12.6 Public Registry Registration
      if (clauseId === '12.6') {
        return data.term?.include_registration_clause !== false;
      }
    }

    return true;
  }

  formatOrdinal(val, lang) {
    const num = parseInt(String(val ?? '').trim(), 10);
    if (!Number.isFinite(num) || num <= 0) return '';
    if (lang === 'en') {
      const mod100 = num % 100;
      const mod10 = num % 10;
      if (mod100 >= 11 && mod100 <= 13) return `${num}th`;
      if (mod10 === 1) return `${num}st`;
      if (mod10 === 2) return `${num}nd`;
      if (mod10 === 3) return `${num}rd`;
      return `${num}th`;
    }
    if (lang === 'ru') {
      return `${num}-й`;
    }
    // Normative Georgian ordinal: 1-ლი, მე-2..მე-20, 21-ე..39-ე, მე-40, მე-60, მე-80, მე-100...
    if (num === 1) return '1-ლი';
    if ((num >= 2 && num <= 20) || (num < 100 && num % 20 === 0) || (num >= 100 && num % 100 === 0)) {
      return `მე-${num}`;
    }
    return `${num}-ე`;
  }

  formatLegalFormLabel(val, lang) {
    const raw = String(val ?? '').trim();
    if (!raw) return '';
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));
    if (raw === 'individual' || raw === 'ფიზიკური პირი') {
      return tr('ფიზიკური პირი', 'Individual', 'Физическое лицо');
    }
    if (raw === 'sole_proprietor' || raw === 'ინდივიდუალური მეწარმე' || raw === 'ინდ. მეწარმე') {
      return tr('ინდივიდუალური მეწარმე', 'Individual Entrepreneur', 'Индивидуальный предприниматель');
    }
    if (raw === 'llc' || raw === 'შპს' || raw === 'შეზღუდული პასუხისმგებლობის საზოგადოება') {
      return tr('შეზღუდული პასუხისმგებლობის საზოგადოება (შპს)', 'Limited Liability Company (LLC)', 'Общество с ограниченной ответственностью (ООО)');
    }
    if (raw === 'jsc' || raw === 'სს' || raw === 'სააქციო საზოგადოება') {
      return tr('სააქციო საზოგადოება (სს)', 'Joint Stock Company (JSC)', 'Акционерное общество (АО)');
    }
    return escapeHTML(resolveTextForLang(raw, lang));
  }

  formatRepresentativeClause(repTitle, repName, repBasis, paths, defaultTitles, lang) {
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));
    const hasName = Boolean(repName && String(repName).trim() !== '');
    const hasBasis = Boolean(paths.basis && repBasis && String(repBasis).trim() !== '');
    if (!hasName && !hasBasis) return '';

    const basisPart = hasBasis
      ? tr(
          ` (უფლებამოსილების საფუძველი: ${this.createPlaceholder(repBasis, paths.basis, 'უფლებამოსილების საფუძველი', lang)})`,
          ` (acting on the basis of: ${this.createPlaceholder(repBasis, paths.basis, 'Authority Basis', lang)})`,
          ` (действующего на основании: ${this.createPlaceholder(repBasis, paths.basis, 'Основание полномочий', lang)})`
        )
      : '';

    if (!hasName) return basisPart;

    const defTitle = (defaultTitles && defaultTitles[lang]) || tr('დირექტორი', 'Director', 'Директор');
    const titleHtml = this.createPlaceholder(repTitle || defTitle, paths.title, tr('თანამდებობა', 'Title', 'Должность'), lang);
    const nameHtml = this.createPlaceholder(repName, paths.name, tr('წარმომადგენელი', 'Representative', 'Представитель'), lang);

    return tr(
      `, წარმოდგენილი უფლებამოსილი პირის (${titleHtml}: ${nameHtml}) მიერ${basisPart}`,
      `, represented by its authorized representative (${titleHtml}: ${nameHtml})${basisPart}`,
      `, в лице уполномоченного представителя (${titleHtml}: ${nameHtml})${basisPart}`
    );
  }

  buildContractLanguageClause(docType, lang, langMode) {
    const mode = String(langMode || lang || 'ka');
    const isBilingual = mode.includes('_');
    const isRealEstate = docType === 'real_estate_sale';

    if (!isBilingual) {
      if (lang === 'en') {
        return isRealEstate
          ? 'This Agreement is executed in the English language in 3 (three) identical counterparts of equal legal force — one copy for each Party and one copy to be filed with the National Agency of Public Registry.'
          : 'This Agreement is executed in the English language in 2 (two) identical counterparts of equal legal force, one copy for each Party.';
      }
      if (lang === 'ru') {
        return isRealEstate
          ? 'Настоящий Договор составлен на русском языке в 3 (трех) идентичных экземплярах, имеющих равную юридическую силу — по одному экземпляру для каждой из Сторон и один экземпляр для представления в Национальное агентство публичного реестра.'
          : 'Настоящий Договор составлен на русском языке в 2 (двух) идентичных экземплярах, имеющих равную юридическую силу, по одному экземпляру для каждой из Сторон.';
      }
      return isRealEstate
        ? 'წინამდებარე ხელშეკრულება შედგენილია ქართულ ენაზე, თანაბარი იურიდიული ძალის მქონე 3 (სამ) იდენტურ ეგზემპლარად — თითო ეგზემპლარი გადაეცემა თითოეულ მხარეს, ხოლო ერთი ეგზემპლარი წარედგინება საჯარო რეესტრის ეროვნულ სააგენტოს.'
        : 'წინამდებარე ხელშეკრულება შედგენილია ქართულ ენაზე, თანაბარი იურიდიული ძალის მქონე 2 (ორ) იდენტურ ეგზემპლარად, თითო ეგზემპლარი — თითოეული მხარისათვის.';
    }

    const secondLang = mode.split('_')[1] || 'en';
    if (lang === 'en') {
      return isRealEstate
        ? 'This Agreement is executed in the Georgian and English languages, both texts having equal legal force, in 3 (three) identical counterparts — one copy for each Party and one copy to be filed with the National Agency of Public Registry. In the event of any discrepancy between the texts, the Georgian text shall prevail.'
        : 'This Agreement is executed in the Georgian and English languages, both texts having equal legal force, in 2 (two) identical counterparts, one copy for each Party. In the event of any discrepancy between the texts, the Georgian text shall prevail.';
    }
    if (lang === 'ru') {
      return isRealEstate
        ? 'Настоящий Договор составлен на грузинском и русском языках, причем оба текста имеют равную юридическую силу, в 3 (трех) идентичных экземплярах — по одному экземпляру для каждой из Сторон и один экземпляр для представления в Национальное агентство публичного реестра. В случае расхождений между текстами преимущественную силу имеет текст на грузинском языке.'
        : 'Настоящий Договор составлен на грузинском и русском языках, причем оба текста имеют равную юридическую силу, в 2 (двух) идентичных экземплярах, по одному экземпляру для каждой из Сторон. В случае расхождений между текстами преимущественную силу имеет текст на грузинском языке.';
    }
    const secondLangKa = secondLang === 'ru' ? 'რუსულ' : 'ინგლისურ';
    return isRealEstate
      ? `წინამდებარე ხელშეკრულება შედგენილია ქართულ და ${secondLangKa} ენებზე, თანაბარი იურიდიული ძალის მქონე 3 (სამ) იდენტურ ეგზემპლარად — თითო ეგზემპლარი გადაეცემა თითოეულ მხარეს, ხოლო ერთი ეგზემპლარი წარედგინება საჯარო რეესტრის ეროვნულ სააგენტოს. ტექსტებს შორის შეუსაბამობის შემთხვევაში უპირატესობა ენიჭება ქართულ ტექსტს.`
      : `წინამდებარე ხელშეკრულება შედგენილია ქართულ და ${secondLangKa} ენებზე, თანაბარი იურიდიული ძალის მქონე 2 (ორ) იდენტურ ეგზემპლარად, თითო ეგზემპლარი — თითოეული მხარისათვის. ტექსტებს შორის შეუსაბამობის შემთხვევაში უპირატესობა ენიჭება ქართულ ტექსტს.`;
  }

  formatHoaDebtStatus(val, lang) {
    const raw = String(val ?? '').trim();
    if (!raw) return '';
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));
    if (raw === 'სრულად დაფარულია (დავალიანება 0 ლარი)') {
      return tr('სრულად დაფარულია (დავალიანება 0 ლარი)', 'Fully paid (0 GEL balance)', 'Полностью оплачено (задолженность 0 лари)');
    }
    return resolveTextForLang(raw, lang);
  }

  // Adaptive Clause Text Customizer
  getCustomClauseText(clauseId, rawText, data, lang) {
    const docType = data.meta?.docType || 'residential_lease';
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    if (docType === 'commercial_lease') {
      if (clauseId === '11.2' && !data.commercial?.insurance_required) {
        if (lang === 'en') {
          return 'The Lessor may terminate this Agreement after written warning and expiration of a {{commercial.cure_days}}-calendar-day cure period if the Lessee: a) violates internal, sanitary, or fire safety rules; b) otherwise materially breaches the Agreement.';
        } else if (lang === 'ru') {
          return 'Арендодатель вправе расторгнуть договор после письменного предупреждения и истечения {{commercial.cure_days}} календарных дней на исправление, если Арендатор: а) нарушает внутренний распорядок, санитарные или пожарные нормы; б) иным образом существенно нарушает договор.';
        }
        return 'მეიჯარე უფლებამოსილია ხელშეკრულება შეწყვიტოს წერილობითი გაფრთხილებისა და გამოსასწორებლად მიცემული {{commercial.cure_days}} კალენდარული დღის უშედეგოდ გასვლის შემდეგ, თუ მოიჯარე: ა) არღვევს შინაგანაწესს, სანიტარულ ან ხანძარსაწინააღმდეგო ნორმებს; ბ) სხვაგვარად არსებითად არღვევს ხელშეკრულებას.';
      }
      return rawText;
    }

    if (docType === 'employment_contract') {
      if (clauseId === '4.4' && data.employment?.salary_pay_day === 'last_day') {
        if (lang === 'en') {
          return 'Salary shall be disbursed once a month, on the last working day of the reporting month, by non-cash bank transfer to the Employee\'s bank account (IBAN: {{employee_iban}}, Bank: {{employee_bank}}).';
        } else if (lang === 'ru') {
          return 'Выплата заработной платы производится один раз в месяц, в последний рабочий день расчетного месяца, в безналичном порядке на банковский счет Работника (IBAN: {{employee_iban}}, Банк: {{employee_bank}}).';
        }
        return 'ხელფასის გაცემა წარმოებს თვეში ერთხელ, საანგარიშო თვის ბოლო სამუშაო დღეს, უნაღდო ანგარიშსწორებით, დასაქმებულის საბანკო ანგარიშზე (IBAN: {{employee_iban}}, ბანკი: {{employee_bank}}).';
      }
      return rawText;
    }

    if (docType === 'vehicle_sale') {
      if (clauseId === '9.2' && data.vehicle?.payment_model !== 'installment') {
        if (lang === 'en') {
          return 'The Seller may rescind this Agreement in writing if: a) the Buyer fails to pay the price or balance for more than 5 (five) calendar days; b) the Buyer refuses acceptance without valid cause.';
        } else if (lang === 'ru') {
          return 'Продавец вправе письменно расторгнуть договор, если: а) Покупатель задерживает оплату цены или остатка более чем на 5 (пять) календарных дней; б) Покупатель отказывается от приёма без уважительной причины.';
        }
        return 'გამყიდველს უფლება აქვს ხელშეკრულება წერილობით მოშალოს, თუ: ა) მყიდველი არ იხდის ფასს ან ნაშთს 5 (ხუთ) კალენდარულ დღეზე მეტი ვადით; ბ) მყიდველი უარს ამბობს მიღებაზე საპატიო მიზეზის გარეშე.';
      }
      return rawText;
    }

    if (docType === 'real_estate_sale') {
      const re = data.real_estate || {};
      if (clauseId === '1.7' && re.construction_permit_no && String(re.construction_permit_no).trim() !== '') {
        const permitHtml = this.createPlaceholder(re.construction_permit_no, 'real_estate.construction_permit_no', tr('მშენებლობის ნებართვის №', 'Construction Permit No.', '№ разрешения на строительство'), lang);
        const suffix = tr(
          ` მშენებლობის ნებართვის №: ${permitHtml}.`,
          ` Construction Permit No.: ${permitHtml}.`,
          ` Разрешение на строительство №: ${permitHtml}.`
        );
        return `${rawText}${suffix}`;
      }
      if (clauseId === '4.1' && !(re.has_co_sellers || re.multiple_sellers)) {
        return rawText.replace(/\s*\([^)]*\{\{ref:1\.5\}\}[^)]*\)/g, '');
      }
      if (clauseId === '4.2' && re.existing_mortgage_details && String(re.existing_mortgage_details).trim() !== '') {
        const detailsHtml = this.createPlaceholder(re.existing_mortgage_details, 'real_estate.existing_mortgage_details', tr('იპოთეკის დეტალები', 'Mortgage Details', 'Детали ипотеки'), lang);
        const suffix = tr(
          ` არსებული იპოთეკის დამატებითი დეტალები: ${detailsHtml}.`,
          ` Additional existing mortgage details: ${detailsHtml}.`,
          ` Дополнительные сведения о существующей ипотеке: ${detailsHtml}.`
        );
        return `${rawText}${suffix}`;
      }
      if (clauseId === '4.3' && re.hoa_debt_status && String(re.hoa_debt_status).trim() !== '') {
        const hoaText = this.formatHoaDebtStatus(re.hoa_debt_status, lang);
        const hoaHtml = this.createPlaceholder(hoaText, 'real_estate.hoa_debt_status', tr('ბმა დავალიანების სტატუსი', 'HOA Debt Status', 'Статус задолженности ТСЖ'), lang);
        const suffix = tr(
          ` ბინათმესაკუთრეთა ამხანაგობის (ბმა) დავალიანების სტატუსი: ${hoaHtml}.`,
          ` Homeowners’ Association (HOA) debt status: ${hoaHtml}.`,
          ` Статус задолженности перед ТСЖ: ${hoaHtml}.`
        );
        return `${rawText}${suffix}`;
      }
      return rawText;
    }

    if (docType !== 'residential_lease') {
      return rawText;
    }
    const gType = data.rent?.guarantee_type || 'first_last';

    // 2.2 Payment Method (Bank vs Cash)
    if (clauseId === '2.2') {
      if (data.rent?.payment_method === 'cash') {
        if (lang === 'en') {
          return 'Rent shall be paid in cash, confirmed by the Landlord\'s written receipt upon each payment.';
        } else if (lang === 'ru') {
          return 'Оплата аренды производится наличными средствами с выдачей письменной расписки Арендодателем при каждом платеже.';
        } else {
          return 'ქირის გადახდა ხორციელდება ნაღდი ანგარიშსწორებით, ყოველი გადახდისას გამქირავებლის მიერ ხელწერილით დადასტურებით.';
        }
      }
    }

    // 2.4 Initial Payment
    if (clauseId === '2.4') {
      if (gType === 'first_last') {
        if (lang === 'en') {
          return 'Upon signing this Agreement, the Tenant pays in advance: a) First month\'s rent — {{currency}} {{first_month_rent}} (in words: {{first_month_rent_words}}); b) Last ({{duration_months_ordinal}}) month\'s rent of the agreed term — {{currency}} {{last_month_rent}} (in words: {{last_month_rent_words}}).';
        } else if (lang === 'ru') {
          return 'При подписании настоящего Договора Арендатор оплачивает авансом: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}} (прописью: {{first_month_rent_words}}); б) арендную плату за последний ({{duration_months_ordinal}}) месяц согласованного срока — {{last_month_rent}} {{currency}} (прописью: {{last_month_rent_words}}).';
        } else {
          return 'ხელშეკრულების ხელმოწერისას დამქირავებელი წინასწარ იხდის: ა) პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} (სიტყვიერად: {{first_month_rent_words}}); ბ) შეთანხმებული ვადის ბოლო ({{duration_months_ordinal}}) საანგარიშო თვის ქირას — {{last_month_rent}} {{currency}} (სიტყვიერად: {{last_month_rent_words}}).';
        }
      } else if (gType === 'first_last_deposit') {
        if (lang === 'en') {
          return 'Upon signing this Agreement, the Tenant pays in advance: a) First month\'s rent — {{currency}} {{first_month_rent}} ({{first_month_rent_words}}); b) Last ({{duration_months_ordinal}}) month\'s rent — {{currency}} {{last_month_rent}} ({{last_month_rent_words}}); c) Security deposit — {{currency}} {{deposit_amount}} ({{deposit_amount_words}}).';
        } else if (lang === 'ru') {
          return 'При подписании настоящего Договора Арендатор оплачивает: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}} ({{first_month_rent_words}}); б) аренду за последний ({{duration_months_ordinal}}) месяц — {{last_month_rent}} {{currency}} ({{last_month_rent_words}}); в) гарантийный депозит — {{deposit_amount}} {{currency}} ({{deposit_amount_words}}).';
        } else {
          return 'ხელშეკრულების ხელმოწერისას დამქირავებელი წინასწარ იხდის: ა) პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} ({{first_month_rent_words}}); ბ) ბოლო ({{duration_months_ordinal}}) თვის ქირას — {{last_month_rent}} {{currency}} ({{last_month_rent_words}}); გ) საგარანტიო დეპოზიტს — {{deposit_amount}} {{currency}} ({{deposit_amount_words}}).';
        }
      } else if (gType === 'first_only') {
        if (lang === 'en') {
          return 'Upon signing this Agreement, the Tenant pays the first month\'s rent — {{currency}} {{first_month_rent}} (in words: {{first_month_rent_words}}).';
        } else if (lang === 'ru') {
          return 'При подписании настоящего Договора Арендатор оплачивает арендную плату за первый месяц — {{first_month_rent}} {{currency}} (прописью: {{first_month_rent_words}}).';
        } else {
          return 'ხელშეკრულების ხელმოწერისას დამქირავებელი იხდის პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} (სიტყვიერად: {{first_month_rent_words}}).';
        }
      }
    }

    // 2.5 Application to final month or deposit nature
    if (clauseId === '2.5') {
      const lastMonthPrefix = lang === 'en'
        ? 'The prepaid last month\'s rent shall be applied to cover the rent for the final ({{duration_months_ordinal}}) month of the agreed lease term. In said final month, the Tenant is exempt from paying rent again (except for utility expenses).'
        : (lang === 'ru'
          ? 'Предоплаченная арендная плата за последний месяц засчитывается в счет аренды за последний ({{duration_months_ordinal}}) месяц согласованного срока. В указанный последний месяц Арендатор освобождается от повторной уплаты аренды (за исключением коммунальных услуг).'
          : 'წინასწარ გადახდილი ბოლო თვის ქირა ჩაითვლება ხელშეკრულებით შეთანხმებული ვადის ბოლო ({{duration_months_ordinal}}) თვის ქირის საფასურად. აღნიშნულ ბოლო თვეში დამქირავებელს აღარ ეკისრება ქირის განმეორებით გადახდა (გარდა კომუნალური გადასახადებისა).');
      if (gType === 'first_last') {
        return lastMonthPrefix;
      }
      if (gType === 'first_last_deposit') {
        return `${lastMonthPrefix} ${rawText}`;
      }
    }

    // 2.6 Early termination penalty / refund rule
    if (clauseId === '2.6') {
      const lastMonthRefund = lang === 'en'
        ? 'If the Tenant terminates the Agreement early without cause or vacates prior to the expiration of the agreed term, the prepaid last month\'s rent shall be retained by the Landlord as a contractual penalty and is non-refundable. Conversely, if the Landlord terminates the Agreement early without Tenant\'s fault, the Landlord shall immediately refund the prepaid last month\'s rent in full to the Tenant.'
        : (lang === 'ru'
          ? 'Если Арендатор досрочно расторгает Договор без оснований или съезжает до истечения согласованного срока, предоплата за последний месяц удерживается Арендодателем в качестве штрафа и возврату не подлежит. Если же Арендодатель досрочно расторгает Договор без вины Арендатора, Арендодатель обязан немедленно и в полном объеме вернуть Арендатору предоплаченную сумму за последний месяц.'
          : 'თუ დამქირავებელი ხელშეკრულებას შეწყვეტს ვადაზე ადრე უსაფუძვლოდ ან შეთანხმებული ვადის გასვლამდე დატოვებს ბინას, წინასწარ გადახდილი ბოლო თვის ქირა რჩება გამქირავებელს პირგასამტეხლოს სახით და დამქირავებელს უკან აღარ უბრუნდება. ხოლო თუ გამქირავებელი შეწყვეტს ხელშეკრულებას ვადაზე ადრე დამქირავებლის ბრალის გარეშე, გამქირავებელი ვალდებულია დამქირავებელს დაუყოვნებლივ და სრულად დაუბრუნოს ბოლო თვის წინასწარ გადახდილი თანხა.');
      if (gType === 'first_last') {
        return lastMonthRefund;
      }
      if (gType === 'first_last_deposit') {
        return `${lastMonthRefund} ${rawText}`;
      }
    }

    // 5.3 Smoking (allowed on balcony/terrace only vs prohibited everywhere)
    if (clauseId === '5.3' && data.rules?.smoking_allowed) {
      if (lang === 'en') {
        return 'Smoking tobacco, electronic cigarettes, or other substances is permitted only on the balcony/terrace (if available) and is strictly prohibited inside the Apartment.';
      } else if (lang === 'ru') {
        return 'Курение табака, электронных сигарет и иных курительных смесей разрешено только на балконе/террасе (при наличии) и строго запрещено внутри Квартиры.';
      }
      return 'თამბაქოს, ელექტრონული სიგარეტისა და სხვა მოსაწევი საშუალების მოხმარება დაშვებულია მხოლოდ აივანზე/ტერასაზე (ასეთის არსებობის შემთხვევაში) და მკაცრად აკრძალულია ბინის შიდა ფართში.';
    }

    // 7.3 Auto-renewal disabled
    if (clauseId === '7.3') {
      if (data.term?.auto_renewal === false) {
        if (lang === 'en') {
          return 'The Agreement shall terminate upon expiration of the term and is not subject to automatic renewal without mutual written agreement.';
        } else if (lang === 'ru') {
          return 'Договор прекращается по истечении срока и не подлежит автоматическому продлению без письменного соглашения сторон.';
        } else {
          return 'ხელშეკრულება წყდება ვადის გასვლისთანავე და არ ექვემდებარება ავტომატურ გაგრძელებას მხარეთა წერილობითი შეთანხმების გარეშე.';
        }
      }
    }

    // 8.5 Retention on exit without cause
    if (clauseId === '8.5') {
      if (gType === 'first_last') {
        if (lang === 'en') {
          return 'If the Tenant vacates the Apartment without cause or mutual agreement, or leaves without observing notice periods, the Landlord is entitled to retain the prepaid last month\'s rent in full as a contractual penalty. This does not preclude claiming other damages.';
        } else if (lang === 'ru') {
          return 'Если Арендатор освобождает Квартиру без законных оснований или без соблюдения сроков уведомления, Арендодатель вправе удержать предоплаченную сумму за последний месяц в качестве штрафа. Это не исключает права требовать возмещения иных убытков.';
        } else {
          return 'თუ დამქირავებელი ბინას გაათავისუფლებს ამ ხელშეკრულებით გათვალისწინებული საფუძვლის ან მხარეთა წერილობითი შეთანხმების გარეშე, ან დატოვებს მას შეტყობინების ვადის დაუცველად, გამქირავებელი უფლებამოსილია ბოლო თვის წინასწარ გადახდილი ქირა სრულად დაიტოვოს პირგასამტეხლოს სახით. ეს არ გამორიცხავს სხვა ზიანის ანაზღაურების მოთხოვნას.';
        }
      }
    }

    // 10.3 Force Majeure without security deposit (first_only or first_last)
    if (clauseId === '10.3' && gType === 'first_only') {
      if (lang === 'en') {
        return 'If Force Majeure persists for more than 60 (sixty) calendar days, either party may terminate upon written notice, and accounts for actual occupancy shall be settled proportionally.';
      } else if (lang === 'ru') {
        return 'При длительности форс-мажора свыше 60 (шестидесяти) календарных дней любая сторона вправе расторгнуть договор с письменным уведомлением и проведением взаиморасчета за фактический период пользования.';
      }
      return 'თუ დაუძლეველი ძალის გარემოება გრძელდება 60 (სამოცი) კალენდარულ დღეზე მეტ ხანს, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობითი შეტყობინებით, რა დროსაც ანგარიშსწორება მოხდება ფაქტობრივი სარგებლობის პერიოდის მიხედვით.';
    }
    if (clauseId === '10.3' && gType === 'first_last') {
      if (lang === 'en') {
        return 'If Force Majeure persists for more than 60 (sixty) calendar days, either party may terminate upon written notice. Accounts for actual occupancy shall be settled proportionally, and the unused prepaid last month\'s rent shall be refunded to the Tenant in full.';
      } else if (lang === 'ru') {
        return 'При длительности форс-мажора свыше 60 (шестидесяти) календарных дней любая сторона вправе расторгнуть договор с письменным уведомлением; при этом производится взаиморасчет за фактический период пользования, а неиспользованная предоплата за последний месяц возвращается Арендатору в полном объеме.';
      }
      return 'თუ დაუძლეველი ძალის გარემოება გრძელდება 60 (სამოცი) კალენდარულ დღეზე მეტ ხანს, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობითი შეტყობინებით. ასეთ შემთხვევაში ანგარიშსწორება მოხდება ფაქტობრივი სარგებლობის პერიოდის მიხედვით, ხოლო ბოლო თვის წინასწარ გადახდილი გამოუყენებელი ქირა დამქირავებელს უბრუნდება სრულად.';
    }

    return rawText;
  }

  // Builds a dictionary of all template variables mapped to HTML spans for a specific language
  buildResolvedVariables(data, lang, langMode = null) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const docType = data.meta?.docType || 'residential_lease';
    const effectiveLangMode = langMode || this.currentLang || data.meta?.previewLanguage || lang;
    const curr = data.rent?.currency || data.vehicle?.currency || data.real_estate?.currency || 'GEL';
    const safeCurr = escapeHTML(curr);

    // NBG clause
    let nbgClause = '';
    if (curr !== 'GEL') {
      if (lang === 'en') {
        nbgClause = ' (payable in GEL equivalent at the official exchange rate of the National Bank of Georgia on the date of payment)';
      } else if (lang === 'ru') {
        nbgClause = ' (оплата производится в лари по официальному курсу Национального банка Грузии на день оплаты)';
      } else {
        nbgClause = ' (გადახდა ხორციელდება გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით ექვივალენტით ლარში)';
      }
    }

    // Utilities
    const utilitiesMapKa = {
      electricity: 'ელექტროენერგია', water: 'წყალი', gas: 'ბუნებრივი აირი',
      cleaning: 'დასუფთავება', maintenance: 'სადარბაზოს მომსახურება', internet: 'ინტერნეტი', elevator: 'ლიფტი'
    };
    const utilitiesMapEn = {
      electricity: 'Electricity', water: 'Water', gas: 'Gas',
      cleaning: 'Cleaning', maintenance: 'Building Maintenance', internet: 'Internet', elevator: 'Elevator'
    };
    const utilitiesMapRu = {
      electricity: 'Электричество', water: 'Вода', gas: 'Газ',
      cleaning: 'Уборка', maintenance: 'Обслуживание подъезда', internet: 'Интернет', elevator: 'Лифт'
    };
    const currentUtMap = lang === 'en' ? utilitiesMapEn : (lang === 'ru' ? utilitiesMapRu : utilitiesMapKa);
    const noneText = lang === 'en' ? 'None' : (lang === 'ru' ? 'Нет' : 'არცერთი');
    const activeUtilities = (data.utilities && typeof data.utilities === 'object')
      ? (Object.keys(data.utilities).filter(k => data.utilities[k]).map(k => currentUtMap[k]).join(', ') || noneText)
      : noneText;

    // Rules Booleans
    const allowedText = lang === 'en' ? 'permitted' : (lang === 'ru' ? 'разрешено' : 'დაშვებულია');
    const prohibitedText = lang === 'en' ? 'strictly prohibited' : (lang === 'ru' ? 'запрещено' : 'აკრძალულია');
    const smokingAllowedText = lang === 'en' ? 'permitted (on balcony only)' : (lang === 'ru' ? 'разрешено (только на балконе)' : 'დაშვებულია (მხოლოდ აივანზე)');

    // Registration cost bearer (Lessee/Lessor for commercial_lease, Tenant/Landlord for residential_lease)
    const isCommReg = docType === 'commercial_lease';
    let regCostText = '';
    if (data.term?.registration_cost_bearer === 'both') {
      regCostText = lang === 'en' ? 'the Parties equally (50/50)' : (lang === 'ru' ? 'Стороны поровну (50/50)' : 'მხარეები თანაბრად (50/50)');
    } else if (data.term?.registration_cost_bearer === 'tenant') {
      regCostText = isCommReg
        ? (lang === 'en' ? 'the Lessee' : (lang === 'ru' ? 'Арендатор' : 'მოიჯარე'))
        : (lang === 'en' ? 'the Tenant' : (lang === 'ru' ? 'Арендатор' : 'დამქირავებელი'));
    } else {
      regCostText = isCommReg
        ? (lang === 'en' ? 'the Lessor' : (lang === 'ru' ? 'Арендодатель' : 'მეიჯარე'))
        : (lang === 'en' ? 'the Landlord' : (lang === 'ru' ? 'Арендодатель' : 'გამქირავებელი'));
    }

    // Included Annexes
    const a1Text = lang === 'en' ? 'Annex No. 1 (Handover Act)' : (lang === 'ru' ? 'Приложение №1 (Акт приема-передачи)' : 'დანართი №1 (მიღება-ჩაბარების აქტი)');
    const a2Text = lang === 'en' ? 'Annex No. 2 (Inventory List)' : (lang === 'ru' ? 'Приложение №2 (Опись имущества)' : 'დანართი №2 (ავეჯისა და ტექნიკის ნუსხა)');
    const a3Text = lang === 'en' ? 'Annex No. 3 (Occupants List)' : (lang === 'ru' ? 'Приложение №3 (Список проживающих)' : 'დანართი №3 (მცხოვრებ პირთა ნუსხა)');
    const incA1 = (data && data.annexes) ? (data.annexes.include_annex_1 !== false) : true;
    const incA2 = (data && data.annexes) ? (data.annexes.include_annex_2 !== false) : true;
    const incA3 = (data && data.annexes) ? (data.annexes.include_annex_3 !== false) : true;
    const includedAnnexes = [
       incA1 ? a1Text : '',
       incA2 ? a2Text : '',
       incA3 ? a3Text : ''
    ].filter(Boolean).join(', ') || noneText;

    const cityLabel = dict['field.city'] || 'ქალაქი';
    const dateLabel = dict['field.agreement_date'] || 'თარიღი';
    const addrLabel = dict['field.address'] || 'მისამართი';
    const cadLabel = dict['field.cadastral_code'] || 'საკადასტრო კოდი';
    const areaLabel = dict['field.area'] || 'ფართობი';
    const roomsLabel = dict['field.rooms'] || 'ოთახები';
    const floorLabel = dict['field.floor'] || 'სართული';
    const addSpaceLabel = dict['field.additional_space'] || 'დამატებითი ფართი';
    const rentLabel = dict['field.rent_amount'] || 'ქირა';
    const payDayLabel = dict['field.payment_day'] || 'გადახდის რიცხვი';
    const depLabel = dict['field.deposit_amount'] || 'დეპოზიტი';
    const bankLabel = dict['field.bank_name'] || 'ბანკი';
    const ibanLabel = dict['field.iban'] || 'IBAN';
    const benLabel = dict['field.beneficiary'] || 'მიმღები';
    const sDateLabel = dict['field.start_date'] || 'დაწყების თარიღი';
    const eDateLabel = dict['field.end_date'] || 'დასრულების თარიღი';
    const durLabel = dict['field.duration_months'] || 'ვადა (თვე)';
    // Currency label
    let currencyLabel = 'ლარი';
    if (curr === 'USD') {
      currencyLabel = lang === 'en' ? 'USD ($)' : (lang === 'ru' ? 'долл. США ($)' : 'აშშ დოლარი ($)');
    } else if (curr === 'EUR') {
      currencyLabel = lang === 'en' ? 'EUR (€)' : (lang === 'ru' ? 'евро (€)' : 'ევრო (€)');
    } else {
      currencyLabel = lang === 'en' ? 'GEL (₾)' : (lang === 'ru' ? 'лари (₾)' : 'ლარი (₾)');
    }

    const comm = data.commercial || {};

    const currencyExchangeClause = curr !== 'GEL'
      ? (lang === 'en'
          ? `Payments shall be executed in the national currency (GEL) at the official exchange rate determined by the National Bank of Georgia on the date of payment. The obligation is denominated in ${safeCurr}, and settled in GEL.`
          : (lang === 'ru'
              ? `Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день оплаты. Обязательство выражено в ${safeCurr}, а перечисление осуществляется в лари.`
              : `ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება ${safeCurr}-ში, ხოლო ჩარიცხვა სრულდება ლარში.`))
      : (lang === 'en' ? 'Payments shall be made in national currency (GEL).' : (lang === 'ru' ? 'Расчеты производятся в национальной валюте (лари).' : 'ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში).'));

    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const commLastMonthClause = comm.last_month_rent_prepaid
      ? (lang === 'en'
          ? `; c) Last month's rent in advance — ${this.createPlaceholder(comm.last_month_rent || data.rent?.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`
          : (lang === 'ru'
              ? `; в) арендную плату за последний месяц авансом — ${this.createPlaceholder(comm.last_month_rent || data.rent?.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`
              : `; გ) ბოლო საანგარიშო თვის ქირას წინასწარ — ${this.createPlaceholder(comm.last_month_rent || data.rent?.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`))
      : '';

    const commNoticeDays = escapeHTML(data.term?.notice_period_days || '30');
    const commAutoRenewalClause = data.term?.auto_renewal
      ? (lang === 'en'
          ? `If neither Party gives written notice to the other Party at least ${commNoticeDays} calendar days prior to the expiration of the term stating its intent not to renew, the Agreement shall automatically be renewed for a period of 12 months under the same terms.`
          : (lang === 'ru'
              ? `Если ни одна из Сторон не уведомит другую в письменной форме не менее чем за ${commNoticeDays} календарных дней до истечения срока об отказе от продления, Договор автоматически продлевается на 12 месяцев на тех же условиях.`
              : `თუ არცერთი მხარე არ შეატყობინებს მეორეს ვადის გასვლამდე ${commNoticeDays} კალენდარული დღით ადრე, რომ არ სურს გაგრძელება, ხელშეკრულება ავტომატურად გრძელდება 12 თვით იმავე პირობებით.`))
      : tr('ხელშეკრულების ვადა ავტომატურად არ გრძელდება.', 'The term of the Agreement shall not renew automatically.', 'Срок действия Договора автоматически не продлевается.');

    const commAdditionalAreaClause = comm.additional_area
      ? (lang === 'en'
          ? `Together with the Premises, the Lessee is granted use of: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`
          : (lang === 'ru'
              ? `Вместе с Помещением в пользование передается: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`
              : `ფართთან ერთად მოიჯარეს სარგებლობაში გადაეცემა: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`))
      : '';

    const veh = data.vehicle || {};
    const vCurr = veh.currency || 'USD';
    const safeVCurr = escapeHTML(vCurr);
    let vCurrencyLabel = tr('აშშ დოლარი ($)', 'USD ($)', 'долл. США ($)');
    if (vCurr === 'GEL') {
      vCurrencyLabel = tr('ლარი (₾)', 'GEL (₾)', 'лари (₾)');
    } else if (vCurr === 'EUR') {
      vCurrencyLabel = tr('ევრო (€)', 'EUR (€)', 'евро (€)');
    }

    const isEmploymentDoc = data.meta?.docType === 'employment_contract';
    const isCommercialDoc = data.meta?.docType === 'commercial_lease';
    const emp = data.employment || {};
    const employer = data.employer || {};
    const employee = data.employee || {};
    const empCurr = emp.currency || 'GEL';

    let empCurrencyLabel = tr('ლარი (₾)', 'GEL (₾)', 'лари (₾)');
    if (empCurr === 'USD') {
      empCurrencyLabel = tr('აშშ დოლარი ($)', 'USD ($)', 'долл. США ($)');
    } else if (empCurr === 'EUR') {
      empCurrencyLabel = tr('ევრო (€)', 'EUR (€)', 'евро (€)');
    }

    // Workplace description
    let workplaceDesc = tr('საოფისე სამუშაო რეჟიმი', 'Office-based work format', 'Офисный формат работы');
    if (emp.workplace_format === 'remote') {
      workplaceDesc = tr('სრულად დისტანციური სამუშაო რეჟიმი (Remote)', 'Remote work format', 'Дистанционный формат работы (удаленно)');
    } else if (emp.workplace_format === 'hybrid') {
      workplaceDesc = tr('ჰიბრიდული სამუშაო რეჟიმი (ოფისი და დისტანციურად შეთანხმებული გრაფიკით)', 'Hybrid work format (office and remote)', 'Гибридный формат работы (офис и удаленно)');
    }

    // Term type description
    let termTypeDesc;
    if (emp.term_type === 'fixed_term' || emp.term_type === 'fixed') {
      const eDate = emp.end_date ? formatDate(emp.end_date, lang) : tr('განსაზღვრულ თარიღამდე', 'specified date', 'указанной даты');
      termTypeDesc = tr(`განსაზღვრული ვადით (${eDate}-მდე)`, `Fixed-term (until ${eDate})`, `Срочный трудовой договор (до ${eDate})`);
    } else {
      termTypeDesc = tr('განუსაზღვრელი ვადით (უვადო — საქართველოს შრომის კოდექსის ძირითადი წესი)', 'Indefinite term (permanent)', 'На неопределенный срок (бессрочный)');
    }

    // Probation clause
    let probationClauseText;
    if (emp.probation_enabled) {
      const pMonths = escapeHTML(emp.probation_months || '3');
      probationClauseText = tr(
        `დასაქმებულისათვის დადგენილია გამოსაცდელი ვადა ${pMonths} თვის ოდენობით. გამოსაცდელი ვადა არის ანაზღაურებადი. გამოსაცდელი ვადის განმავლობაში შრომითი ხელშეკრულება შეიძლება შეწყდეს ნებისმიერ დროს, მეორე მხარისათვის 3 (სამი) კალენდარული დღით ადრე წერილობითი შეტყობინების გაგზავნის გზით (საქართველოს შრომის კოდექსის მე-17 მუხლი).`,
        `The Employee is subject to a paid probationary period of ${pMonths} months. During the probationary period, either Party may terminate the Agreement with 3 calendar days prior written notice pursuant to Article 17 of the Labor Code of Georgia.`,
        `Работнику устанавливается оплачиваемый испытательный срок продолжительностью ${pMonths} месяца(ев). В период испытательного срока договор может быть расторгнут любой из Сторон с письменным уведомлением за 3 календарных дня (ст. 17 ТК Грузии).`
      );
    } else {
      probationClauseText = tr('დასაქმებულისათვის გამოსაცდელი ვადა არ წესდება.', 'No probationary period is established for the Employee.', 'Испытательный срок Работнику не устанавливается.');
    }

    // Salary tax description
    let salaryTaxDesc;
    if (emp.salary_type === 'net') {
      salaryTaxDesc = tr(
        'ხელზე ასაღები თანხა (Net). კანონმდებლობით დადგენილ ყველა გადასახადსა და საპენსიო შენატანს დამსაქმებელი იხდის დამატებით საკუთარი ხარჯით.',
        'Net salary (amount to be received in hand). Applicable taxes and pension contributions shall be remitted by the Employer additionally at its own expense.',
        'Сумма к выдаче на руки (Net). Применимые налоги и обязательные пенсионные взносы уплачиваются Работодателем дополнительно за свой счет.'
      );
    } else {
      salaryTaxDesc = tr(
        'დარიცხული თანხა (Gross), საიდანაც დამსაქმებელი, როგორც საგადასახადო აგენტი, კანონმდებლობით დადგენილი წესით აკავებს და ბიუჯეტში გადარიცხავს საშემოსავლო გადასახადსა (20%) და საპენსიო შენატანს.',
        'Gross remuneration, from which the Employer, as a tax agent, shall withhold and remit income tax (20%) and mandatory pension contributions in accordance with Georgian law.',
        'Начисленная заработная плата (Gross), из которой Работодатель в качестве налогового агента удерживает и перечисляет подоходный налог (20%) и пенсионные взносы в соответствии с законодательством Грузии.'
      );
    }

    const payDayDesc = emp.salary_pay_day === 'last_day'
      ? tr('თვის ბოლო სამუშაო დღეს', 'last working day', 'последний рабочий день')
      : escapeHTML(emp.salary_pay_day || '5');

    const re = data.real_estate || {};
    const reCurr = re.currency || 'USD';
    const safeReCurr = escapeHTML(reCurr);
    let reCurrencyLabel = tr('აშშ დოლარი ($)', 'USD ($)', 'долл. США ($)');
    if (reCurr === 'GEL') {
      reCurrencyLabel = tr('ლარი (₾)', 'GEL (₾)', 'лари (₾)');
    } else if (reCurr === 'EUR') {
      reCurrencyLabel = tr('ევრო (€)', 'EUR (€)', 'евро (€)');
    }

    const isVehicleDoc = data.meta?.docType === 'vehicle_sale';
    const isRealEstateDoc = data.meta?.docType === 'real_estate_sale';
    let activeCurrencyLabel = currencyLabel;
    if (isVehicleDoc) {
      activeCurrencyLabel = vCurrencyLabel;
    } else if (isEmploymentDoc) {
      activeCurrencyLabel = empCurrencyLabel;
    } else if (isRealEstateDoc) {
      activeCurrencyLabel = reCurrencyLabel;
    }

    const reNbgClause = reCurr !== 'GEL'
      ? tr(
          `ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება ${safeReCurr}-ში, ხოლო ჩარიცხვა სრულდება ლარში.`,
          `Payments shall be executed in the national currency (GEL) at the official exchange rate determined by the National Bank of Georgia on the date of payment. The obligation is denominated in ${safeReCurr}, and settled in GEL.`,
          `Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день оплаты. Обязательство выражено в ${safeReCurr}, а перечисление осуществляется в лари.`
        )
      : tr('ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში).', 'Payments shall be made in national currency (GEL).', 'Расчеты производятся в национальной валюте (лари).');

    // Real Estate Dynamic Descriptions (supports canonical enums + legacy Georgian strings)
    let rePropertyTypeLabel;
    if (re.property_type === 'house' || re.property_type === 'საცხოვრებელი სახლი') {
      rePropertyTypeLabel = tr('ინდივიდუალური საცხოვრებელი სახლი', 'Residential House', 'Жилой дом');
    } else if (re.property_type === 'commercial' || re.property_type === 'კომერციული ფართი') {
      rePropertyTypeLabel = tr('არასაცხოვრებელი / კომერციული ფართი', 'Commercial Space', 'Коммерческое помещение');
    } else if (re.property_type === 'land' || re.property_type === 'მიწის ნაკვეთი') {
      rePropertyTypeLabel = tr('მიწის ნაკვეთი', 'Land Plot', 'Земельный участок');
    } else if (re.property_type === 'under_construction' || re.property_type === 'მშენებარე') {
      rePropertyTypeLabel = tr('მშენებარე უძრავი ქონება', 'Real Estate Under Construction', 'Объект незавершенного строительства');
    } else {
      rePropertyTypeLabel = tr('საცხოვრებელი ბინა', 'Residential Apartment', 'Жилая квартира');
    }

    const reLandCategoryLabel = (re.land_category === 'agricultural' || re.land_category === 'სასოფლო-სამეურნეო')
      ? tr('სასოფლო-სამეურნეო', 'agricultural', 'сельскохозяйственного назначения')
      : tr('არასასოფლო-სამეურნეო', 'non-agricultural', 'несельскохозяйственного назначения');

    let reConditionStatusLabel;
    if (re.condition_status === 'new_renovated' || re.condition_status === 'ახალი გარემონტებული') {
      reConditionStatusLabel = tr('ახალი გარემონტებული', 'Newly Renovated', 'С новым ремонтом');
    } else if (re.condition_status === 'premium_renovated' || re.condition_status === 'ევრორემონტი') {
      reConditionStatusLabel = tr('ევრორემონტი / პრემიუმ რემონტი', 'Premium / Euro-renovated', 'Евроремонт / премиум');
    } else if (re.condition_status === 'black_frame' || re.condition_status === 'შავი კარკასი') {
      reConditionStatusLabel = tr('შავი კარკასი', 'Black Frame', 'Черный каркас');
    } else if (re.condition_status === 'white_frame' || re.condition_status === 'თეთრი კარკასი') {
      reConditionStatusLabel = tr('თეთრი კარკასი', 'White Frame', 'Белый каркас');
    } else if (re.condition_status === 'green_frame' || re.condition_status === 'მწვანე კარკასი') {
      reConditionStatusLabel = tr('მწვანე კარკასი', 'Green Frame', 'Зеленый каркас');
    } else if (re.condition_status === 'renovated' || re.condition_status === 'კაპიტალურად გარემონტებული') {
      reConditionStatusLabel = tr('კაპიტალურად გარემონტებული', 'Renovated / Furnished', 'С ремонтом');
    } else if (re.condition_status === 'needs_renovation' || re.condition_status === 'სარემონტო') {
      reConditionStatusLabel = tr('საჭიროებს კოსმეტიკურ რემონტს', 'Needs renovation / Cosmetic repair', 'Требует ремонта');
    } else {
      reConditionStatusLabel = re.condition_status || tr('კარგი მდგომარეობა', 'Good Condition', 'Хорошее состояние');
    }

    let reTaxCondition;
    const isReVatApplicable = re.tax_condition === 'includes_vat' || re.tax_condition === 'შეიცავს კანონით დადგენილ დღგ-ს'
      || re.tax_condition === 'plus_vat' || re.tax_condition === 'დღგ-ის გარეშე (ემატება)';
    if (re.tax_condition === 'includes_vat' || re.tax_condition === 'შეიცავს კანონით დადგენილ დღგ-ს') {
      reTaxCondition = tr('შეიცავს საქართველოს საგადასახადო კოდექსით დადგენილ დღგ-ს', 'including VAT in accordance with the Tax Code of Georgia', 'включая НДС в соответствии с Налоговым кодексом Грузии');
    } else if (re.tax_condition === 'plus_vat' || re.tax_condition === 'დღგ-ის გარეშე (ემატება)') {
      reTaxCondition = tr('დღგ-ის გარეშე (დღგ ემატება დამატებით)', 'plus VAT to be added to the purchase price', 'без учета НДС (НДС начисляется дополнительно)');
    } else if (re.tax_condition === 'vat_exempt' || re.tax_condition === 'გათავისუფლებულია დღგ-სგან') {
      reTaxCondition = tr('გათავისუფლებულია დღგ-სგან', 'exempt from VAT', 'освобождено от НДС');
    } else {
      reTaxCondition = tr('დღგ-ს გარეშე (ფიზიკური პირის მიერ პირადი ქონების რეალიზაცია / გათავისუფლებული)', 'exempt from VAT / non-commercial individual sale', 'без НДС / продажа физическим лицом (освобождено)');
    }

    const reVatWarrantyClause = isReVatApplicable
      ? ''
      : tr(
          ' გამყიდველი ადასტურებს და იძლევა გარანტიას, რომ უძრავი ქონება არ წარმოადგენს სამეწარმეო საქმიანობის აქტივს და გარიგება არ ექვემდებარება დღგ-ით დაბეგვრას (გარდა მხარეთა მიერ წერილობით შეთანხმებული შემთხვევისა).',
          ' The Seller represents and warrants that the Real Estate does not constitute a business asset and the transaction is not subject to VAT (unless otherwise agreed by the Parties in writing).',
          ' Продавец подтверждает и гарантирует, что Недвижимое имущество не является активом предпринимательской деятельности и сделка не подлежит обложению НДС (если иное не согласовано Сторонами письменно).'
        );

    let rePaymentMethod;
    if (re.payment_method === 'escrow') {
      rePaymentMethod = tr('საბანკო ესქრო (დეპონირების) ანგარიში / აკრედიტივი', 'bank escrow account / letter of credit', 'банковский эскроу-счет / аккредитив');
    } else if (re.payment_method === 'cash') {
      rePaymentMethod = tr('ნაღდი ანგარიშსწორება ხელმოწერისას გამყიდველის მიერ წერილობითი ქვითრის/ხელწერილის გაცემით', 'cash payment confirmed by written receipt upon signing', 'наличный расчет с выдачей письменной расписки при подписании');
    } else {
      rePaymentMethod = tr('უნაღდო ანგარიშსწორება საბანკო გადარიცხვით გამყიდველის ანგარიშზე', 'bank wire transfer to Seller account', 'безналичный банковский перевод на счет Продавца');
    }

    let reSpousalConsent;
    if (re.spousal_consent_required) {
      reSpousalConsent = tr(
        'ქონება წარმოადგენს მეუღლეთა თანასაკუთრებას (სსკ 1158-ე მუხლი); მეუღლის სანოტარო თანხმობა გაცემულია და თან ერთვის სარეგისტრაციო დოკუმენტაციას',
        'The Property constitutes marital community property (CCG Art. 1158); notarized spousal consent has been obtained and submitted to NAPR',
        'Имущество является совместной супружеской собственностью (ст. 1158 ГКГ); нотариальное согласие супруга получено и передано в Реестр'
      );
    } else {
      const customBasis = re.spousal_consent_basis && String(re.spousal_consent_basis).trim()
        ? escapeHTML(resolveTextForLang(re.spousal_consent_basis, lang))
        : '';
      reSpousalConsent = customBasis || tr(
        'ქონება წარმოადგენს გამყიდველის ინდივიდუალურ საკუთრებას საქართველოს სამოქალაქო კოდექსის 1161-ე მუხლის საფუძველზე (შეძენილია ქორწინებამდე / ჩუქებით ან მემკვიდრეობით), რის გამოც მეუღლის თანხმობა კანონით არ მოითხოვება',
        'The Property is the sole individual property of the Seller pursuant to Article 1161 of the Civil Code of Georgia (acquired prior to marriage / by gift or inheritance; no spousal consent is required)',
        'Имущество является единоличной индивидуальной собственностью Продавца на основании ст. 1161 ГК Грузии (приобретено до брака / в дар или по наследству; согласие супруга не требуется)'
      );
    }

    let reRegFeePayer;
    if (re.registration_fee_payer === 'seller' || re.registration_fee_payer === 'გამყიდველი') {
      reRegFeePayer = tr('გამყიდველი', 'the Seller', 'Продавец');
    } else if (re.registration_fee_payer === 'both' || re.registration_fee_payer === 'მხარეები თანაბრად (50%/50%)') {
      reRegFeePayer = tr('მხარეები თანაბრად (50/50)', 'the Parties equally (50/50)', 'Стороны поровну (50/50)');
    } else {
      reRegFeePayer = tr('მყიდველი', 'the Buyer', 'Покупатель');
    }

    let reRegTermType;
    if (re.registration_term === 'same_day' || re.registration_term === 'დაჩქარებული (იმავე დღეს)') {
      reRegTermType = tr('დაჩქარებული (იმავე სამუშაო დღეს)', 'expedited same day registration', 'ускоренная регистрация в тот же день');
    } else if (re.registration_term === 'next_day' || re.registration_term === 'დაჩქარებული (მომდევნო დღეს)') {
      reRegTermType = tr('დაჩქარებული (მომდევნო სამუშაო დღეს)', 'next business day registration', 'регистрация на следующий рабочий день');
    } else {
      reRegTermType = tr('სტანდარტული (4 სამუშაო დღე)', 'standard term (4 business days)', 'стандартный срок (4 рабочих дня)');
    }

    let reDetailedAreaClause = '';
    if (re.living_area || re.balcony_area) {
      const living = re.living_area ? `${escapeHTML(re.living_area)} ${tr('კვ.მ საცხოვრებელი', 'sq.m living', 'кв.м жилой')}` : '';
      const balc = re.balcony_area ? `${escapeHTML(re.balcony_area)} ${tr('კვ.მ აივანი/ტერასა', 'sq.m balcony/terrace', 'кв.м балкон/терраса')}` : '';
      const parts = [living, balc].filter(Boolean).join(', ');
      reDetailedAreaClause = tr(` (მათ შორის: ${parts})`, ` (including ${parts})`, ` (в т.ч. ${parts})`);
    }

    const reAnnex1 = tr('დანართი №1 (მიღება-ჩაბარების აქტი)', 'Annex No. 1 (Handover Act)', 'Приложение №1 (Акт приёма-передачи)');
    const reAnnex2 = tr('დანართი №2 (ავეჯისა და ტექნიკის ნუსხა)', 'Annex No. 2 (Furniture & Fixtures List)', 'Приложение №2 (Опись мебели и техники)');

    const rePm = re.payment_model || re.payment_plan || 'full';
    let reAnnex3;
    if (rePm === 'advance_earnest' || rePm === 'advance' || rePm === 'advance_remainder') {
      reAnnex3 = (re.advance_is_earnest_money !== false)
        ? tr('დანართი №3 (ბეს შეთანხმება და ანგარიშსწორების გრაფიკი)', 'Annex No. 3 (Earnest Money Agreement & Payment Schedule)', 'Приложение №3 (Соглашение о задатке и график расчетов)')
        : tr('დანართი №3 (ავანსისა და ანგარიშსწორების გრაფიკი)', 'Annex No. 3 (Advance Payment & Settlement Schedule)', 'Приложение №3 (График аванса и расчетов)');
    } else if (rePm === 'mortgage' || rePm === 'bank_mortgage') {
      reAnnex3 = tr('დანართი №3 (საბანკო იპოთეკით ანგარიშსწორების პირობები და გრაფიკი)', 'Annex No. 3 (Bank Mortgage Financing Terms & Schedule)', 'Приложение №3 (Условия и график расчетов с банковской ипотекой)');
    } else if (rePm === 'installments' || rePm === 'installment') {
      reAnnex3 = tr('დანართი №3 (განვადებით ანგარიშსწორების გრაფიკი)', 'Annex No. 3 (Installment Payment Schedule)', 'Приложение №3 (График поэтапной оплаты / рассрочки)');
    } else {
      reAnnex3 = tr('დანართი №3 (ანგარიშსწორების წესი და რეკვიზიტები)', 'Annex No. 3 (Payment Terms & Banking Details)', 'Приложение №3 (Порядок расчетов и банковские реквизиты)');
    }

    const reIncA1 = (data && data.annexes) ? (data.annexes.include_annex_1 !== false) : true;
    const reIncA2 = (data && data.annexes) ? (data.annexes.include_annex_2 !== false) : true;
    const reIncA3 = (data && data.annexes) ? (data.annexes.include_annex_3 !== false) : true;
    const reIncludedAnnexes = [
      reIncA1 ? reAnnex1 : '',
      reIncA2 ? reAnnex2 : '',
      reIncA3 ? reAnnex3 : ''
    ].filter(Boolean).join(', ') || noneText;

    const vNbgClause = vCurr !== 'GEL'
      ? tr(
          `ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება ${safeVCurr}-ში, ხოლო ჩარიცხვა სრულდება ლარში.`,
          `Payments shall be executed in the national currency (GEL) at the official exchange rate determined by the National Bank of Georgia on the date of payment. The obligation is denominated in ${safeVCurr}, and settled in GEL.`,
          `Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день оплаты. Обязательство выражено в ${safeVCurr}, а перечисление осуществляется в лари.`
        )
      : tr('ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში).', 'Payments shall be made in national currency (GEL).', 'Расчеты производятся в национальной валюте (лари).');

    // Vehicle Dynamic Descriptions
    let conditionTypeText;
    if (veh.condition_type === 'new') {
      conditionTypeText = tr('ახალი', 'new', 'новый');
    } else if (veh.condition_type === 'certified_used') {
      conditionTypeText = tr('სერტიფიცირებული მეორადი', 'certified pre-owned', 'сертифицированный с пробегом');
    } else {
      conditionTypeText = tr('მეორადი', 'used (pre-owned)', 'бывший в употреблении (б/у)');
    }

    let testDriveDesc;
    if (veh.test_drive === 'waived') {
      testDriveDesc = tr('მყიდველმა უარი განაცხადა საცდელ მართვაზე (ტესტ-დრაივზე)', 'waived by the Buyer', 'Покупатель отказался от тест-драйва');
    } else if (veh.test_drive === 'not_conducted') {
      testDriveDesc = tr('არ ჩატარებულა', 'not conducted', 'не проводился');
    } else if (!veh.test_drive || veh.test_drive === 'conducted' || veh.test_drive === 'ჩატარდა, მყიდველი კმაყოფილია') {
      testDriveDesc = tr('ჩატარდა, მყიდველი კმაყოფილია', 'conducted, Buyer is satisfied', 'проведен, Покупатель удовлетворен');
    } else {
      testDriveDesc = escapeHTML(veh.test_drive);
    }

    const inspectionDesc = veh.independent_inspection
      ? escapeHTML(veh.independent_inspection)
      : tr('მყიდველს მიეცა სრული შესაძლებლობა', 'Buyer was provided full opportunity', 'Покупателю была предоставлена возможность');

    let paymentMethodDesc;
    if (veh.payment_method === 'cash') {
      paymentMethodDesc = tr('ნაღდი ანგარიშსწორებით (გამყიდველის მიერ ხელწერილის გაცემით)', 'cash payment against written receipt', 'наличными денежными средствами с выдачей расписки');
    } else {
      const safeIban = escapeHTML(veh.iban || 'IBAN');
      const safeBank = escapeHTML(veh.bank_name || tr('ბანკი', 'Bank', 'Банк'));
      paymentMethodDesc = tr(
        `უნაღდო ანგარიშსწორებით გამყიდველის საბანკო ანგარიშზე: ${safeIban} (${safeBank})`,
        `bank transfer to Seller's account: ${safeIban} (${safeBank})`,
        `безналичным переводом на банковский счет Продавца: ${safeIban} (${safeBank})`
      );
    }

    let titleTransferDesc;
    if (veh.title_transfer === 'handover') {
      titleTransferDesc = tr('ფაქტობრივი გადაცემის', 'factual handover of the vehicle', 'фактической передачи автомобиля');
    } else if (veh.title_transfer === 'payment') {
      titleTransferDesc = tr('სრული საფასურის გადახდის', 'full payment of purchase price', 'полной оплаты покупной цены');
    } else {
      titleTransferDesc = tr('მომსახურების სააგენტოში რეგისტრაციის', 'registration at the Service Agency', 'регистрации в Агентстве обслуживания');
    }

    let regFeePayerDesc;
    if (veh.registration_fee_payer === 'seller') {
      regFeePayerDesc = tr('გამყიდველი', 'the Seller', 'Продавец');
    } else if (veh.registration_fee_payer === 'both') {
      regFeePayerDesc = tr('მხარეები თანაბრად (50/50)', 'the Parties equally (50/50)', 'Стороны поровну (50/50)');
    } else {
      regFeePayerDesc = tr('მყიდველი', 'the Buyer', 'Покупатель');
    }

    const platesRuleDesc = veh.plates_rule
      ? escapeHTML(veh.plates_rule)
      : tr('რჩება ავტომობილზე (გადადის მყიდველზე)', 'remain with the vehicle (transferred to Buyer)', 'остаются на автомобиле (переходят Покупателю)');

    const reParkingStorageParts = [];
    if (re.parking_details) reParkingStorageParts.push(re.parking_details);
    else if (re.parking_or_storage_desc) reParkingStorageParts.push(re.parking_or_storage_desc);
    else if (re.parking_spot_no) reParkingStorageParts.push(`${re.parking_spot_no}, ${cadLabel}: ${re.parking_cadastral || re.cadastral_code || '-'}`);
    if (re.storage_details) reParkingStorageParts.push(re.storage_details);
    else if (re.storage_area || re.storage_cadastral) reParkingStorageParts.push(`${tr('სათავსო', 'Storage', 'Кладовая')} ${re.storage_area || ''} (${re.storage_cadastral || ''})`.trim());
    const reParkingStorageValue = reParkingStorageParts.join('; ') || tr('საპარკინგე ადგილი', 'Parking Space', 'Парковочное место');

    const reAdvAmount = re.advance_amount || re.earnest_money_amount;
    const reCoSellersVal = re.co_sellers_info || re.co_sellers_details || tr('თანამესაკუთრეების რეკვიზიტები და წილები მოცემულია საჯარო რეესტრის ამონაწერში', 'Co-owners details and shares are specified in the Public Registry extract', 'Реквизиты и доли совладельцев указаны в выписке из Реестра');
    const reCoBuyersVal = re.co_buyers_info || re.co_buyers_details || tr('თანამყიდველების რეკვიზიტები', 'Co-buyers details', 'Реквизиты сопокупателей');

    let bankNameVal, bankNamePath, ibanVal, ibanPath, beneficiaryVal, beneficiaryPath;
    if (isRealEstateDoc) {
      bankNameVal = re.bank_name;
      bankNamePath = 'real_estate.bank_name';
      ibanVal = re.iban;
      ibanPath = 'real_estate.iban';
      beneficiaryVal = re.account_holder || data.seller?.name;
      beneficiaryPath = 'real_estate.account_holder';
    } else if (isVehicleDoc) {
      bankNameVal = veh.bank_name;
      bankNamePath = 'vehicle.bank_name';
      ibanVal = veh.iban;
      ibanPath = 'vehicle.iban';
      beneficiaryVal = veh.account_holder || data.seller?.name;
      beneficiaryPath = 'seller.name';
    } else if (isCommercialDoc) {
      bankNameVal = data.rent?.bank_name;
      bankNamePath = 'rent.bank_name';
      ibanVal = data.rent?.iban;
      ibanPath = 'rent.iban';
      beneficiaryVal = data.rent?.beneficiary || comm.lessor_rep_name || comm.lessor_legal_form;
      beneficiaryPath = 'rent.beneficiary';
    } else {
      bankNameVal = data.rent?.bank_name;
      bankNamePath = 'rent.bank_name';
      ibanVal = data.rent?.iban;
      ibanPath = 'rent.iban';
      beneficiaryVal = data.rent?.beneficiary;
      beneficiaryPath = 'rent.beneficiary';
    }

    const rePriceNum = parseFloat(String(re.price || '').replace(/[\s,]/g, ''));
    const reAreaNum = parseFloat(String(re.total_area || '').replace(/[\s,]/g, ''));
    const computedPricePerSqm = (Number.isFinite(rePriceNum) && Number.isFinite(reAreaNum) && reAreaNum > 0)
      ? (Math.round((rePriceNum / reAreaNum) * 100) / 100).toLocaleString('en-US')
      : '';

    // Employment dynamic vacation day words (ka/en in parens; ru omitted to avoid broken genitive declension)
    const paidVacVal = emp.paid_vacation_days || '24';
    const unpaidVacVal = emp.unpaid_vacation_days || '15';
    const formatVacWords = (val) => {
      if (lang === 'ru') return '';
      const words = numberToWords(val, lang);
      return words ? ` (${escapeHTML(words)})` : '';
    };

    // Residential duration ordinal (ka: მე-12 / 1-ლი, en: 1st/2nd/3rd/11th/21st, ru: 12-й)
    const durationOrdinalVal = data.term?.duration_months
      ? this.formatOrdinal(data.term.duration_months, lang)
      : '';

    // Commercial normalized phrasing (avoids capitalized/double/nominative artifacts across ka/en/ru)
    const commTaxRaw = String(comm.tax_condition || '').trim();
    let commTaxResolved;
    if (!commTaxRaw || commTaxRaw === 'includes_vat' || commTaxRaw === 'შეიცავს კანონით დადგენილ დღგ-ს') {
      commTaxResolved = tr('შეიცავს კანონით დადგენილ დღგ-ს', 'inclusive of statutory VAT', 'с учетом установленного законом НДС');
    } else if (commTaxRaw === 'plus_vat' || commTaxRaw === 'არ შეიცავს დღგ-ს და მას ემატება დღგ კანონის შესაბამისად') {
      commTaxResolved = tr('არ შეიცავს დღგ-ს და მას ემატება დღგ კანონის შესაბამისად', 'exclusive of VAT, with statutory VAT to be added', 'без учета НДС, с дополнительным начислением НДС в соответствии с законом');
    } else if (commTaxRaw === 'vat_exempt' || commTaxRaw === 'გათავისუფლებულია დღგ-სგან / მეიჯარე არ არის დღგ-ის გადამხდელი') {
      commTaxResolved = tr('გათავისუფლებულია დღგ-სგან (მეიჯარე არ არის დღგ-ის გადამხდელი)', 'exempt from VAT (the Lessor is not a VAT payer)', 'без НДС (Арендодатель не является плательщиком НДС)');
    } else if (commTaxRaw === 'includes_income_tax' || commTaxRaw === 'შეიცავს საშემოსავლო გადასახადს') {
      commTaxResolved = tr('შეიცავს საშემოსავლო გადასახადს', 'inclusive of applicable income tax', 'с учетом подоходного налога');
    } else {
      commTaxResolved = commTaxRaw;
    }

    const commFitoutRentRaw = String(comm.fitout_rent_condition || '').trim();
    const commFitoutRentResolved = (!commFitoutRentRaw || commFitoutRentRaw === 'არ ირიცხება' || commFitoutRentRaw.toLowerCase() === 'not charged (rent-free)')
      ? tr('არ ირიცხება', 'is not charged (rent-free)', 'не начисляется (арендные каникулы)')
      : commFitoutRentRaw;

    const commIndexRaw = String(comm.indexation_method || '').trim();
    let commIndexResolved;
    const legacyIndexMatch = commIndexRaw.match(/^ყოველ\s+\d+\s+თვეში\s+(.+?)(?:\s+(?:გაზრდა|ინდექსაცია))?$/);
    if (!commIndexRaw || commIndexRaw === 'ყოველ 12 თვეში 5%-ით გაზრდა' || commIndexRaw === 'ყოველ 12 თვეში 5%-ით ინდექსაცია') {
      commIndexResolved = tr('5%-ით', '5%', 'на 5%');
    } else if (legacyIndexMatch) {
      const ratePart = legacyIndexMatch[1].trim();
      const pctMatch = ratePart.match(/(\d+(?:[.,]\d+)?%)/);
      commIndexResolved = pctMatch
        ? tr(`${pctMatch[1]}-ით`, pctMatch[1], `на ${pctMatch[1]}`)
        : ratePart;
    } else {
      commIndexResolved = commIndexRaw;
    }

    const commCamPayerRaw = String(comm.cam_payer || '').trim();
    const commCamPayerLower = commCamPayerRaw.toLowerCase();
    let commCamPayerResolved;
    if (!commCamPayerRaw || commCamPayerRaw === 'მოიჯარე' || commCamPayerLower === 'lessee' || commCamPayerLower === 'tenant' || commCamPayerRaw === 'Арендатор') {
      commCamPayerResolved = tr('მოიჯარე', 'the Lessee', 'Арендатором');
    } else if (commCamPayerRaw === 'მეიჯარე' || commCamPayerLower === 'lessor' || commCamPayerLower === 'landlord' || commCamPayerRaw === 'Арендодатель') {
      commCamPayerResolved = tr('მეიჯარე', 'the Lessor', 'Арендодателем');
    } else if (commCamPayerRaw === 'მხარეები თანაბრად' || commCamPayerLower === 'both' || commCamPayerLower === '50/50') {
      commCamPayerResolved = tr('მხარეები თანაბრად (50/50)', 'the Parties equally (50/50)', 'Сторонами поровну (50/50)');
    } else {
      commCamPayerResolved = commCamPayerRaw;
    }

    // Vehicle normalized phrasing
    const vehTaxRaw = String(veh.tax_condition || '').trim();
    let vehTaxResolved;
    if (!vehTaxRaw || vehTaxRaw === 'შეიცავს კანონით დადგენილ გადასახადებს') {
      vehTaxResolved = tr('შეიცავს კანონით დადგენილ გადასახადებს', 'inclusive of applicable statutory taxes', 'с учетом предусмотренных законом налогов');
    } else if (vehTaxRaw === 'თავისუფლდება დღგ-ისგან' || vehTaxRaw === 'გათავისუფლებულია დღგ-სგან') {
      vehTaxResolved = tr('თავისუფლდება დღგ-ისგან', 'exempt from VAT', 'без НДС (освобождено от НДС)');
    } else if (vehTaxRaw === 'შეიცავს მოქმედი წესებით გადასახდელ დღგ-ს, თუ გამოიყენება') {
      vehTaxResolved = tr('შეიცავს მოქმედი წესებით გადასახდელ დღგ-ს, თუ გამოიყენება', 'inclusive of applicable VAT, if any', 'с учетом применимого НДС (при наличии)');
    } else {
      vehTaxResolved = vehTaxRaw;
    }

    const vehWarrantyRaw = String(veh.warranty_units || '').trim();
    const vehWarrantyResolved = (!vehWarrantyRaw || vehWarrantyRaw === 'ძრავი და გადაცემათა კოლოფი' || vehWarrantyRaw.toLowerCase() === 'engine and transmission')
      ? tr('ძრავი და გადაცემათა კოლოფი', 'engine and transmission', 'двигатель и коробка передач')
      : vehWarrantyRaw;

    const contractLanguageClause = this.buildContractLanguageClause(docType, lang, effectiveLangMode);

    return {
      '{{contract_language_clause}}': contractLanguageClause,

      // Employment Contract Placeholders
      '{{employee_bank}}': this.createPlaceholder(employee.bank_name || tr('საქართველოს ბანკი', 'Bank of Georgia', 'Банк Грузии'), 'employee.bank_name', bankLabel, lang),
      '{{employee_iban}}': this.createPlaceholder(employee.iban, 'employee.iban', ibanLabel, lang),

      '{{position}}': this.createPlaceholder(emp.position, 'employment.position', tr('თანამდებობა', 'Position', 'Должность'), lang),
      '{{department}}': this.createPlaceholder(emp.department || tr('მთავარი დეპარტამენტი', 'Main Department', 'Основной департамент'), 'employment.department', tr('დეპარტამენტი', 'Department', 'Департамент'), lang),
      '{{supervisor_title}}': this.createPlaceholder(emp.supervisor_title || tr('დირექტორი', 'Director', 'Директор'), 'employment.supervisor_title', tr('ხელმძღვანელი', 'Supervisor', 'Руководитель'), lang),
      '{{supervisor_name}}': this.createPlaceholder(emp.supervisor_name, 'employment.supervisor_name', tr('ხელმძღვანელის სახელი', 'Supervisor Name', 'ФИО руководителя'), lang),
      '{{workplace_desc}}': workplaceDesc,
      '{{workplace_address}}': this.createPlaceholder(emp.workplace_address || employer.address, 'employment.workplace_address', tr('სამუშაო მისამართი', 'Workplace Address', 'Адрес места работы'), lang),

      '{{employment_start_date}}': this.createPlaceholder(emp.start_date ? formatDate(emp.start_date, lang) : '', 'employment.start_date', sDateLabel, lang),
      '{{term_type_desc}}': termTypeDesc,
      '{{fixed_term_reason}}': this.createPlaceholder(emp.fixed_term_reason || tr('კონკრეტული პროექტის ხანგრძლივობა', 'Specific project duration', 'Срок конкретного проекта'), 'employment.fixed_term_reason', tr('საფუძველი', 'Grounds', 'Основание'), lang),
      '{{probation_clause}}': probationClauseText,

      '{{work_hours_per_week}}': this.createPlaceholder(emp.work_hours_per_week || '40', 'employment.work_hours_per_week', '40', lang),
      '{{work_days_per_week}}': this.createPlaceholder(emp.work_days_per_week || '5', 'employment.work_days_per_week', '5', lang),
      '{{work_hours_daily}}': this.createPlaceholder(emp.work_hours_daily || '10:00 — 19:00', 'employment.work_hours_daily', tr('განრიგი', 'Schedule', 'График'), lang),
      '{{break_duration}}': this.createPlaceholder(emp.break_duration || tr('1 საათი', '1 hour', '1 час'), 'employment.break_duration', tr('1 საათი', '1 hour', '1 час'), lang),
      '{{rest_days_desc}}': this.createPlaceholder(emp.rest_days || tr('შაბათი და კვირა', 'Saturday and Sunday', 'Суббота и воскресенье'), 'employment.rest_days', tr('დასვენების დღეები', 'Rest Days', 'Выходные дни'), lang),

      '{{salary_amount}}': this.createPlaceholder(emp.salary, 'employment.salary', tr('ხელფასი', 'Salary', 'Зарплата'), lang),
      '{{salary_amount_words}}': this.createPlaceholder(emp.salary ? numberToWords(emp.salary, lang, empCurr) : '', 'employment.salary', '', lang),
      '{{salary_tax_desc}}': salaryTaxDesc,
      '{{salary_pay_day}}': payDayDesc,
      '{{bonus_conditions}}': this.createPlaceholder(emp.bonus_conditions || tr('კომპანიის მიზნებისა და KPI-ს მიხედვით', 'Per company goals and KPIs', 'Согласно целям компании и KPI'), 'employment.bonus_conditions', tr('ბონუსის პირობები', 'Bonus Terms', 'Условия премирования'), lang),

      '{{paid_vacation_days}}': this.createPlaceholder(paidVacVal, 'employment.paid_vacation_days', '24', lang),
      '{{paid_vacation_days_words}}': formatVacWords(paidVacVal),
      '{{unpaid_vacation_days}}': this.createPlaceholder(unpaidVacVal, 'employment.unpaid_vacation_days', '15', lang),
      '{{unpaid_vacation_days_words}}': formatVacWords(unpaidVacVal),
      '{{confidentiality_duration}}': this.createPlaceholder(emp.confidentiality_duration || '3', 'employment.confidentiality_duration', '3', lang),

      '{{city}}': this.createPlaceholder(data.meta?.city, 'meta.city', cityLabel, lang),
      '{{agreement_date}}': this.createPlaceholder(data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '', 'meta.agreement_date', dateLabel, lang),
      '{{contract_number}}': this.createPlaceholder(data.meta?.contract_number, 'meta.contract_number', '№', lang),

      '{{address}}': this.createPlaceholder(data.property?.address, 'property.address', addrLabel, lang),
      '{{cadastral_code}}': this.createPlaceholder(data.property?.cadastral_code, 'property.cadastral_code', cadLabel, lang),
      '{{area}}': this.createPlaceholder(data.property?.area, 'property.area', areaLabel, lang),
      '{{rooms}}': this.createPlaceholder(data.property?.rooms, 'property.rooms', roomsLabel, lang),
      '{{floor}}': this.createPlaceholder(data.property?.floor, 'property.floor', floorLabel, lang),
      '{{additional_space}}': this.createPlaceholder(data.property?.additional_space, 'property.additional_space', addSpaceLabel, lang),

      '{{occupants_summary}}': (data.occupants || []).map(o => escapeHTML(resolveTextForLang(o?.name, lang))).filter(Boolean).join(', ') || '-',

      '{{currency}}': activeCurrencyLabel,
      '{{nbg_clause}}': nbgClause,

      '{{rent_amount}}': this.createPlaceholder(data.rent?.amount, 'rent.amount', rentLabel, lang),
      '{{rent_amount_words}}': this.createPlaceholder(data.rent?.amount ? numberToWords(data.rent.amount, lang, curr) : '', 'rent.amount', '', lang),
      '{{payment_day}}': this.createPlaceholder(data.rent?.payment_day, 'rent.payment_day', payDayLabel, lang),

      '{{first_month_rent}}': this.createPlaceholder(data.rent?.first_month_rent || comm.first_month_rent || data.rent?.amount, 'rent.first_month_rent', rentLabel, lang),
      '{{first_month_rent_words}}': this.createPlaceholder((data.rent?.first_month_rent || comm.first_month_rent || data.rent?.amount) ? numberToWords(data.rent?.first_month_rent || comm.first_month_rent || data.rent?.amount, lang, curr) : '', 'rent.first_month_rent', '', lang),
      '{{last_month_rent}}': this.createPlaceholder(data.rent?.last_month_rent || data.rent?.amount, 'rent.last_month_rent', rentLabel, lang),
      '{{last_month_rent_words}}': this.createPlaceholder((data.rent?.last_month_rent || data.rent?.amount) ? numberToWords(data.rent?.last_month_rent || data.rent?.amount, lang, curr) : '', 'rent.last_month_rent', '', lang),

      '{{deposit_amount}}': this.createPlaceholder(data.rent?.deposit_amount, 'rent.deposit_amount', depLabel, lang),
      '{{deposit_amount_words}}': this.createPlaceholder(data.rent?.deposit_amount ? numberToWords(data.rent.deposit_amount, lang, curr) : '', 'rent.deposit_amount', '', lang),

      '{{bank_name}}': this.createPlaceholder(bankNameVal, bankNamePath, bankLabel, lang),
      '{{iban}}': this.createPlaceholder(ibanVal, ibanPath, ibanLabel, lang),
      '{{beneficiary}}': this.createPlaceholder(beneficiaryVal, beneficiaryPath, benLabel, lang),
      '{{account_holder}}': this.createPlaceholder(beneficiaryVal, beneficiaryPath, benLabel, lang),

      '{{start_date}}': this.createPlaceholder(data.term?.start_date ? formatDate(data.term.start_date, lang) : '', 'term.start_date', sDateLabel, lang),
      '{{end_date}}': this.createPlaceholder(data.term?.end_date ? formatDate(data.term.end_date, lang) : '', 'term.end_date', eDateLabel, lang),
      '{{duration_months}}': this.createPlaceholder(data.term?.duration_months, 'term.duration_months', durLabel, lang),
      '{{duration_months_ordinal}}': this.createPlaceholder(durationOrdinalVal, 'term.duration_months', durLabel, lang),
      '{{duration_months_words}}': this.createPlaceholder(data.term?.duration_months ? numberToWords(data.term.duration_months, lang) : '', 'term.duration_months', '', lang),
      '{{term.notice_period_days}}': this.createPlaceholder(data.term?.notice_period_days || '30', 'term.notice_period_days', '30', lang),

      '{{utilities_list}}': activeUtilities,
      '{{keys_apartment}}': this.createPlaceholder(data.rules?.keys_apartment, 'rules.keys_apartment', '2', lang),
      '{{keys_building}}': this.createPlaceholder(data.rules?.keys_building, 'rules.keys_building', '2', lang),
      '{{quiet_hours}}': this.createPlaceholder(data.rules?.quiet_hours, 'rules.quiet_hours', '23:00 — 08:00', lang),

      '{{included_annexes_summary}}': includedAnnexes,

      '{{clause_5_1_text}}': data.rules?.pets_allowed ? allowedText : prohibitedText,
      '{{clause_5_2_text}}': data.rules?.smoking_allowed ? smokingAllowedText : prohibitedText,
      '{{clause_5_3_text}}': data.rules?.sublease_allowed ? allowedText : prohibitedText,
      '{{clause_12_6_cost_bearer}}': regCostText,

      // Commercial Lease placeholders
      '{{commercial.cadastral_purpose}}': this.createPlaceholder(comm.cadastral_purpose || tr('არასაცხოვრებელი / კომერციული', 'Non-residential / Commercial', 'Нежилое / коммерческое'), 'commercial.cadastral_purpose', tr('დანიშნულება', 'Purpose', 'Назначение'), lang),
      '{{commercial_additional_area_clause}}': commAdditionalAreaClause,
      '{{commercial.common_areas}}': this.createPlaceholder(comm.common_areas || tr('შესასვლელი ჰოლი, ლიფტები, სადარბაზო', 'Lobby, elevators, common hallway', 'Вестибюль, лифты, подъезд'), 'commercial.common_areas', tr('საერთო სივრცეები', 'Common Areas', 'Места общего пользования'), lang),
      '{{commercial.business_purpose}}': this.createPlaceholder(comm.business_purpose || tr('საოფისე და საკონსულტაციო საქმიანობა', 'Office and consulting activities', 'Офисная и консультационная деятельность'), 'commercial.business_purpose', tr('საქმიანობის მიზანი', 'Business Purpose', 'Цель использования'), lang),
      '{{commercial.operating_hours}}': this.createPlaceholder(comm.operating_hours || '08:00 — 22:00', 'commercial.operating_hours', tr('სამუშაო საათები', 'Operating Hours', 'Часы работы'), lang),
      '{{commercial.tax_condition}}': this.createPlaceholder(commTaxResolved, 'commercial.tax_condition', tr('დღგ-ს სტატუსი', 'VAT Status', 'Статус НДС'), lang),
      '{{commercial_currency_exchange_clause}}': currencyExchangeClause,
      '{{commercial_last_month_clause}}': commLastMonthClause,
      '{{commercial.fitout_days}}': this.createPlaceholder(comm.fitout_days || '14', 'commercial.fitout_days', '14', lang),
      '{{commercial.fitout_rent_condition}}': this.createPlaceholder(commFitoutRentResolved, 'commercial.fitout_rent_condition', tr('არ ირიცხება', 'Not charged', 'Не начисляется'), lang),
      '{{commercial.indexation_period}}': this.createPlaceholder(comm.indexation_period || '12', 'commercial.indexation_period', '12', lang),
      '{{commercial.indexation_method}}': this.createPlaceholder(commIndexResolved, 'commercial.indexation_method', tr('მეთოდი', 'Method', 'Метод'), lang),
      '{{commercial.shortage_days}}': this.createPlaceholder(comm.shortage_days || '5', 'commercial.shortage_days', '5', lang),
      '{{commercial.deposit_return_days}}': this.createPlaceholder(comm.deposit_return_days || '7', 'commercial.deposit_return_days', '7', lang),
      '{{commercial.cam_rule}}': this.createPlaceholder(comm.cam_rule || tr('ფართის საერთო ფართობის პროპორციულად', 'Proportional to leased area', 'Пропорционально арендуемой площади'), 'commercial.cam_rule', tr('წესი', 'Rule', 'Правило'), lang),
      '{{commercial.cam_payer}}': this.createPlaceholder(commCamPayerResolved, 'commercial.cam_payer', tr('გადამხდელი', 'Payer', 'Плательщик'), lang),
      '{{commercial.reimburse_days}}': this.createPlaceholder(comm.reimburse_days || '5', 'commercial.reimburse_days', '5', lang),
      '{{commercial.guarantor_name}}': this.createPlaceholder(comm.guarantor_name || '', 'commercial.guarantor_name', tr('თავდები', 'Guarantor', 'Поручитель'), lang),
      '{{commercial.guarantor_id}}': this.createPlaceholder(comm.guarantor_id || '', 'commercial.guarantor_id', tr('პ/ნ ან ს/კ', 'ID / Tax Code', 'Личный № / ИНН'), lang),
      '{{commercial.return_condition}}': this.createPlaceholder(comm.return_condition || tr('მიღებისას არსებული მდგომარეობით, ბუნებრივი ცვეთის გათვალისწინებით', 'In original condition at handover, normal wear and tear excepted', 'В состоянии на момент передачи, с учетом нормального износа'), 'commercial.return_condition', tr('მდგომარეობა', 'Condition', 'Состояние'), lang),
      '{{commercial.liability_insurance_amount}}': this.createPlaceholder(comm.liability_insurance_amount || '50 000', 'commercial.liability_insurance_amount', '50 000', lang),
      '{{commercial.insurance_proof_days}}': this.createPlaceholder(comm.insurance_proof_days || '10', 'commercial.insurance_proof_days', '10', lang),
      '{{commercial_auto_renewal_clause}}': commAutoRenewalClause,
      '{{commercial.early_exit_notice}}': this.createPlaceholder(comm.early_exit_notice || '60', 'commercial.early_exit_notice', '60', lang),
      '{{commercial.early_exit_penalty}}': this.createPlaceholder(comm.early_exit_penalty || tr('1 თვის ქირის ოდენობით', '1 month rent equivalent', 'в размере 1-месячной арендной платы'), 'commercial.early_exit_penalty', tr('პირგასამტეხლო', 'Penalty', 'Неустойка'), lang),
      '{{commercial.nonpayment_days}}': this.createPlaceholder(comm.nonpayment_days || '10', 'commercial.nonpayment_days', '10', lang),
      '{{commercial.cure_days}}': this.createPlaceholder(comm.cure_days || '7', 'commercial.cure_days', '7', lang),
      '{{commercial.vacate_days}}': this.createPlaceholder(comm.vacate_days || '10', 'commercial.vacate_days', '10', lang),
      '{{commercial_included_annex_3_mention}}': comm.guarantor_enabled ? tr(', დანართი №3 (თავდებობა)', ', Annex No. 3 (Guarantee)', ', Приложение №3 (Поручительство)') : '',

      // Vehicle Placeholders
      '{{make}}': this.createPlaceholder(veh.make, 'vehicle.make', tr('მარკა', 'Make', 'Марка'), lang),
      '{{model}}': this.createPlaceholder(veh.model, 'vehicle.model', tr('მოდელი', 'Model', 'Модель'), lang),
      '{{year}}': this.createPlaceholder(veh.year, 'vehicle.year', tr('წელი', 'Year', 'Год'), lang),
      '{{vin}}': this.createPlaceholder(veh.vin, 'vehicle.vin', tr('VIN კოდი', 'VIN Code', 'VIN-код'), lang),
      '{{engine_no}}': this.createPlaceholder(veh.engine_no || tr('არ არის მითითებული', 'Not specified', 'Не указан'), 'vehicle.engine_no', tr('ძრავის №', 'Engine No.', '№ двигателя'), lang),
      '{{body_type}}': this.createPlaceholder(veh.body_type, 'vehicle.body_type', tr('ძარის ტიპი', 'Body Type', 'Тип кузова'), lang),
      '{{color}}': this.createPlaceholder(veh.color, 'vehicle.color', tr('ფერი', 'Color', 'Цвет'), lang),
      '{{fuel}}': this.createPlaceholder(veh.fuel, 'vehicle.fuel', tr('საწვავი', 'Fuel', 'Топливо'), lang),
      '{{engine_volume}}': this.createPlaceholder(veh.engine_volume, 'vehicle.engine_volume', tr('მოცულობა', 'Displacement', 'Объем'), lang),
      '{{power}}': this.createPlaceholder(veh.power, 'vehicle.power', tr('სიმძლავრე', 'Power', 'Мощность'), lang),
      '{{category}}': this.createPlaceholder(veh.category || 'M1', 'vehicle.category', tr('კატეგორია', 'Category', 'Категория'), lang),
      '{{seats}}': this.createPlaceholder(veh.seats || '5', 'vehicle.seats', tr('ადგილები', 'Seats', 'Места'), lang),
      '{{mileage}}': this.createPlaceholder(veh.mileage, 'vehicle.mileage', tr('გარბენი', 'Mileage', 'Пробег'), lang),
      '{{plate_number}}': this.createPlaceholder(veh.plate_number, 'vehicle.plate_number', tr('სახ. ნომერი', 'License Plate', 'Гос. номер'), lang),
      '{{reg_cert}}': this.createPlaceholder(veh.reg_cert, 'vehicle.reg_cert', tr('რეგ. მოწმობის №', 'Reg. Cert. No.', 'Свид. о рег. №'), lang),
      '{{origin}}': this.createPlaceholder(veh.origin || tr('აშშ', 'USA', 'США'), 'vehicle.origin', tr('წარმოშობა', 'Origin', 'Происхождение'), lang),
      '{{customs_status}}': this.createPlaceholder(veh.customs_status || tr('განბაჟებული', 'Customs cleared', 'Растаможен'), 'vehicle.customs_status', tr('სტატუსი', 'Customs Status', 'Таможенный статус'), lang),
      '{{price}}': this.createPlaceholder(veh.price, 'vehicle.price', tr('ფასი', 'Price', 'Цена'), lang),
      '{{price_words}}': this.createPlaceholder(veh.price ? numberToWords(veh.price, lang, vCurr) : '', 'vehicle.price', '', lang),
      '{{tax_condition}}': this.createPlaceholder(vehTaxResolved, 'vehicle.tax_condition', tr('საგადასახადო სტატუსი', 'Tax Status', 'Налоговый статус'), lang),
      '{{payment_method_desc}}': paymentMethodDesc,
      '{{vehicle_nbg_clause}}': vNbgClause,
      '{{advance_amount}}': this.createPlaceholder(veh.advance_amount, 'vehicle.advance_amount', tr('ავანსი', 'Advance', 'Аванс'), lang),
      '{{remainder_amount}}': this.createPlaceholder(veh.remainder_amount, 'vehicle.remainder_amount', tr('დარჩენილი თანხა', 'Remaining Balance', 'Остаток суммы'), lang),
      '{{remainder_date}}': this.createPlaceholder(veh.remainder_date ? formatDate(veh.remainder_date, lang) : '', 'vehicle.remainder_date', dateLabel, lang),
      '{{installment_grace_days}}': this.createPlaceholder(veh.installment_grace_days || '5', 'vehicle.installment_grace_days', '5', lang),
      '{{condition_type_text}}': conditionTypeText,
      '{{warranty_days}}': this.createPlaceholder(veh.warranty_days || '30', 'vehicle.warranty_days', '30', lang),
      '{{warranty_km}}': this.createPlaceholder(veh.warranty_km || '1000', 'vehicle.warranty_km', '1000', lang),
      '{{warranty_units}}': this.createPlaceholder(vehWarrantyResolved, 'vehicle.warranty_units', tr('აგრეგატები', 'Covered Units', 'Агрегаты'), lang),
      '{{test_drive_desc}}': testDriveDesc,
      '{{inspection_desc}}': inspectionDesc,
      '{{accident_disclosure}}': this.createPlaceholder(veh.accident_disclosure || tr('არ ყოფილა მძიმე ავარიაში', 'No severe accident history', 'В серьезных ДТП не участвовал'), 'vehicle.accident_disclosure', tr('ავარიის ისტორია', 'Accident History', 'История ДТП'), lang),
      '{{body_repair}}': this.createPlaceholder(veh.body_repair || tr('არ აღენიშნება', 'None noted', 'Не отмечено'), 'vehicle.body_repair', tr('შეღებვა/შეკეთება', 'Body Repair', 'Кузовной ремонт'), lang),
      '{{modifications}}': this.createPlaceholder(veh.modifications || tr('არ არის', 'None', 'Отсутствуют'), 'vehicle.modifications', tr('გადაკეთება/აირი', 'Modifications', 'Переоборудование'), lang),
      '{{commercial_use}}': this.createPlaceholder(veh.commercial_use || tr('პირადი მოხმარებისთვის', 'Personal use', 'Для личного использования'), 'vehicle.commercial_use', tr('ტაქსი/ქირაობა', 'Commercial Use', 'Коммерческое использование'), lang),
      '{{warning_lights}}': this.createPlaceholder(veh.warning_lights || tr('Check Engine და Airbag გამართულია, არ ანათებს', 'Check Engine & Airbag functional, no warning lights', 'Индикаторы Check Engine и Airbag исправны, не горят'), 'vehicle.warning_lights', tr('მაჩვენებლები', 'Warning Lights', 'Индикаторы'), lang),
      '{{tech_until}}': this.createPlaceholder(veh.tech_until ? formatDate(veh.tech_until, lang) : tr('გავლილია მოქმედი წესით', 'Valid per statutory schedule', 'Пройден в установленном порядке'), 'vehicle.tech_until', tr('ტექინსპექტირება', 'Tech Inspection', 'Техосмотр'), lang),
      '{{insurance_info}}': this.createPlaceholder(veh.insurance_info || tr('სტანდარტული', 'Standard', 'Стандартное'), 'vehicle.insurance_info', tr('დაზღვევა', 'Insurance', 'Страхование'), lang),
      '{{encumbrances}}': this.createPlaceholder(veh.encumbrances || tr('ყადაღისა და გირავნობის გარეშე', 'Free of liens and seizures', 'Без арестов и залогов'), 'vehicle.encumbrances', tr('უფლებრივი ნაკლი', 'Encumbrances', 'Обременения'), lang),
      '{{handover_place}}': this.createPlaceholder(veh.handover_place || tr('თბილისი', 'Tbilisi', 'Тбилиси'), 'vehicle.handover_place', tr('ადგილი', 'Location', 'Место'), lang),
      '{{handover_datetime}}': this.createPlaceholder(veh.handover_datetime || tr('ხელმოწერისთანავე', 'Upon signing', 'При подписании'), 'vehicle.handover_datetime', tr('დრო', 'Time', 'Время'), lang),
      '{{title_transfer_desc}}': titleTransferDesc,
      '{{tracker_disclosure}}': this.createPlaceholder(veh.tracker_disclosure || tr('არ აყენია / მოხსნილია', 'Not installed / Removed', 'Не установлен / снят'), 'vehicle.tracker_disclosure', 'GPS', lang),
      '{{registration_days}}': this.createPlaceholder(veh.registration_days || '3', 'vehicle.registration_days', '3', lang),
      '{{registration_fee_payer_desc}}': regFeePayerDesc,
      '{{plates_rule_desc}}': platesRuleDesc,
      '{{guarantor_name}}': this.createPlaceholder(veh.guarantor_name, 'vehicle.guarantor_name', tr('თავდები', 'Guarantor', 'Поручитель'), lang),
      '{{guarantor_id}}': this.createPlaceholder(veh.guarantor_id, 'vehicle.guarantor_id', tr('პ/ნ', 'Personal ID', 'Личный №'), lang),
      '{{vehicle_included_annex_3_mention}}': (veh.payment_model === 'installment' || veh.poa_enabled || veh.guarantor_enabled)
        ? tr(', დანართი №3 (დამატებითი შეთანხმება)', ', Annex No. 3 (Supplementary Agreement)', ', Приложение №3 (Дополнительное соглашение)')
        : '',

      // Real Estate Placeholders
      '{{re_property_type}}': this.createPlaceholder(rePropertyTypeLabel, 'real_estate.property_type', tr('ქონების ტიპი', 'Property Type', 'Тип недвижимости'), lang),
      '{{re_land_category}}': this.createPlaceholder(reLandCategoryLabel, 'real_estate.land_category', tr('კატეგორია', 'Land Category', 'Категория земли'), lang),
      '{{re_address}}': this.createPlaceholder(re.address || data.property?.address, 'real_estate.address', addrLabel, lang),
      '{{re_cadastral_code}}': this.createPlaceholder(re.cadastral_code || data.property?.cadastral_code, 'real_estate.cadastral_code', cadLabel, lang),
      '{{re_total_area}}': this.createPlaceholder(re.total_area || data.property?.area, 'real_estate.total_area', areaLabel, lang),
      '{{re_detailed_area_clause}}': reDetailedAreaClause,
      '{{re_building_no}}': this.createPlaceholder(re.building_no || '1', 'real_estate.building_no', tr('კორპუსი', 'Building', 'Корпус'), lang),
      '{{re_entrance}}': this.createPlaceholder(re.entrance || '1', 'real_estate.entrance', tr('სადარბაზო', 'Entrance', 'Подъезд'), lang),
      '{{re_floor}}': this.createPlaceholder(re.floor || data.property?.floor || '1', 'real_estate.floor', floorLabel, lang),
      '{{re_total_floors}}': this.createPlaceholder(re.total_floors || '10', 'real_estate.total_floors', tr('სართულიანობა', 'Total Floors', 'Этажность'), lang),
      '{{re_unit_no}}': this.createPlaceholder(re.unit_no || '1', 'real_estate.unit_no', tr('ბინა №', 'Unit No.', 'Кв. №'), lang),
      '{{re_rooms}}': this.createPlaceholder(re.rooms || data.property?.rooms || '2', 'real_estate.rooms', roomsLabel, lang),
      '{{re_bedrooms}}': this.createPlaceholder(re.bedrooms || '1', 'real_estate.bedrooms', tr('საძინებელი', 'Bedrooms', 'Спальни'), lang),
      '{{re_condition_status}}': this.createPlaceholder(reConditionStatusLabel, 'real_estate.condition_status', tr('სარემონტო მდგომარეობა', 'Condition', 'Состояние'), lang),
      '{{re_parking_storage_desc}}': this.createPlaceholder(reParkingStorageValue, 'real_estate.parking_details', tr('პარკინგი/სათავსო', 'Parking / Storage', 'Паркинг / кладовая'), lang),
      '{{re_ownership_basis}}': this.createPlaceholder(re.ownership_basis, 'real_estate.ownership_basis', tr('საკუთრების საფუძველი', 'Title Basis', 'Основание права'), lang),
      '{{re_extract_number}}': this.createPlaceholder(re.extract_number, 'real_estate.extract_number', tr('ამონაწერის №', 'Extract No.', '№ выписки'), lang),
      '{{re_extract_date}}': this.createPlaceholder(re.extract_date ? formatDate(re.extract_date, lang) : formatDate(data.meta?.agreement_date, lang), 'real_estate.extract_date', tr('ამონაწერის თარიღი', 'Extract Date', 'Дата выписки'), lang),
      '{{re_co_sellers_info}}': this.createPlaceholder(reCoSellersVal, 'real_estate.co_sellers_info', tr('თანაგამყიდველები', 'Co-Sellers', 'Сопродавцы'), lang),
      '{{re_co_buyers_info}}': this.createPlaceholder(reCoBuyersVal, 'real_estate.co_buyers_info', tr('თანამყიდველები', 'Co-Buyers', 'Сопокупатели'), lang),
      '{{re_buyer_share_type}}': this.createPlaceholder(re.buyer_share_type || tr('თანაბარ წილად (1/2 - 1/2) საერთო წილობრივ საკუთრებაში', 'Equal shares (50% / 50%) in common ownership', 'Равные доли (1/2 - 1/2) в общей долевой собственности'), 'real_estate.buyer_share_type', tr('წილობრივი განაწილება', 'Share Allocation', 'Распределение долей'), lang),
      '{{re_developer_company}}': this.createPlaceholder(re.developer_company || re.developer_name || tr('დეველოპერული კომპანია', 'Developer Company', 'Девелоперская компания'), 'real_estate.developer_company', tr('დეველოპერი', 'Developer', 'Застройщик'), lang),
      '{{re_construction_completion_date}}': this.createPlaceholder(re.construction_completion_date ? formatDate(re.construction_completion_date, lang) : (re.construction_end_date ? formatDate(re.construction_end_date, lang) : ''), 'real_estate.construction_completion_date', tr('მშენებლობის დასრულების თარიღი', 'Completion Date', 'Срок завершения'), lang),
      '{{re_commissioning_deadline}}': this.createPlaceholder(re.commissioning_deadline ? formatDate(re.commissioning_deadline, lang) : '', 'real_estate.commissioning_deadline', tr('ექსპლუატაციის ვადა', 'Commissioning Date', 'Срок ввода'), lang),

      '{{re_price}}': this.createPlaceholder(re.price, 'real_estate.price', tr('ნასყიდობის ფასი', 'Purchase Price', 'Цена покупки'), lang),
      '{{re_currency}}': (reCurr === 'GEL' ? tr('ლარი', 'GEL', 'лари') : (reCurr === 'EUR' ? tr('ევრო', 'EUR', 'евро') : tr('აშშ დოლარი', 'USD', 'долларов США'))),
      '{{re_price_words}}': this.createPlaceholder(re.price ? numberToWords(re.price, lang, reCurr) : '', 'real_estate.price', '', lang),
      '{{re_price_per_sqm}}': this.createPlaceholder(re.price_per_sqm || computedPricePerSqm, 'real_estate.price_per_sqm', tr('კვ.მ ფასი', 'Price per sq.m', 'Цена за кв.м'), lang),
      '{{re_tax_condition}}': this.createPlaceholder(reTaxCondition, 'real_estate.tax_condition', tr('საგადასახადო პირობა', 'Tax Condition', 'Налоговый статус'), lang),
      '{{re_vat_warranty_clause}}': reVatWarrantyClause,
      '{{re_nbg_clause}}': reNbgClause,
      '{{re_payment_method}}': this.createPlaceholder(rePaymentMethod, 'real_estate.payment_method', tr('ანგარიშსწორების ფორმა', 'Payment Method', 'Форма оплаты'), lang),

      '{{re_advance_type}}': this.createPlaceholder(re.advance_type || (re.advance_is_earnest_money === false ? tr('უბრალო ავანსი', 'Simple Advance', 'Простой аванс') : tr('ბეს (საქართველოს სამოქალაქო კოდექსის 421–423-ე მუხლები)', 'Earnest Money (CCG Arts. 421–423)', 'Задаток (ст. 421–423 ГК Грузии)')), 'real_estate.advance_type', tr('ავანსის/ბეს ტიპი', 'Advance Type', 'Тип аванса/задатка'), lang),
      '{{re_advance_amount}}': this.createPlaceholder(reAdvAmount, 'real_estate.advance_amount', tr('ბე / ავანსი', 'Earnest / Advance', 'Задаток / Аванс'), lang),
      '{{re_advance_amount_words}}': this.createPlaceholder(reAdvAmount ? numberToWords(reAdvAmount, lang, reCurr) : '', 'real_estate.advance_amount', '', lang),

      '{{re_remainder_amount}}': this.createPlaceholder(re.remainder_amount, 'real_estate.remainder_amount', tr('დარჩენილი თანხა', 'Remaining Balance', 'Остаток суммы'), lang),
      '{{re_remainder_date}}': this.createPlaceholder(re.remainder_date ? formatDate(re.remainder_date, lang) : (re.remainder_payment_date ? formatDate(re.remainder_payment_date, lang) : (re.possession_transfer_date ? formatDate(re.possession_transfer_date, lang) : '')), 'real_estate.remainder_date', tr('ნაშთის გადახდის ვადა', 'Balance Due Date', 'Срок оплаты остатка'), lang),

      '{{re_mortgage_bank}}': this.createPlaceholder(re.mortgage_bank_name || re.mortgage_bank, 'real_estate.mortgage_bank_name', tr('იპოთეკარი ბანკი', 'Mortgage Bank', 'Банк-ипотекодержатель'), lang),
      '{{re_mortgage_bank_name}}': this.createPlaceholder(re.mortgage_bank_name || re.mortgage_bank, 'real_estate.mortgage_bank_name', bankLabel, lang),
      '{{re_mortgage_own_funds}}': this.createPlaceholder(re.mortgage_own_funds || re.own_equity_amount || re.advance_amount || '0', 'real_estate.mortgage_own_funds', tr('თანამონაწილეობა', 'Own Funds', 'Собственные средства'), lang),
      '{{re_mortgage_loan_amount}}': this.createPlaceholder(re.mortgage_loan_amount || re.mortgage_amount || '0', 'real_estate.mortgage_loan_amount', tr('სესხის თანხა', 'Loan Amount', 'Сумма кредита'), lang),
      '{{re_mortgage_disbursement_days}}': this.createPlaceholder(re.mortgage_disbursement_days || re.mortgage_approval_deadline_days || '5', 'real_estate.mortgage_disbursement_days', tr('სამუშაო დღე', 'Business Days', 'Рабочих дней'), lang),

      '{{re_installment_down_payment}}': this.createPlaceholder(re.installment_down_payment || '0', 'real_estate.installment_down_payment', tr('პირველადი შენატანი', 'Down Payment', 'Первоначальный взнос'), lang),
      '{{re_installment_security_type}}': this.createPlaceholder(re.installment_security_type || tr('სამომავლო საკუთრების უფლების წინასწარი რეგისტრაცია საჯარო რეესტრში', 'Preliminary registration of future ownership in NAPR', 'Предварительная регистрация будущего права собственности в Реестре'), 'real_estate.installment_security_type', tr('უზრუნველყოფის ფორმა', 'Security Type', 'Форма обеспечения'), lang),

      '{{re_spousal_consent_status}}': reSpousalConsent,
      '{{re_encumbrances_note}}': this.createPlaceholder(re.encumbrances_note || tr('უძრავი ქონება თავისუფალია ნებისმიერი იპოთეკის, ყადაღის, საგადასახადო გირავნობის, იჯარის, ქირავნობის, თხოვების, უზუფრუქტის, აღნაგობის, სერვიტუტის, მესამე პირთა ფაქტობრივი ფლობისა და სხვა სანივთო ან ვალდებულებითი უფლებრივი ტვირთისგან.', 'The Property is free of any mortgage, seizure, tax lien, lease, usufruct, servitude, or third-party possessory/contractual claims.', 'Имущество свободно от ипотеки, ареста, налогового залога, аренды, сервитута, прав пользования и любых иных вещных или обязательственных обременений.'), 'real_estate.encumbrances_note', tr('უფლებრივი ნაკლი', 'Encumbrances', 'Обременения'), lang),
      '{{re_existing_mortgage_bank}}': this.createPlaceholder(re.existing_mortgage_bank || tr('კრედიტორი ბანკი', 'Creditor Bank', 'Банк-кредитор'), 'real_estate.existing_mortgage_bank', bankLabel, lang),
      '{{re_existing_mortgage_payoff_amount}}': this.createPlaceholder(re.existing_mortgage_payoff_amount || re.existing_mortgage_amount || '0', 'real_estate.existing_mortgage_payoff_amount', tr('დაფარვის თანხა', 'Payoff Amount', 'Сумма погашения'), lang),
      '{{re_existing_mortgage_release_days}}': this.createPlaceholder(re.existing_mortgage_release_days || re.existing_mortgage_days || '5', 'real_estate.existing_mortgage_release_days', tr('მოხსნის ვადა (დღე)', 'Release Days', 'Срок снятия (дней)'), lang),

      '{{re_arrears_guarantee_date}}': this.createPlaceholder(re.arrears_guarantee_date ? formatDate(re.arrears_guarantee_date, lang) : (re.possession_transfer_date ? formatDate(re.possession_transfer_date, lang) : formatDate(data.meta?.agreement_date, lang)), 'real_estate.arrears_guarantee_date', tr('დავალიანების გარანტიის თარიღი', 'Arrears Cutoff Date', 'Дата закрытия долгов'), lang),
      '{{re_tenant_vacate_terms}}': this.createPlaceholder(re.tenant_vacate_terms || ((re.tenant_vacate_date || re.tenants_vacate_date) ? tr(`დამქირავებელი ქონებას გაათავისუფლებს არაუგვიანეს ${formatDate(re.tenant_vacate_date || re.tenants_vacate_date, lang)}`, `Tenant shall vacate no later than ${formatDate(re.tenant_vacate_date || re.tenants_vacate_date, lang)}`, `Арендатор освободит объект не позднее ${formatDate(re.tenant_vacate_date || re.tenants_vacate_date, lang)}`) : tr('დამქირავებელი ათავისუფლებს ფართს ფლობის გადაცემის თარიღამდე', 'Tenant shall vacate prior to handover date', 'Арендатор освобождает помещение до даты передачи')), 'real_estate.tenant_vacate_terms', tr('მოიჯარის გათავისუფლების პირობა', 'Tenant Vacate Terms', 'Условие выселения арендатора'), lang),

      '{{re_possession_transfer_date}}': this.createPlaceholder(re.possession_transfer_date ? formatDate(re.possession_transfer_date, lang) : '', 'real_estate.possession_transfer_date', tr('ჩაბარების თარიღი', 'Handover Date', 'Дата передачи'), lang),
      '{{re_vacate_deadline_days}}': this.createPlaceholder(re.vacate_deadline_days || '3', 'real_estate.vacate_deadline_days', '3', lang),
      '{{re_keys_main_count}}': this.createPlaceholder(re.keys_main_count || re.keys_count || '2', 'real_estate.keys_main_count', tr('ბინის გასაღებები', 'Main Keys', 'Ключи от квартиры'), lang),
      '{{re_keys_entrance_count}}': this.createPlaceholder(re.keys_entrance_count || '2', 'real_estate.keys_entrance_count', tr('სადარბაზოს ჩიპები', 'Entrance Fobs', 'Чипы от подъезда'), lang),
      '{{re_keys_parking_count}}': this.createPlaceholder((re.has_parking || re.parking_included) ? (re.keys_parking_count || '2') : tr('0 (პარკინგი არ შედის)', '0 (no parking)', '0 (без парковки)'), 'real_estate.keys_parking_count', tr('პარკინგის პულტი', 'Parking Remote', 'Пульт от паркинга'), lang),
      '{{re_vacate_penalty_per_day}}': this.createPlaceholder(re.vacate_penalty_per_day || '100', 'real_estate.vacate_penalty_per_day', tr('პირგასამტეხლო (₾)', 'Daily Penalty (GEL)', 'Неустойка (GEL)'), lang),
      '{{re_penalty_per_day_percent}}': this.createPlaceholder(re.penalty_per_day_percent || '0.1%', 'real_estate.penalty_per_day_percent', '0.1%', lang),

      '{{re_registration_days}}': this.createPlaceholder(re.registration_days || '10', 'real_estate.registration_days', tr('რეგისტრაციის ვადა (დღე)', 'Registration Days', 'Срок регистрации (дней)'), lang),
      '{{re_registration_place}}': this.createPlaceholder(re.registration_place || tr('თბილისის იუსტიციის სახლში (საჯარო რეესტრის ეროვნული სააგენტო)', 'Tbilisi Public Service Hall (NAPR)', 'Тбилисский Дом Юстиции (Реестр)'), 'real_estate.registration_place', tr('რეგისტრაციის ადგილი', 'Registration Venue', 'Место регистрации'), lang),
      '{{re_registration_service_tier}}': this.createPlaceholder(re.registration_service_tier || reRegTermType, 'real_estate.registration_service_tier', tr('სერვისის ტარიფი', 'Service Tier', 'Тариф регистрации'), lang),
      '{{re_registration_fee_payer}}': reRegFeePayer,
      '{{re_city}}': this.createPlaceholder(data.meta?.city || re.city || tr('თბილისი', 'Tbilisi', 'Тбилиси'), 'meta.city', cityLabel, lang),
      '{{re_included_annexes_summary}}': reIncludedAnnexes
    };
  }

  processTextWithVars(text, vars, clauseRefMap = null) {
    if (!text) return '';
    return text.replace(/\{\{([^}]+)\}\}/g, (match, inner) => {
      if (inner.startsWith('ref:')) {
        const refId = inner.slice(4);
        return (clauseRefMap && Object.hasOwn(clauseRefMap, refId)) ? clauseRefMap[refId] : refId;
      }
      return Object.hasOwn(vars, match) ? vars[match] : match;
    });
  }

  renderPartiesPreamble(data, lang, vars) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const lName = this.createPlaceholder(data.landlord?.name, 'landlord.name', dict['field.full_name'], lang);
    const lId = this.createPlaceholder(data.landlord?.id, 'landlord.id', dict['field.personal_id'], lang);
    const lAddr = this.createPlaceholder(data.landlord?.address, 'landlord.address', dict['field.legal_address'], lang);
    const lPhone = this.createPlaceholder(data.landlord?.phone, 'landlord.phone', dict['field.phone'], lang);
    const lEmail = this.createPlaceholder(data.landlord?.email, 'landlord.email', dict['field.email'], lang);

    const idLabel = lang === 'en' ? 'Personal/Passport ID' : (lang === 'ru' ? 'Личный/Паспорт №' : 'პირადი/პასპორტის №');
    const addrLabel = lang === 'en' ? 'Address' : (lang === 'ru' ? 'Адрес' : 'მისამართი');
    const phoneLabel = lang === 'en' ? 'Phone' : (lang === 'ru' ? 'Тел' : 'ტელ');
    const emailLabel = lang === 'en' ? 'Email' : (lang === 'ru' ? 'Email' : 'ელფოსტა');

    const tenantSummaries = (data.tenants || []).map((t, i) => {
      const tName = this.createPlaceholder(t?.name, `tenants.${i}.name`, dict['field.full_name'], lang);
      const tId = this.createPlaceholder(t?.id, `tenants.${i}.id`, dict['field.personal_id'], lang);
      const tAddr = this.createPlaceholder(t?.address, `tenants.${i}.address`, dict['field.legal_address'], lang);
      const tPhone = this.createPlaceholder(t?.phone, `tenants.${i}.phone`, dict['field.phone'], lang);
      const tEmail = this.createPlaceholder(t?.email, `tenants.${i}.email`, dict['field.email'], lang);
      return `<strong>${tName}</strong> (${idLabel}: ${tId}, ${addrLabel}: ${tAddr}, ${phoneLabel}: ${tPhone}, ${emailLabel}: ${tEmail})`;
    }).join('; ');

    const hasMultipleTenants = (data.tenants || []).length > 1;
    const tenantJointKa = hasMultipleTenants ? ', ცალ-ცალკე და ერთობლივად,' : '';

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">On the one part, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), hereinafter referred to as the <strong>"Landlord"</strong>,</p>
          <p class="clause-p">and on the other part, ${tenantSummaries}, hereinafter referred to as the <strong>"Tenant"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">jointly referred to as the <strong>"Parties"</strong>, pursuant to the Civil Code of Georgia, hereby enter into this Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">С одной стороны, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), именуемый в дальнейшем <strong>«Арендодатель»</strong>,</p>
          <p class="clause-p">и с другой стороны, ${tenantSummaries}, именуемый в дальнейшем <strong>«Арендатор»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">совместно именуемые <strong>«Стороны»</strong>, в соответствии с Гражданским кодексом Грузии заключили настоящий Договор о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">ერთი მხრივ, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), შემდგომში <strong>„გამქირავებელი“</strong>,</p>
          <p class="clause-p">და მეორე მხრივ, ${tenantSummaries}, შემდგომში${tenantJointKa} <strong>„დამქირავებელი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, საქართველოს სამოქალაქო კოდექსის შესაბამისად ვდებთ წინამდებარე ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderCommercialPartiesPreamble(data, lang, vars) {
    const comm = data.commercial || {};
    const landlord = data.landlord || {};
    const tenant0 = (data.tenants && data.tenants[0]) || data.tenant || {};
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const lessorName = this.createPlaceholder(comm.lessor_legal_form || comm.lessor_rep_name || landlord.name, 'commercial.lessor_legal_form', tr('მეიჯარის დასახელება', 'Lessor Name', 'Наименование арендодателя'), lang);
    const lessorId = this.createPlaceholder(comm.lessor_id || landlord.id, 'commercial.lessor_id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const lessorAddr = this.createPlaceholder(comm.lessor_address || landlord.address, 'commercial.lessor_address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const lessorPhone = this.createPlaceholder(comm.lessor_phone || landlord.phone, 'commercial.lessor_phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const lessorEmail = this.createPlaceholder(comm.lessor_email || landlord.email, 'commercial.lessor_email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const lessorVat = Boolean(comm.lessor_vat_id && String(comm.lessor_vat_id).trim()) ? (lang === 'en' ? `, VAT No.: ${this.createPlaceholder(comm.lessor_vat_id, 'commercial.lessor_vat_id', 'VAT No', lang)}` : (lang === 'ru' ? `, № плательщика НДС: ${this.createPlaceholder(comm.lessor_vat_id, 'commercial.lessor_vat_id', 'НДС №', lang)}` : `, დღგ-ის გადამხდელის №: ${this.createPlaceholder(comm.lessor_vat_id, 'commercial.lessor_vat_id', 'დღგ №', lang)}`)) : '';
    const lessorRep = this.formatRepresentativeClause(
      comm.lessor_rep_title,
      comm.lessor_rep_name,
      null,
      { title: 'commercial.lessor_rep_title', name: 'commercial.lessor_rep_name' },
      { ka: 'დირექტორი', en: 'Director', ru: 'Директор' },
      lang
    );

    const lesseeName = this.createPlaceholder(comm.lessee_legal_form || comm.lessee_rep_name || tenant0.name, 'commercial.lessee_legal_form', tr('მოიჯარის დასახელება', 'Lessee Name', 'Наименование арендатора'), lang);
    const lesseeId = this.createPlaceholder(comm.lessee_id || tenant0.id, 'commercial.lessee_id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const lesseeAddr = this.createPlaceholder(comm.lessee_address || tenant0.address, 'commercial.lessee_address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const lesseePhone = this.createPlaceholder(comm.lessee_phone || tenant0.phone, 'commercial.lessee_phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const lesseeEmail = this.createPlaceholder(comm.lessee_email || tenant0.email, 'commercial.lessee_email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const lesseeVat = Boolean(comm.lessee_vat_id && String(comm.lessee_vat_id).trim()) ? (lang === 'en' ? `, VAT No.: ${this.createPlaceholder(comm.lessee_vat_id, 'commercial.lessee_vat_id', 'VAT No', lang)}` : (lang === 'ru' ? `, № плательщика НДС: ${this.createPlaceholder(comm.lessee_vat_id, 'commercial.lessee_vat_id', 'НДС №', lang)}` : `, დღგ-ის გადამხდელის №: ${this.createPlaceholder(comm.lessee_vat_id, 'commercial.lessee_vat_id', 'დღგ №', lang)}`)) : '';
    const lesseeRep = this.formatRepresentativeClause(
      comm.lessee_rep_title,
      comm.lessee_rep_name,
      null,
      { title: 'commercial.lessee_rep_title', name: 'commercial.lessee_rep_name' },
      { ka: 'დირექტორი', en: 'Director', ru: 'Директор' },
      lang
    );

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">Pursuant to the Civil Code of Georgia, on the one part,</p>
          <p class="clause-p"><strong>${lessorName}</strong> (Tax ID / PIN: ${lessorId}, Legal Address: ${lessorAddr}, Phone: ${lessorPhone}, Email: ${lessorEmail}${lessorVat})${lessorRep}, hereinafter referred to as the <strong>"Lessor"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">and on the other part,</p>
          <p class="clause-p"><strong>${lesseeName}</strong> (Tax ID / PIN: ${lesseeId}, Legal Address: ${lesseeAddr}, Phone: ${lesseePhone}, Email: ${lesseeEmail}${lesseeVat})${lesseeRep}, hereinafter referred to as the <strong>"Lessee"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">jointly referred to as the <strong>"Parties"</strong>, hereby enter into this Commercial Lease Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии с Гражданским кодексом Грузии, с одной стороны,</p>
          <p class="clause-p"><strong>${lessorName}</strong> (Идент./Личный №: ${lessorId}, Юридический адрес: ${lessorAddr}, Тел: ${lessorPhone}, Email: ${lessorEmail}${lessorVat})${lessorRep}, именуемый в дальнейшем <strong>«Арендодатель»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">и с другой стороны,</p>
          <p class="clause-p"><strong>${lesseeName}</strong> (Идент./Личный №: ${lesseeId}, Юридический адрес: ${lesseeAddr}, Тел: ${lesseePhone}, Email: ${lesseeEmail}${lesseeVat})${lesseeRep}, именуемый в дальнейшем <strong>«Арендатор»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">совместно именуемые <strong>«Стороны»</strong>, заключили настоящий Договор коммерческой аренды о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს სამოქალაქო კოდექსის შესაბამისად, ერთი მხრივ,</p>
          <p class="clause-p"><strong>${lessorName}</strong> (პ/ნ ან ს/კ: ${lessorId}, იურიდიული/რეგისტრაციის მისამართი: ${lessorAddr}, ტელ: ${lessorPhone}, ელფოსტა: ${lessorEmail}${lessorVat})${lessorRep}, შემდგომში <strong>„მეიჯარე“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">და მეორე მხრივ,</p>
          <p class="clause-p"><strong>${lesseeName}</strong> (პ/ნ ან ს/კ: ${lesseeId}, იურიდიული/რეგისტრაციის მისამართი: ${lesseeAddr}, ტელ: ${lesseePhone}, ელფოსტა: ${lesseeEmail}${lesseeVat})${lesseeRep}, შემდგომში <strong>„მოიჯარე“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderRealEstatePartiesPreamble(data, lang, vars) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const re = data.real_estate || {};
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const sName = this.createPlaceholder(s.name, 'seller.name', tr('გამყიდველის სახელი/დასახელება', 'Seller Name', 'ФИО/Наименование продавца'), lang);
    const sLegalFormText = this.formatLegalFormLabel(s.legal_form, lang);
    const sLegalFormPart = sLegalFormText ? `<span class="doc-val">${sLegalFormText}</span>, ` : '';
    const sId = this.createPlaceholder(s.id, 'seller.id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const sAddr = this.createPlaceholder(s.address, 'seller.address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const sPhone = this.createPlaceholder(s.phone, 'seller.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const sEmail = this.createPlaceholder(s.email, 'seller.email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const sRep = this.formatRepresentativeClause(
      s.rep_title,
      s.rep_name,
      s.rep_basis,
      { title: 'seller.rep_title', name: 'seller.rep_name', basis: 'seller.rep_basis' },
      { ka: 'წარმომადგენელი', en: 'Representative', ru: 'Представитель' },
      lang
    );
    const sCoText = re.co_sellers_summary || re.co_sellers_info;
    const sCo = ((re.has_co_sellers || re.multiple_sellers) && sCoText)
      ? (lang === 'en'
          ? ` together with co-owners: ${this.createPlaceholder(sCoText, 'real_estate.co_sellers_info', 'Co-sellers', lang)}`
          : (lang === 'ru'
              ? ` совместно с совладельцами: ${this.createPlaceholder(sCoText, 'real_estate.co_sellers_info', 'Совладельцы', lang)}`
              : ` თანამესაკუთრეებთან ერთად: ${this.createPlaceholder(sCoText, 'real_estate.co_sellers_info', 'თანამესაკუთრეები', lang)}`))
      : '';

    const bName = this.createPlaceholder(b.name, 'buyer.name', tr('მყიდველის სახელი/დასახელება', 'Buyer Name', 'ФИО/Наименование покупателя'), lang);
    const bLegalFormText = this.formatLegalFormLabel(b.legal_form, lang);
    const bLegalFormPart = bLegalFormText ? `<span class="doc-val">${bLegalFormText}</span>, ` : '';
    const bId = this.createPlaceholder(b.id, 'buyer.id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const bAddr = this.createPlaceholder(b.address, 'buyer.address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const bPhone = this.createPlaceholder(b.phone, 'buyer.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const bEmail = this.createPlaceholder(b.email, 'buyer.email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const bRep = this.formatRepresentativeClause(
      b.rep_title,
      b.rep_name,
      b.rep_basis,
      { title: 'buyer.rep_title', name: 'buyer.rep_name', basis: 'buyer.rep_basis' },
      { ka: 'წარმომადგენელი', en: 'Representative', ru: 'Представитель' },
      lang
    );
    const bCoText = re.co_buyers_summary || re.co_buyers_info;
    const bCo = ((re.has_co_buyers || re.multiple_buyers) && bCoText)
      ? (lang === 'en'
          ? ` together with co-buyers: ${this.createPlaceholder(bCoText, 'real_estate.co_buyers_info', 'Co-buyers', lang)}`
          : (lang === 'ru'
              ? ` совместно с сопокупателями: ${this.createPlaceholder(bCoText, 'real_estate.co_buyers_info', 'Сопокупатели', lang)}`
              : ` თანამყიდველებთან ერთად: ${this.createPlaceholder(bCoText, 'real_estate.co_buyers_info', 'თანამყიდველები', lang)}`))
      : '';

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">Pursuant to Articles 183, 312 and 477 of the Civil Code of Georgia, on the one part,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}Personal ID / Tax ID: ${sId}, Address: ${sAddr}, Phone: ${sPhone}, Email: ${sEmail})${sRep}${sCo}, hereinafter referred to as the <strong>"Seller"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">and on the other part,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}Personal ID / Tax ID: ${bId}, Address: ${bAddr}, Phone: ${bPhone}, Email: ${bEmail})${bRep}${bCo}, hereinafter referred to as the <strong>"Buyer"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">jointly referred to as the <strong>"Parties"</strong>, acting in person (or on the basis of due power of attorney), confirming their full legal capacity and free will, hereby enter into this Real Estate Purchase and Sale Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии со статьями 183, 312 и 477 Гражданского кодекса Грузии, с одной стороны,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}Личный № / Идент. №: ${sId}, Адрес: ${sAddr}, Тел: ${sPhone}, Email: ${sEmail})${sRep}${sCo}, именуемый в дальнейшем <strong>«Продавец»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">и с другой стороны,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}Личный № / Идент. №: ${bId}, Адрес: ${bAddr}, Тел: ${bPhone}, Email: ${bEmail})${bRep}${bCo}, именуемый в дальнейшем <strong>«Покупатель»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">совместно именуемые <strong>«Стороны»</strong>, действуя лично (или на основании надлежащей доверенности), подтверждая свою полную дееспособность и свободное волеизъявление, заключили настоящий Договор купли-продажи недвижимого имущества о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს სამოქალაქო კოდექსის 183-ე, 312-ე და 477-ე მუხლების შესაბამისად, ერთი მხრივ,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}პ/ნ ან ს/კ: ${sId}, რეგისტრაციის/ფაქტობრივი მისამართი: ${sAddr}, ტელ: ${sPhone}, ელფოსტა: ${sEmail})${sRep}${sCo}, შემდგომში <strong>„გამყიდველი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">და მეორე მხრივ,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}პ/ნ ან ს/კ: ${bId}, რეგისტრაციის/ფაქტობრივი მისამართი: ${bAddr}, ტელ: ${bPhone}, ელფოსტა: ${bEmail})${bRep}${bCo}, შემდგომში <strong>„მყიდველი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვმოქმედებთ რა პირადად (ან სათანადო რწმუნებულების საფუძველზე), ვადასტურებთ ჩვენს სრულ ქმედუნარიანობასა და ნების თავისუფალ გამოვლენას და საქართველოს კანონმდებლობის შესაბამისად ვდებთ წინამდებარე უძრავი ქონების ნასყიდობის ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderVehiclePartiesPreamble(data, lang, vars) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const sName = this.createPlaceholder(s.name, 'seller.name', tr('გამყიდველის სახელი/დასახელება', 'Seller Name', 'ФИО/Наименование продавца'), lang);
    const sLegalFormText = this.formatLegalFormLabel(s.legal_form, lang);
    const sLegalFormPart = sLegalFormText ? `<span class="doc-val">${sLegalFormText}</span>, ` : '';
    const sId = this.createPlaceholder(s.id, 'seller.id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const sAddr = this.createPlaceholder(s.address, 'seller.address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const sPhone = this.createPlaceholder(s.phone, 'seller.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const sEmail = this.createPlaceholder(s.email, 'seller.email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const sVat = Boolean(s.vat_id && String(s.vat_id).trim())
      ? (lang === 'en'
          ? `, VAT No.: ${this.createPlaceholder(s.vat_id, 'seller.vat_id', 'VAT No.', lang)}`
          : (lang === 'ru'
              ? `, № НДС: ${this.createPlaceholder(s.vat_id, 'seller.vat_id', '№ НДС', lang)}`
              : `, დღგ №: ${this.createPlaceholder(s.vat_id, 'seller.vat_id', 'დღგ №', lang)}`))
      : '';
    const sRep = this.formatRepresentativeClause(
      s.rep_title,
      s.rep_name,
      s.rep_basis,
      { title: 'seller.rep_title', name: 'seller.rep_name', basis: 'seller.rep_basis' },
      { ka: 'დირექტორი', en: 'Director', ru: 'Директор' },
      lang
    );

    const bName = this.createPlaceholder(b.name, 'buyer.name', tr('მყიდველის სახელი/დასახელება', 'Buyer Name', 'ФИО/Наименование покупателя'), lang);
    const bLegalFormText = this.formatLegalFormLabel(b.legal_form, lang);
    const bLegalFormPart = bLegalFormText ? `<span class="doc-val">${bLegalFormText}</span>, ` : '';
    const bId = this.createPlaceholder(b.id, 'buyer.id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'Личный № / ИНН'), lang);
    const bAddr = this.createPlaceholder(b.address, 'buyer.address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const bPhone = this.createPlaceholder(b.phone, 'buyer.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const bEmail = this.createPlaceholder(b.email, 'buyer.email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const bVat = Boolean(b.vat_id && String(b.vat_id).trim())
      ? (lang === 'en'
          ? `, VAT No.: ${this.createPlaceholder(b.vat_id, 'buyer.vat_id', 'VAT No.', lang)}`
          : (lang === 'ru'
              ? `, № НДС: ${this.createPlaceholder(b.vat_id, 'buyer.vat_id', '№ НДС', lang)}`
              : `, დღგ №: ${this.createPlaceholder(b.vat_id, 'buyer.vat_id', 'დღგ №', lang)}`))
      : '';
    const bRep = this.formatRepresentativeClause(
      b.rep_title,
      b.rep_name,
      b.rep_basis,
      { title: 'buyer.rep_title', name: 'buyer.rep_name', basis: 'buyer.rep_basis' },
      { ka: 'დირექტორი', en: 'Director', ru: 'Директор' },
      lang
    );

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">Pursuant to the Civil Code of Georgia, on the one part,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}Personal/ID: ${sId}, Address: ${sAddr}, Phone: ${sPhone}, Email: ${sEmail}${sVat})${sRep}, hereinafter referred to as the <strong>"Seller"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">and on the other part,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}Personal/ID: ${bId}, Address: ${bAddr}, Phone: ${bPhone}, Email: ${bEmail}${bVat})${bRep}, hereinafter referred to as the <strong>"Buyer"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">jointly referred to as the <strong>"Parties"</strong>, hereby enter into this Vehicle Purchase and Sale Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии с Гражданским кодексом Грузии, с одной стороны,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}Личный/Идент. №: ${sId}, Адрес: ${sAddr}, Тел: ${sPhone}, Email: ${sEmail}${sVat})${sRep}, именуемый в дальнейшем <strong>«Продавец»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">и с другой стороны,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}Личный/Идент. №: ${bId}, Адрес: ${bAddr}, Тел: ${bPhone}, Email: ${bEmail}${bVat})${bRep}, именуемый в дальнейшем <strong>«Покупатель»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">совместно именуемые <strong>«Стороны»</strong>, заключили настоящий Договор купли-продажи транспортного средства о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს სამოქალაქო კოდექსის შესაბამისად, ერთი მხრივ,</p>
          <p class="clause-p"><strong>${sName}</strong> (${sLegalFormPart}პ/ნ ან ს/კ: ${sId}, იურიდიული/რეგისტრაციის მისამართი: ${sAddr}, ტელ: ${sPhone}, ელფოსტა: ${sEmail}${sVat})${sRep}, შემდგომში <strong>„გამყიდველი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">და მეორე მხრივ,</p>
          <p class="clause-p"><strong>${bName}</strong> (${bLegalFormPart}პ/ნ ან ს/კ: ${bId}, იურიდიული/რეგისტრაციის მისამართი: ${bAddr}, ტელ: ${bPhone}, ელფოსტა: ${bEmail}${bVat})${bRep}, შემდგომში <strong>„მყიდველი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე ავტონასყიდობის ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderEmploymentPartiesPreamble(data, lang, vars) {
    const employer = data.employer || {};
    const employee = data.employee || {};
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const erName = this.createPlaceholder(employer.name, 'employer.name', tr('დამსაქმებლის დასახელება', 'Employer Name', 'Наименование работодателя'), lang);
    const erId = this.createPlaceholder(employer.id, 'employer.id', tr('ს/კ ან პ/ნ', 'ID / Tax Code', 'ИНН / Личный №'), lang);
    const erAddr = this.createPlaceholder(employer.address, 'employer.address', tr('იურიდიული მისამართი', 'Legal Address', 'Юридический адрес'), lang);
    const erPhone = this.createPlaceholder(employer.phone, 'employer.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const erEmail = this.createPlaceholder(employer.email, 'employer.email', tr('ელფოსტა', 'Email', 'Email'), lang);
    const erRep = this.formatRepresentativeClause(
      employer.rep_title,
      employer.rep_name,
      null,
      { title: 'employer.rep_title', name: 'employer.rep_name' },
      { ka: 'დირექტორი', en: 'Director', ru: 'Директор' },
      lang
    );

    const eeName = this.createPlaceholder(employee.name, 'employee.name', tr('დასაქმებულის სახელი და გვარი', 'Employee Full Name', 'ФИО работника'), lang);
    const eeId = this.createPlaceholder(employee.id, 'employee.id', tr('პირადი ნომერი (11 ციფრი)', 'Personal ID (11 digits)', 'Личный номер (11 цифр)'), lang);
    const eeAddr = this.createPlaceholder(employee.address, 'employee.address', tr('მისამართი', 'Address', 'Адрес'), lang);
    const eePhone = this.createPlaceholder(employee.phone, 'employee.phone', tr('ტელეფონი', 'Phone', 'Телефон'), lang);
    const eeEmail = this.createPlaceholder(employee.email, 'employee.email', tr('ელფოსტა', 'Email', 'Email'), lang);

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">In accordance with the Organic Law of Georgia "Labor Code of Georgia", on the one part,</p>
          <p class="clause-p"><strong>${erName}</strong> (Tax ID / PIN: ${erId}, Address: ${erAddr}, Phone: ${erPhone}, Email: ${erEmail})${erRep}, hereinafter referred to as the <strong>"Employer"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">and on the other part,</p>
          <p class="clause-p"><strong>${eeName}</strong> (Personal No: ${eeId}, Address: ${eeAddr}, Phone: ${eePhone}, Email: ${eeEmail}), hereinafter referred to as the <strong>"Employee"</strong>,</p>
          <p class="clause-p clause-p--mt-sm">jointly referred to as the <strong>"Parties"</strong>, hereby enter into this Employment Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии с Органическим законом Грузии «Трудовой кодекс Грузии», с одной стороны,</p>
          <p class="clause-p"><strong>${erName}</strong> (Идент./Личный №: ${erId}, Адрес: ${erAddr}, Тел: ${erPhone}, Email: ${erEmail})${erRep}, именуемый в дальнейшем <strong>«Работодатель»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">и с другой стороны,</p>
          <p class="clause-p"><strong>${eeName}</strong> (Личный №: ${eeId}, Адрес: ${eeAddr}, Тел: ${eePhone}, Email: ${eeEmail}), именуемый в дальнейшем <strong>«Работник»</strong>,</p>
          <p class="clause-p clause-p--mt-sm">совместно именуемые <strong>«Стороны»</strong>, заключили настоящий Трудовой договор о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს ორგანული კანონის „საქართველოს შრომის კოდექსის“ შესაბამისად, ერთი მხრივ,</p>
          <p class="clause-p"><strong>${erName}</strong> (ს/კ ან პ/ნ: ${erId}, იურიდიული მისამართი: ${erAddr}, ტელ: ${erPhone}, ელფოსტა: ${erEmail})${erRep}, შემდგომში <strong>„დამსაქმებელი“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">და მეორე მხრივ,</p>
          <p class="clause-p"><strong>${eeName}</strong> (პირადი №: ${eeId}, რეგისტრაციის/ფაქტობრივი მისამართი: ${eeAddr}, ტელ: ${eePhone}, ელფოსტა: ${eeEmail}), შემდგომში <strong>„დასაქმებული“</strong>,</p>
          <p class="clause-p clause-p--mt-sm">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე შრომით ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderSignatureContent(sigUrl, alt = 'Signature') {
    const safe = safeImageDataUrl(sigUrl);
    return safe
      ? `<img src="${escapeHTML(safe)}" class="sig-img" alt="${escapeHTML(alt)}" />`
      : `<div class="sig-line"></div>`;
  }

  buildEmploymentSignaturesBlockHTML(data, lang) {
    const er = data.employer || {};
    const ee = data.employee || {};
    const defaultDirector = lang === 'en' ? 'Director' : (lang === 'ru' ? 'Директор' : 'დირექტორი');
    const pinLabel = lang === 'en' ? 'Personal ID:' : (lang === 'ru' ? 'Личный №:' : 'პ/ნ:');

    const erSig = this.renderSignatureContent(er.signature, 'Employer Signature');
    const eeSig = this.renderSignatureContent(ee.signature, 'Employee Signature');

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${lang === 'en' ? 'Employer' : (lang === 'ru' ? 'Работодатель' : 'დამსაქმებელი')}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(er.name, lang) || '...')}</strong></div>
          <div class="sig-sub">${escapeHTML(resolveTextForLang(er.rep_title || defaultDirector, lang))}: ${escapeHTML(resolveTextForLang(er.rep_name, lang) || '...')}</div>
          <div class="sig-space">${erSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${lang === 'en' ? 'Employee' : (lang === 'ru' ? 'Работник' : 'დასაქმებული')}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(ee.name, lang) || '...')}</strong></div>
          <div class="sig-sub">${pinLabel} ${escapeHTML(ee.id || '...')}</div>
          <div class="sig-space">${eeSig}</div>
        </div>
      </div>
    `;
  }

  buildBilingualEmploymentSignaturesBlock(data, l1, l2) {
    return `
      <div class="bilingual-clause-row">
        <div class="bi-col">${this.buildEmploymentSignaturesBlockHTML(data, l1)}</div>
        <div class="bi-col">${this.buildEmploymentSignaturesBlockHTML(data, l2)}</div>
      </div>
    `;
  }

  // Shared helper for inventory/equipment condition labels across Ka/En/Ru
  getInventoryConditionText(cond, lang) {
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));
    const raw = String(cond || '').trim();
    const norm = raw.toLowerCase();
    if (!norm || norm === 'ideal' || norm === 'perfect' || raw === 'იდეალური' || raw === 'ახალი / იდეალური' || raw === 'იდეალური / ახალი') {
      return tr('იდეალური / ახალი', 'Ideal / New', 'Идеальное / Новое');
    }
    if (norm === 'new' || raw === 'ახალი') {
      return tr('ახალი', 'New', 'Новое');
    }
    if (norm === 'good' || raw === 'კარგი' || raw === 'კარგი (მუშა)') {
      return tr('კარგი (მუშა)', 'Good (Working)', 'Хорошее (Рабочее)');
    }
    if (norm === 'normal' || norm === 'satisfactory' || norm === 'fair' || raw === 'დამაკმაყოფილებელი' || raw === 'დამაკმაყოფილებელი (ცვეთით)' || raw === 'ნორმალური') {
      return tr('დამაკმაყოფილებელი (ცვეთით)', 'Satisfactory (Normal Wear)', 'Удовлетворительное (с износом)');
    }
    if (norm === 'used' || raw === 'მეორადი') {
      return tr('მეორადი', 'Used', 'Б/у');
    }
    if (norm === 'damaged' || raw === 'დაზიანებული' || raw === 'დაზიანებული / საჭიროებს შეკეთებას') {
      return tr('დაზიანებული / საჭიროებს შეკეთებას', 'Damaged / Needs repair', 'Поврежденное / Требует ремонта');
    }
    return escapeHTML(resolveTextForLang(raw, lang));
  }

  // Employment Annex 1: Job Description
  buildEmploymentAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const emp = data.employment || {};
    const titleFor = (l) => l === 'en' ? 'Annex No. 1 — Job Description & Responsibilities' : (l === 'ru' ? 'Приложение №1 — Должностная инструкция и обязанности' : 'დანართი №1 — სამუშაოს აღწერილობა და მოვალეობები');
    const posLabelFor = (l) => l === 'en' ? 'Position' : (l === 'ru' ? 'Должность' : 'თანამდებობა');
    const deptLabelFor = (l) => l === 'en' ? 'Department' : (l === 'ru' ? 'Отдел' : 'დეპარტამენტი');
    const dutiesFor = (l) => this.createPlaceholder(
      emp.job_duties,
      'employment.job_duties',
      l === 'en' ? 'Job Duties & Responsibilities' : (l === 'ru' ? 'Должностные обязанности' : 'ფუნქცია-მოვალეობები'),
      l
    );
    const sec1TitleFor = (l) => l === 'en' ? '1. Scope of Duties and Tasks' : (l === 'ru' ? '1. Трудовые функции и обязанности' : '1. ფუნქცია-მოვალეობები და სამუშაო დავალებები');
    const sec2TitleFor = (l) => l === 'en' ? '2. Direct Reporting & Collaboration' : (l === 'ru' ? '2. Подчинение и взаимодействие' : '2. დაქვემდებარება და ანგარიშგება');
    const sec2BodyFor = (l) => {
      const supTitle = this.createPlaceholder(
        emp.supervisor_title,
        'employment.supervisor_title',
        l === 'en' ? 'Direct Supervisor' : (l === 'ru' ? 'Непосредственный руководитель' : 'უშუალო ხელმძღვანელი'),
        l
      );
      const supName = this.createPlaceholder(
        emp.supervisor_name,
        'employment.supervisor_name',
        l === 'en' ? 'Supervisor Name' : (l === 'ru' ? 'ФИО руководителя' : 'ხელმძღვანელის სახელი'),
        l
      );
      if (l === 'en') return `The Employee reports directly to: ${supTitle} (${supName}).`;
      if (l === 'ru') return `Работник подчиняется непосредственно: ${supTitle} (${supName}).`;
      return `დასაქმებული უშუალოდ ექვემდებარება: ${supTitle} (${supName}).`;
    };

    if (isBilingual && l2) {
      return `
        <div class="bilingual-header-grid">
          <div class="bi-col">
            <h2 class="annex-title">${titleFor(lang)}</h2>
            <div class="doc-meta-row">
              <div>${posLabelFor(lang)}: <strong>${escapeHTML(resolveTextForLang(emp.position, lang) || '...')}</strong></div>
              <div>${deptLabelFor(lang)}: <strong>${escapeHTML(resolveTextForLang(emp.department, lang) || '...')}</strong></div>
            </div>
          </div>
          <div class="bi-col">
            <h2 class="annex-title">${titleFor(l2)}</h2>
            <div class="doc-meta-row">
              <div>${posLabelFor(l2)}: <strong>${escapeHTML(resolveTextForLang(emp.position, l2) || '...')}</strong></div>
              <div>${deptLabelFor(l2)}: <strong>${escapeHTML(resolveTextForLang(emp.department, l2) || '...')}</strong></div>
            </div>
          </div>
        </div>
        <div class="bilingual-clause-row bilingual-clause-row--mt-lg">
          <div class="bi-col"><h3 class="section-title">${sec1TitleFor(lang)}</h3><p class="clause-p clause-p--pre-line">${dutiesFor(lang)}</p></div>
          <div class="bi-col"><h3 class="section-title">${sec1TitleFor(l2)}</h3><p class="clause-p clause-p--pre-line">${dutiesFor(l2)}</p></div>
        </div>
        <div class="bilingual-clause-row">
          <div class="bi-col"><h3 class="section-title">${sec2TitleFor(lang)}</h3><p class="clause-p">${sec2BodyFor(lang)}</p></div>
          <div class="bi-col"><h3 class="section-title">${sec2TitleFor(l2)}</h3><p class="clause-p">${sec2BodyFor(l2)}</p></div>
        </div>
        ${this.buildBilingualEmploymentSignaturesBlock(data, lang, l2)}
      `;
    }

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${titleFor(lang)}</h2>
        <div class="doc-meta-row">
          <div>${posLabelFor(lang)}: <strong>${escapeHTML(resolveTextForLang(emp.position, lang) || '...')}</strong></div>
          <div>${deptLabelFor(lang)}: <strong>${escapeHTML(resolveTextForLang(emp.department, lang) || '...')}</strong></div>
        </div>
      </div>
      <div class="doc-section doc-section--mt">
        <h3 class="section-title">${sec1TitleFor(lang)}</h3>
        <p class="clause-p clause-p--pre-line">${dutiesFor(lang)}</p>
      </div>
      <div class="doc-section">
        <h3 class="section-title">${sec2TitleFor(lang)}</h3>
        <p class="clause-p">${sec2BodyFor(lang)}</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  // Employment Annex 2: Equipment Handover
  buildEmploymentAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const list = (data.employment_equipment && data.employment_equipment.length > 0)
      ? data.employment_equipment
      : (data.equipment_list || []);
    const titleFor = (l) => l === 'en' ? 'Annex No. 2 — Equipment and Material Handover-Acceptance Act' : (l === 'ru' ? 'Приложение №2 — Акт приёма-передачи материальных ценностей и оборудования' : 'დანართი №2 — მატერიალურ ფასეულობათა და ინვენტარის მიღება-ჩაბარების აქტი');
    const introFor = (l) => l === 'en' ? 'The Employer transfers and the Employee accepts into responsible use the following equipment:' : (l === 'ru' ? 'Работодатель передает, а Работник принимает в ответственное пользование следующее оборудование:' : 'დამსაქმებელი გადასცემს, ხოლო დასაქმებული იბარებს პასუხისმგებელ სარგებლობაში შემდეგ ტექნიკურ აღჭურვილობასა და ინვენტარს:');
    const footerFor = (l) => l === 'en' ? 'The Employee undertakes to safeguard the transferred equipment and return it in working condition upon termination of employment.' : (l === 'ru' ? 'Работник обязуется бережно использовать имущество и вернуть его в исправном состоянии при увольнении.' : 'დასაქმებული იღებს ვალდებულებას გაუფრთხილდეს გადაცემულ ქონებას და შრომითი ურთიერთობის შეწყვეტისთანავე დაუბრუნოს იგი დამსაქმებელს გამართულ მდგომარეობაში.');
    const emptyTextFor = (l) => l === 'en' ? 'No equipment specified' : (l === 'ru' ? 'Оборудование не указано' : 'ინვენტარი არ არის მითითებული');

    const renderTableFor = (l) => {
      const rows = list.map((eq, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHTML(resolveTextForLang(eq.name || '...', l))}</strong></td>
          <td class="doc-cell-mono">${escapeHTML(eq.serial_no || '-')}</td>
          <td>${this.getInventoryConditionText(eq.condition, l)}</td>
          <td>${escapeHTML(resolveTextForLang(eq.note || '-', l))}</td>
        </tr>
      `).join('');
      return `
        <table class="doc-table doc-table--equip">
          <thead>
            <tr>
              <th>№</th>
              <th>${l === 'en' ? 'Item Name' : (l === 'ru' ? 'Наименование' : 'დასახელება / მოდელი')}</th>
              <th>${l === 'en' ? 'Serial No' : (l === 'ru' ? 'Серийный №' : 'სერიული №')}</th>
              <th>${l === 'en' ? 'Condition' : (l === 'ru' ? 'Состояние' : 'მდგომარეობა')}</th>
              <th>${l === 'en' ? 'Notes' : (l === 'ru' ? 'Примечания' : 'შენიშვნა')}</th>
            </tr>
          </thead>
          <tbody>
            ${rows || `<tr><td colspan="5" class="doc-cell-empty">${emptyTextFor(l)}</td></tr>`}
          </tbody>
        </table>
      `;
    };

    if (isBilingual && l2) {
      return `
        <div class="bilingual-header-grid">
          <div class="bi-col"><h2 class="annex-title">${titleFor(lang)}</h2></div>
          <div class="bi-col"><h2 class="annex-title">${titleFor(l2)}</h2></div>
        </div>
        <div class="bilingual-clause-row bilingual-clause-row--mt-lg">
          <div class="bi-col"><p class="clause-p">${introFor(lang)}</p>${renderTableFor(lang)}<p class="clause-p clause-p--mt">${footerFor(lang)}</p></div>
          <div class="bi-col"><p class="clause-p">${introFor(l2)}</p>${renderTableFor(l2)}<p class="clause-p clause-p--mt">${footerFor(l2)}</p></div>
        </div>
        ${this.buildBilingualEmploymentSignaturesBlock(data, lang, l2)}
      `;
    }

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${titleFor(lang)}</h2>
      </div>
      <div class="doc-section doc-section--mt">
        <p class="clause-p">${introFor(lang)}</p>
        ${renderTableFor(lang)}
        <p class="clause-p clause-p--mt">${footerFor(lang)}</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  // Employment Annex 3: NDA & Confidentiality
  buildEmploymentAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const emp = data.employment || {};
    const dur = escapeHTML(emp.confidentiality_duration || '3');
    const titleFor = (l) => l === 'en' ? 'Annex No. 3 — Non-Disclosure & Personal Data Protection Agreement' : (l === 'ru' ? 'Приложение №3 — Соглашение о конфиденциальности и защите данных' : 'დანართი №3 — კონფიდენციალურობისა და პერსონალურ მონაცემთა დაცვის შეთანხმება');
    const s1TitleFor = (l) => `1. ${l === 'en' ? 'Scope of Confidential Information' : (l === 'ru' ? 'Объем конфиденциальной информации' : 'კონფიდენციალური ინფორმაციის სფერო')}`;
    const s1BodyFor = (l) => l === 'en' ? 'Confidential information includes, without limitation, source code, system architectures, credentials, client lists, business strategies, pricing policies and personal data of customers and employees.' : (l === 'ru' ? 'К конфиденциальной информации относятся исходный код, пароли доступа, клиентские базы, коммерческие тайны, финансовые показатели и персональные данные.' : 'კონფიდენციალურ ინფორმაციას განეკუთვნება პროგრამული კოდი, სისტემური პაროლები და წვდომები, კლიენტთა და პარტნიორთა ბაზები, ფინანსური მაჩვენებლები, ბიზნეს-სტრატეგია და პერსონალური მონაცემები.');
    const s2TitleFor = (l) => `2. ${l === 'en' ? 'Non-Disclosure Obligations' : (l === 'ru' ? 'Обязательства по неразглашению' : 'გაუმჟღავნებლობის ვალდებულება')}`;
    const s2BodyFor = (l) => l === 'en' ? `The Employee shall not disclose confidential data to third parties during employment and for ${dur} years thereafter.` : (l === 'ru' ? `Работник обязуется не разглашать конфиденциальные данные в период работы и в течение ${dur} лет после расторжения договора.` : `დასაქმებული იღებს ვალდებულებას არ გაამჟღავნოს და მესამე პირებს არ გადასცეს კონფიდენციალური ინფორმაცია ხელშეკრულების მოქმედებისას და მისი შეწყვეტიდან ${dur} წლის განმავლობაში.`);

    if (isBilingual && l2) {
      return `
        <div class="bilingual-header-grid">
          <div class="bi-col"><h2 class="annex-title">${titleFor(lang)}</h2></div>
          <div class="bi-col"><h2 class="annex-title">${titleFor(l2)}</h2></div>
        </div>
        <div class="bilingual-clause-row bilingual-clause-row--mt-lg">
          <div class="bi-col"><h3 class="section-title">${s1TitleFor(lang)}</h3><p class="clause-p">${s1BodyFor(lang)}</p></div>
          <div class="bi-col"><h3 class="section-title">${s1TitleFor(l2)}</h3><p class="clause-p">${s1BodyFor(l2)}</p></div>
        </div>
        <div class="bilingual-clause-row">
          <div class="bi-col"><h3 class="section-title">${s2TitleFor(lang)}</h3><p class="clause-p">${s2BodyFor(lang)}</p></div>
          <div class="bi-col"><h3 class="section-title">${s2TitleFor(l2)}</h3><p class="clause-p">${s2BodyFor(l2)}</p></div>
        </div>
        ${this.buildBilingualEmploymentSignaturesBlock(data, lang, l2)}
      `;
    }

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${titleFor(lang)}</h2>
      </div>
      <div class="doc-section doc-section--mt">
        <h3 class="section-title">${s1TitleFor(lang)}</h3>
        <p class="clause-p">${s1BodyFor(lang)}</p>
      </div>
      <div class="doc-section">
        <h3 class="section-title">${s2TitleFor(lang)}</h3>
        <p class="clause-p">${s2BodyFor(lang)}</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  buildCommercialSignaturesBlockHTML(data, lang) {
    const comm = data.commercial || {};
    const lessorSig = this.renderSignatureContent(data.landlord?.signature, 'Lessor Signature');
    const lesseeSig = this.renderSignatureContent(data.tenants?.[0]?.signature, 'Lessee Signature');
    const guarantorSig = this.renderSignatureContent(comm.guarantor_signature, 'Guarantor Signature');

    const lessorTitle = lang === 'en' ? 'Lessor' : (lang === 'ru' ? 'Арендодатель' : 'მეიჯარე');
    const lesseeTitle = lang === 'en' ? 'Lessee' : (lang === 'ru' ? 'Арендатор' : 'მოიჯარე');
    const guarantorTitle = lang === 'en' ? 'Guarantor' : (lang === 'ru' ? 'Поручитель' : 'თავდები');

    const lessorName = resolveTextForLang(comm.lessor_legal_form || comm.lessor_rep_name || data.landlord?.name, lang) || '...';
    const lesseeName = resolveTextForLang(comm.lessee_legal_form || comm.lessee_rep_name || data.tenants?.[0]?.name, lang) || '...';
    const guarantorName = resolveTextForLang(comm.guarantor_name, lang) || '...';

    const guarantorBlock = comm.guarantor_enabled ? `
      <div class="sig-box">
        <div class="sig-title">${guarantorTitle}</div>
        <div class="sig-name"><strong>${escapeHTML(guarantorName)}</strong> (ID: ${escapeHTML(comm.guarantor_id || '...')})</div>
        <div class="sig-space">${guarantorSig}</div>
      </div>
    ` : '';

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${lessorTitle}</div>
          <div class="sig-name"><strong>${escapeHTML(lessorName)}</strong> (ID: ${escapeHTML(comm.lessor_id || data.landlord?.id || '...')})</div>
          <div class="sig-space">${lessorSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${lesseeTitle}</div>
          <div class="sig-name"><strong>${escapeHTML(lesseeName)}</strong> (ID: ${escapeHTML(comm.lessee_id || data.tenants?.[0]?.id || '...')})</div>
          <div class="sig-space">${lesseeSig}</div>
        </div>
        ${guarantorBlock}
      </div>
    `;
  }

  buildBilingualCommercialSignaturesBlock(data, l1, l2) {
    return `
      <div class="bilingual-clause-row">
        <div class="bi-col">${this.buildCommercialSignaturesBlockHTML(data, l1)}</div>
        <div class="bi-col">${this.buildCommercialSignaturesBlockHTML(data, l2)}</div>
      </div>
    `;
  }

  buildRealEstateSignaturesBlockHTML(data, lang) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const dateFormatted = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '___ / ___ / 202_';

    const sellerSig = this.renderSignatureContent(s.signature, 'Seller Signature');
    const buyerSig = this.renderSignatureContent(b.signature, 'Buyer Signature');

    const sTitle = lang === 'en' ? 'Seller' : (lang === 'ru' ? 'Продавец' : 'გამყიდველი');
    const bTitle = lang === 'en' ? 'Buyer' : (lang === 'ru' ? 'Покупатель' : 'მყიდველი');
    const idLbl = lang === 'en' ? 'ID' : (lang === 'ru' ? '№' : 'პ/ნ ან ს/კ');
    const dateLbl = lang === 'en' ? 'Date' : (lang === 'ru' ? 'Дата' : 'თარიღი');

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${sTitle}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(s.name, lang) || '...')}</strong> (${idLbl}: ${escapeHTML(s.id || '...')})</div>
          <div class="sig-space">${sellerSig}</div>
          <div class="sig-date">${dateLbl}: ${dateFormatted}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${bTitle}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(b.name, lang) || '...')}</strong> (${idLbl}: ${escapeHTML(b.id || '...')})</div>
          <div class="sig-space">${buyerSig}</div>
          <div class="sig-date">${dateLbl}: ${dateFormatted}</div>
        </div>
      </div>

      <div class="doc-certification-block">
        <div class="doc-certification-title">
          ${lang === 'en' ? 'Public Registry Officer / Notary Certification' : (lang === 'ru' ? 'Удостоверительная надпись регистратора Публичного реестра / Нотариуса' : 'საჯარო რეესტრის სარეგისტრაციო სამსახურის / ნოტარიუსის დამამოწმებელი წარწერა')}
        </div>
        <div>
          ${lang === 'en' 
            ? 'I, the authorized officer of the National Agency of Public Registry / Notary, hereby certify that the Parties appeared before me in person, their identities and legal capacity have been duly verified, and they confirmed the authenticity of the transaction and affixed their signatures in my presence of their own free will.'
            : (lang === 'ru'
              ? 'Я, уполномоченное лицо Национального агентства публичного реестра / нотариус, подтверждаю, что Стороны явились лично, их личности и дееспособность проверены, подлинность волеизъявления и подписи подтверждены в моем присутствии.'
              : 'მე, საჯარო რეესტრის ეროვნული სააგენტოს უფლებამოსილი პირი / ნოტარიუსი, ვადასტურებ, რომ მხარეები გამოცხადდნენ პირადად, მათი პირადობა და ქმედუნარიანობა გადამოწმებულია, ხოლო ხელშეკრულების შინაარსი და ნამდვილობა გამოხატავს მათ ნამდვილ ნებას, რასაც ადასტურებენ წინამდებარე ხელმოწერით ჩემს თანდასწრებით.')
          }
        </div>
        <div class="doc-certification-row">
          <span>${lang === 'en' ? 'Officer / Notary Full Name: _______________________' : (lang === 'ru' ? 'Ф.И.О. регистратора / нотариуса: _______________________' : 'უფლებამოსილი პირის სახელი, გვარი: _______________________')}</span>
          <span>${lang === 'en' ? 'Signature / Stamp: _______________________' : (lang === 'ru' ? 'Подпись / Печать: _______________________' : 'ხელმოწერა / ბეჭედი: _______________________')}</span>
        </div>
      </div>
    `;
  }

  buildBilingualRealEstateSignaturesBlock(data, l1, l2) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l1) : '___ / ___ / 202_';
    const dateFormatted2 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l2) : '___ / ___ / 202_';

    const sellerSig = this.renderSignatureContent(s.signature, 'Seller Signature');
    const buyerSig = this.renderSignatureContent(b.signature, 'Buyer Signature');

    const sTitle1 = l1 === 'en' ? 'Seller' : (l1 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const sTitle2 = l2 === 'en' ? 'Seller' : (l2 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const bTitle1 = l1 === 'en' ? 'Buyer' : (l1 === 'ru' ? 'Покупатель' : 'მყიდველი');
    const bTitle2 = l2 === 'en' ? 'Buyer' : (l2 === 'ru' ? 'Покупатель' : 'მყიდველი');

    const sName1 = resolveTextForLang(s.name, l1) || '...';
    const sName2 = resolveTextForLang(s.name, l2) || '...';
    const sNameBi = (l1 === l2 || sName1 === sName2) ? sName1 : `${sName1} / ${sName2}`;

    const bName1 = resolveTextForLang(b.name, l1) || '...';
    const bName2 = resolveTextForLang(b.name, l2) || '...';
    const bNameBi = (l1 === l2 || bName1 === bName2) ? bName1 : `${bName1} / ${bName2}`;

    const certFor = (l) => {
      if (l === 'en') {
        return {
          title: 'Public Registry Officer / Notary Certification',
          body: 'I, the authorized officer of the National Agency of Public Registry / Notary, hereby certify that the Parties appeared before me in person, their identities and legal capacity have been duly verified, and they signed of their own free will in my presence.',
          officer: 'Officer / Notary',
          stamp: 'Signature / Stamp'
        };
      }
      if (l === 'ru') {
        return {
          title: 'Удостоверительная надпись регистратора Публичного реестра / Нотариуса',
          body: 'Я, уполномоченное лицо Национального агентства публичного реестра / нотариус, подтверждаю, что Стороны явились лично, их личности и дееспособность проверены, подлинность волеизъявления и подписи подтверждены в моем присутствии.',
          officer: 'Регистратор / Нотариус',
          stamp: 'Подпись / Печать'
        };
      }
      return {
        title: 'საჯარო რეესტრის სარეგისტრაციო სამსახურის / ნოტარიუსის დამამოწმებელი წარწერა',
        body: 'მე, საჯარო რეესტრის ეროვნული სააგენტოს უფლებამოსილი პირი / ნოტარიუსი, ვადასტურებ, რომ მხარეები გამოცხადდნენ პირადად, მათი პირადობა და ქმედუნარიანობა გადამოწმებულია, ხოლო ხელშეკრულების შინაარსი და ნამდვილობა გამოხატავს მათ ნამდვილ ნებას, რასაც ადასტურებენ წინამდებარე ხელმოწერით ჩემს თანდასწრებით.',
        officer: 'უფლებამოსილი პირი',
        stamp: 'ხელმოწერა / ბეჭედი'
      };
    };
    const cert1 = certFor(l1);
    const cert2 = certFor(l2);

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${sTitle1} / ${sTitle2}</div>
          <div class="sig-name"><strong>${escapeHTML(sNameBi)}</strong> (ID: ${escapeHTML(s.id || '...')})</div>
          <div class="sig-space">${sellerSig}</div>
          <div class="sig-date">${dateFormatted1} / ${dateFormatted2}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${bTitle1} / ${bTitle2}</div>
          <div class="sig-name"><strong>${escapeHTML(bNameBi)}</strong> (ID: ${escapeHTML(b.id || '...')})</div>
          <div class="sig-space">${buyerSig}</div>
          <div class="sig-date">${dateFormatted1} / ${dateFormatted2}</div>
        </div>
      </div>

      <div class="doc-certification-block">
        <div class="doc-certification-title">
          ${cert1.title} / ${cert2.title}
        </div>
        <div>
          ${cert1.body} / ${cert2.body}
        </div>
        <div class="doc-certification-row">
          <span>${cert1.officer} / ${cert2.officer}: _______________________</span>
          <span>${cert1.stamp} / ${cert2.stamp}: _______________________</span>
        </div>
      </div>
    `;
  }

  buildVehicleSignaturesBlockHTML(data, lang) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const v = data.vehicle || {};
    const tr = (ka, en, ru) => (lang === 'en' ? en : (lang === 'ru' ? ru : ka));

    const sellerSig = this.renderSignatureContent(s.signature, 'Seller Signature');
    const buyerSig = this.renderSignatureContent(b.signature, 'Buyer Signature');

    const guarantorBlock = Boolean(v.guarantor_enabled) ? `
      <div class="sig-box">
        <div class="sig-title">${tr('სოლიდარული თავდები', 'Joint Guarantor', 'Солидарный поручитель')}</div>
        <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(v.guarantor_name, lang) || '...')}</strong> (ID: ${escapeHTML(v.guarantor_id || '...')})</div>
        <div class="sig-space">${this.renderSignatureContent(v.guarantor_signature, 'Guarantor Signature')}</div>
      </div>
    ` : '';

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${tr('გამყიდველი', 'Seller', 'Продавец')}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(s.name, lang) || '...')}</strong> (ID: ${escapeHTML(s.id || '...')})</div>
          <div class="sig-space">${sellerSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${tr('მყიდველი', 'Buyer', 'Покупатель')}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(b.name, lang) || '...')}</strong> (ID: ${escapeHTML(b.id || '...')})</div>
          <div class="sig-space">${buyerSig}</div>
        </div>
        ${guarantorBlock}
      </div>
    `;
  }

  buildBilingualVehicleSignaturesBlock(data, l1, l2) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const v = data.vehicle || {};

    const sellerSig = this.renderSignatureContent(s.signature, 'Seller Signature');
    const buyerSig = this.renderSignatureContent(b.signature, 'Buyer Signature');

    const sTitle1 = l1 === 'en' ? 'Seller' : (l1 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const sTitle2 = l2 === 'en' ? 'Seller' : (l2 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const bTitle1 = l1 === 'en' ? 'Buyer' : (l1 === 'ru' ? 'Покупатель' : 'მყიდველი');
    const bTitle2 = l2 === 'en' ? 'Buyer' : (l2 === 'ru' ? 'Покупатель' : 'მყიდველი');
    const gTitle1 = l1 === 'en' ? 'Joint Guarantor' : (l1 === 'ru' ? 'Поручитель' : 'სოლიდარული თავდები');
    const gTitle2 = l2 === 'en' ? 'Joint Guarantor' : (l2 === 'ru' ? 'Поручитель' : 'სოლიდარული თავდები');

    const sName1 = resolveTextForLang(s.name, l1) || '...';
    const sName2 = resolveTextForLang(s.name, l2) || '...';
    const sNameBi = (l1 === l2 || sName1 === sName2) ? sName1 : `${sName1} / ${sName2}`;

    const bName1 = resolveTextForLang(b.name, l1) || '...';
    const bName2 = resolveTextForLang(b.name, l2) || '...';
    const bNameBi = (l1 === l2 || bName1 === bName2) ? bName1 : `${bName1} / ${bName2}`;

    const gName1 = resolveTextForLang(v.guarantor_name, l1) || '...';
    const gName2 = resolveTextForLang(v.guarantor_name, l2) || '...';
    const gNameBi = (l1 === l2 || gName1 === gName2) ? gName1 : `${gName1} / ${gName2}`;

    const guarantorBlock = Boolean(v.guarantor_enabled) ? `
      <div class="sig-box">
        <div class="sig-title">${gTitle1} / ${gTitle2}</div>
        <div class="sig-name"><strong>${escapeHTML(gNameBi)}</strong> (ID: ${escapeHTML(v.guarantor_id || '...')})</div>
        <div class="sig-space">${this.renderSignatureContent(v.guarantor_signature, 'Guarantor Signature')}</div>
      </div>
    ` : '';

    return `
      <div class="doc-signatures-container doc-signatures-container--compact">
        <div class="sig-box">
          <div class="sig-title">${sTitle1} / ${sTitle2}</div>
          <div class="sig-name"><strong>${escapeHTML(sNameBi)}</strong> (ID: ${escapeHTML(s.id || '...')})</div>
          <div class="sig-space">${sellerSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${bTitle1} / ${bTitle2}</div>
          <div class="sig-name"><strong>${escapeHTML(bNameBi)}</strong> (ID: ${escapeHTML(b.id || '...')})</div>
          <div class="sig-space">${buyerSig}</div>
        </div>
        ${guarantorBlock}
      </div>
    `;
  }

  buildClauseRefMap(sections) {
    const map = {};
    let secCounter = 0;
    (sections || []).forEach(section => {
      if (section.type === 'section') {
        secCounter++;
        const sNum = section.id.replace('section_', '') || secCounter;
        let activeIdx = 0;
        (section.clauses || []).forEach(clause => {
          if (this.isClauseActive(section.id, clause.id, this.state, clause)) {
            activeIdx++;
            map[clause.id] = `${sNum}.${activeIdx}`;
          }
        });
      }
    });
    return map;
  }

  renderSingleAgreement(container, lang) {
    const bundle = this.getActiveTemplateBundle();
    const tmpl = bundle[lang] || bundle.ka;
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const vars = this.buildResolvedVariables(this.state, lang, lang);
    const clauseRefMap = this.buildClauseRefMap(tmpl.sections);
    const contractLabel = dict['field.contract_number'] || (lang === 'en' ? 'Contract No.' : (lang === 'ru' ? 'Договор №' : 'ხელშეკრულების №'));

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page';

    let html = '';
    let secCounter = 0;

    tmpl.sections.forEach(section => {
      if (section.type === 'header' || section.type === 'commercial_header' || section.type === 'vehicle_header' || section.type === 'employment_header' || section.type === 'real_estate_header') {
        const hasContractNo = Boolean(this.state?.meta?.contract_number && String(this.state.meta.contract_number).trim());
        const contractNo = hasContractNo ? `<div class="doc-contract-no">${contractLabel}: ${vars['{{contract_number}}']}</div>` : '';
        html += `
          <div class="doc-header-block">
            <h1 class="doc-title">${tmpl.meta.title}</h1>
            ${contractNo}
            <div class="doc-meta-row doc-meta-row--mt-sm">
              <div>${dict['field.city']}: <strong>${vars['{{city}}']}</strong></div>
              <div>${vars['{{agreement_date}}']}</div>
            </div>
          </div>
        `;
      } else if (section.type === 'parties') {
        html += this.renderPartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'commercial_parties') {
        html += this.renderCommercialPartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'vehicle_parties') {
        html += this.renderVehiclePartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'employment_parties') {
        html += this.renderEmploymentPartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'real_estate_parties') {
        html += this.renderRealEstatePartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'signatures') {
        html += this.buildSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'commercial_signatures') {
        html += this.buildCommercialSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'vehicle_signatures') {
        html += this.buildVehicleSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'employment_signatures') {
        html += this.buildEmploymentSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'real_estate_signatures') {
        html += this.buildRealEstateSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'section') {
        secCounter++;
        // Extract section number from id (e.g. section_1 -> 1)
        const sNum = section.id.replace('section_', '') || secCounter;

        let clausesHTML = '';
        let activeClauseIdx = 0;

        section.clauses.forEach(clause => {
          if (this.isClauseActive(section.id, clause.id, this.state, clause)) {
            activeClauseIdx++;
            const displayNum = `${sNum}.${activeClauseIdx}`;
            const customizedText = this.getCustomClauseText(clause.id, clause.text, this.state, lang);
            const processed = this.processTextWithVars(customizedText, vars, clauseRefMap);
            clausesHTML += `<p class="clause-p"><span class="clause-num">${displayNum}.</span> ${processed}</p>`;
          }
        });

        if (clausesHTML !== '') {
          html += `<div class="doc-section"><h3 class="section-title">${section.title}</h3>${clausesHTML}</div>`;
        }
      }
    });

    mainPage.innerHTML = html;
    container.appendChild(mainPage);

    this.renderAnnexes(container, lang);
  }

  renderBilingualAgreement(container, l1, l2) {
    const bundle = this.getActiveTemplateBundle();
    const t1 = bundle[l1] || bundle.ka;
    let t2 = bundle[l2] || (l2 === 'ru' ? bundle.ru : bundle.en);
    if (!t2 || !t2.sections || t2.sections.length === 0) {
      t2 = t1;
    }
    const dict1 = UI_TRANSLATIONS[l1] || UI_TRANSLATIONS.ka;
    const dict2 = UI_TRANSLATIONS[l2] || (l2 === 'ru' ? UI_TRANSLATIONS.ru : UI_TRANSLATIONS.en);

    const biMode = `${l1}_${l2}`;
    const vars1 = this.buildResolvedVariables(this.state, l1, biMode);
    const vars2 = this.buildResolvedVariables(this.state, l2, biMode);
    const clauseRefMap = this.buildClauseRefMap(t1.sections);
    const contractLabel1 = dict1['field.contract_number'] || (l1 === 'en' ? 'Contract No.' : (l1 === 'ru' ? 'Договор №' : 'ხელშეკრულების №'));
    const contractLabel2 = dict2['field.contract_number'] || (l2 === 'en' ? 'Contract No.' : (l2 === 'ru' ? 'Договор №' : 'ხელშეკრულების №'));

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page a4-bilingual-page';

    let html = '';
    let secCounter = 0;

    t1.sections.forEach((sec1, idx) => {
      const sec2 = (t2.sections && t2.sections[idx]) ? t2.sections[idx] : sec1;

      if (sec1.type === 'header' || sec1.type === 'commercial_header' || sec1.type === 'vehicle_header' || sec1.type === 'employment_header' || sec1.type === 'real_estate_header') {
        const hasContractNo = Boolean(this.state?.meta?.contract_number && String(this.state.meta.contract_number).trim());
        const cNumHtml1 = hasContractNo ? `<div class="doc-contract-number">${contractLabel1}: <strong>${vars1['{{contract_number}}']}</strong></div>` : '';
        const cNumHtml2 = hasContractNo ? `<div class="doc-contract-number">${contractLabel2}: <strong>${vars2['{{contract_number}}']}</strong></div>` : '';
        html += `
          <div class="bilingual-header-grid">
            <div class="bi-col">
              <h1 class="doc-title">${t1.meta.title}</h1>
              ${cNumHtml1}
              <div class="doc-meta-row"><div>${dict1['field.city']}: <strong>${vars1['{{city}}']}</strong></div><div>${vars1['{{agreement_date}}']}</div></div>
            </div>
            <div class="bi-col">
              <h1 class="doc-title">${t2.meta.title}</h1>
              ${cNumHtml2}
              <div class="doc-meta-row"><div>${dict2['field.city']}: <strong>${vars2['{{city}}']}</strong></div><div>${vars2['{{agreement_date}}']}</div></div>
            </div>
          </div>
        `;
      } else if (sec1.type === 'parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderPartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderPartiesPreamble(this.state, l2, vars2)}</div>
          </div>
        `;
      } else if (sec1.type === 'commercial_parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderCommercialPartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderCommercialPartiesPreamble(this.state, l2, vars2)}</div>
          </div>
        `;
      } else if (sec1.type === 'vehicle_parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderVehiclePartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderVehiclePartiesPreamble(this.state, l2, vars2)}</div>
          </div>
        `;
      } else if (sec1.type === 'employment_parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderEmploymentPartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderEmploymentPartiesPreamble(this.state, l2, vars2)}</div>
          </div>
        `;
      } else if (sec1.type === 'real_estate_parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderRealEstatePartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderRealEstatePartiesPreamble(this.state, l2, vars2)}</div>
          </div>
        `;
      } else if (sec1.type === 'signatures') {
        html += this.buildBilingualSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'commercial_signatures') {
        html += this.buildBilingualCommercialSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'vehicle_signatures') {
        html += this.buildBilingualVehicleSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'employment_signatures') {
        html += this.buildBilingualEmploymentSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'real_estate_signatures') {
        html += this.buildBilingualRealEstateSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'section') {
        secCounter++;
        const sNum = sec1.id.replace('section_', '') || secCounter;

        let rowsHTML = '';
        let activeClauseIdx = 0;

        sec1.clauses.forEach((cl1, cidx) => {
          if (this.isClauseActive(sec1.id, cl1.id, this.state, cl1)) {
            activeClauseIdx++;
            const displayNum = `${sNum}.${activeClauseIdx}`;
            const cl2 = (sec2.clauses && sec2.clauses[cidx]) ? sec2.clauses[cidx] : cl1;

            const textCustom1 = this.getCustomClauseText(cl1.id, cl1.text, this.state, l1);
            const textCustom2 = this.getCustomClauseText(cl2.id, cl2.text, this.state, l2);

            const text1 = this.processTextWithVars(textCustom1, vars1, clauseRefMap);
            const text2 = this.processTextWithVars(textCustom2, vars2, clauseRefMap);

            rowsHTML += `
              <div class="bilingual-clause-row">
                <div class="bi-col"><p class="clause-p"><span class="clause-num">${displayNum}.</span> ${text1}</p></div>
                <div class="bi-col"><p class="clause-p"><span class="clause-num">${displayNum}.</span> ${text2}</p></div>
              </div>
            `;
          }
        });

        if (rowsHTML !== '') {
          html += `
            <div class="bilingual-clause-row bilingual-clause-row--mt-lg">
              <div class="bi-col"><h3 class="section-title section-title--flush">${sec1.title}</h3></div>
              <div class="bi-col"><h3 class="section-title section-title--flush">${sec2.title}</h3></div>
            </div>
            ${rowsHTML}
          `;
        }
      }
    });

    mainPage.innerHTML = html;
    container.appendChild(mainPage);

    this.renderAnnexes(container, l1, true, l2);
  }

  renderAnnexes(container, lang, isBilingual = false, l2 = null) {
    const docType = this.state?.meta?.docType || 'residential_lease';

    if (docType === 'employment_contract') {
      const incA1 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_1 !== false) : true;
      const incA2 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_2 !== false) : true;
      const incA3 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_3 !== false) : true;

      if (incA1) {
        const a1 = document.createElement('div');
        a1.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a1.innerHTML = this.buildEmploymentAnnex1HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a1);
      }
      if (incA2) {
        const a2 = document.createElement('div');
        a2.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a2.innerHTML = this.buildEmploymentAnnex2HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a2);
      }
      if (incA3) {
        const a3 = document.createElement('div');
        a3.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a3.innerHTML = this.buildEmploymentAnnex3HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a3);
      }
      return;
    }

    if (docType === 'vehicle_sale') {
      const incA1 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_1 !== false) : true;
      const incA2 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_2 !== false) : true;
      const incA3 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_3 !== false) : true;

      if (incA1) {
        const a1 = document.createElement('div');
        a1.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a1.innerHTML = this.buildVehicleAnnex1HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a1);
      }
      if (incA2) {
        const a2 = document.createElement('div');
        a2.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a2.innerHTML = this.buildVehicleAnnex2HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a2);
      }
      if (incA3) {
        const a3 = document.createElement('div');
        a3.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a3.innerHTML = this.buildVehicleAnnex3HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a3);
      }
      return;
    }

    if (docType === 'real_estate_sale') {
      const incA1 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_1 !== false) : true;
      const incA2 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_2 !== false) : true;
      const incA3 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_3 !== false) : true;

      if (incA1) {
        const a1 = document.createElement('div');
        a1.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a1.innerHTML = this.buildRealEstateAnnex1HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a1);
      }
      if (incA2) {
        const a2 = document.createElement('div');
        a2.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a2.innerHTML = this.buildRealEstateAnnex2HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a2);
      }
      if (incA3) {
        const a3 = document.createElement('div');
        a3.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
        a3.innerHTML = this.buildRealEstateAnnex3HTML(this.state, lang, isBilingual, l2);
        container.appendChild(a3);
      }
      return;
    }

    const isCommercial = docType === 'commercial_lease';
    const incA1 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_1 !== false) : true;
    const incA2 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_2 !== false) : true;
    const incA3 = (this.state && this.state.annexes) ? (this.state.annexes.include_annex_3 !== false) : true;

    if (incA1) {
      const a1 = document.createElement('div');
      a1.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
      a1.innerHTML = this.buildAnnex1HTML(this.state, lang, isBilingual, l2);
      container.appendChild(a1);
    }
    if (incA2) {
      const a2 = document.createElement('div');
      a2.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
      a2.innerHTML = this.buildAnnex2HTML(this.state, lang, isBilingual, l2);
      container.appendChild(a2);
    }
    if (isCommercial ? Boolean(this.state?.commercial?.guarantor_enabled) : incA3) {
      const a3 = document.createElement('div');
      a3.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
      a3.innerHTML = this.buildAnnex3HTML(this.state, lang, isBilingual, l2);
      container.appendChild(a3);
    }
  }

  // Real Estate Annex 1: Handover Act
  buildRealEstateAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const re = data.real_estate || {};
    const s = data.seller || {};
    const b = data.buyer || {};
    const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
    const isFutureTransfer = !!(re.possession_transfer_date && data.meta?.agreement_date && re.possession_transfer_date > data.meta?.agreement_date);

    const defectsFor = (l) => (data.handover?.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${escapeHTML(resolveTextForLang(d?.description || '', l))}</li>`).join('')
      : (l === 'en' ? '<li>No visual or technical defects identified upon inspection.</li>' : (l === 'ru' ? '<li>Визуальных и технических дефектов при осмотре не выявлено.</li>' : '<li>დათვალიერებისას ხილული ან ტექნიკური ნაკლი არ გამოვლენილა.</li>'));

    const validPhotos = (data.handover?.photos || []).map(safeImageDataUrl).filter(Boolean);
    const photosMarkup = validPhotos.length > 0
      ? `<div class="annex-photos-grid">${validPhotos.map(p => `<img src="${escapeHTML(p)}" class="annex-photo-thumb" alt="Attachment" />`).join('')}</div>`
      : '';

    const elNoRaw = re.el_meter_no || data.handover?.meters?.electricity?.number || re.meter_electricity_sub || re.meter_electricity;
    const elReadRaw = re.el_meter_reading || data.handover?.meters?.electricity?.reading || re.reading_electricity;
    const gasNoRaw = re.gas_meter_no || data.handover?.meters?.gas?.number || re.meter_gas_sub || re.meter_gas;
    const gasReadRaw = re.gas_meter_reading || data.handover?.meters?.gas?.reading || re.reading_gas;
    const waterNoRaw = re.water_meter_no || data.handover?.meters?.cold_water?.number || re.meter_water_sub || re.meter_water;
    const waterReadRaw = re.water_meter_reading || data.handover?.meters?.cold_water?.reading || re.reading_water;

    const mEl = escapeHTML(elNoRaw || '—');
    const mGas = escapeHTML(gasNoRaw || '—');
    const mWater = escapeHTML(waterNoRaw || '—');

    const formatMeterReading = (rawVal, l) => {
      if (isFutureTransfer) {
        return rawVal
          ? escapeHTML(rawVal)
          : (l === 'en' ? '____________ (upon handover)' : (l === 'ru' ? '____________ (при передаче)' : '____________ (ივსება გადაცემისას)'));
      }
      return escapeHTML(rawVal || '—');
    };

    const keysMain = escapeHTML(re.keys_main_count || data.rules?.keys_apartment || '2');
    const keysEntrance = escapeHTML(re.keys_entrance_count || data.rules?.keys_building || '2');
    const keysParking = escapeHTML((re.has_parking || re.parking_included) ? (re.keys_parking_count || '1') : '0');
    const keysMailbox = escapeHTML(re.keys_mailbox_count || '1');

    const cad1 = escapeHTML(re.cadastral_code || data.property?.cadastral_code || '...');

    const getReA1Texts = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const sName = escapeHTML(resolveTextForLang(s.name, l) || '...');
      const bName = escapeHTML(resolveTextForLang(b.name, l) || '...');
      const posDate = re.possession_transfer_date ? formatDate(re.possession_transfer_date, l) : '';
      return {
        label: tr('დანართი №1', 'Annex No. 1', 'Приложение №1'),
        title: tr('უძრავი ქონების ფაქტობრივი მიღება-ჩაბარების აქტი', 'Real Estate Handover-Acceptance Act', 'Акт приёма-передачи недвижимого имущества'),
        addrLbl: tr('მისამართი', 'Address', 'Адрес'),
        cadLbl: tr('საკადასტრო კოდი', 'Cadastral Code', 'Кадастровый код'),
        addr: escapeHTML(resolveTextForLang(re.address || data.property?.address || '...', l)),
        noticeLabel: tr('შენიშვნა', 'Note', 'Примечание'),
        noticeBody: tr(
          `წინამდებარე აქტი წარმოადგენს მიღება-ჩაბარების სტანდარტულ ფორმას/შაბლონს, რომელიც საბოლოოდ შეივსება და ხელმოწერილი იქნება მხარეთა მიერ უძრავი ქონების ფაქტობრივი გადაცემის დღეს (${posDate}-მდე).`,
          `This Act constitutes a standard physical handover form/template, to be finally verified and signed by the Parties upon physical transfer of possession (on or before ${posDate}).`,
          `Настоящий Акт является стандартной формой/шаблоном приёма-передачи, окончательно заполняемой и подписываемой Сторонами в день фактической передачи Имущества (до ${posDate}).`
        ),
        intro: isFutureTransfer
          ? tr(
              `მხარეები თანხმდებიან, რომ ფაქტობრივი გადაცემისას გამყიდველი (<strong>${sName}</strong>) გადასცემს, ხოლო მყიდველი (<strong>${bName}</strong>) ჩაიბარებს უძრავ ქონებას ფაქტობრივ მფლობელობაში შემდეგი მაჩვენებლებით:`,
              `The Parties agree that upon physical handover, the Seller (<strong>${sName}</strong>) transfers and the Buyer (<strong>${bName}</strong>) accepts the Real Estate into physical possession under the following conditions:`,
              `Стороны согласны, что при фактической передаче Продавец (<strong>${sName}</strong>) передает, а Покупатель (<strong>${bName}</strong>) принимает Недвижимое имущество в фактическое владение со следующими показателями:`
            )
          : tr(
              `წინამდებარე აქტით გამყიდველმა (<strong>${sName}</strong>) გადასცა, ხოლო მყიდველმა (<strong>${bName}</strong>) ჩაიბარა უძრავი ქონება ფაქტობრივ მფლობელობაში შემდეგი მდგომარეობით:`,
              `Pursuant to this Act, the Seller (<strong>${sName}</strong>) handed over and the Buyer (<strong>${bName}</strong>) accepted the Real Estate into physical possession in the following condition:`,
              `Настоящим Актом Продавец (<strong>${sName}</strong>) передал, а Покупатель (<strong>${bName}</strong>) принял Недвижимое имущество в фактическое владение в следующем состоянии:`
            ),
        s1: tr('1. კომუნალური მრიცხველები და ჩვენებები', '1. Utility Meters & Initial Readings', '1. Показания коммунальных счетчиков'),
        colUtil: tr('კომუნალური მომსახურება', 'Utility Service', 'Услуга'),
        colMeter: tr('მრიცხველის №', 'Meter Number', '№ счетчика'),
        colRead: tr('ჩვენება ჩაბარებისას', 'Reading upon Handover', 'Показание'),
        rowEl: tr('ელექტროენერგია', 'Electricity', 'Электроэнергия'),
        rowGas: tr('ბუნებრივი აირი', 'Natural Gas', 'Природный газ'),
        rowWater: tr('წყალმომარაგება', 'Water Supply', 'Водоснабжение'),
        s2: tr('2. გასაღებები და უსაფრთხოების წვდომა', '2. Keys and Security Access', '2. Передача ключей и доступа'),
        keysBody: tr(
          `გამყიდველი მყიდველს გადასცემს: შესასვლელი კარის გასაღების <strong>${keysMain}</strong> კომპლექტს; სადარბაზოს/ლიფტის <strong>${keysEntrance}</strong> ელექტრონულ ჩიპს; პარკინგის/შლაგბაუმის <strong>${keysParking}</strong> პულტს; საფოსტო ყუთის <strong>${keysMailbox}</strong> გასაღებს.`,
          `The Seller transfers to the Buyer: Main entrance door key sets: <strong>${keysMain}</strong>; Building entrance / intercom electronic chips: <strong>${keysEntrance}</strong>; Parking / barrier remote controls: <strong>${keysParking}</strong>; Mailbox keys: <strong>${keysMailbox}</strong>.`,
          `Продавец передает Покупателю: комплектов ключей от входной двери: <strong>${keysMain}</strong>; электронных чипов домофона/подъезда: <strong>${keysEntrance}</strong>; пультов паркинга/шлагбаума: <strong>${keysParking}</strong>; ключей от почтового ящика: <strong>${keysMailbox}</strong>.`
        ),
        s3: tr('3. კომუნალური და ბინათმესაკუთრეთა ამხანაგობის დავალიანების არარსებობა', '3. Utility & HOA Clearance Statement', '3. Подтверждение отсутствия задолженностей'),
        hoaBody: (() => {
          const hoaVal = this.formatHoaDebtStatus(re.hoa_debt_status, l);
          const hoaStatusHtml = this.createPlaceholder(
            hoaVal,
            'real_estate.hoa_debt_status',
            tr('ბმა-ის დავალიანების სტატუსი', 'HOA Debt Status', 'Статус задолженности ТСЖ'),
            l
          );
          return tr(
            `გამყიდველი უპირობოდ ადასტურებს, რომ ქონების ფაქტობრივ ჩაბარებამდე დარიცხული ყველა კომუნალური გადასახადი (ელექტროენერგია, გაზი, წყალი, დასუფთავება) და ბინათმესაკუთრეთა ამხანაგობის (ბმა) საწევრო ხარჯი სრულად არის გადახდილი და დაფარული. დავალიანების სტატუსი: ${hoaStatusHtml}.`,
            `The Seller represents and unconditionally warrants that all utility bills, gas, electricity, water, municipal cleaning, and Homeowners’ Association (HOA) dues accrued prior to the date of physical handover have been fully paid and settled in full. HOA debt status: ${hoaStatusHtml}.`,
            `Продавец безоговорочно подтверждает, что все коммунальные платежи (газ, электричество, вода, мусор) и взносы в товарищество собственников жилья (ТСЖ), возникшие до момента передачи, полностью оплачены. Статус задолженности перед ТСЖ: ${hoaStatusHtml}.`
          );
        })(),
        s4: tr('4. ქონების დათვალიერება და დაფიქსირებული ნაკლი', '4. Defects and Inspection Status', '4. Результаты осмотра и выявленные недостатки')
      };
    };

    const t1 = getReA1Texts(lang);
    const defects1 = defectsFor(lang);

    if (!isBilingual || !l2) {
      const rEl = formatMeterReading(elReadRaw, lang);
      const rGas = formatMeterReading(gasReadRaw, lang);
      const rWater = formatMeterReading(waterReadRaw, lang);
      const handoverNoticeMonolingual = isFutureTransfer ? `
        <div class="doc-notice-box">
          <strong>${t1.noticeLabel}:</strong> ${t1.noticeBody}
        </div>
      ` : '';

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row doc-meta-row--mb">
            <div>${t1.addrLbl}: <strong>${t1.addr}</strong></div>
            <div>${dateFormatted1}</div>
          </div>
          <div class="doc-meta-row">
            <div>${t1.cadLbl}: <strong>${cad1}</strong></div>
          </div>
        </div>
        ${handoverNoticeMonolingual}
        <p class="clause-p">${t1.intro}</p>

        <h4 class="doc-subhead">${t1.s1}</h4>
        <table class="doc-table">
          <thead>
            <tr>
              <th>${t1.colUtil}</th>
              <th>${t1.colMeter}</th>
              <th>${t1.colRead}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>${t1.rowEl}</td><td>${mEl}</td><td>${rEl}</td></tr>
            <tr><td>${t1.rowGas}</td><td>${mGas}</td><td>${rGas}</td></tr>
            <tr><td>${t1.rowWater}</td><td>${mWater}</td><td>${rWater}</td></tr>
          </tbody>
        </table>

        <h4 class="doc-subhead">${t1.s2}</h4>
        <p class="clause-p">${t1.keysBody}</p>

        <h4 class="doc-subhead">${t1.s3}</h4>
        <p class="clause-p">${t1.hoaBody}</p>

        <h4 class="doc-subhead">${t1.s4}</h4>
        <ul class="doc-list doc-list--flush">${defects1}</ul>
        ${photosMarkup}

        ${this.buildRealEstateSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Real Estate Annex 1
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
    const dateFormatted2 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l2) : '';
    const t2 = getReA1Texts(l2);
    const defects2 = defectsFor(l2);

    const formatMeterReadingBi = (rawVal) => {
      const r1 = formatMeterReading(rawVal, lang);
      const r2 = formatMeterReading(rawVal, l2);
      return r1 === r2 ? r1 : `${r1} / ${r2}`;
    };
    const rElBi = formatMeterReadingBi(elReadRaw);
    const rGasBi = formatMeterReadingBi(gasReadRaw);
    const rWaterBi = formatMeterReadingBi(waterReadRaw);

    const handoverNoticeBilingual = isFutureTransfer ? `
      <div class="doc-notice-box">
        <strong>${t1.noticeLabel} / ${t2.noticeLabel}:</strong> ${t1.noticeBody} / ${t2.noticeBody}
      </div>
    ` : '';

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${t1.addr}</strong></div><div>${dateFormatted1}</div></div>
          <div class="doc-meta-row"><div>${dict1['field.cadastral_code']}: <strong>${cad1}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${t2.addr}</strong></div><div>${dateFormatted2}</div></div>
          <div class="doc-meta-row"><div>${dict2['field.cadastral_code']}: <strong>${cad1}</strong></div></div>
        </div>
      </div>
      ${handoverNoticeBilingual}

      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.intro}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.intro}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s1}</h4></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s1}</h4></div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th>${t1.colUtil} / ${t2.colUtil}</th>
            <th>${t1.colMeter} / ${t2.colMeter}</th>
            <th>${t1.colRead} / ${t2.colRead}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>${t1.rowEl} / ${t2.rowEl}</td><td>${mEl}</td><td>${rElBi}</td></tr>
          <tr><td>${t1.rowGas} / ${t2.rowGas}</td><td>${mGas}</td><td>${rGasBi}</td></tr>
          <tr><td>${t1.rowWater} / ${t2.rowWater}</td><td>${mWater}</td><td>${rWaterBi}</td></tr>
        </tbody>
      </table>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s2}</h4><p class="clause-p">${t1.keysBody}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s2}</h4><p class="clause-p">${t2.keysBody}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s3}</h4><p class="clause-p">${t1.hoaBody}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s3}</h4><p class="clause-p">${t2.hoaBody}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s4}</h4><ul class="doc-list doc-list--flush">${defects1}</ul></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s4}</h4><ul class="doc-list doc-list--flush">${defects2}</ul></div>
      </div>
      ${photosMarkup}

      ${this.buildBilingualRealEstateSignaturesBlock(data, lang, l2)}
    `;
  }

  // Real Estate Annex 2: Furniture and Appliances List
  buildRealEstateAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const re = data.real_estate || {};
    const items = (data.inventory || []).filter(item => item.description && item.description.trim() !== '');

    const getTexts = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      return {
        label: tr('დანართი №2', 'Annex No. 2', 'Приложение №2'),
        title: tr('ავეჯის, ჩაშენებული ტექნიკისა და ინვენტარის ნუსხა', 'Furniture, Fixtures & Appliances Inventory List', 'Опись мебели, техники и инвентаря'),
        noteHeading: tr('შენიშვნები და გარანტიები', 'Terms & Guarantees', 'Условия и гарантии'),
        n1: tr(
          '1. ნუსხაში მითითებული ავეჯი, ტექნიკა და ინვენტარი მყიდველს საკუთრებაში გადაეცემა უძრავ ქონებასთან ერთად და მათი ღირებულება სრულად შედის ნასყიდობის ფასში.',
          '1. All furniture, fixtures, and appliances listed herein are transferred into the Buyer’s ownership together with the Real Estate. Their full value is included in the purchase price.',
          '1. Вся указанная мебель и бытовая техника передаются в собственность Покупателя вместе с Недвижимостью; их стоимость полностью включена в покупную цену.'
        ),
        n2: tr(
          '2. გამყიდველი იძლევა გარანტიას, რომ ნუსხაში შეტანილი ნივთები არის გამართულ მდგომარეობაში, თავისუფალია ყადაღისა და მესამე პირთა უფლებრივი ტვირთისგან.',
          '2. The Seller warrants that all listed items are operational, undamaged, and free from any third-party claims, arrest, or encumbrances.',
          '2. Продавец гарантирует, что имущество находится в исправном состоянии и свободно от залогов, арестов и притязаний третьих лиц.'
        ),
        empty: tr('ნუსხა ცარიელია (ქონება გადაეცემა ავეჯისა და ტექნიკის გარეშე)', 'No items listed (Real Estate transferred without furniture/appliances)', 'Имущество не указано (недвижимость передается без мебели)'),
        noSerialLong: tr('სერიული ნომრის გარეშე (იდენტიფიცირდება ფაქტობრივი დათვალიერებით / ფოტოფიქსაციით)', 'No serial (identified by physical inspection / photos)', 'Без серийного № (идентифицируется при осмотре / фото)'),
        noSerialShort: tr('სერიული ნომრის გარეშე', 'No serial', 'Без серийного №'),
        colItem: tr('დასახელება', 'Item Description', 'Наименование'),
        colQty: tr('რაოდ.', 'Qty', 'Кол.'),
        colSerial: tr('მოდელი / სერიული №', 'Model / Serial No.', 'Модель / Серийный №'),
        colCond: tr('მდგომარეობა', 'Condition', 'Состояние'),
        colNote: tr('შენიშვნა', 'Remarks', 'Примечание')
      };
    };

    const t1 = getTexts(lang);

    if (!isBilingual || !l2) {
      let rows = items.map((item, i) => {
        const serialText = (item.serial && item.serial.trim() !== '')
          ? escapeHTML(item.serial)
          : t1.noSerialLong;
        return `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHTML(resolveTextForLang(item.description || '', lang))}</strong></td>
          <td>${escapeHTML(item.quantity || '1')}</td>
          <td>${serialText}</td>
          <td>${this.getInventoryConditionText(item.condition, lang)}</td>
          <td>${escapeHTML(resolveTextForLang(item.note || '—', lang))}</td>
        </tr>
      `;
      }).join('');

      if (rows === '') {
        rows = `<tr><td colspan="6" class="doc-cell-center">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, lang) || '...')}</strong></div>
          </div>
        </div>
        <table class="doc-table">
          <thead>
            <tr>
              <th class="col-w-25">№</th>
              <th>${t1.colItem}</th>
              <th class="col-w-40">${t1.colQty}</th>
              <th>${t1.colSerial}</th>
              <th class="col-w-90">${t1.colCond}</th>
              <th>${t1.colNote}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 class="doc-subhead">${t1.noteHeading}</h4>
        <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        ${this.buildRealEstateSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Real Estate Annex 2
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
    const t2 = getTexts(l2);

    let rowsBi = items.map((item, i) => {
      const desc1 = resolveTextForLang(item.description || '', lang);
      const desc2 = resolveTextForLang(item.description || '', l2);
      const descBi = desc1 === desc2 ? desc1 : `${desc1} / ${desc2}`;
      const c1 = this.getInventoryConditionText(item.condition, lang);
      const c2 = this.getInventoryConditionText(item.condition, l2);
      const condBi = c1 === c2 ? c1 : `${c1} / ${c2}`;
      const note1 = resolveTextForLang(item.note || '—', lang);
      const note2 = resolveTextForLang(item.note || '—', l2);
      const noteBi = (note1 === '—' && note2 === '—') ? '—' : (note1 === note2 ? note1 : `${note1} / ${note2}`);
      const serialBi = (item.serial && item.serial.trim() !== '') ? escapeHTML(item.serial) : `${t1.noSerialShort} / ${t2.noSerialShort}`;
      return `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHTML(descBi)}</strong></td>
          <td>${escapeHTML(item.quantity || '1')}</td>
          <td>${serialBi}</td>
          <td>${condBi}</td>
          <td>${escapeHTML(noteBi)}</td>
        </tr>
      `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="6" class="doc-cell-center">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, lang) || '...')}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, l2) || '...')}</strong></div></div>
        </div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th class="col-w-25">№</th>
            <th>${t1.colItem} / ${t2.colItem}</th>
            <th class="col-w-50">${t1.colQty} / ${t2.colQty}</th>
            <th>${t1.colSerial} / ${t2.colSerial}</th>
            <th class="col-w-120">${t1.colCond} / ${t2.colCond}</th>
            <th>${t1.colNote} / ${t2.colNote}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row bilingual-clause-row--mt-md">
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t1.noteHeading}</h4>
          <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        </div>
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t2.noteHeading}</h4>
          <p class="clause-p">${t2.n1}<br>${t2.n2}</p>
        </div>
      </div>
      ${this.buildBilingualRealEstateSignaturesBlock(data, lang, l2)}
    `;
  }

  // Real Estate Annex 3: Payment Schedule / Earnest Money / Mortgage Addendum
  buildRealEstateAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const re = data.real_estate || {};
    const s = data.seller || {};
    const rawReCurr = re.currency || 'USD';
    const reCurr = escapeHTML(rawReCurr);
    const pPlan = re.payment_model || re.payment_plan || 'full';

    const labelFor = (l) => l === 'en' ? 'Annex No. 3' : (l === 'ru' ? 'Приложение №3' : 'დანართი №3');
    const titleFor = (l) => l === 'en' ? 'Payment Schedule & Financial Settlement Agreement' : (l === 'ru' ? 'График расчетов и финансовые условия' : 'ანგარიშსწორების გრაფიკი და ფინანსური შეთანხმება');
    const totalPriceLblFor = (l) => l === 'en' ? 'Total Purchase Price' : (l === 'ru' ? 'Полная цена' : 'სრული ნასყიდობის ფასი');

    const getScheduleHTML = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      if (pPlan === 'advance' || pPlan === 'advance_remainder' || pPlan === 'advance_earnest') {
        const isEarnest = re.advance_is_earnest_money !== false;
        const advDate = (re.advance_payment_date || re.advance_deadline)
          ? formatDate(re.advance_payment_date || re.advance_deadline, l)
          : tr('ხელშეკრულების ხელმოწერისას', 'Upon signing', 'При подписании');
        const remDate = (re.remainder_date || re.remainder_deadline)
          ? formatDate(re.remainder_date || re.remainder_deadline, l)
          : tr('საჯარო რეესტრში რეგისტრირებული ამონაწერის მიღებისთანავე', 'Upon receipt of registered NAPR extract', 'При получении зарегистрированной выписки из Реестра');
        const advVal = escapeHTML(re.earnest_money_amount || re.advance_amount || '0');
        const schedTitle = isEarnest
          ? tr('ბეს (ავანსისა) და დარჩენილი თანხის გადახდის გრაფიკი', 'Earnest Money & Remainder Settlement Schedule', 'График задатка и окончательного расчета')
          : tr('ავანსისა და დარჩენილი თანხის გადახდის გრაფიკი', 'Advance Payment & Remainder Settlement Schedule', 'График аванса и окончательного расчета');
        const stage1Label = isEarnest
          ? tr('ბე (ავანსი)', 'Earnest Money (Be)', 'Задаток (Бе)')
          : tr('ავანსი', 'Advance Payment', 'Аванс');
        const stage1Cond = isEarnest
          ? tr('ბე სამოქალაქო კოდექსის 421-423-ე მუხლებით', 'Earnest money pursuant to Arts. 421-423 CCG', 'Задаток согласно ст. 421-423 ГК Грузии')
          : tr('უბრალო ავანსი ნასყიდობის ფასის ანგარიშში', 'Simple advance towards the purchase price', 'Простой аванс в счет покупной цены');
        const stageNote = isEarnest
          ? tr(
              'საქართველოს სამოქალაქო კოდექსის 421-423-ე მუხლების შესაბამისად, თუ ხელშეკრულება არ შესრულდება მყიდველის ბრალით, ბე რჩება გამყიდველს. ხოლო თუ ხელშეკრულება არ შესრულდება გამყიდველის ბრალით, იგი ვალდებულია მყიდველს დაუბრუნოს ბეს ორმაგი ოდენობა (200%).',
              'Pursuant to Articles 421–423 of the Civil Code of Georgia, if the transaction fails due to the Buyer’s fault, the earnest money remains with the Seller. If due to the Seller’s fault, the Seller must immediately refund double the amount (200%) to the Buyer.',
              'В соответствии со статьями 421–423 Гражданского кодекса Грузии, при срыве сделки по вине Покупателя задаток остается у Продавца; по вине Продавца — возвращается Покупателю в двойном размере.'
            )
          : tr(
              'გადახდილი თანხა წარმოადგენს უბრალო ავანსს ნასყიდობის ფასის ანგარიშში და არ ატარებს ბეს (სსკ 421–423-ე მუხლები) სამართლებრივ ძალას; გარიგების შეწყვეტის ან არშედგომის შემთხვევაში ავანსი ექვემდებარება სრულ დაბრუნებას მყიდველისათვის.',
              'The paid amount constitutes a simple advance payment towards the purchase price and does not carry the legal effect of earnest money (CCG Arts. 421–423); if the transaction is cancelled or does not proceed, the advance is refundable in full to the Buyer.',
              'Уплаченная сумма является простым авансом в счет покупной цены и не имеет правовой силы задатка (ст. 421–423 ГК Грузии); в случае расторжения или незаключения сделки аванс подлежит полному возврату Покупателю.'
            );
        return `
          <div class="doc-section">
            <h3 class="section-title">${schedTitle}</h3>
            <table class="doc-table">
              <thead>
                <tr><th>${tr('ეტაპი', 'Stage', 'Этап')}</th><th>${tr('თანხა', 'Amount', 'Сумма')}</th><th>${tr('ვადა', 'Due Date', 'Срок')}</th><th>${tr('პირობა', 'Status / Condition', 'Условие')}</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. ${stage1Label}</strong></td><td><strong>${advVal} ${reCurr}</strong></td><td>${escapeHTML(advDate)}</td><td>${stage1Cond}</td></tr>
                <tr><td><strong>2. ${tr('დარჩენილი თანხა', 'Remainder Balance', 'Остаток суммы')}</strong></td><td><strong>${escapeHTML(re.remainder_amount || '0')} ${reCurr}</strong></td><td>${escapeHTML(remDate)}</td><td>${tr('საჯარო რეესტრიდან მყიდველის სახელზე რეგისტრირებული ამონაწერის მიღებისთანავე', 'Upon receipt of registered NAPR extract confirming Buyer’s unencumbered title', 'По получении зарегистрированной выписки из Публичного реестра на имя Покупателя')}</td></tr>
              </tbody>
            </table>
            <p class="clause-p clause-p--mt">${stageNote}</p>
          </div>
        `;
      }
      if (pPlan === 'mortgage' || pPlan === 'bank_mortgage') {
        const mDays = escapeHTML(re.mortgage_disbursement_days || '5');
        const mDate = re.mortgage_deadline
          ? formatDate(re.mortgage_deadline, l)
          : tr(`სარეგისტრაციო წარმოების დასრულებიდან ${mDays} სამუშაო დღეში`, `Within ${mDays} business days after registration`, `В течение ${mDays} рабочих дней после регистрации`);
        const ownFunds = escapeHTML(re.mortgage_own_funds || re.own_equity_amount || re.advance_amount || '0');
        const loanAmt = escapeHTML(re.mortgage_loan_amount || re.mortgage_amount || '0');
        const mBank = escapeHTML(resolveTextForLang(re.mortgage_bank_name || re.mortgage_bank, l) || tr('ბანკი', 'Bank', 'Банк'));
        return `
          <div class="doc-section">
            <h3 class="section-title">${tr('საბანკო იპოთეკური ანგარიშსწორების პირობები', 'Bank Mortgage Settlement Structure', 'Условия банковского ипотечного финансирования')}</h3>
            <table class="doc-table">
              <thead>
                <tr><th>${tr('დაფინანსების წყარო', 'Source of Funds', 'Источник средств')}</th><th>${tr('თანხა', 'Amount', 'Сумма')}</th><th>${tr('ჩარიცხვის პირობა', 'Disbursement Terms', 'Условия перечисления')}</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. ${tr('მყიდველის პირადი თანამონაწილეობა', 'Buyer’s Own Funds (Down Payment)', 'Собственные средства (первый взнос)')}</strong></td><td><strong>${ownFunds} ${reCurr}</strong></td><td>${tr('იხდება ხელშეკრულების ხელმოწერისთანავე', 'Paid upon signing this Agreement', 'Оплачивается при подписании договора')}</td></tr>
                <tr><td><strong>2. ${tr('საბანკო იპოთეკური სესხი', 'Bank Mortgage Loan', 'Ипотечный кредит банка')}</strong></td><td><strong>${loanAmt} ${reCurr}</strong></td><td>${tr(`ბანკი: ${mBank} (ჩარიცხვის ვადა: ${mDate})`, `Bank: ${mBank} (deadline: ${mDate})`, `Банк: ${mBank} (срок: ${mDate})`)}</td></tr>
              </tbody>
            </table>
            <p class="clause-p clause-p--mt">${tr(
              'მხარეები თანხმდებიან, რომ მყიდველი ქონებას იძენს დამფინანსებელი ბანკის იპოთეკური სესხით. გამყიდველი თანხმობას აცხადებს მყიდველზე საკუთრების რეგისტრაციასთან ერთად დარეგისტრირდეს ბანკის იპოთეკა, რის შემდეგაც ბანკი სესხის თანხას პირდაპირ ჩარიცხავს გამყიდველის საბანკო ანგარიშზე.',
              'The Parties agree that the Buyer purchases the Property with a mortgage loan approved by the financing Bank. The Seller agrees to register ownership to the Buyer with simultaneous registration of the Bank’s mortgage, whereupon the Bank transfers the loan amount directly to the Seller’s verified IBAN.',
              'Стороны согласны, что покупка осуществляется с привлечением банковского ипотечного кредита. Продавец согласен на регистрацию перехода права собственности с одновременной регистрацией ипотеки Банка, после чего Банк переводит средства напрямую на счет Продавца.'
            )}</p>
          </div>
        `;
      }
      if (pPlan === 'installments' || pPlan === 'installment') {
        const instList = (re.installments && re.installments.length > 0) ? re.installments : (data.installments || []);
        const instRows = instList.map((inst, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${inst.date ? formatDate(inst.date, l) : tr(`თვე ${idx + 1}`, `Month ${idx + 1}`, `Месяц ${idx + 1}`)}</td>
            <td class="doc-cell-right"><strong>${escapeHTML(inst.total || inst.amount || '0')} ${reCurr}</strong></td>
            <td class="doc-cell-right">${escapeHTML(inst.principal || '—')}</td>
            <td class="doc-cell-right">${escapeHTML(inst.interest || '0')}</td>
            <td class="doc-cell-right">${escapeHTML(inst.remaining || '—')}</td>
          </tr>
        `).join('');
        return `
          <div class="doc-section">
            <h3 class="section-title">${tr('შიდა განვადების გადახდის გრაფიკი', 'Installment Payment Schedule', 'График рассрочки платежей')}</h3>
            <table class="doc-table">
              <thead>
                <tr><th>№</th><th>${tr('თარიღი', 'Due Date', 'Дата')}</th><th class="doc-cell-right">${tr('შენატანი', 'Payment', 'Платеж')}</th><th class="doc-cell-right">${tr('ძირი', 'Principal', 'Основной долг')}</th><th class="doc-cell-right">${tr('პროცენტი', 'Interest', 'Процент')}</th><th class="doc-cell-right">${tr('ნაშთი', 'Remaining', 'Остаток')}</th></tr>
              </thead>
              <tbody>${instRows || `<tr><td colspan="6" class="doc-cell-center">${tr('განვადების გრაფიკი არ არის შევსებული', 'Installment schedule details not set', 'График рассрочки не заполнен')}</td></tr>`}</tbody>
            </table>
            <p class="clause-p clause-p--mt">${tr(
              'საქართველოს სამოქალაქო კოდექსის 505–508-ე მუხლების შესაბამისად (განვადებით ნასყიდობა), უძრავ ქონებაზე საკუთრების უფლება მყიდველზე საბოლოოდ რეგისტრირდება წინამდებარე გრაფიკით გათვალისწინებული თანხის სრულად დაფარვის შემდეგ, თუ მხარეთა მიერ არ არის შეთანხმებული სამომავლო საკუთრების წინასწარი რეგისტრაცია ან იპოთეკა.',
              'Pursuant to Articles 505–508 of the Civil Code of Georgia (Installment Sale), final ownership of the Real Estate shall be registered to the Buyer upon full satisfaction of all installment payments under this schedule, unless preliminary ownership registration or a mortgage is registered as agreed by the Parties.',
              'Согласно статьям 505–508 Гражданского кодекса Грузии (купля-продажа в рассрочку), окончательное право собственности на Недвижимость регистрируется за Покупателем после полной уплаты всех взносов по настоящему графику, если Сторонами не согласована предварительная регистрация права собственности или ипотека.'
            )}</p>
          </div>
        `;
      }
      const bankDisp = escapeHTML(resolveTextForLang(re.bank_name || data.rent?.bank_name, l) || '...');
      const ibanDisp = escapeHTML(re.iban || data.rent?.iban || '...');
      const holderDisp = escapeHTML(resolveTextForLang(re.account_holder || s.name, l) || '...');
      return `
        <div class="doc-section">
          <h3 class="section-title">${tr('ერთდროული სრული ანგარიშსწორების პირობები', 'One-Time Full Settlement Confirmation', 'Условия единовременного полного расчета')}</h3>
          <p class="clause-p">${tr(
            `უძრავი ქონების ნასყიდობის სრული საფასური (${escapeHTML(re.price || '0')} ${reCurr}) მყიდველის მიერ სრულად იფარება ხელშეკრულების ხელმოწერისა და საჯარო რეესტრის ეროვნულ სააგენტოში საკუთრების უფლების რეგისტრაციის განცხადების წარდგენის დღეს, გამყიდველის საბანკო ანგარიშზე ჩარიცხვით: ბანკი: ${bankDisp}, IBAN: ${ibanDisp}, მიმღები: ${holderDisp}.`,
            `The purchase price of the Real Estate (${escapeHTML(re.price || '0')} ${reCurr}) shall be paid in full by the Buyer on the date of signing this Agreement and submitting the application for ownership registration to the National Agency of Public Registry, via bank wire transfer to the Seller’s verified account: Bank: ${bankDisp}, IBAN: ${ibanDisp}, Beneficiary: ${holderDisp}.`,
            `Покупная цена Недвижимости (${escapeHTML(re.price || '0')} ${reCurr}) оплачивается Покупателем в полном объеме в день подписания настоящего Договора и подачи заявления о регистрации права собственности в Национальное агентство публичного реестра безналичным переводом на счет Продавца: Банк: ${bankDisp}, IBAN: ${ibanDisp}, Получатель: ${holderDisp}.`
          )}</p>
        </div>
      `;
    };

    const getSpecialHTML = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const specialItems = [];
      if (rawReCurr !== 'GEL') {
        specialItems.push(tr(
          'ანგარიშსწორების ვალუტა: საქართველოს კანონმდებლობის შესაბამისად, ანგარიშსწორება საქართველოს ტერიტორიაზე წარმოებს ეროვნულ ვალუტაში (ლარი) გადახდის დღეს ეროვნული ბანკის ოფიციალური კურსით.',
          'Settlement Currency: Pursuant to the Organic Law on the National Bank of Georgia, settlement within Georgia is effected in Georgian Lari (GEL) at the official NBG exchange rate on payment date.',
          'Валюта расчетов: Согласно законодательству Грузии, расчеты производятся в лари (GEL) по официальному курсу НБГ на день оплаты.'
        ));
      }
      specialItems.push(tr(
        'უპირატესობის წესი: ციფრობრივ და სიტყვიერ თანხებს შორის შეუსაბამობისას უპირატესობა ენიჭება სიტყვიერ ჩანაწერს.',
        'Words Priority: If any discrepancy exists between numbers and words, the amount in words strictly prevails.',
        'Приоритет прописи: При расхождении между суммой цифрами и прописью приоритет имеет сумма прописью.'
      ));
      if (re.payment_method === 'escrow') {
        specialItems.push(tr(
          'ესქრო/გარანტიიდან თანხის განაღდება: საბანკო ესქროდან თანხის გადარიცხვა გამყიდველის სასარგებლოდ ხორციელდება მხოლოდ საჯარო რეესტრიდან მყიდველის სახელზე საკუთრების სუფთა ამონაწერის (უფლებრივი ტვირთის გარეშე) წარდგენისას.',
          'Escrow Release Condition: Funds deposited into escrow/guarantee are released to the Seller only upon presentation of a clean, certified extract from the Public Registry confirming registration of Buyer’s unencumbered title.',
          'Условие эскроу: Средства с эскроу выплачиваются Продавцу исключительно после предоставления чистой выписки из Публичного реестра о праве собственности Покупателя.'
        ));
      }
      const numbered = specialItems.map((txt, idx) => `${idx + 1}. ${txt}`).join('<br>');
      return `
        <div class="doc-section doc-section--special">
          <h4 class="doc-subhead--upper">
            ${tr('სპეციალური ფინანსური პირობები და ანგარიშსწორების წესი', 'Special Financial & Settlement Terms', 'Особые финансовые условия и порядок расчетов')}
          </h4>
          <p class="clause-p clause-p--note">${numbered}</p>
        </div>
      `;
    };

    if (isBilingual && l2) {
      const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
      const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
      const dateFormatted2 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l2) : '';
      return `
        <div class="bilingual-header-grid annex-header">
          <div class="bi-col">
            <div class="annex-label">${labelFor(lang)}</div>
            <h2 class="doc-title">${titleFor(lang)}</h2>
            <div class="doc-meta-row doc-meta-row--mb-sm">
              <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, lang) || '...')}</strong></div>
              <div>${dateFormatted1}</div>
            </div>
            <div class="doc-meta-row">
              <div>${totalPriceLblFor(lang)}: <strong>${escapeHTML(re.price || '0')} ${reCurr}</strong></div>
            </div>
          </div>
          <div class="bi-col">
            <div class="annex-label">${labelFor(l2)}</div>
            <h2 class="doc-title">${titleFor(l2)}</h2>
            <div class="doc-meta-row doc-meta-row--mb-sm">
              <div>${dict2['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, l2) || '...')}</strong></div>
              <div>${dateFormatted2}</div>
            </div>
            <div class="doc-meta-row">
              <div>${totalPriceLblFor(l2)}: <strong>${escapeHTML(re.price || '0')} ${reCurr}</strong></div>
            </div>
          </div>
        </div>
        <div class="bilingual-clause-row">
          <div class="bi-col">${getScheduleHTML(lang)}</div>
          <div class="bi-col">${getScheduleHTML(l2)}</div>
        </div>
        <div class="bilingual-clause-row">
          <div class="bi-col">${getSpecialHTML(lang)}</div>
          <div class="bi-col">${getSpecialHTML(l2)}</div>
        </div>
        ${this.buildBilingualRealEstateSignaturesBlock(data, lang, l2)}
      `;
    }

    const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
    return `
      <div class="doc-header-block annex-header">
        <div class="annex-label">${labelFor(lang)}</div>
        <h2 class="doc-title">${titleFor(lang)}</h2>
        <div class="doc-meta-row doc-meta-row--mb">
          <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(re.address || data.property?.address, lang) || '...')}</strong></div>
          <div>${dateFormatted1}</div>
        </div>
        <div class="doc-meta-row">
          <div>${totalPriceLblFor(lang)}: <strong>${escapeHTML(re.price || '0')} ${reCurr}</strong></div>
        </div>
      </div>
      ${getScheduleHTML(lang)}
      ${getSpecialHTML(lang)}
      ${this.buildRealEstateSignaturesBlockHTML(data, lang)}
    `;
  }

  // Vehicle Annex 1: Handover Act
  buildVehicleAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const v = data.vehicle || {};
    const s = data.seller || {};
    const b = data.buyer || {};

    const defectsFor = (l) => {
      const list = [];
      if (v.defects_list && String(v.defects_list).trim() !== '') {
        list.push(resolveTextForLang(String(v.defects_list).trim(), l));
      }
      if (data.handover?.defects && data.handover.defects.length > 0) {
        data.handover.defects.forEach(d => {
          if (d?.description && String(d.description).trim() !== '') {
            list.push(resolveTextForLang(d.description, l));
          }
        });
      }
      if (list.length > 0) {
        return list.map((txt, i) => `<li>${i + 1}. ${escapeHTML(txt)}</li>`).join('');
      }
      return `<li>${l === 'en' ? 'No visual or technical defects identified.' : (l === 'ru' ? 'Визуальных и технических дефектов не выявлено.' : 'ნაკლი არ გამოვლენილა.')}</li>`;
    };

    const validPhotos = (data.handover?.photos || []).map(safeImageDataUrl).filter(Boolean);
    const photosMarkup = validPhotos.length > 0
      ? `<div class="annex-photos-grid">${validPhotos.map(p => `<img src="${escapeHTML(p)}" class="annex-photo-thumb" alt="Attachment" />`).join('')}</div>`
      : '';

    const chkLabels = [
      { key: 'chk_lights', ka: 'გარე და შიდა განათება (ფარები, ციმციმები)', en: 'Exterior & interior lighting (headlights, signals)', ru: 'Наружное и внутреннее освещение (фары, поворотники)' },
      { key: 'chk_brakes', ka: 'სამუხრუჭე სისტემა და სადგომი მუხრუჭი', en: 'Braking system & parking brake', ru: 'Тормозная система и стояночный тормоз' },
      { key: 'chk_steering', ka: 'საჭის მართვა და სავალი ნაწილი', en: 'Steering & suspension', ru: 'Рулевое управление и ходовая часть' },
      { key: 'chk_ac', ka: 'კონდიციონერი, კლიმატ-კონტროლი და გათბობა', en: 'Air conditioning, climate control & heating', ru: 'Кондиционер, климат-контроль и отопление' },
      { key: 'chk_windows', ka: 'მინების ელ. ამწეები და სარკეები', en: 'Power windows & mirrors', ru: 'Электростеклоподъемники и зеркала' },
      { key: 'chk_audio', ka: 'აუდიო სისტემა, მულტიმედია და ეკრანი', en: 'Audio system, multimedia & display', ru: 'Аудиосистема, мультимедиа и дисплей' },
      { key: 'chk_spare', ka: 'სათადარიგო საბურავი, დომკრატი და ქანჩი', en: 'Spare tire, jack & wheel wrench', ru: 'Запасное колесо, домкрат и баллонный ключ' }
    ];

    const getTexts = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const sName = escapeHTML(resolveTextForLang(s.name, l) || '...');
      const bName = escapeHTML(resolveTextForLang(b.name, l) || '...');
      return {
        label: tr('დანართი №1', 'Annex No. 1', 'Приложение №1'),
        title: tr('ავტომობილის მიღება-ჩაბარების აქტი', 'Vehicle Handover-Acceptance Act', 'Акт приёма-передачи транспортного средства'),
        placeLabel: tr('ადგილი', 'Location', 'Место'),
        vehLabel: tr('ავტომობილი', 'Vehicle', 'Автомобиль'),
        plateLabel: tr('სახ. №', 'Plate No.', 'Гос. №'),
        intro: tr(
          `წინამდებარე აქტით გამყიდველმა (<strong>${sName}</strong>) გადასცა, ხოლო მყიდველმა (<strong>${bName}</strong>) ჩაიბარა ზემოაღნიშნული სატრანსპორტო საშუალება შემდეგი ფაქტობრივი მდგომარეობით:`,
          `Pursuant to this Act, the Seller (<strong>${sName}</strong>) handed over and the Buyer (<strong>${bName}</strong>) accepted the aforementioned Vehicle in the following actual condition:`,
          `Настоящим Актом Продавец (<strong>${sName}</strong>) передал, а Покупатель (<strong>${bName}</strong>) принял указанное транспортное средство в следующем фактическом состоянии:`
        ),
        h1: tr('1. ტექნიკური მონაცემები და წვდომა გადაცემისას', '1. Technical Data & Access upon Handover', '1. Технические данные и доступ при передаче'),
        colParam: tr('პარამეტრი', 'Parameter', 'Параметр'),
        colVal: tr('მაჩვენებელი', 'Value', 'Значение'),
        rowOdo: tr('გარბენი გადაცემის მომენტში (ოდომეტრი)', 'Odometer reading at handover', 'Пробег при передаче (одометр)'),
        unitKm: tr('კმ / მილი', 'km / mi', 'км / миль'),
        rowFuel: tr('საწვავის დონე ავზში', 'Fuel tank level', 'Уровень топлива'),
        rowKeys: tr('გასაღებების რაოდენობა', 'Number of keys', 'Количество ключей'),
        rowSpareKeys: tr('სათადარიგო გასაღებები', 'Spare keys', 'Запасные ключи'),
        unitPcs: tr('ცალი', 'pcs', 'шт.'),
        rowAlarm: tr('დაცვის სისტემა / სიგნალიზაციის პულტი', 'Security / alarm remote', 'Сигнализация / брелок'),
        h2: tr('2. ძირითადი კვანძებისა და აღჭურვილობის შემოწმება', '2. Inspection of Major Systems & Equipment', '2. Проверка основных узлов и оборудования'),
        colSys: tr('კვანძი / სისტემა', 'System / Component', 'Узел / система'),
        colRes: tr('შემოწმების შედეგი', 'Inspection Result', 'Результат проверки'),
        okText: tr('✔️ გამართულია', '✔️ Functional / OK', '✔️ Исправно'),
        badText: tr('❌ საჭიროებს შემოწმებას', '❌ Needs inspection', '❌ Требует проверки'),
        h3: tr('3. გამოვლენილი ნაკლი და ვიზუალური დეფექტები', '3. Disclosed Defects & Visual Remarks', '3. Выявленные дефекты и замечания'),
        h4: tr('4. ფოტოფიქსაცია', '4. Photographic Documentation', '4. Фотофиксация'),
        photosText: validPhotos.length > 0
          ? tr(
              `აქტს ერთვის ფოტოები (${validPhotos.length} ცალი): VIN დაფა, ოდომეტრი, ექსტერიერის 4 მხარე, სალონი, ძრავის განყოფილება.`,
              `Attached photographs (${validPhotos.length}): VIN plate, odometer, exterior views, interior, and engine bay.`,
              `К акту прилагаются фотографии (${validPhotos.length} шт.): табличка VIN, одометр, экстерьер, салон, моторный отсек.`
            )
          : tr('ფოტოფიქსაცია არ განხორციელებულა.', 'No photographs attached.', 'Фотофиксация не проводилась.'),
        h5: tr('5. დასკვნა და დადასტურება', '5. Confirmation & Acceptance', '5. Заключение и подтверждение'),
        outro: tr(
          'მყიდველი ადასტურებს, რომ ავტომობილი პირადად დაათვალიერა, შეამოწმა მისი ტექნიკური და ვიზუალური მდგომარეობა და ჩაიბარა იგი წინამდებარე აქტში აღწერილი სახით.',
          'The Buyer confirms having personally inspected the Vehicle, verified its technical and visual condition, and accepted it in the condition described herein.',
          'Покупатель подтверждает, что лично осмотрел автомобиль, проверил его техническое и визуальное состояние и принял его в состоянии, указанном в настоящем Акте.'
        )
      };
    };

    const trVal = (val, kaDef, enDef, ruDef, l) => val
      ? escapeHTML(resolveTextForLang(val, l))
      : (l === 'en' ? enDef : (l === 'ru' ? ruDef : kaDef));

    const hasSpareKeys = Boolean(v.spare_keys && String(v.spare_keys).trim() !== '');

    if (!isBilingual || !l2) {
      const t1 = getTexts(lang);
      const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
      const odo1 = this.createPlaceholder(v.mileage, 'vehicle.mileage', lang === 'en' ? 'Odometer' : (lang === 'ru' ? 'Одометр' : 'ოდომეტრი'), lang);
      const fuel1 = this.createPlaceholder(v.fuel_level || '1/2', 'vehicle.fuel_level', t1.rowFuel, lang);
      const keys1 = this.createPlaceholder(v.keys_count || '2', 'vehicle.keys_count', '2', lang);
      const spareKeysRow1 = hasSpareKeys
        ? `<tr><td>${t1.rowSpareKeys}</td><td><strong>${this.createPlaceholder(v.spare_keys, 'vehicle.spare_keys', t1.rowSpareKeys, lang)}</strong></td></tr>`
        : '';
      const alarm1 = this.createPlaceholder(v.alarm_access || trVal('', 'გამართულია, გადაცემულია 1 პულტი', 'Functional, 1 remote handed over', 'Исправна, передан 1 брелок', lang), 'vehicle.alarm_access', t1.rowAlarm, lang);
      const place1 = escapeHTML(resolveTextForLang(v.handover_place || (lang === 'en' ? 'Tbilisi' : (lang === 'ru' ? 'Тбилиси' : 'თბილისი')), lang));
      const chkRows1 = chkLabels.map(c => `<tr><td>${c[lang] || c.ka}</td><td>${v[c.key] !== false ? t1.okText : t1.badText}</td></tr>`).join('');

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row doc-meta-row--mb">
            <div>${t1.placeLabel}: <strong>${place1}</strong></div>
            <div>${dateFormatted1}</div>
          </div>
          <div class="doc-meta-row">
            <div>${t1.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')} (${escapeHTML(v.year || '')})</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong>, ${t1.plateLabel}: <strong>${escapeHTML(v.plate_number || '...')}</strong></div>
          </div>
        </div>
        <p class="clause-p">${t1.intro}</p>

        <h4 class="doc-subhead">${t1.h1}</h4>
        <table class="doc-table">
          <thead><tr><th>${t1.colParam}</th><th>${t1.colVal}</th></tr></thead>
          <tbody>
            <tr><td>${t1.rowOdo}</td><td><strong>${odo1} ${t1.unitKm}</strong></td></tr>
            <tr><td>${t1.rowFuel}</td><td><strong>${fuel1}</strong></td></tr>
            <tr><td>${t1.rowKeys}</td><td><strong>${keys1} ${t1.unitPcs}</strong></td></tr>
            ${spareKeysRow1}
            <tr><td>${t1.rowAlarm}</td><td><strong>${alarm1}</strong></td></tr>
          </tbody>
        </table>

        <h4 class="doc-subhead">${t1.h2}</h4>
        <table class="doc-table">
          <thead><tr><th>${t1.colSys}</th><th>${t1.colRes}</th></tr></thead>
          <tbody>${chkRows1}</tbody>
        </table>

        <h4 class="doc-subhead">${t1.h3}</h4>
        <ul class="doc-list doc-list--flush">${defectsFor(lang)}</ul>

        <h4 class="doc-subhead">${t1.h4}</h4>
        <p class="clause-p">${t1.photosText}</p>
        ${photosMarkup}

        <h4 class="doc-subhead">${t1.h5}</h4>
        <p class="clause-p">${t1.outro}</p>

        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Vehicle Annex 1
    const t1 = getTexts(lang);
    const t2 = getTexts(l2);
    const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
    const dateFormatted2 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l2) : '';
    const odoBi = this.createPlaceholder(v.mileage, 'vehicle.mileage', `${t1.rowOdo} / ${t2.rowOdo}`, lang);
    const fuelBi = this.createPlaceholder(v.fuel_level || '1/2', 'vehicle.fuel_level', `${t1.rowFuel}`, lang);
    const keysBi = this.createPlaceholder(v.keys_count || '2', 'vehicle.keys_count', '2', lang);
    let spareKeysRowBi = '';
    if (hasSpareKeys) {
      const sk1 = resolveTextForLang(v.spare_keys, lang);
      const sk2 = resolveTextForLang(v.spare_keys, l2);
      const skBi = escapeHTML(sk1 === sk2 ? sk1 : `${sk1} / ${sk2}`);
      spareKeysRowBi = `<tr><td>${t1.rowSpareKeys} / ${t2.rowSpareKeys}</td><td><strong>${skBi}</strong></td></tr>`;
    }
    const alarm1 = resolveTextForLang(v.alarm_access || 'გამართულია, გადაცემულია 1 პულტი', lang);
    const alarm2 = resolveTextForLang(v.alarm_access || (l2 === 'ru' ? 'Исправна, передан 1 брелок' : 'Functional, 1 remote handed over'), l2);
    const alarmBi = escapeHTML(alarm1 === alarm2 ? alarm1 : `${alarm1} / ${alarm2}`);
    const place1 = escapeHTML(resolveTextForLang(v.handover_place || 'თბილისი', lang));
    const place2 = escapeHTML(resolveTextForLang(v.handover_place || (l2 === 'ru' ? 'Тбилиси' : 'Tbilisi'), l2));
    const chkRowsBi = chkLabels.map(c => `<tr><td>${c[lang] || c.ka} / ${c[l2] || c.en}</td><td>${v[c.key] !== false ? `${t1.okText} / ${t2.okText}` : `${t1.badText} / ${t2.badText}`}</td></tr>`).join('');

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${t1.placeLabel}: <strong>${place1}</strong></div><div>${dateFormatted1}</div></div>
          <div class="doc-meta-row"><div>${t1.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')} (${escapeHTML(v.year || '')})</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${t2.placeLabel}: <strong>${place2}</strong></div><div>${dateFormatted2}</div></div>
          <div class="doc-meta-row"><div>${t2.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')} (${escapeHTML(v.year || '')})</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong></div></div>
        </div>
      </div>
      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.intro}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.intro}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.h1}</h4></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.h1}</h4></div>
      </div>
      <table class="doc-table">
        <thead><tr><th>${t1.colParam} / ${t2.colParam}</th><th>${t1.colVal} / ${t2.colVal}</th></tr></thead>
        <tbody>
          <tr><td>${t1.rowOdo} / ${t2.rowOdo}</td><td><strong>${odoBi} ${t1.unitKm} / ${t2.unitKm}</strong></td></tr>
          <tr><td>${t1.rowFuel} / ${t2.rowFuel}</td><td><strong>${fuelBi}</strong></td></tr>
          <tr><td>${t1.rowKeys} / ${t2.rowKeys}</td><td><strong>${keysBi} ${t1.unitPcs} / ${t2.unitPcs}</strong></td></tr>
          ${spareKeysRowBi}
          <tr><td>${t1.rowAlarm} / ${t2.rowAlarm}</td><td><strong>${alarmBi}</strong></td></tr>
        </tbody>
      </table>

      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.h2}</h4></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.h2}</h4></div>
      </div>
      <table class="doc-table">
        <thead><tr><th>${t1.colSys} / ${t2.colSys}</th><th>${t1.colRes} / ${t2.colRes}</th></tr></thead>
        <tbody>${chkRowsBi}</tbody>
      </table>

      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.h3}</h4><ul class="doc-list doc-list--flush">${defectsFor(lang)}</ul></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.h3}</h4><ul class="doc-list doc-list--flush">${defectsFor(l2)}</ul></div>
      </div>
      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.h4}</h4><p class="clause-p">${t1.photosText}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.h4}</h4><p class="clause-p">${t2.photosText}</p></div>
      </div>
      ${photosMarkup}
      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.h5}</h4><p class="clause-p">${t1.outro}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.h5}</h4><p class="clause-p">${t2.outro}</p></div>
      </div>
      ${this.buildBilingualVehicleSignaturesBlock(data, lang, l2)}
    `;
  }

  // Vehicle Annex 2: Documents & Equipment List
  buildVehicleAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const v = data.vehicle || {};
    const items = (data.vehicle_equipment && data.vehicle_equipment.length > 0)
      ? data.vehicle_equipment
      : (data.equipment_list || []);

    const getTexts = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      return {
        label: tr('დანართი №2', 'Annex No. 2', 'Приложение №2'),
        title: tr('ავტომობილის დოკუმენტაციისა და კომპლექტაციის ნუსხა', 'Vehicle Documentation & Equipment List', 'Перечень документации и комплектации автомобиля'),
        vehLabel: tr('ავტომობილი', 'Vehicle', 'Автомобиль'),
        colItem: tr('დოკუმენტი / ნივთი', 'Document / Item', 'Документ / предмет'),
        colQty: tr('რაოდ.', 'Qty', 'Кол.'),
        colStatus: tr('სტატუსი / მდგომარეობა', 'Status / Condition', 'Статус / состояние'),
        colNote: tr('შენიშვნა', 'Remarks', 'Примечание'),
        empty: tr('ნუსხა ცარიელია', 'Equipment list is empty', 'Перечень пуст'),
        notesTitle: tr('შენიშვნები და ვალდებულებები', 'Notes & Obligations', 'Примечания и обязательства'),
        notesBody: tr(
          '1. ნუსხაში მითითებული რეგისტრაციის მოწმობა, გასაღებები და აღჭურვილობა სრულად გადაეცა მყიდველს.<br>2. მყიდველი პასუხისმგებელია გადაცემული დოკუმენტაციისა და აქსესუარების სათანადო შენახვაზე.',
          '1. The registration certificate, keys, and accessories listed herein have been delivered in full to the Buyer.<br>2. The Buyer assumes full responsibility for the safekeeping of all transferred documents and accessories.',
          '1. Указанное свидетельство о регистрации, ключи и комплектующие полностью переданы Покупателю.<br>2. Покупатель несет ответственность за надлежащее хранение переданных документов и аксессуаров.'
        ),
        defaultStatus: tr('ადგილზეა / გამართული', 'Present / Functional', 'В наличии / исправно')
      };
    };

    const t1 = getTexts(lang);

    if (!isBilingual || !l2) {
      let rows = items.map((item, i) => `
        <tr>
          <td class="doc-cell-center">${i + 1}</td>
          <td><strong>${escapeHTML(resolveTextForLang(item.item || item.description || '', lang))}</strong></td>
          <td class="doc-cell-center">${escapeHTML(item.quantity || '1')}</td>
          <td>${escapeHTML(resolveTextForLang(item.status || item.condition || t1.defaultStatus, lang))}</td>
          <td>${escapeHTML(resolveTextForLang(item.note || '—', lang))}</td>
        </tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="5" class="doc-cell-center">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${t1.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong> (VIN: <strong>${escapeHTML(v.vin || '...')}</strong>)</div>
          </div>
        </div>
        <table class="doc-table">
          <thead>
            <tr>
              <th class="col-w-25">№</th>
              <th>${t1.colItem}</th>
              <th class="col-w-50">${t1.colQty}</th>
              <th>${t1.colStatus}</th>
              <th>${t1.colNote}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 class="doc-subhead">${t1.notesTitle}</h4>
        <p class="clause-p">${t1.notesBody}</p>
        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    const t2 = getTexts(l2);
    let rowsBi = items.map((item, i) => {
      const desc1 = resolveTextForLang(item.item || item.description || '', lang);
      const desc2 = resolveTextForLang(item.item || item.description || '', l2);
      const descBi = desc1 === desc2 ? desc1 : `${desc1} / ${desc2}`;
      const stRaw = item.status || item.condition || '';
      const st1 = stRaw ? resolveTextForLang(stRaw, lang) : t1.defaultStatus;
      const st2 = stRaw ? resolveTextForLang(stRaw, l2) : t2.defaultStatus;
      const stBi = st1 === st2 ? st1 : `${st1} / ${st2}`;
      const note1 = resolveTextForLang(item.note || '—', lang);
      const note2 = resolveTextForLang(item.note || '—', l2);
      const noteBi = (note1 === '—' && note2 === '—') ? '—' : (note1 === note2 ? note1 : `${note1} / ${note2}`);
      return `
        <tr>
          <td class="doc-cell-center">${i + 1}</td>
          <td><strong>${escapeHTML(descBi)}</strong></td>
          <td class="doc-cell-center">${escapeHTML(item.quantity || '1')}</td>
          <td>${escapeHTML(stBi)}</td>
          <td>${escapeHTML(noteBi)}</td>
        </tr>
      `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="5" class="doc-cell-center">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${t1.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong> (VIN: <strong>${escapeHTML(v.vin || '...')}</strong>)</div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${t2.vehLabel}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong> (VIN: <strong>${escapeHTML(v.vin || '...')}</strong>)</div></div>
        </div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th class="col-w-25">№</th>
            <th>${t1.colItem} / ${t2.colItem}</th>
            <th class="col-w-55">${t1.colQty} / ${t2.colQty}</th>
            <th>${t1.colStatus} / ${t2.colStatus}</th>
            <th>${t1.colNote} / ${t2.colNote}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row bilingual-clause-row--mt-md">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.notesTitle}</h4><p class="clause-p">${t1.notesBody}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.notesTitle}</h4><p class="clause-p">${t2.notesBody}</p></div>
      </div>
      ${this.buildBilingualVehicleSignaturesBlock(data, lang, l2)}
    `;
  }

  // Vehicle Annex 3: Installments Schedule / POA / Guarantor (all active blocks rendered sequentially)
  buildVehicleAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const v = data.vehicle || {};
    const s = data.seller || {};
    const b = data.buyer || {};
    const isInst = v.payment_model === 'installment';
    const isPoa = Boolean(v.poa_enabled);
    const isGuar = Boolean(v.guarantor_enabled);

    const buildInstBlock = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const items = data.installments || [];
      const colDate = tr('გადახდის თარიღი', 'Payment Date', 'Дата платежа');
      const colInst = tr('შენატანი', 'Installment', 'Взнос');
      const colPrin = tr('ძირი', 'Principal', 'Основной долг');
      const colInt = tr('პროცენტი', 'Interest', 'Процент');
      const colBal = tr('ნაშთი', 'Balance', 'Остаток');
      const emptyMsg = tr('განვადების გრაფიკი ცარიელია', 'Installment schedule is empty', 'График рассрочки не заполнен');
      let rows = items.map((inst, i) => `
        <tr>
          <td class="doc-cell-center">${i + 1}</td>
          <td>${inst.date ? formatDate(inst.date, l) : '—'}</td>
          <td class="doc-cell-right"><strong>${escapeHTML(inst.total || '—')}</strong></td>
          <td class="doc-cell-right">${escapeHTML(inst.principal || '—')}</td>
          <td class="doc-cell-right">${escapeHTML(inst.interest || '0')}</td>
          <td class="doc-cell-right">${escapeHTML(inst.remaining || '—')}</td>
        </tr>
      `).join('');
      if (rows === '') {
        rows = `<tr><td colspan="6" class="doc-cell-center">${emptyMsg}</td></tr>`;
      }
      return {
        label: tr('დანართი №3', 'Annex No. 3', 'Приложение №3'),
        title: tr('განვადებით გადახდის გრაფიკი და საკუთრების დათქმა', 'Installment Payment Schedule & Retention of Title', 'График оплаты в рассрочку и оговорка о праве собственности'),
        meta: `<div>${tr('ავტომობილი', 'Vehicle', 'Автомобиль')}: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong> (VIN: <strong>${escapeHTML(v.vin || '...')}</strong>)</div><div>${tr('ფასი', 'Price', 'Цена')}: <strong>${escapeHTML(v.price || '')} ${escapeHTML(v.currency || 'USD')}</strong></div>`,
        intro: tr('მხარეები შეთანხმდნენ ავტომობილის საფასურის გადახდის შემდეგ განრიგზე:', 'The Parties have agreed on the following installment payment schedule for the Vehicle purchase price:', 'Стороны согласовали следующий график уплаты покупной цены автомобиля:'),
        colDate,
        colInst,
        colPrin,
        colInt,
        colBal,
        emptyMsg,
        table: `
          <table class="doc-table">
            <thead>
              <tr>
                <th class="col-w-25">№</th>
                <th>${colDate}</th>
                <th class="doc-cell-right">${colInst} (${escapeHTML(v.currency || 'USD')})</th>
                <th class="doc-cell-right">${colPrin}</th>
                <th class="doc-cell-right">${colInt}</th>
                <th class="doc-cell-right">${colBal}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        `,
        termsTitle: tr('განვადების სპეციალური პირობები', 'Special Installment Terms', 'Особые условия рассрочки'),
        p1: tr(
          '<span class="clause-num">1.</span> <strong>საკუთრების უფლების დათქმა (სსკ 188-ე და 505-ე მუხლები):</strong> ავტომობილზე საკუთრების უფლება მყიდველს გადაეცემა მხოლოდ წინამდებარე გრაფიკით გათვალისწინებული მთლიანი თანხის სრულად დაფარვის მომენტიდან. თანხის სრულ დაფარვამდე მყიდველი ითვლება პირდაპირ მფლობელად და არ აქვს უფლება გაასხვისოს ან დააგირაოს ავტომობილი გამყიდველის წერილობითი თანხმობის გარეშე.',
          '<span class="clause-num">1.</span> <strong>Retention of Title (CCG Arts. 188 &amp; 505):</strong> Ownership of the Vehicle passes to the Buyer only upon full payment of the entire amount under this schedule. Until full settlement, the Buyer acts as direct possessor and may not alienate or encumber the Vehicle without the Seller’s prior written consent.',
          '<span class="clause-num">1.</span> <strong>Оговорка о сохранении права собственности (ст. 188 и 505 ГК Грузии):</strong> Право собственности переходит к Покупателю только с момента полной уплаты всей суммы по настоящему графику. До полного расчета Покупатель не вправе отчуждать или закладывать автомобиль без письменного согласия Продавца.'
        ),
        p2: tr(
          `<span class="clause-num">2.</span> <strong>საშეღავათო პერიოდი:</strong> ყოველი შენატანის გადაცილებისას მოქმედებს ${escapeHTML(v.installment_grace_days || 5)} კალენდარული დღის საშეღავათო ვადა. ვადის უშედეგოდ გასვლის შემთხვევაში ერიცხება პირგასამტეხლო 0.1% ყოველ ვადაგადაცილებულ დღეზე.`,
          `<span class="clause-num">2.</span> <strong>Grace Period & Penalty:</strong> A grace period of ${escapeHTML(v.installment_grace_days || 5)} calendar days applies to each installment due date. Thereafter, a daily late penalty of 0.1% accrues on overdue balances.`,
          `<span class="clause-num">2.</span> <strong>Льготный период и пеня:</strong> По каждому взносу действует льготный период ${escapeHTML(v.installment_grace_days || 5)} календарных дней. По его истечении начисляется пеня 0,1% за каждый день просрочки.`
        ),
        p3: tr(
          '<span class="clause-num">3.</span> <strong>ვადაზე ადრე დაფარვა:</strong> მყიდველი უფლებამოსილია ნებისმიერ დროს ვადაზე ადრე სრულად დაფაროს დარჩენილი ძირითადი თანხა ყოველგვარი ჯარიმისა და დამატებითი საკომისიოს გარეშე.',
          '<span class="clause-num">3.</span> <strong>Early Repayment:</strong> The Buyer is entitled at any time to prepay the remaining principal balance in full without any prepayment penalty or additional fee.',
          '<span class="clause-num">3.</span> <strong>Досрочное погашение:</strong> Покупатель вправе в любое время досрочно погасить остаток основного долга без каких-либо штрафов и комиссий.'
        )
      };
    };

    const buildInstTableBilingual = (i1, i2, l1, lang2) => {
      const items = data.installments || [];
      let rowsBi = items.map((inst, i) => {
        let dateBi = '—';
        if (inst.date) {
          const d1 = formatDate(inst.date, l1);
          const d2 = formatDate(inst.date, lang2);
          dateBi = d1 === d2 ? d1 : `${d1} / ${d2}`;
        }
        return `
          <tr>
            <td class="doc-cell-center">${i + 1}</td>
            <td>${dateBi}</td>
            <td class="doc-cell-right"><strong>${escapeHTML(inst.total || '—')}</strong></td>
            <td class="doc-cell-right">${escapeHTML(inst.principal || '—')}</td>
            <td class="doc-cell-right">${escapeHTML(inst.interest || '0')}</td>
            <td class="doc-cell-right">${escapeHTML(inst.remaining || '—')}</td>
          </tr>
        `;
      }).join('');
      if (rowsBi === '') {
        rowsBi = `<tr><td colspan="6" class="doc-cell-center">${i1.emptyMsg} / ${i2.emptyMsg}</td></tr>`;
      }
      return `
        <table class="doc-table">
          <thead>
            <tr>
              <th class="col-w-25">№</th>
              <th>${i1.colDate} / ${i2.colDate}</th>
              <th class="doc-cell-right">${i1.colInst} / ${i2.colInst} (${escapeHTML(v.currency || 'USD')})</th>
              <th class="doc-cell-right">${i1.colPrin} / ${i2.colPrin}</th>
              <th class="doc-cell-right">${i1.colInt} / ${i2.colInt}</th>
              <th class="doc-cell-right">${i1.colBal} / ${i2.colBal}</th>
            </tr>
          </thead>
          <tbody>${rowsBi}</tbody>
        </table>
      `;
    };

    const buildPoaBlock = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const attName = this.createPlaceholder(v.attorney_name || b.name, 'vehicle.attorney_name', tr('რწმუნებული', 'Attorney-in-fact', 'Представитель'), l);
      const attId = this.createPlaceholder(v.attorney_id || b.id, 'vehicle.attorney_id', tr('პ/ნ', 'Personal ID', 'Личный №'), l);
      const hasPoaDate = Boolean(v.poa_until && String(v.poa_until).trim() !== '');
      const poaDateStr = hasPoaDate ? formatDate(v.poa_until, l) : '';
      const place = escapeHTML(resolveTextForLang(v.handover_place || tr('თბილისი', 'Tbilisi', 'Тбилиси'), l));
      const sName = escapeHTML(resolveTextForLang(s.name, l) || '...');
      const p2Text = hasPoaDate
        ? tr(
            `<span class="clause-num">2.</span> რწმუნებულება ძალაშია ${poaDateStr} ჩათვლით და გაცემულია გადანდობის უფლების გარეშე (სსკ 109-ე მუხლი).`,
            `<span class="clause-num">2.</span> This Power of Attorney remains valid until ${poaDateStr} without right of substitution (CCG Art. 109).`,
            `<span class="clause-num">2.</span> Настоящая доверенность действительна до ${poaDateStr} без права передоверия (ст. 109 ГК Грузии).`
          )
        : tr(
            '<span class="clause-num">2.</span> რწმუნებულება ძალაშია გაცემის დღიდან 1 (ერთი) თვის ვადით და გაცემულია გადანდობის უფლების გარეშე (სსკ 109-ე მუხლი).',
            '<span class="clause-num">2.</span> This Power of Attorney remains valid for 1 (one) month from the date of issuance without right of substitution (CCG Art. 109).',
            '<span class="clause-num">2.</span> Настоящая доверенность действительна в течение 1 (одного) месяца со дня выдачи без права передоверия (ст. 109 ГК Грузии).'
          );
      return {
        label: tr('დანართი №3', 'Annex No. 3', 'Приложение №3'),
        title: tr('რწმუნებულება (სანოტარო წესით დასამოწმებელი მინდობილობა სააგენტოში)', 'Power of Attorney (Notarized — Service Agency Registration)', 'Доверенность (нотариально удостоверяемая — для регистрации в Агентстве)'),
        meta: `<div>${tr('ადგილი', 'Location', 'Место')}: <strong>${place}</strong></div><div>${data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l) : ''}</div>`,
        parties: tr(
          `წინამდებარე რწმუნებულებით, გამყიდველი <strong>${sName}</strong> (პ/ნ ან ს/კ: ${escapeHTML(s.id || '...')}) ანიჭებს უფლებამოსილებას რწმუნებულს — <strong>${attName}</strong> (პირადი №: ${attId}), რათა მან წარმოადგინოს გამყიდველი საქართველოს შსს მომსახურების სააგენტოში ავტომობილის (მარკა: <strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong>, სახ. №: <strong>${escapeHTML(v.plate_number || '...')}</strong>) მყიდველის სახელზე გადაფორმებისა და რეგისტრაციის პროცედურების შესასრულებლად.`,
          `By this Power of Attorney, the Seller <strong>${sName}</strong> (ID: ${escapeHTML(s.id || '...')}) authorizes <strong>${attName}</strong> (Personal ID: ${attId}) to represent the Seller before the Service Agency of the MIA of Georgia to execute the procedures required for title re-registration of the Vehicle (<strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong>, Plate: <strong>${escapeHTML(v.plate_number || '...')}</strong>) into the Buyer's name.`,
          `Настоящей доверенностью Продавец <strong>${sName}</strong> (Идент./Личный №: ${escapeHTML(s.id || '...')}) уполномочивает представителя — <strong>${attName}</strong> (Личный №: ${attId}) представлять интересы Продавца в Агентстве обслуживания МВД Грузии для выполнения процедур перерегистрации транспортного средства (<strong>${escapeHTML(v.make || '')} ${escapeHTML(v.model || '')}</strong>, VIN: <strong>${escapeHTML(v.vin || '...')}</strong>, Гос. №: <strong>${escapeHTML(v.plate_number || '...')}</strong>) на имя Покупателя.`
        ),
        termsTitle: tr('რწმუნებულების მოქმედების ვადა, სანოტარო ფორმა და უფლებამოსილება', 'Term, Notarization & Authority', 'Срок действия, нотариальная форма и полномочия'),
        p1: tr(
          '<span class="clause-num">1.</span> რწმუნებული უფლებამოსილია გამყიდველის სახელით ხელი მოაწეროს სარეგისტრაციო დოკუმენტაციას, გადაიხადოს მოსაკრებლები და მიიღოს ახალი რეგისტრაციის მოწმობა. გამყიდველის პირადი გამოცხადების გარეშე შსს მომსახურების სააგენტოში რეგისტრაციისათვის წინამდებარე რწმუნებულება ექვემდებარება სანოტარო წესით დამოწმებას.',
          '<span class="clause-num">1.</span> The authorized representative is empowered to sign registration filings, remit official fees, and collect the new registration certificate on the Seller’s behalf. To complete re-registration at the Service Agency of the MIA of Georgia without the Seller’s personal appearance, this Power of Attorney must be duly notarized.',
          '<span class="clause-num">1.</span> Представитель вправе подписывать регистрационные документы, оплачивать сборы и получить новое свидетельство о регистрации от имени Продавца. Для перерегистрации в Агентстве обслуживания МВД Грузии без личного присутствия Продавца настоящая доверенность подлежит нотариальному удостоверению.'
        ),
        p2: p2Text
      };
    };

    const buildGuarBlock = (l) => {
      const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      const gName = this.createPlaceholder(v.guarantor_name, 'vehicle.guarantor_name', tr('თავდები', 'Guarantor', 'Поручитель'), l);
      const gId = this.createPlaceholder(v.guarantor_id, 'vehicle.guarantor_id', tr('პ/ნ', 'Personal ID', 'Личный №'), l);
      const place = escapeHTML(resolveTextForLang(v.handover_place || tr('თბილისი', 'Tbilisi', 'Тбилиси'), l));
      const sName = escapeHTML(resolveTextForLang(s.name, l) || '...');
      const bName = escapeHTML(resolveTextForLang(b.name, l) || '...');
      return {
        label: tr('დანართი №3', 'Annex No. 3', 'Приложение №3'),
        title: tr('სოლიდარული თავდებობის ხელშეკრულება', 'Joint and Several Guarantee Agreement', 'Договор солидарного поручительства'),
        meta: `<div>${tr('ადგილი', 'Location', 'Место')}: <strong>${place}</strong></div><div>${data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l) : ''}</div>`,
        parties: tr(
          `წინამდებარე დანართით, <strong>${gName}</strong> (პ/ნ: ${gId}, მისამართი: ${escapeHTML(resolveTextForLang(v.guarantor_address, l) || '...')}, ტელ: ${escapeHTML(v.guarantor_phone || '...')}), შემდგომში <strong>„თავდები“</strong>, უპირობოდ და სოლიდარულად იღებს ვალდებულებას გამყიდველის (<strong>${sName}</strong>) წინაშე, რომ სრულად აგებს პასუხს მყიდველის (<strong>${bName}</strong>) მიერ ავტონასყიდობის ხელშეკრულებით ნაკისრი ყველა ფულადი ვალდებულების ჯეროვან და დროულ შესრულებაზე.`,
          `By this Annex, <strong>${gName}</strong> (ID: ${gId}, Address: ${escapeHTML(resolveTextForLang(v.guarantor_address, l) || '...')}, Phone: ${escapeHTML(v.guarantor_phone || '...')}), hereinafter the <strong>"Guarantor"</strong>, unconditionally and jointly and severally guarantees to the Seller (<strong>${sName}</strong>) the due and timely fulfillment of all monetary obligations assumed by the Buyer (<strong>${bName}</strong>) under the Vehicle Sale Agreement.`,
          `Настоящим Приложением <strong>${gName}</strong> (Личный №: ${gId}, Адрес: ${escapeHTML(resolveTextForLang(v.guarantor_address, l) || '...')}, Тел: ${escapeHTML(v.guarantor_phone || '...')}), именуемый в дальнейшем <strong>«Поручитель»</strong>, принимает на себя перед Продавцом (<strong>${sName}</strong>) безусловную солидарную ответственность за надлежащее и своевременное исполнение Покупателем (<strong>${bName}</strong>) всех денежных обязательств по Договору.`
        ),
        termsTitle: tr('თავდებობის პირობები', 'Guarantee Terms', 'Условия поручительства'),
        p1: tr(
          '<span class="clause-num">1.</span> თავდებობა წარმოადგენს სოლიდარულ პასუხისმგებლობას. მყიდველის მიერ საფასურის ან პირგასამტეხლოს გადაუხდელობისას, გამყიდველი უფლებამოსილია თანხის გადახდა პირდაპირ მოსთხოვოს თავდებს.',
          '<span class="clause-num">1.</span> This Guarantee is joint and several. Upon Buyer default on purchase price or penalties, the Seller may demand payment directly from the Guarantor.',
          '<span class="clause-num">1.</span> Поручительство является солидарным. При просрочке оплаты Покупателем Продавец вправе предъявить требование напрямую Поручителю.'
        ),
        p2: tr(
          '<span class="clause-num">2.</span> თავდებობა ძალაშია ძირითადი ხელშეკრულებით გათვალისწინებული ყველა ვალდებულების სრულ დაფარვამდე.',
          '<span class="clause-num">2.</span> The Guarantee remains in force until full satisfaction of all obligations under the Principal Agreement.',
          '<span class="clause-num">2.</span> Поручительство действует до полного исполнения всех обязательств по Основному договору.'
        )
      };
    };

    const parts = [];

    if (!isInst && !isPoa && !isGuar) {
      const trFor = (l, ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
      if (isBilingual && l2) {
        return `
          <div class="bilingual-header-grid annex-header">
            <div class="bi-col"><div class="annex-label">${trFor(lang, 'დანართი №3', 'Annex No. 3', 'Приложение №3')}</div><h2 class="doc-title">${trFor(lang, 'დამატებითი შეთანხმება', 'Supplementary Agreement', 'Дополнительное соглашение')}</h2></div>
            <div class="bi-col"><div class="annex-label">${trFor(l2, 'დანართი №3', 'Annex No. 3', 'Приложение №3')}</div><h2 class="doc-title">${trFor(l2, 'დამატებითი შეთანხმება', 'Supplementary Agreement', 'Дополнительное соглашение')}</h2></div>
          </div>
          <div class="bilingual-clause-row">
            <div class="bi-col"><p class="clause-p">${trFor(lang, 'დამატებითი პირობები შეთანხმებულია მხარეთა მიერ.', 'Supplementary terms are agreed upon by the Parties.', 'Дополнительные условия согласованы Сторонами.')}</p></div>
            <div class="bi-col"><p class="clause-p">${trFor(l2, 'დამატებითი პირობები შეთანხმებულია მხარეთა მიერ.', 'Supplementary terms are agreed upon by the Parties.', 'Дополнительные условия согласованы Сторонами.')}</p></div>
          </div>
          ${this.buildBilingualVehicleSignaturesBlock(data, lang, l2)}
        `;
      }
      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${trFor(lang, 'დანართი №3', 'Annex No. 3', 'Приложение №3')}</div>
          <h2 class="doc-title">${trFor(lang, 'დამატებითი შეთანხმება', 'Supplementary Agreement', 'Дополнительное соглашение')}</h2>
        </div>
        <p class="clause-p">${trFor(lang, 'დამატებითი პირობები შეთანხმებულია მხარეთა მიერ.', 'Supplementary terms are agreed upon by the Parties.', 'Дополнительные условия согласованы Сторонами.')}</p>
        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    if (isInst) {
      if (isBilingual && l2) {
        const i1 = buildInstBlock(lang);
        const i2 = buildInstBlock(l2);
        parts.push(`
          <div class="bilingual-header-grid annex-header">
            <div class="bi-col"><div class="annex-label">${i1.label}</div><h2 class="doc-title">${i1.title}</h2><div class="doc-meta-row">${i1.meta}</div></div>
            <div class="bi-col"><div class="annex-label">${i2.label}</div><h2 class="doc-title">${i2.title}</h2><div class="doc-meta-row">${i2.meta}</div></div>
          </div>
          <div class="bilingual-clause-row"><div class="bi-col"><p class="clause-p">${i1.intro}</p></div><div class="bi-col"><p class="clause-p">${i2.intro}</p></div></div>
          ${buildInstTableBilingual(i1, i2, lang, l2)}
          <div class="bilingual-clause-row bilingual-clause-row--mt">
            <div class="bi-col"><h3 class="section-title">${i1.termsTitle}</h3><p class="clause-p">${i1.p1}</p><p class="clause-p">${i1.p2}</p><p class="clause-p">${i1.p3}</p></div>
            <div class="bi-col"><h3 class="section-title">${i2.termsTitle}</h3><p class="clause-p">${i2.p1}</p><p class="clause-p">${i2.p2}</p><p class="clause-p">${i2.p3}</p></div>
          </div>
        `);
      } else {
        const i1 = buildInstBlock(lang);
        parts.push(`
          <div class="doc-header-block annex-header">
            <div class="annex-label">${i1.label}</div>
            <h2 class="doc-title">${i1.title}</h2>
            <div class="doc-meta-row">${i1.meta}</div>
          </div>
          <p class="clause-p">${i1.intro}</p>
          ${i1.table}
          <div class="doc-section doc-section--mt-sm">
            <h3 class="section-title">${i1.termsTitle}</h3>
            <p class="clause-p">${i1.p1}</p>
            <p class="clause-p">${i1.p2}</p>
            <p class="clause-p">${i1.p3}</p>
          </div>
        `);
      }
    }

    if (isPoa) {
      if (isBilingual && l2) {
        const p1 = buildPoaBlock(lang);
        const p2 = buildPoaBlock(l2);
        parts.push(`
          <div class="bilingual-header-grid annex-header${parts.length ? ' annex-header--spaced' : ''}">
            <div class="bi-col"><div class="annex-label">${p1.label}</div><h2 class="doc-title">${p1.title}</h2><div class="doc-meta-row">${p1.meta}</div></div>
            <div class="bi-col"><div class="annex-label">${p2.label}</div><h2 class="doc-title">${p2.title}</h2><div class="doc-meta-row">${p2.meta}</div></div>
          </div>
          <div class="bilingual-clause-row"><div class="bi-col"><p class="clause-p">${p1.parties}</p></div><div class="bi-col"><p class="clause-p">${p2.parties}</p></div></div>
          <div class="bilingual-clause-row">
            <div class="bi-col"><h3 class="section-title">${p1.termsTitle}</h3><p class="clause-p">${p1.p1}</p><p class="clause-p">${p1.p2}</p></div>
            <div class="bi-col"><h3 class="section-title">${p2.termsTitle}</h3><p class="clause-p">${p2.p1}</p><p class="clause-p">${p2.p2}</p></div>
          </div>
        `);
      } else {
        const p1 = buildPoaBlock(lang);
        parts.push(`
          <div class="doc-header-block annex-header${parts.length ? ' annex-header--spaced' : ''}">
            <div class="annex-label">${p1.label}</div>
            <h2 class="doc-title">${p1.title}</h2>
            <div class="doc-meta-row">${p1.meta}</div>
          </div>
          <div class="doc-parties-block"><p class="clause-p">${p1.parties}</p></div>
          <div class="doc-section">
            <h3 class="section-title">${p1.termsTitle}</h3>
            <p class="clause-p">${p1.p1}</p>
            <p class="clause-p">${p1.p2}</p>
          </div>
        `);
      }
    }

    if (isGuar) {
      if (isBilingual && l2) {
        const g1 = buildGuarBlock(lang);
        const g2 = buildGuarBlock(l2);
        parts.push(`
          <div class="bilingual-header-grid annex-header${parts.length ? ' annex-header--spaced' : ''}">
            <div class="bi-col"><div class="annex-label">${g1.label}</div><h2 class="doc-title">${g1.title}</h2><div class="doc-meta-row">${g1.meta}</div></div>
            <div class="bi-col"><div class="annex-label">${g2.label}</div><h2 class="doc-title">${g2.title}</h2><div class="doc-meta-row">${g2.meta}</div></div>
          </div>
          <div class="bilingual-clause-row"><div class="bi-col"><p class="clause-p">${g1.parties}</p></div><div class="bi-col"><p class="clause-p">${g2.parties}</p></div></div>
          <div class="bilingual-clause-row">
            <div class="bi-col"><h3 class="section-title">${g1.termsTitle}</h3><p class="clause-p">${g1.p1}</p><p class="clause-p">${g1.p2}</p></div>
            <div class="bi-col"><h3 class="section-title">${g2.termsTitle}</h3><p class="clause-p">${g2.p1}</p><p class="clause-p">${g2.p2}</p></div>
          </div>
        `);
      } else {
        const g1 = buildGuarBlock(lang);
        parts.push(`
          <div class="doc-header-block annex-header${parts.length ? ' annex-header--spaced' : ''}">
            <div class="annex-label">${g1.label}</div>
            <h2 class="doc-title">${g1.title}</h2>
            <div class="doc-meta-row">${g1.meta}</div>
          </div>
          <div class="doc-parties-block"><p class="clause-p">${g1.parties}</p></div>
          <div class="doc-section">
            <h3 class="section-title">${g1.termsTitle}</h3>
            <p class="clause-p">${g1.p1}</p>
            <p class="clause-p">${g1.p2}</p>
          </div>
        `);
      }
    }

    const sigBlock = (isBilingual && l2)
      ? this.buildBilingualVehicleSignaturesBlock(data, lang, l2)
      : this.buildVehicleSignaturesBlockHTML(data, lang);

    return `${parts.join('\n')}${sigBlock}`;
  }

  // Annex 1: Handover Act
  buildAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const dateFormatted1 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
    const isReturn = data.handover?.act_type === 'return';

    const elNum = this.createPlaceholder(data.handover?.meters?.electricity?.number, 'handover.meters.electricity.number', '№', lang);
    const elRead = this.createPlaceholder(data.handover?.meters?.electricity?.reading, 'handover.meters.electricity.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'), lang);
    const gasNum = this.createPlaceholder(data.handover?.meters?.gas?.number, 'handover.meters.gas.number', '№', lang);
    const gasRead = this.createPlaceholder(data.handover?.meters?.gas?.reading, 'handover.meters.gas.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'), lang);
    const waterNum = this.createPlaceholder(data.handover?.meters?.cold_water?.number, 'handover.meters.cold_water.number', '№', lang);
    const waterRead = this.createPlaceholder(data.handover?.meters?.cold_water?.reading, 'handover.meters.cold_water.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'), lang);

    const isCommercial = data.meta && data.meta.docType === 'commercial_lease';
    const comm = data.commercial || {};
    const validPhotos = (data.handover?.photos || []).map(safeImageDataUrl).filter(Boolean);

    const getTexts = (l) => {
      const isRet = data.handover?.act_type === 'return';
      const finalSecNum = isRet ? '6' : '5';
      let aType = isCommercial
        ? (isRet ? 'კომერციული ფართის დაბრუნება მეიჯარისათვის' : 'კომერციული ფართის გადაცემა მოიჯარისათვის')
        : (isRet ? 'ბინის დაბრუნება გამქირავებლისათვის' : 'ბინის გადაცემა დამქირავებლისათვის');
      let title = isCommercial ? 'კომერციული ფართის მიღება-ჩაბარების აქტი' : 'ბინის მიღება-ჩაბარების აქტი';
      let label = 'დანართი №1';
      let aTypeLbl = 'აქტის სახე';
      let preamble = isCommercial
        ? 'მხარეები ადასტურებენ, რომ წინამდებარე აქტის შედგენისას კომერციული ფართი დათვალიერდა ერთობლივად და მასში აღწერილი მდგომარეობა შეესაბამება ფაქტობრივ მდგომარეობას.'
        : 'მხარეები ადასტურებენ, რომ წინამდებარე აქტის შედგენისას ბინა დათვალიერდა ერთობლივად და მასში აღწერილი მდგომარეობა შეესაბამება ფაქტობრივ მდგომარეობას.';
      let s1 = '1. მრიცხველების ჩვენებები';
      let s2 = isCommercial ? '2. გასაღებები, დაშვების ბარათები და სიგნალიზაცია' : '2. გასაღებები და წვდომის საშუალებები';
      let s3 = '3. გამოვლენილი ნაკლი და დაზიანება';
      let s4 = '4. ფოტო- და ვიდეოფიქსაცია';
      let s5 = '5. დაბრუნებისას დამატებითი პირობები';
      let s5Text = isCommercial
        ? '5.1. ინვენტარი და აღჭურვილობა დანართი №2-ის შესაბამისად სრულად და იმავე მდგომარეობითაა დაბრუნებული ბუნებრივი ცვეთის გათვალისწინებით.'
        : '5.1. ავეჯი და ტექნიკა დანართი №2-ის შესაბამისად სრულად და იმავე მდგომარეობითაა დაბრუნებული ბუნებრივი ცვეთის გათვალისწინებით.';
      let s6 = `${finalSecNum}. დასკვნა და დადასტურება`;
      let s6Text = isCommercial
        ? (isRet
          ? 'დაბრუნებისას მეიჯარე ადასტურებს ფართის მიღებას ამ აქტში მითითებული მდგომარეობით. ფარული ნაკლის გარდა მოგვიანებით სხვა პრეტენზია დაუშვებელია.'
          : 'გადაცემისას მოიჯარე ადასტურებს, რომ ფართი მიიღო საიჯარო საქმიანობისთვის გამოსაყენებელ მდგომარეობაში, ამ აქტში აღწერილი ნაკლის გათვალისწინებით.')
        : (isRet
          ? 'დაბრუნებისას გამქირავებელი ადასტურებს ბინის მიღებას ამ აქტში მითითებული მდგომარეობით. ფარული ნაკლის გარდა მოგვიანებით სხვა პრეტენზია დაუშვებელია.'
          : 'გადაცემისას დამქირავებელი ადასტურებს, რომ ბინა მიიღო გამოსაყენებლად ვარგის მდგომარეობაში, ამ აქტში აღწერილი ნაკლის გათვალისწინებით.');
      let keys = isCommercial
        ? `ფართის გასაღები — <strong>${escapeHTML(comm.keys_count || 4)}</strong> ცალი, ელექტრონული დაშვების ბარათები/ჩიპები — <strong>${escapeHTML(comm.access_chips || 6)}</strong> ცალი, დაცვის სიგნალიზაცია/წვდომა — <strong>${escapeHTML(resolveTextForLang(comm.alarm_access || 'გადაცემულია სრულად', l))}</strong>.`
        : `ბინის კარის გასაღები — <strong>${escapeHTML(data.rules?.keys_apartment || 2)}</strong> ცალი, სადარბაზოს/ლიფტის გასაღები — <strong>${escapeHTML(data.rules?.keys_building || 2)}</strong> ცალი.`;
      let noDef = 'ნაკლი არ გამოვლენილა.';
      let photoTxt = validPhotos.length > 0
        ? `აქტს ერთვის ფოტოები — ${validPhotos.length} ცალი. ფიქსაცია წარმოადგენს ამ აქტის განუყოფელ ნაწილს.`
        : 'ფიქსაცია არ განხორციელებულა.';
      let colUtil = 'კომუნალური';
      let colNum = 'მრიცხველის №';
      let colRead = 'ჩვენება';
      let elLabel = 'ელექტროენერგია';
      let gasLabel = 'ბუნებრივი აირი';
      let waterLabel = 'ცივი წყალი';

      if (l === 'en') {
        aType = isCommercial
          ? (isRet ? 'Commercial Premises Return to Lessor' : 'Commercial Premises Delivery to Lessee')
          : (isRet ? 'Apartment Return to Landlord' : 'Apartment Delivery to Tenant');
        title = isCommercial ? 'Commercial Premises Handover and Acceptance Act' : 'Apartment Handover and Acceptance Act';
        label = 'Annex No. 1';
        aTypeLbl = 'Act Type';
        preamble = isCommercial
          ? 'The Parties confirm that upon drawing up this Act, the Commercial Premises were jointly inspected and their condition corresponds to the actual status described herein.'
          : 'The Parties confirm that upon drawing up this Act, the Apartment was jointly inspected and its condition corresponds to the actual status described herein.';
        s1 = '1. Utility Meter Readings';
        s2 = isCommercial ? '2. Keys, Access Cards & Security Codes' : '2. Keys and Access Cards';
        s3 = '3. Identified Defects & Damages';
        s4 = '4. Photo & Video Evidence';
        s5 = '5. Additional Return Conditions';
        s5Text = isCommercial
          ? '5.1. All inventory and equipment under Annex No. 2 have been returned in full and in the same condition, accounting for normal wear and tear.'
          : '5.1. All furniture and equipment under Annex No. 2 have been returned in full and in the same condition, accounting for normal wear and tear.';
        s6 = `${finalSecNum}. Conclusion & Confirmation`;
        s6Text = isCommercial
          ? (isRet
            ? 'Upon return, the Lessor confirms receipt of the Premises in the condition described herein. No further claims may be made except for latent defects.'
            : 'Upon handover, the Lessee confirms receipt of the Premises in a usable commercial condition subject to the defects recorded herein.')
          : (isRet
            ? 'Upon return, the Landlord confirms receipt of the Apartment in the condition described herein. No further claims may be made except for latent defects.'
            : 'Upon handover, the Tenant confirms receipt of the Apartment in a usable condition subject to the defects recorded herein.');
        keys = isCommercial
          ? `Premises keys — <strong>${escapeHTML(comm.keys_count || 4)}</strong> pcs, electronic access cards/chips — <strong>${escapeHTML(comm.access_chips || 6)}</strong> pcs, alarm/access — <strong>${escapeHTML(resolveTextForLang(comm.alarm_access || 'fully transferred', l))}</strong>.`
          : `Apartment door keys — <strong>${escapeHTML(data.rules?.keys_apartment || 2)}</strong> pcs, building/elevator keys — <strong>${escapeHTML(data.rules?.keys_building || 2)}</strong> pcs.`;
        noDef = 'No defects identified.';
        photoTxt = validPhotos.length > 0
          ? `Attached photos: ${validPhotos.length} item(s). Forms an integral part of this Act.`
          : 'No photos attached.';
        colUtil = 'Utility';
        colNum = 'Meter No.';
        colRead = 'Reading';
        elLabel = 'Electricity';
        gasLabel = 'Natural Gas';
        waterLabel = 'Cold Water';
      } else if (l === 'ru') {
        aType = isCommercial
          ? (isRet ? 'Возврат коммерческого помещения Арендодателю' : 'Передача коммерческого помещения Арендатору')
          : (isRet ? 'Возврат квартиры Арендодателю' : 'Передача квартиры Арендатору');
        title = isCommercial ? 'Акт приема-передачи коммерческого помещения' : 'Акт приема-передачи жилого помещения';
        label = 'Приложение №1';
        aTypeLbl = 'Вид акта';
        preamble = isCommercial
          ? 'Стороны подтверждают, что при составлении настоящего Акта Коммерческое помещение было совместно осмотрено, и указанное состояние соответствует фактическому.'
          : 'Стороны подтверждают, что при составлении настоящего Акта Квартира была совместно осмотрена, и указанное состояние соответствует фактическому.';
        s1 = '1. Показания счетчиков';
        s2 = isCommercial ? '2. Ключи, карты доступа и сигнализация' : '2. Ключи и средства доступа';
        s3 = '3. Выявленные дефекты и повреждения';
        s4 = '4. Фото- и видеофиксация';
        s5 = '5. Дополнительные условия возврата';
        s5Text = isCommercial
          ? '5.1. Оборудование и инвентарь по Приложению №2 возвращены полностью в надлежащем состоянии с учетом естественного износа.'
          : '5.1. Имущество по Приложению №2 возвращено полностью в надлежащем состоянии с учетом естественного износа.';
        s6 = `${finalSecNum}. Заключение и подтверждение`;
        s6Text = isCommercial
          ? (isRet
            ? 'При возврате Арендодатель подтверждает принятие Помещения в указанном состоянии. За исключением скрытых дефектов, последующие претензии не принимаются.'
            : 'При передаче Арендатор подтверждает принятие Помещения в пригодном состоянии с учетом зафиксированных дефектов.')
          : (isRet
            ? 'При возврате Арендодатель подтверждает принятие Квартиры в указанном состоянии. За исключением скрытых дефектов, последующие претензии не принимаются.'
            : 'При передаче Арендатор подтверждает принятие Квартиры в пригодном состоянии с учетом зафиксированных дефектов.');
        keys = isCommercial
          ? `Ключи от помещения — <strong>${escapeHTML(comm.keys_count || 4)}</strong> шт, карты/чипы доступа — <strong>${escapeHTML(comm.access_chips || 6)}</strong> шт, сигнализация — <strong>${escapeHTML(resolveTextForLang(comm.alarm_access || 'передана полностью', l))}</strong>.`
          : `Ключи от входной двери — <strong>${escapeHTML(data.rules?.keys_apartment || 2)}</strong> шт, ключи от подъезда/лифта — <strong>${escapeHTML(data.rules?.keys_building || 2)}</strong> шт.`;
        noDef = 'Дефектов не обнаружено.';
        photoTxt = validPhotos.length > 0
          ? `Прилагаются фотографии — ${validPhotos.length} шт. Фотофиксация является неотъемлемой частью Акта.`
          : 'Фотофиксация не проводилась.';
        colUtil = 'Услуга';
        colNum = '№ счетчика';
        colRead = 'Показание';
        elLabel = 'Электричество';
        gasLabel = 'Природный газ';
        waterLabel = 'Холодная вода';
      }

      return { aType, title, label, aTypeLbl, preamble, s1, s2, s3, s4, s5, s5Text, s6, s6Text, keys, noDef, photoTxt, colUtil, colNum, colRead, elLabel, gasLabel, waterLabel };
    };

    const t1 = getTexts(lang);
    const defects1 = (data.handover?.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${escapeHTML(resolveTextForLang(d?.description || '', lang))}</li>`).join('')
      : `<li>${t1.noDef}</li>`;

    const photosMarkup = validPhotos.length > 0
      ? `<div class="annex-photos-grid">${validPhotos.map(p => `<img src="${escapeHTML(p)}" class="annex-photo-thumb" alt="Attachment" />`).join('')}</div>`
      : '';

    if (!isBilingual || !l2) {
      let retBlock = isReturn ? `<h4 class="doc-subhead">${t1.s5}</h4><p class="clause-p">${t1.s5Text}</p>` : '';
      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row doc-meta-row--mb">
            <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div>
            <div>${dateFormatted1}</div>
          </div>
          <div class="doc-meta-row">
            <div>${t1.aTypeLbl}: <strong>${t1.aType}</strong></div>
          </div>
        </div>
        <p class="clause-p">${t1.preamble}</p>

        <h4 class="doc-subhead">${t1.s1}</h4>
        <table class="doc-table">
          <thead>
            <tr><th>${t1.colUtil}</th><th>${t1.colNum}</th><th>${t1.colRead}</th></tr>
          </thead>
          <tbody>
            <tr><td>💡 ${t1.elLabel}</td><td>${elNum}</td><td>${elRead}</td></tr>
            <tr><td>🔥 ${t1.gasLabel}</td><td>${gasNum}</td><td>${gasRead}</td></tr>
            <tr><td>💧 ${t1.waterLabel}</td><td>${waterNum}</td><td>${waterRead}</td></tr>
          </tbody>
        </table>

        <h4 class="doc-subhead">${t1.s2}</h4>
        <p class="clause-p">${t1.keys}</p>

        <h4 class="doc-subhead">${t1.s3}</h4>
        <ul class="doc-list doc-list--flush">${defects1}</ul>

        <h4 class="doc-subhead">${t1.s4}</h4>
        <p class="clause-p">${t1.photoTxt}</p>
        ${photosMarkup}

        ${retBlock}

        <h4 class="doc-subhead">${t1.s6}</h4>
        <p class="clause-p">${t1.s6Text}</p>

        ${isCommercial ? this.buildCommercialSignaturesBlockHTML(data, lang) : this.buildSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Annex 1
    const t2 = getTexts(l2);
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
    const dateFormatted2 = data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l2) : '';
    const defects2 = (data.handover?.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${escapeHTML(resolveTextForLang(d?.description || '', l2))}</li>`).join('')
      : `<li>${t2.noDef}</li>`;

    let retBlockBi = isReturn ? `
      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s5}</h4><p class="clause-p">${t1.s5Text}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s5}</h4><p class="clause-p">${t2.s5Text}</p></div>
      </div>
    ` : '';

    const elLabelBi = `💡 ${t1.elLabel} / ${t2.elLabel}`;
    const gasLabelBi = `🔥 ${t1.gasLabel} / ${t2.gasLabel}`;
    const waterLabelBi = `💧 ${t1.waterLabel} / ${t2.waterLabel}`;
    const colUtilBi = `${t1.colUtil} / ${t2.colUtil}`;
    const colNumBi = `${t1.colNum} / ${t2.colNum}`;
    const colReadBi = `${t1.colRead} / ${t2.colRead}`;

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div><div>${dateFormatted1}</div></div>
          <div class="doc-meta-row"><div>${t1.aTypeLbl}: <strong>${t1.aType}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, l2) || '...')}</strong></div><div>${dateFormatted2}</div></div>
          <div class="doc-meta-row"><div>${t2.aTypeLbl}: <strong>${t2.aType}</strong></div></div>
        </div>
      </div>

      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.preamble}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.preamble}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt-sm">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s1}</h4></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s1}</h4></div>
      </div>
      <table class="doc-table">
        <thead>
          <tr><th>${colUtilBi}</th><th>${colNumBi}</th><th>${colReadBi}</th></tr>
        </thead>
        <tbody>
          <tr><td>${elLabelBi}</td><td>${elNum}</td><td>${elRead}</td></tr>
          <tr><td>${gasLabelBi}</td><td>${gasNum}</td><td>${gasRead}</td></tr>
          <tr><td>${waterLabelBi}</td><td>${waterNum}</td><td>${waterRead}</td></tr>
        </tbody>
      </table>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s2}</h4><p class="clause-p">${t1.keys}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s2}</h4><p class="clause-p">${t2.keys}</p></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s3}</h4><ul class="doc-list doc-list--flush">${defects1}</ul></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s3}</h4><ul class="doc-list doc-list--flush">${defects2}</ul></div>
      </div>

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s4}</h4><p class="clause-p">${t1.photoTxt}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s4}</h4><p class="clause-p">${t2.photoTxt}</p></div>
      </div>
      ${photosMarkup}

      ${retBlockBi}

      <div class="bilingual-clause-row bilingual-clause-row--mt">
        <div class="bi-col"><h4 class="doc-subhead--bi">${t1.s6}</h4><p class="clause-p">${t1.s6Text}</p></div>
        <div class="bi-col"><h4 class="doc-subhead--bi">${t2.s6}</h4><p class="clause-p">${t2.s6Text}</p></div>
      </div>

      ${isCommercial ? this.buildBilingualCommercialSignaturesBlock(data, lang, l2) : this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  // Annex 2: Inventory List
  buildAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const items = (data.inventory || []).filter(item => item.description && item.description.trim() !== '');

    const isCommercial = data.meta && data.meta.docType === 'commercial_lease';

    const getNotes = (l) => {
      if (l === 'en') {
        return {
          label: 'Annex No. 2',
          title: isCommercial ? 'Inventory and Equipment List' : 'Furniture & Equipment Inventory List',
          heading: isCommercial ? 'Terms & Conditions' : 'Notes',
          n1: isCommercial
            ? '1. Inventory, fixtures, and technical equipment listed herein are transferred for temporary commercial use and shall be returned to the Lessor upon expiration or termination of the Agreement.'
            : '1. Items listed herein are transferred for temporary use and shall be returned upon expiration or termination of the Agreement.',
          n2: isCommercial
            ? '2. The Lessee is fully responsible for the proper maintenance and operational safety of the equipment, accounting for normal wear and tear.'
            : '2. Any unlisted item brought into the Apartment is deemed the Tenant\'s property unless otherwise agreed in writing.',
          empty: 'Inventory list is empty',
          colItem: 'Item Description',
          colQty: 'Qty',
          colSerial: 'Serial / Model No.',
          colCond: 'Condition',
          colNote: 'Remarks'
        };
      } else if (l === 'ru') {
        return {
          label: 'Приложение №2',
          title: isCommercial ? 'Опись инвентаря и оборудования' : 'Опись мебели и техники',
          heading: isCommercial ? 'Условия и примечания' : 'Примечания',
          n1: isCommercial
            ? '1. Указанный инвентарь и оборудование передаются во временное пользование и подлежат возврату Арендодателю при прекращении Договора.'
            : '1. Указанное имущество передается во временное пользование и подлежит возврату при прекращении Договора.',
          n2: isCommercial
            ? '2. Арендатор несет ответственность за сохранность и надлежащую эксплуатацию оборудования с учетом естественного износа.'
            : '2. Не внесенное в опись имущество считается собственностью Арендатора, если не доказано иное.',
          empty: 'Опись пуста',
          colItem: 'Наименование',
          colQty: 'Кол.',
          colSerial: 'Серийный / Инв. №',
          colCond: 'Состояние',
          colNote: 'Примечание'
        };
      } else {
        return {
          label: 'დანართი №2',
          title: isCommercial ? 'ინვენტარისა და აღჭურვილობის ნუსხა' : 'ავეჯისა და ტექნიკის ნუსხა',
          heading: isCommercial ? 'შენიშვნები და ვალდებულებები' : 'შენიშვნები',
          n1: isCommercial
            ? '1. ნუსხაში შეტანილი ინვენტარი, ტექნიკური დანადგარები და აღჭურვილობა გადაეცემა მოიჯარეს დროებით სარგებლობაში და იჯარის შეწყვეტისას უბრუნდება მეიჯარეს.'
            : '1. ნუსხაში შეტანილი ნივთები გადაეცემა დამქირავებელს დროებით სარგებლობაში და ხელშეკრულების ვადის გასვლის ან შეწყვეტისას უბრუნდება გამქირავებელს.',
          n2: isCommercial
            ? '2. მოიჯარე პასუხისმგებელია გადაცემული ინვენტარისა და აღჭურვილობის მოვლა-პატრონობასა და გამართულ ექსპლუატაციაზე, ბუნებრივი ცვეთის გათვალისწინებით.'
            : '2. ნუსხაში არშეტანილი ნივთი დამქირავებლის საკუთრებად ითვლება, თუ გამქირავებელი წერილობით სხვა რამეს არ დაადასტურებს.',
          empty: 'ნუსხა ცარიელია',
          colItem: 'დასახელება',
          colQty: 'რაოდ.',
          colSerial: 'სერიული / ინვ. ნომერი',
          colCond: 'მდგომარეობა',
          colNote: 'შენიშვნა'
        };
      }
    };

    const t1 = getNotes(lang);

    if (!isBilingual || !l2) {
      let rows = items.map((item, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHTML(resolveTextForLang(item.description || '', lang))}</strong></td>
          <td>${escapeHTML(item.quantity || '1')}</td>
          <td>${escapeHTML(item.serial || '—')}</td>
          <td>${this.getInventoryConditionText(item.condition, lang)}</td>
          <td>${escapeHTML(resolveTextForLang(item.note || '—', lang))}</td>
        </tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="6" class="doc-cell-center">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div>
          </div>
        </div>
        <table class="doc-table">
          <thead>
            <tr>
              <th class="col-w-25">№</th>
              <th>${t1.colItem}</th>
              <th class="col-w-40">${t1.colQty}</th>
              <th>${t1.colSerial}</th>
              <th class="col-w-90">${t1.colCond}</th>
              <th>${t1.colNote}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 class="doc-subhead">${t1.heading}</h4>
        <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        ${isCommercial ? this.buildCommercialSignaturesBlockHTML(data, lang) : this.buildSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Annex 2
    const t2 = getNotes(l2);
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;

    let rowsBi = items.map((item, i) => {
      const desc1 = resolveTextForLang(item.description || '', lang);
      const desc2 = resolveTextForLang(item.description || '', l2);
      const descBi = desc1 === desc2 ? desc1 : `${desc1} / ${desc2}`;
      const c1 = this.getInventoryConditionText(item.condition, lang);
      const c2 = this.getInventoryConditionText(item.condition, l2);
      const condBi = c1 === c2 ? c1 : `${c1} / ${c2}`;
      const note1 = resolveTextForLang(item.note || '—', lang);
      const note2 = resolveTextForLang(item.note || '—', l2);
      const noteBi = (note1 === '—' && note2 === '—') ? '—' : (note1 === note2 ? note1 : `${note1} / ${note2}`);
      return `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${escapeHTML(descBi)}</strong></td>
          <td>${escapeHTML(item.quantity || '1')}</td>
          <td>${escapeHTML(item.serial || '—')}</td>
          <td>${condBi}</td>
          <td>${escapeHTML(noteBi)}</td>
        </tr>
      `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="6" class="doc-cell-center">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    const colItemBi = `${t1.colItem} / ${t2.colItem}`;
    const colQtyBi = `${t1.colQty} / ${t2.colQty}`;
    const colSerialBi = `${t1.colSerial} / ${t2.colSerial}`;
    const colCondBi = `${t1.colCond} / ${t2.colCond}`;
    const colNoteBi = `${t1.colNote} / ${t2.colNote}`;

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, l2) || '...')}</strong></div></div>
        </div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th class="col-w-25">№</th>
            <th>${colItemBi}</th>
            <th class="col-w-50">${colQtyBi}</th>
            <th>${colSerialBi}</th>
            <th class="col-w-120">${colCondBi}</th>
            <th>${colNoteBi}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row bilingual-clause-row--mt-md">
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t1.heading}</h4>
          <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        </div>
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t2.heading}</h4>
          <p class="clause-p">${t2.n1}<br>${t2.n2}</p>
        </div>
      </div>
      ${isCommercial ? this.buildBilingualCommercialSignaturesBlock(data, lang, l2) : this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  // Annex 3: Occupants List (Residential) or Guarantor Agreement (Commercial)
  buildAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const isCommercial = data.meta && data.meta.docType === 'commercial_lease';
    const comm = data.commercial || {};

    if (isCommercial) {
      const getCommTexts = (l) => {
        const tr = (ka, en, ru) => (l === 'en' ? en : (l === 'ru' ? ru : ka));
        const gName = this.createPlaceholder(comm.guarantor_name || '', 'commercial.guarantor_name', tr('თავდების სახელი', 'Guarantor Name', 'ФИО поручителя'), l);
        const gId = this.createPlaceholder(comm.guarantor_id || '', 'commercial.guarantor_id', tr('პ/ნ ან ს/კ', 'ID / Tax Code', 'Личный № / ИНН'), l);
        const gAddrPart = (comm.guarantor_address && String(comm.guarantor_address).trim() !== '')
          ? tr(
              `, მისამართი: ${this.createPlaceholder(comm.guarantor_address, 'commercial.guarantor_address', 'მისამართი', l)}`,
              `, Address: ${this.createPlaceholder(comm.guarantor_address, 'commercial.guarantor_address', 'Address', l)}`,
              `, Адрес: ${this.createPlaceholder(comm.guarantor_address, 'commercial.guarantor_address', 'Адрес', l)}`
            )
          : '';
        const gPhonePart = (comm.guarantor_phone && String(comm.guarantor_phone).trim() !== '')
          ? tr(
              `, ტელ: ${this.createPlaceholder(comm.guarantor_phone, 'commercial.guarantor_phone', 'ტელეფონი', l)}`,
              `, Phone: ${this.createPlaceholder(comm.guarantor_phone, 'commercial.guarantor_phone', 'Phone', l)}`,
              `, Тел: ${this.createPlaceholder(comm.guarantor_phone, 'commercial.guarantor_phone', 'Телефон', l)}`
            )
          : '';
        const lessorName = escapeHTML(resolveTextForLang(comm.lessor_legal_form || comm.lessor_rep_name || data.landlord?.name || '...', l));
        const lesseeName = escapeHTML(resolveTextForLang(comm.lessee_legal_form || comm.lessee_rep_name || (data.tenants && data.tenants[0]?.name) || '...', l));
        return {
          label: tr('დანართი №3', 'Annex No. 3', 'Приложение №3'),
          title: tr('სოლიდარული თავდებობის ხელშეკრულება', 'Joint and Several Guarantee Agreement', 'Договор солидарного поручительства'),
          addr: escapeHTML(resolveTextForLang(data.property?.address, l) || '...'),
          date: data.meta?.agreement_date ? formatDate(data.meta.agreement_date, l) : '',
          parties: tr(
            `წინამდებარე დანართით, <strong>${gName}</strong> (პ/ნ ან ს/კ: ${gId}${gAddrPart}${gPhonePart}), შემდგომში <strong>„თავდები“</strong>, უპირობოდ და სოლიდარულად იღებს ვალდებულებას მეიჯარის (<strong>${lessorName}</strong>) წინაშე, რომ სრულად აგებს პასუხს მოიჯარის (<strong>${lesseeName}</strong>) მიერ ძირითადი ხელშეკრულებით ნაკისრი ყველა ფულადი და სხვა ვალდებულების ჯეროვან და დროულ შესრულებაზე.`,
            `By this Annex, <strong>${gName}</strong> (ID / Tax Code: ${gId}${gAddrPart}${gPhonePart}), hereinafter the <strong>"Guarantor"</strong>, unconditionally and jointly and severally guarantees to the Lessor (<strong>${lessorName}</strong>) full and timely fulfillment of all monetary and other obligations assumed by the Lessee (<strong>${lesseeName}</strong>) under the Principal Commercial Lease Agreement.`,
            `Настоящим Приложением <strong>${gName}</strong> (Личный № / ИНН: ${gId}${gAddrPart}${gPhonePart}), именуемый в дальнейшем <strong>«Поручитель»</strong>, принимает на себя перед Арендодателем (<strong>${lessorName}</strong>) безусловную солидарную ответственность за надлежащее и своевременное исполнение Арендатором (<strong>${lesseeName}</strong>) всех денежных и иных обязательств по Основному договору.`
          ),
          termsTitle: tr('თავდებობის პირობები', 'Guarantee Terms & Liability', 'Условия поручительства'),
          c1: tr(
            '<span class="clause-num">1.</span> თავდებობა წარმოადგენს სოლიდარულ პასუხისმგებლობას. მეიჯარე უფლებამოსილია მოიჯარის მიერ ქირის, პირგასამტეხლოს, კომუნალური დავალიანების ან მიყენებული ზიანის გადაუხდელობის შემთხვევაში, თანხის გადახდა პირდაპირ მოსთხოვოს თავდებს მოიჯარისთვის წინასწარი იძულებითი აღსრულების მოთხოვნის გარეშე.',
            '<span class="clause-num">1.</span> This Guarantee establishes joint and several (solidary) liability. Upon Lessee default on rent, penalties, utility arrears, or damages, the Lessor may demand payment directly from the Guarantor without prior enforcement against the Lessee.',
            '<span class="clause-num">1.</span> Настоящее поручительство является солидарным. В случае неоплаты Арендатором арендной платы, неустойки, коммунальной задолженности или ущерба Арендодатель вправе требовать уплаты напрямую от Поручителя без предварительного обращения взыскания на Арендатора.'
          ),
          c2: tr(
            '<span class="clause-num">2.</span> თავდებობა ძალაშია ძირითადი იჯარის ხელშეკრულების მოქმედების მთელი ვადის განმავლობაში და წყდება მოიჯარის მიერ ყველა ვალდებულების სრული დაფარვის მომენტიდან.',
            '<span class="clause-num">2.</span> This Guarantee remains valid throughout the entire term of the Principal Lease Agreement until full satisfaction of all Lessee obligations.',
            '<span class="clause-num">2.</span> Поручительство действует в течение всего срока действия Основного договора аренды до полного исполнения Арендатором всех обязательств.'
          ),
          c3: tr(
            '<span class="clause-num">3.</span> თავდები ადასტურებს, რომ სრულად გაეცნო ძირითადი ხელშეკრულების ყველა პირობას და ეთანხმება მათ.',
            '<span class="clause-num">3.</span> The Guarantor confirms having reviewed and fully agreed to all terms of the Principal Agreement.',
            '<span class="clause-num">3.</span> Поручитель подтверждает, что полностью ознакомился со всеми условиями Основного договора и согласен с ними.'
          ),
          guarTitle: tr('თავდები', 'Guarantor', 'Поручитель'),
          lessorTitle: tr('მეიჯარე', 'Lessor', 'Арендодатель'),
          lessorName
        };
      };

      const guarSig = this.renderSignatureContent(comm.guarantor_signature, 'Guarantor Signature');
      const lessorSig = this.renderSignatureContent(data.landlord?.signature, 'Lessor Signature');

      const c1 = getCommTexts(lang);

      if (isBilingual && l2) {
        const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
        const c2 = getCommTexts(l2);
        const gName1 = resolveTextForLang(comm.guarantor_name, lang) || '...';
        const gName2 = resolveTextForLang(comm.guarantor_name, l2) || '...';
        const gNameBi = (lang === l2 || gName1 === gName2) ? gName1 : `${gName1} / ${gName2}`;
        const lNameBi = (lang === l2 || c1.lessorName === c2.lessorName) ? c1.lessorName : `${c1.lessorName} / ${c2.lessorName}`;
        return `
          <div class="bilingual-header-grid annex-header">
            <div class="bi-col">
              <div class="annex-label">${c1.label}</div>
              <h2 class="doc-title">${c1.title}</h2>
              <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${c1.addr}</strong></div><div>${c1.date}</div></div>
            </div>
            <div class="bi-col">
              <div class="annex-label">${c2.label}</div>
              <h2 class="doc-title">${c2.title}</h2>
              <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${c2.addr}</strong></div><div>${c2.date}</div></div>
            </div>
          </div>
          <div class="bilingual-clause-row">
            <div class="bi-col"><p class="clause-p">${c1.parties}</p></div>
            <div class="bi-col"><p class="clause-p">${c2.parties}</p></div>
          </div>
          <div class="bilingual-clause-row">
            <div class="bi-col">
              <h3 class="section-title">${c1.termsTitle}</h3>
              <p class="clause-p">${c1.c1}</p>
              <p class="clause-p">${c1.c2}</p>
              <p class="clause-p">${c1.c3}</p>
            </div>
            <div class="bi-col">
              <h3 class="section-title">${c2.termsTitle}</h3>
              <p class="clause-p">${c2.c1}</p>
              <p class="clause-p">${c2.c2}</p>
              <p class="clause-p">${c2.c3}</p>
            </div>
          </div>
          <div class="doc-signatures-container">
            <div class="sig-box">
              <div class="sig-title">${c1.guarTitle} / ${c2.guarTitle}</div>
              <div class="sig-name"><strong>${escapeHTML(gNameBi)}</strong> (ID: ${escapeHTML(comm.guarantor_id || '...')})</div>
              <div class="sig-space">${guarSig}</div>
            </div>
            <div class="sig-box">
              <div class="sig-title">${c1.lessorTitle} / ${c2.lessorTitle}</div>
              <div class="sig-name"><strong>${lNameBi}</strong></div>
              <div class="sig-space">${lessorSig}</div>
            </div>
          </div>
        `;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${c1.label}</div>
          <h2 class="doc-title">${c1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${c1.addr}</strong></div>
            <div>${c1.date}</div>
          </div>
        </div>
        <div class="doc-parties-block">
          <p class="clause-p">${c1.parties}</p>
        </div>
        <div class="doc-section">
          <h3 class="section-title">${c1.termsTitle}</h3>
          <p class="clause-p">${c1.c1}</p>
          <p class="clause-p">${c1.c2}</p>
          <p class="clause-p">${c1.c3}</p>
        </div>
        <div class="doc-signatures-container">
          <div class="sig-box">
            <div class="sig-title">${c1.guarTitle}</div>
            <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(comm.guarantor_name, lang) || '...')}</strong> (ID: ${escapeHTML(comm.guarantor_id || '...')})</div>
            <div class="sig-space">${guarSig}</div>
          </div>
          <div class="sig-box">
            <div class="sig-title">${c1.lessorTitle}</div>
            <div class="sig-name"><strong>${c1.lessorName}</strong></div>
            <div class="sig-space">${lessorSig}</div>
          </div>
        </div>
      `;
    }

    const occupants = (data.occupants || []).filter(o => o.name && o.name.trim() !== '');

    const getTexts = (l) => {
      if (l === 'en') {
        return {
          label: 'Annex No. 3',
          title: 'Permitted Occupants List',
          preamble: 'The Parties confirm that only the persons listed below are entitled to permanently reside in the Apartment. Hosting any other person permanently or for more than 7 consecutive calendar days requires prior written consent of the Landlord.',
          termsHeading: 'Additional Terms',
          t1: '1. Adult persons listed herein who execute the Agreement as Tenants are solidarily (jointly and severally) liable to the Landlord.',
          t2: '2. Presence of minors does not impose direct contractual liability on them; liability remains with the Tenant.',
          empty: 'No additional occupants listed',
          colName: 'Full Name',
          colId: 'ID / Passport No.',
          colRel: 'Relationship'
        };
      } else if (l === 'ru') {
        return {
          label: 'Приложение №3',
          title: 'Список проживающих лиц',
          preamble: 'Стороны подтверждают, что право постоянного проживания в Квартире имеют только указанные ниже лица. Проживание иных лиц свыше 7 дней подряд допускается только с письменного согласия Арендодателя.',
          termsHeading: 'Дополнительные условия',
          t1: '1. Совершеннолетние лица, подписавшие Договор как Арендаторы, несут солидарную ответственность перед Арендодателем.',
          t2: '2. Наличие несовершеннолетних лиц не возлагает на них договорную ответственность; ответственность несет Арендатор.',
          empty: 'Дополнительные проживающие не указаны',
          colName: 'Ф.И.О.',
          colId: 'Личный / Паспорт №',
          colRel: 'Отношение к Арендатору'
        };
      } else {
        return {
          label: 'დანართი №3',
          title: 'მცხოვრებ პირთა ნუსხა',
          preamble: 'მხარეები ადასტურებენ, რომ ბინაში მუდმივად ცხოვრების უფლება აქვთ მხოლოდ ქვემოთ მითითებულ პირებს. სხვა პირის მუდმივად ან 7 (შვიდ) ზედიზედ კალენდარულ დღეზე მეტი ვადით განთავსება დასაშვებია მხოლოდ გამქირავებლის წინასწარი წერილობითი თანხმობით.',
          termsHeading: 'დამატებითი პირობები',
          t1: '1. ნუსხაში მითითებული სრულწლოვანი პირები, რომლებიც ამავე დროს ხელშეკრულებას ხელს აწერენ როგორც დამქირავებელი, გამქირავებლის წინაშე სოლიდარულად აგებენ პასუხს.',
          t2: '2. ნუსხაში მითითებული არასრულწლოვანის ყოფნა არ აკისრებს მას სახელშეკრულებო პასუხისმგებლობას; პასუხს აგებს დამქირავებელი.',
          empty: 'დამატებითი მცხოვრები პირები არ არის',
          colName: 'სახელი, გვარი',
          colId: 'პ/ნ ან პასპორტი',
          colRel: 'კავშირი დამქირავებელთან'
        };
      }
    };

    const t1 = getTexts(lang);

    if (!isBilingual || !l2) {
      let rows = occupants.map((occ, i) => `
        <tr><td>${i + 1}</td><td><strong>${escapeHTML(resolveTextForLang(occ.name || '', lang))}</strong></td><td>${escapeHTML(occ.id || '—')}</td><td>${escapeHTML(resolveTextForLang(occ.rel || '—', lang))}</td></tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="4" class="doc-cell-center">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div>
          </div>
        </div>
        <p class="clause-p">${t1.preamble}</p>
        <table class="doc-table">
          <thead>
            <tr>
              <th class="col-w-30">№</th>
              <th>${t1.colName}</th>
              <th>${t1.colId}</th>
              <th>${t1.colRel}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 class="doc-subhead">${t1.termsHeading}</h4>
        <p class="clause-p">${t1.t1}<br>${t1.t2}</p>
        ${this.buildSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Annex 3
    const t2 = getTexts(l2);
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;

    let rowsBi = occupants.map((occ, i) => {
      const name1 = resolveTextForLang(occ.name || '', lang);
      const name2 = resolveTextForLang(occ.name || '', l2);
      const nameBi = name1 === name2 ? name1 : `${name1} / ${name2}`;
      const rel1 = resolveTextForLang(occ.rel || '—', lang);
      const rel2 = resolveTextForLang(occ.rel || '—', l2);
      const relBi = (rel1 === '—' && rel2 === '—') ? '—' : (rel1 === rel2 ? rel1 : `${rel1} / ${rel2}`);
      return `
      <tr><td>${i + 1}</td><td><strong>${escapeHTML(nameBi)}</strong></td><td>${escapeHTML(occ.id || '—')}</td><td>${escapeHTML(relBi)}</td></tr>
    `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="4" class="doc-cell-center">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    const colNameBi = `${t1.colName} / ${t2.colName}`;
    const colIdBi = `${t1.colId} / ${t2.colId}`;
    const colRelBi = `${t1.colRel} / ${t2.colRel}`;

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, lang) || '...')}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${escapeHTML(resolveTextForLang(data.property?.address, l2) || '...')}</strong></div></div>
        </div>
      </div>
      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.preamble}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.preamble}</p></div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th class="col-w-30">№</th>
            <th>${colNameBi}</th>
            <th>${colIdBi}</th>
            <th>${colRelBi}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row bilingual-clause-row--mt-md">
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t1.termsHeading}</h4>
          <p class="clause-p">${t1.t1}<br>${t1.t2}</p>
        </div>
        <div class="bi-col">
          <h4 class="doc-subhead--bi">${t2.termsHeading}</h4>
          <p class="clause-p">${t2.t1}<br>${t2.t2}</p>
        </div>
      </div>
      ${this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  buildSignaturesBlockHTML(data, lang) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const tenants = data.tenants || [];

    const landlordSig = this.renderSignatureContent(data.landlord?.signature, 'Landlord Signature');

    const tenantsSigBlocks = tenants.map((t, idx) => {
      const sigContent = this.renderSignatureContent(t?.signature, 'Tenant Signature');
      const label = tenants.length > 1 ? `${dict['sig.tenant_sign']} #${idx + 1}` : dict['sig.tenant_sign'];
      return `
        <div class="sig-box">
          <div class="sig-title">${label}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(t?.name, lang) || '...')}</strong> (ID: ${escapeHTML(t?.id || '...')})</div>
          <div class="sig-space">${sigContent}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="doc-signatures-container">
        <div class="sig-box">
          <div class="sig-title">${dict['sig.landlord_sign']}</div>
          <div class="sig-name"><strong>${escapeHTML(resolveTextForLang(data.landlord?.name, lang) || '...')}</strong> (ID: ${escapeHTML(data.landlord?.id || '...')})</div>
          <div class="sig-space">${landlordSig}</div>
        </div>
        ${tenantsSigBlocks}
      </div>
    `;
  }

  buildBilingualSignaturesBlock(data, l1, l2) {
    const dict1 = UI_TRANSLATIONS[l1] || UI_TRANSLATIONS.ka;
    const dict2 = UI_TRANSLATIONS[l2] || (l2 === 'ru' ? UI_TRANSLATIONS.ru : UI_TRANSLATIONS.en);
    const tenants = data.tenants || [];

    const landlordSig = this.renderSignatureContent(data.landlord?.signature, 'Landlord Signature');

    const lName1 = resolveTextForLang(data.landlord?.name, l1) || '...';
    const lName2 = resolveTextForLang(data.landlord?.name, l2) || '...';
    const lNameBi = (l1 === l2 || lName1 === lName2) ? lName1 : `${lName1} / ${lName2}`;

    const tenantsSigBlocks = tenants.map((t, idx) => {
      const sigContent = this.renderSignatureContent(t?.signature, 'Tenant Signature');
      const label1 = tenants.length > 1 ? `${dict1['sig.tenant_sign']} #${idx + 1}` : dict1['sig.tenant_sign'];
      const label2 = tenants.length > 1 ? `${dict2['sig.tenant_sign']} #${idx + 1}` : dict2['sig.tenant_sign'];
      const tName1 = resolveTextForLang(t?.name, l1) || '...';
      const tName2 = resolveTextForLang(t?.name, l2) || '...';
      const tNameBi = (l1 === l2 || tName1 === tName2) ? tName1 : `${tName1} / ${tName2}`;
      return `
        <div class="sig-box">
          <div class="sig-title">${label1} / ${label2}</div>
          <div class="sig-name"><strong>${escapeHTML(tNameBi)}</strong> (ID: ${escapeHTML(t?.id || '...')})</div>
          <div class="sig-space">${sigContent}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="doc-signatures-container doc-signatures-container--wide">
        <div class="sig-box">
          <div class="sig-title">${dict1['sig.landlord_sign']} / ${dict2['sig.landlord_sign']}</div>
          <div class="sig-name"><strong>${escapeHTML(lNameBi)}</strong> (ID: ${escapeHTML(data.landlord?.id || '...')})</div>
          <div class="sig-space">${landlordSig}</div>
        </div>
        ${tenantsSigBlocks}
      </div>
    `;
  }
}
