/**
 * Live A4 Document Renderer Engine
 * Full 12-Section Legal parsing with Dynamic Clause Filtering,
 * Cash/Bank Payment Adaptivity, and Seamless Auto-Renumbering
 */

import { UI_TRANSLATIONS, numberToWords, formatDate, resolveTextForLang } from './i18n.js';
import { StorageManager } from './storage.js';
import { DOCUMENT_TEMPLATES, COMMERCIAL_TEMPLATES } from './templates.js';

export class DocumentPreview {
  constructor(previewContainer, templates) {
    this.container = previewContainer;
    this.templates = templates;
    this.zoomLevel = 1.0;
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

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => this.setZoom(this.zoomLevel + 0.15));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => this.setZoom(this.zoomLevel - 0.15));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => this.setZoom(1.0));
    if (fitWidthBtn) fitWidthBtn.addEventListener('click', () => this.fitToWidth());
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
    if (exitFullscreenQuickBtn) exitFullscreenQuickBtn.addEventListener('click', () => this.toggleFullscreen(false));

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
        if (viewport.clientWidth > 0) {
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

    window.addEventListener('resize', () => {
      this.updateScaleWrapperDimensions();
      this.fitToWidth();
      if (window.innerWidth <= 768 && !this.isFullscreen) {
        if (viewport) viewport.style.height = '';
        const prevCol = document.getElementById('preview-column');
        if (prevCol && prevCol.classList.contains('active-tab')) {
          this.fitToWidth();
        }
      }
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
      if (fullscreenBtn) fullscreenBtn.setAttribute('title', (t['btn.fullscreen'] || 'სრული ეკრანი') + ' (Esc)');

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
    this.currentLang = state.meta.previewLanguage || 'ka';
    const langSelect = document.getElementById('preview-lang-select');
    if (langSelect) langSelect.value = this.currentLang;
    const formDocLang = document.querySelector('[data-path="meta.previewLanguage"]');
    if (formDocLang && formDocLang.value !== this.currentLang) {
      formDocLang.value = this.currentLang;
    }
    this.render();
  }

  render() {
    if (!this.state || !this.templates) return;
    const langMode = this.currentLang || 'ka';
    const paperContainer = document.getElementById('preview-paper-container');
    if (!paperContainer) return;

    const isBilingual = langMode.includes('_');
    paperContainer.className = isBilingual ? 'bilingual-mode' : 'single-mode';
    paperContainer.style.width = isBilingual ? '920px' : '794px';

    paperContainer.innerHTML = '';

    if (isBilingual) {
      const [lang1, lang2] = langMode.split('_');
      this.renderBilingualAgreement(paperContainer, lang1, lang2);
    } else {
      this.renderSingleAgreement(paperContainer, langMode);
    }

    this.bindHighlightClickHandlers();

    // Defer dimension calculation until after browser has completed layout.
    // Double-rAF ensures the DOM is fully laid out before measuring heights.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.updateScaleWrapperDimensions();
        this.fitToWidth();
        // Safety: re-measure after 300ms for late-loading fonts/content
        setTimeout(() => {
          this.updateScaleWrapperDimensions();
          this.fitToWidth();
        }, 300);
      });
    });
  }

  // Helper to create HTML span for missing or existing values
  createPlaceholder(val, fallbackPath, label, lang = 'ka') {
    const resolvedVal = resolveTextForLang(val, lang);
    if (resolvedVal !== undefined && resolvedVal !== null && String(resolvedVal).trim() !== '') {
      return `<span class="doc-val">${resolvedVal}</span>`;
    }
    const emptyNotice = lang === 'en' ? 'Click to fill: ' : (lang === 'ru' ? 'Нажмите для заполнения: ' : 'დააკლიკეთ შესავსებად: ');
    return `<span class="doc-missing" data-focus-path="${fallbackPath}" title="${emptyNotice}${label || ''}">[ ${label || '...'} ]</span>`;
  }

  getActiveTemplateBundle() {
    const docType = this.state?.meta?.docType || 'residential_lease';
    return DOCUMENT_TEMPLATES[docType] || DOCUMENT_TEMPLATES['residential_lease'];
  }

  // Dynamic Clause Filter: checks if an optional clause is active
  isClauseActive(sectionId, clauseId, data, clauseObj = null) {
    // Check explicit clause condition string if present
    if (clauseObj && clauseObj.condition) {
      const cond = clauseObj.condition;
      if (cond === 'commercial.fitout_enabled') return Boolean(data.commercial && data.commercial.fitout_enabled);
      if (cond === 'commercial.indexation_enabled') return Boolean(data.commercial && data.commercial.indexation_enabled);
      if (cond === 'commercial.cam_enabled') return Boolean(data.commercial && data.commercial.cam_enabled);
      if (cond === 'commercial.guarantor_enabled') return Boolean(data.commercial && data.commercial.guarantor_enabled);
      if (cond === 'commercial.early_exit_enabled') return Boolean(data.commercial && data.commercial.early_exit_enabled);
      if (cond === 'multiple_tenants') return Boolean(data.tenants && data.tenants.length > 1);

      // Vehicle sale conditions
      if (cond === 'vehicle.has_co_sellers') return Boolean(data.vehicle && data.vehicle.has_co_sellers);
      if (cond === 'vehicle.is_foreign_currency') return Boolean(data.vehicle && data.vehicle.currency && data.vehicle.currency !== 'GEL');
      if (cond === 'vehicle.payment_full') return (!data.vehicle || !data.vehicle.payment_model || data.vehicle.payment_model === 'full');
      if (cond === 'vehicle.payment_advance') return (data.vehicle && data.vehicle.payment_model === 'advance_remainder');
      if (cond === 'vehicle.payment_installment') return (data.vehicle && data.vehicle.payment_model === 'installment');
      if (cond === 'vehicle.warranty_as_is') return (!data.vehicle || !data.vehicle.warranty_model || data.vehicle.warranty_model === 'as_is');
      if (cond === 'vehicle.warranty_limited') return (data.vehicle && data.vehicle.warranty_model === 'limited');
      if (cond === 'vehicle.poa_enabled') return Boolean(data.vehicle && data.vehicle.poa_enabled);
      if (cond === 'vehicle.multiple_buyers') return Boolean(data.vehicle && data.vehicle.multiple_buyers);
      if (cond === 'vehicle.guarantor_enabled') return Boolean(data.vehicle && data.vehicle.guarantor_enabled);
    }

    // 1.3 Additional space
    if (clauseId === '1.3') {
      return data.property.has_additional_space !== false &&
             data.property.additional_space &&
             data.property.additional_space.trim() !== '';
    }

    // 2.3 Wire transfer fee (only if bank transfer)
    if (clauseId === '2.3') {
      return data.rent.payment_method !== 'cash';
    }

    const gType = data.rent.guarantee_type || 'first_last';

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
      return data.term.include_registration_clause !== false;
    }

    return true;
  }

  // Adaptive Clause Text Customizer
  getCustomClauseText(clauseId, rawText, data, lang) {
    if (data.meta?.docType !== 'residential_lease') {
      return rawText;
    }
    const gType = data.rent?.guarantee_type || 'first_last';

    // 2.2 Payment Method (Bank vs Cash)
    if (clauseId === '2.2') {
      if (data.rent.payment_method === 'cash') {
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
          return 'Upon signing this Agreement, the Tenant pays in advance: a) First month\'s rent — {{currency}} {{first_month_rent}} (in words: {{first_month_rent_words}}); b) Last ({{duration_months}}th) month\'s rent of the agreed term — {{currency}} {{last_month_rent}} (in words: {{last_month_rent_words}}).';
        } else if (lang === 'ru') {
          return 'При подписании настоящего Договора Арендатор оплачивает авансом: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}} (прописью: {{first_month_rent_words}}); б) арендную плату за последний ({{duration_months}}-й) месяц согласованного срока — {{last_month_rent}} {{currency}} (прописью: {{last_month_rent_words}}).';
        } else {
          return 'ხელშეკრულების ხელმოწერისას დამქირავებელი წინასწარ იხდის: ა) პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} (სიტყვიერად: {{first_month_rent_words}}); ბ) შეთანხმებული ვადის ბოლო ({{duration_months}}-ე) საანგარიშო თვის ქირას — {{last_month_rent}} {{currency}} (სიტყვიერად: {{last_month_rent_words}}).';
        }
      } else if (gType === 'first_last_deposit') {
        if (lang === 'en') {
          return 'Upon signing this Agreement, the Tenant pays in advance: a) First month\'s rent — {{currency}} {{first_month_rent}} ({{first_month_rent_words}}); b) Last ({{duration_months}}th) month\'s rent — {{currency}} {{last_month_rent}} ({{last_month_rent_words}}); c) Security deposit — {{currency}} {{deposit_amount}} ({{deposit_amount_words}}).';
        } else if (lang === 'ru') {
          return 'При подписании настоящего Договора Арендатор оплачивает: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}} ({{first_month_rent_words}}); б) аренду за последний ({{duration_months}}-й) месяц — {{last_month_rent}} {{currency}} ({{last_month_rent_words}}); в) гарантийный депозит — {{deposit_amount}} {{currency}} ({{deposit_amount_words}}).';
        } else {
          return 'ხელშეკრულების ხელმოწერისას დამქირავებელი წინასწარ იხდის: ა) პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} ({{first_month_rent_words}}); ბ) ბოლო ({{duration_months}}-ე) თვის ქირას — {{last_month_rent}} {{currency}} ({{last_month_rent_words}}); გ) საგარანტიო დეპოზიტს — {{deposit_amount}} {{currency}} ({{deposit_amount_words}}).';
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
      if (gType === 'first_last' || gType === 'first_last_deposit') {
        if (lang === 'en') {
          return 'The prepaid last month\'s rent shall be applied to cover the rent for the final ({{duration_months}}th) month of the agreed lease term. In said final month, the Tenant is exempt from paying rent again (except for utility expenses).';
        } else if (lang === 'ru') {
          return 'Предоплаченная арендная плата за последний месяц засчитывается в счет аренды за последний ({{duration_months}}-й) месяц согласованного срока. В указанный последний месяц Арендатор освобождается от повторной уплаты аренды (за исключением коммунальных услуг).';
        } else {
          return 'წინასწარ გადახდილი ბოლო თვის ქირა ჩაითვლება ხელშეკრულებით შეთანხმებული ვადის ბოლო ({{duration_months}}-ე) თვის ქირის საფასურად. აღნიშნულ ბოლო თვეში დამქირავებელს აღარ ეკისრება ქირის განმეორებით გადახდა (გარდა კომუნალური გადასახადებისა).';
        }
      }
    }

    // 2.6 Early termination penalty / refund rule
    if (clauseId === '2.6') {
      if (gType === 'first_last' || gType === 'first_last_deposit') {
        if (lang === 'en') {
          return 'If the Tenant terminates the Agreement early without cause or vacates prior to the expiration of the agreed term, the prepaid last month\'s rent shall be retained by the Landlord as a contractual penalty and is non-refundable. Conversely, if the Landlord terminates the Agreement early without Tenant\'s fault, the Landlord shall immediately refund the prepaid last month\'s rent in full to the Tenant.';
        } else if (lang === 'ru') {
          return 'Если Арендатор досрочно расторгает Договор без оснований или съезжает до истечения согласованного срока, предоплата за последний месяц удерживается Арендодателем в качестве штрафа и возврату не подлежит. Если же Арендодатель досрочно расторгает Договор без вины Арендатора, Арендодатель обязан немедленно и в полном объеме вернуть Арендатору предоплаченную сумму за последний месяц.';
        } else {
          return 'თუ დამქირავებელი ხელშეკრულებას შეწყვეტს ვადაზე ადრე უსაფუძვლოდ ან შეთანხმებული ვადის გასვლამდე დატოვებს ბინას, წინასწარ გადახდილი ბოლო თვის ქირა რჩება გამქირავებელს პირგასამტეხლოს სახით და დამქირავებელს უკან აღარ უბრუნდება. ხოლო თუ გამქირავებელი შეწყვეტს ხელშეკრულებას ვადაზე ადრე დამქირავებლის ბრალის გარეშე, გამქირავებელი ვალდებულია დამქირავებელს დაუყოვნებლივ და სრულად დაუბრუნოს ბოლო თვის წინასწარ გადახდილი თანხა.';
        }
      }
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
          return 'Если Арендатор освобождает Квартиру без законных оснований или без соблюдения сроков уведомления, Арендодатель вправе удержать предоплаченную сумму за последний месяц в качестве штрафа.';
        } else {
          return 'თუ დამქირავებელი ბინას გაათავისუფლებს ამ ხელშეკრულებით გათვალისწინებული საფუძვლის ან მხარეთა წერილობითი შეთანხმების გარეშე, ან დატოვებს მას შეტყობინების ვადის დაუცველად, გამქირავებელი უფლებამოსილია ბოლო თვის წინასწარ გადახდილი ქირა სრულად დაიტოვოს პირგასამტეხლოს სახით. ეს არ გამორიცხავს სხვა ზიანის ანაზღაურების მოთხოვნას.';
        }
      }
    }

    return rawText;
  }

  // Builds a dictionary of all template variables mapped to HTML spans for a specific language
  buildResolvedVariables(data, lang) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const curr = data.rent?.currency || data.vehicle?.currency || 'GEL';

    const getSymbol = (c) => c === 'USD' ? '$' : (c === 'EUR' ? '€' : '₾');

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

    // Registration cost bearer
    let regCostText = '';
    if (data.term?.registration_cost_bearer === 'both') {
      regCostText = lang === 'en' ? 'the Parties equally (50/50)' : (lang === 'ru' ? 'Стороны поровну (50/50)' : 'მხარეები თანაბრად (50/50)');
    } else if (data.term?.registration_cost_bearer === 'tenant') {
      regCostText = lang === 'en' ? 'the Tenant' : (lang === 'ru' ? 'Арендатор' : 'დამქირავებელი');
    } else {
      regCostText = lang === 'en' ? 'the Landlord' : (lang === 'ru' ? 'Арендодатель' : 'გამქირავებელი');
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
          ? `Payments shall be executed in the national currency (GEL) at the official exchange rate determined by the National Bank of Georgia on the date of payment. The obligation is denominated in ${curr}, and settled in GEL.`
          : (lang === 'ru'
              ? `Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день оплаты. Обязательство выражено в ${curr}, а перечисление осуществляется в лари.`
              : `ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება ${curr}-ში, ხოლო ჩარიცხვა სრულდება ლარში.`))
      : (lang === 'en' ? 'Payments shall be made in national currency (GEL).' : (lang === 'ru' ? 'Расчеты производятся в национальной валюте (лари).' : 'ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში).'));

    const commLastMonthClause = comm.last_month_rent_prepaid
      ? (lang === 'en'
          ? `; c) Last month's rent in advance — ${this.createPlaceholder(comm.last_month_rent || data.rent.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`
          : (lang === 'ru'
              ? `; в) арендную плату за последний месяц авансом — ${this.createPlaceholder(comm.last_month_rent || data.rent.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`
              : `; გ) ბოლო საანგარიშო თვის ქირას წინასწარ — ${this.createPlaceholder(comm.last_month_rent || data.rent.amount, 'commercial.last_month_rent', rentLabel, lang)} ${currencyLabel}`))
      : '';

    const commAutoRenewalClause = data.term.auto_renewal
      ? (lang === 'en'
          ? 'If neither Party gives written notice to the other Party at least 30 calendar days prior to the expiration of the term stating its intent not to renew, the Agreement shall automatically be renewed for a period of 12 months under the same terms.'
          : (lang === 'ru'
              ? 'Если ни одна из Сторон не уведомит другую в письменной форме не менее чем за 30 календарных дней до истечения срока об отказе от продления, Договор автоматически продлевается на 12 месяцев на тех же условиях.'
              : 'თუ არცერთი მხარე არ შეატყობინებს მეორეს ვადის გასვლამდე 30 კალენდარული დღით ადრე, რომ არ სურს გაგრძელება, ხელშეკრულება ავტომატურად გრძელდება 12 თვით იმავე პირობებით.'))
      : (lang === 'en' ? 'The term of the Agreement shall not renew automatically.' : (lang === 'ru' ? 'Срок действия Договора автоматически не продлевается.' : 'ხელშეკრულების ვადა ავტომატურად არ გრძელდება.'));

    const commAdditionalAreaClause = comm.additional_area
      ? (lang === 'en'
          ? `Together with the Premises, the Tenant is granted use of: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`
          : (lang === 'ru'
              ? `Вместе с Помещением в пользование передается: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`
              : `ფართთან ერთად მოიჯარეს სარგებლობაში გადაეცემა: ${this.createPlaceholder(comm.additional_area, 'commercial.additional_area', addSpaceLabel, lang)}.`))
      : '';

    const veh = data.vehicle || {};
    const seller = data.seller || {};
    const buyer = data.buyer || {};
    const vCurr = veh.currency || 'USD';
    let vCurrencyLabel = 'აშშ დოლარი ($)';
    if (vCurr === 'GEL') {
      vCurrencyLabel = lang === 'en' ? 'GEL (₾)' : (lang === 'ru' ? 'лари (₾)' : 'ლარი (₾)');
    } else if (vCurr === 'EUR') {
      vCurrencyLabel = lang === 'en' ? 'EUR (€)' : (lang === 'ru' ? 'ევრო (€)' : 'ევრო (€)');
    } else {
      vCurrencyLabel = lang === 'en' ? 'USD ($)' : (lang === 'ru' ? 'долლ. США ($)' : 'აშშ დოლარი ($)');
    }

        const isEmploymentDoc = data.meta?.docType === 'employment_contract';
    const emp = data.employment || {};
    const employer = data.employer || {};
    const employee = data.employee || {};
    const empCurr = emp.currency || 'GEL';
    
    let empCurrencyLabel = 'ლარი (₾)';
    if (empCurr === 'USD') {
      empCurrencyLabel = lang === 'en' ? 'USD ($)' : (lang === 'ru' ? 'долл. США ($)' : 'აშშ დოლარი ($)');
    } else if (empCurr === 'EUR') {
      empCurrencyLabel = lang === 'en' ? 'EUR (€)' : (lang === 'ru' ? 'евро (€)' : 'ევრო (€)');
    } else {
      empCurrencyLabel = lang === 'en' ? 'GEL (₾)' : (lang === 'ru' ? 'лари (₾)' : 'ლარი (₾)');
    }

    // Workplace description
    let workplaceDesc = 'საოფისე სამუშაო რეჟიმი';
    if (emp.workplace_format === 'remote') {
      workplaceDesc = lang === 'en' ? 'Remote work format' : (lang === 'ru' ? 'Дистанционный формат работы (удаленно)' : 'სრულად დისტანციური სამუშაო რეჟიმი (Remote)');
    } else if (emp.workplace_format === 'hybrid') {
      workplaceDesc = lang === 'en' ? 'Hybrid work format (office and remote)' : (lang === 'ru' ? 'Гибридный формат работы (офис и удаленно)' : 'ჰიბრიდული სამუშაო რეჟიმი (ოფისი და დისტანციურად შეთანხმებული გრაფიკით)');
    } else {
      workplaceDesc = lang === 'en' ? 'Office-based work format' : (lang === 'ru' ? 'Офисный формат работы' : 'საოფისე სამუშაო რეჟიმი');
    }

    // Term type description
    let termTypeDesc = 'განუსაზღვრელი ვადით (უვადო)';
    if (emp.term_type === 'fixed_term') {
      const eDate = emp.end_date ? formatDate(emp.end_date, lang) : (lang === 'en' ? 'specified date' : (lang === 'ru' ? 'указанной даты' : 'განსაზღვრულ თარიღამდე'));
      termTypeDesc = lang === 'en' ? `Fixed-term (until ${eDate})` : (lang === 'ru' ? `Срочный трудовой договор (до ${eDate})` : `განსაზღვრული ვადით (${eDate}-მდე)`);
    } else {
      termTypeDesc = lang === 'en' ? 'Indefinite term (permanent)' : (lang === 'ru' ? 'На неопределенный срок (бессрочный)' : 'განუსაზღვრელი ვადით (უვადო — საქართველოს შრომის კოდექსის ძირითადი წესი)');
    }

    // Probation clause
    let probationClauseText = 'დასაქმებულისათვის გამოსაცდელი ვადა არ წესდება.';
    if (emp.probation_enabled) {
      const pMonths = emp.probation_months || '3';
      probationClauseText = lang === 'en'
        ? `The Employee is subject to a paid probationary period of ${pMonths} months. During the probationary period, either Party may terminate the Agreement with 3 calendar days prior written notice pursuant to Article 17 of the Labor Code of Georgia.`
        : (lang === 'ru'
            ? `Работнику устанавливается оплачиваемый испытательный срок продолжительностью ${pMonths} месяца(ев). В период испытательного срока договор может быть расторгнут любой из Сторон с письменным уведомлением за 3 календарных дня (ст. 17 ТК Грузии).`
            : `დასაქმებულისათვის დადგენილია გამოსაცდელი ვადა ${pMonths} თვის ოდენობით. გამოსაცდელი ვადა არის ანაზღაურებადი. გამოსაცდელი ვადის განმავლობაში შრომითი ხელშეკრულება შეიძლება შეწყდეს ნებისმიერ დროს, მეორე მხარისათვის 3 (სამი) კალენდარული დღით ადრე წერილობითი შეტყობინების გაგზავნის გზით (საქართველოს შრომის კოდექსის მე-17 მუხლი).`);
    } else {
      probationClauseText = lang === 'en' ? 'No probationary period is established for the Employee.' : (lang === 'ru' ? 'Испытательный срок Работнику не устанавливается.' : 'დასაქმებულისათვის გამოსაცდელი ვადა არ წესდება.');
    }

    // Salary tax description
    let salaryTaxDesc = '';
    if (emp.salary_type === 'net') {
      salaryTaxDesc = lang === 'en'
        ? 'Net salary (amount to be received in hand). Applicable taxes and pension contributions shall be remitted by the Employer additionally at its own expense.'
        : (lang === 'ru'
            ? 'Сумма к выдаче на руки (Net). Применимые налоги и обязательные пенсионные взносы уплачиваются Работодателем дополнительно за свой счет.'
            : 'ხელზე ასაღები თანხა (Net). კანონმდებლობით დადგენილ ყველა გადასახადსა და საპენსიო შენატანს დამსაქმებელი იხდის დამატებით საკუთარი ხარჯით.');
    } else {
      salaryTaxDesc = lang === 'en'
        ? 'Gross remuneration, from which the Employer, as a tax agent, shall withhold and remit income tax (20%) and mandatory pension contributions in accordance with Georgian law.'
        : (lang === 'ru'
            ? 'Начисленная заработная плата (Gross), из которой Работодатель в качестве налогового агента удерживает и перечисляет подоходный налог (20%) и пенсионные взносы в соответствии с законодательством Грузии.'
            : 'დარიცხული თანხა (Gross), საიდანაც დამსაქმებელი, როგორც საგადასახადო აგენტი, კანონმდებლობით დადგენილი წესით აკავებს და ბიუჯეტში გადარიცხავს საშემოსავლო გადასახადსა (20%) და საპენსიო შენატანს.');
    }

    let payDayDesc = emp.salary_pay_day === 'last_day'
      ? (lang === 'en' ? 'last working day' : (lang === 'ru' ? 'последний рабочий день' : 'თვის ბოლო სამუშაო დღეს'))
      : (emp.salary_pay_day || '5');

    const isVehicleDoc = data.meta?.docType === 'vehicle_sale';
    const activeCurrencyLabel = isVehicleDoc ? vCurrencyLabel : currencyLabel;

    const vNbgClause = vCurr !== 'GEL'
      ? (lang === 'en'
          ? `Payments shall be executed in the national currency (GEL) at the official exchange rate determined by the National Bank of Georgia on the date of payment. The obligation is denominated in ${vCurr}, and settled in GEL.`
          : (lang === 'ru'
              ? `Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день оплаты. Обязательство выражено в ${vCurr}, а перечисление осуществляется в лари.`
              : `ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება ${vCurr}-ში, ხოლო ჩარიცხვა სრულდება ლარში.`))
      : (lang === 'en' ? 'Payments shall be made in national currency (GEL).' : (lang === 'ru' ? 'Расчеты производятся в национальной валюте (лари).' : 'ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში).'));

    // Vehicle Dynamic Descriptions
    let conditionTypeText = 'მეორადი';
    if (veh.condition_type === 'new') {
      conditionTypeText = lang === 'en' ? 'new' : (lang === 'ru' ? 'новый' : 'ახალი');
    } else if (veh.condition_type === 'certified_used') {
      conditionTypeText = lang === 'en' ? 'certified pre-owned' : (lang === 'ru' ? 'сертифицированный с пробегом' : 'სერტიფიცირებული მეორადი');
    } else {
      conditionTypeText = lang === 'en' ? 'used (pre-owned)' : (lang === 'ru' ? 'бывший в употреблении (б/у)' : 'მეორადი');
    }

    let testDriveDesc = 'ჩატარდა, მყიდველი კმაყოფილია';
    if (veh.test_drive === 'waived') {
      testDriveDesc = lang === 'en' ? 'waived by the Buyer' : (lang === 'ru' ? 'Покупатель отказался от тест-драйва' : 'მყიდველმა უარი განაცხადა საცდელ გზაზე');
    } else if (veh.test_drive === 'not_conducted') {
      testDriveDesc = lang === 'en' ? 'not conducted' : (lang === 'ru' ? 'не проводился' : 'არ ჩატარებულა');
    } else {
      testDriveDesc = lang === 'en' ? 'conducted, Buyer is satisfied' : (lang === 'ru' ? 'проведен, Покупатель удовлетворен' : (veh.test_drive || 'ჩატარდა, მყიდველი კმაყოფილია'));
    }

    const inspectionDesc = veh.independent_inspection || (lang === 'en' ? 'Buyer was provided full opportunity' : (lang === 'ru' ? 'Покупателю была предоставлена возможность' : 'მყიდველს მიეცა სრული შესაძლებლობა'));

    let paymentMethodDesc = '';
    if (veh.payment_method === 'cash') {
      paymentMethodDesc = lang === 'en' ? 'cash payment against written receipt' : (lang === 'ru' ? 'наличными денежными средствами с выдачей расписки' : 'ნაღდი ანგარიშსწორებით (გამყიდველის მიერ ხელწერილის გაცემით)');
    } else {
      paymentMethodDesc = lang === 'en'
        ? `bank transfer to Seller's account: ${veh.iban || 'IBAN'} (${veh.bank_name || 'Bank'})`
        : (lang === 'ru'
            ? `безналичным переводом на банковский счет Продавца: ${veh.iban || 'IBAN'} (${veh.bank_name || 'Банк'})`
            : `უნაღდო ანგარიშსწორებით გამყიდველის საბანკო ანგარიშზე: ${veh.iban || 'IBAN'} (${veh.bank_name || 'ბანკი'})`);
    }

    let titleTransferDesc = 'მომსახურების სააგენტოში რეგისტრაციის';
    if (veh.title_transfer === 'handover') {
      titleTransferDesc = lang === 'en' ? 'factual handover of the vehicle' : (lang === 'ru' ? 'фактической передачи автомобиля' : 'ფაქტობრივი გადაცემის');
    } else if (veh.title_transfer === 'payment') {
      titleTransferDesc = lang === 'en' ? 'full payment of purchase price' : (lang === 'ru' ? 'полной оплаты покупной цены' : 'სრული საფასურის გადახდის');
    } else {
      titleTransferDesc = lang === 'en' ? 'registration at the Service Agency' : (lang === 'ru' ? 'регистрации в Агентстве обслуживания' : 'მომსახურების სააგენტოში რეგისტრაციის');
    }

    let regFeePayerDesc = 'მყიდველი';
    if (veh.registration_fee_payer === 'seller') {
      regFeePayerDesc = lang === 'en' ? 'the Seller' : (lang === 'ru' ? 'Продавец' : 'გამყიდველი');
    } else if (veh.registration_fee_payer === 'both') {
      regFeePayerDesc = lang === 'en' ? 'the Parties equally (50/50)' : (lang === 'ru' ? 'Стороны поровну (50/50)' : 'მხარეები თანაბრად (50/50)');
    } else {
      regFeePayerDesc = lang === 'en' ? 'the Buyer' : (lang === 'ru' ? 'Покупатель' : 'მყიდველი');
    }

    const platesRuleDesc = veh.plates_rule || (lang === 'en' ? 'remain with the vehicle (transferred to Buyer)' : (lang === 'ru' ? 'остаются на автомобиле (переходят Покупателю)' : 'რჩება ავტომობილზე (გადადის მყიდველზე)'));

    return {
      // Employment Contract Placeholders
      '{{employer.name}}': this.createPlaceholder(employer.name, 'employer.name', 'დამსაქმებლის დასახელება', lang),
      '{{employer.legal_form}}': this.createPlaceholder(employer.legal_form || 'შპს', 'employer.legal_form', 'სამართლებრივი ფორმა', lang),
      '{{employer.id}}': this.createPlaceholder(employer.id, 'employer.id', 'საიდენტიფიკაციო კოდი', lang),
      '{{employer.address}}': this.createPlaceholder(employer.address, 'employer.address', 'მისამართი', lang),
      '{{employer.rep_title}}': this.createPlaceholder(employer.rep_title || 'დირექტორი', 'employer.rep_title', 'თანამდებობა', lang),
      '{{employer.rep_name}}': this.createPlaceholder(employer.rep_name, 'employer.rep_name', 'წარმომადგენელი', lang),
      '{{employer.phone}}': this.createPlaceholder(employer.phone, 'employer.phone', 'ტელეფონი', lang),
      '{{employer.email}}': this.createPlaceholder(employer.email, 'employer.email', 'ელფოსტა', lang),

      '{{employee.name}}': this.createPlaceholder(employee.name, 'employee.name', 'დასაქმებულის სახელი და გვარი', lang),
      '{{employee.id}}': this.createPlaceholder(employee.id, 'employee.id', 'პირადი ნომერი (11 ციფრი)', lang),
      '{{employee.address}}': this.createPlaceholder(employee.address, 'employee.address', 'მისამართი', lang),
      '{{employee.phone}}': this.createPlaceholder(employee.phone, 'employee.phone', 'ტელეფონი', lang),
      '{{employee.email}}': this.createPlaceholder(employee.email, 'employee.email', 'ელფოსტა', lang),
      '{{employee_bank}}': this.createPlaceholder(employee.bank_name || 'საქართველოს ბანკი', 'employee.bank_name', 'ბანკი', lang),
      '{{employee_iban}}': this.createPlaceholder(employee.iban, 'employee.iban', 'IBAN ანგარიში', lang),

      '{{position}}': this.createPlaceholder(emp.position, 'employment.position', 'თანამდებობა', lang),
      '{{department}}': this.createPlaceholder(emp.department || 'მთავარი დეპარტამენტი', 'employment.department', 'დეპარტამენტი', lang),
      '{{supervisor_title}}': this.createPlaceholder(emp.supervisor_title || 'დირექტორი', 'employment.supervisor_title', 'ხელმძღვანელი', lang),
      '{{supervisor_name}}': this.createPlaceholder(emp.supervisor_name, 'employment.supervisor_name', 'ხელმძღვანელის სახელი', lang),
      '{{workplace_desc}}': workplaceDesc,
      '{{workplace_address}}': this.createPlaceholder(emp.workplace_address || employer.address, 'employment.workplace_address', 'სამუშაო მისამართი', lang),

      '{{employment_start_date}}': this.createPlaceholder(emp.start_date ? formatDate(emp.start_date, lang) : '', 'employment.start_date', 'დაწყების თარიღი', lang),
      '{{term_type_desc}}': termTypeDesc,
      '{{fixed_term_reason}}': this.createPlaceholder(emp.fixed_term_reason || 'კონკრეტული პროექტის ხანგრძლივობა', 'employment.fixed_term_reason', 'საფუძველი', lang),
      '{{probation_clause}}': probationClauseText,

      '{{work_hours_per_week}}': this.createPlaceholder(emp.work_hours_per_week || '40', 'employment.work_hours_per_week', '40', lang),
      '{{work_days_per_week}}': this.createPlaceholder(emp.work_days_per_week || '5', 'employment.work_days_per_week', '5', lang),
      '{{work_hours_daily}}': this.createPlaceholder(emp.work_hours_daily || '10:00 — 19:00', 'employment.work_hours_daily', 'განრიგი', lang),
      '{{break_duration}}': this.createPlaceholder(emp.break_duration || '1 საათი', 'employment.break_duration', '1 საათი', lang),
      '{{rest_days_desc}}': this.createPlaceholder(emp.rest_days || 'შაბათი და კვირა', 'employment.rest_days', 'დასვენების დღეები', lang),

      '{{salary_amount}}': this.createPlaceholder(emp.salary, 'employment.salary', 'ხელფასი', lang),
      '{{salary_amount_words}}': this.createPlaceholder(emp.salary ? numberToWords(emp.salary, lang, empCurr) : '', 'employment.salary', '', lang),
      '{{salary_tax_desc}}': salaryTaxDesc,
      '{{salary_pay_day}}': payDayDesc,
      '{{bonus_clause_text}}': this.createPlaceholder(emp.bonus_conditions || 'კომპანიის მიზნებისა და KPI-ს მიხედვით', 'employment.bonus_conditions', 'ბონუსის პირობები', lang),
      '{{bonus_conditions}}': this.createPlaceholder(emp.bonus_conditions || 'კომპანიის მიზნებისა და KPI-ს მიხედვით', 'employment.bonus_conditions', 'ბონუსის პირობები', lang),

      '{{paid_vacation_days}}': this.createPlaceholder(emp.paid_vacation_days || '24', 'employment.paid_vacation_days', '24', lang),
      '{{unpaid_vacation_days}}': this.createPlaceholder(emp.unpaid_vacation_days || '15', 'employment.unpaid_vacation_days', '15', lang),
      '{{confidentiality_duration}}': this.createPlaceholder(emp.confidentiality_duration || '3', 'employment.confidentiality_duration', '3', lang),

      '{{city}}': this.createPlaceholder(data.meta?.city, 'meta.city', cityLabel, lang),
      '{{agreement_date}}': this.createPlaceholder(data.meta?.agreement_date ? formatDate(data.meta.agreement_date, lang) : '', 'meta.agreement_date', dateLabel, lang),
      '{{contract_number}}': this.createPlaceholder(data.meta?.contract_number || '№ 01/2026', 'meta.contract_number', '№', lang),
      
      '{{address}}': this.createPlaceholder(data.property?.address, 'property.address', addrLabel, lang),
      '{{cadastral_code}}': this.createPlaceholder(data.property?.cadastral_code, 'property.cadastral_code', cadLabel, lang),
      '{{area}}': this.createPlaceholder(data.property?.area, 'property.area', areaLabel, lang),
      '{{rooms}}': this.createPlaceholder(data.property?.rooms, 'property.rooms', roomsLabel, lang),
      '{{floor}}': this.createPlaceholder(data.property?.floor, 'property.floor', floorLabel, lang),
      '{{additional_space}}': this.createPlaceholder(data.property?.additional_space, 'property.additional_space', addSpaceLabel, lang),

      '{{occupants_summary}}': (data.occupants || []).map(o => resolveTextForLang(o.name, lang)).filter(Boolean).join(', ') || '-',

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

      '{{bank_name}}': this.createPlaceholder(data.rent?.bank_name, 'rent.bank_name', bankLabel, lang),
      '{{iban}}': this.createPlaceholder(data.rent?.iban, 'rent.iban', ibanLabel, lang),
      '{{beneficiary}}': this.createPlaceholder(data.rent?.beneficiary || comm.lessor_rep_name || comm.lessor_legal_form, 'rent.beneficiary', benLabel, lang),
      '{{account_holder}}': this.createPlaceholder(data.rent?.beneficiary || comm.lessor_rep_name || comm.lessor_legal_form, 'rent.beneficiary', benLabel, lang),

      '{{start_date}}': this.createPlaceholder(data.term?.start_date ? formatDate(data.term.start_date, lang) : '', 'term.start_date', sDateLabel, lang),
      '{{end_date}}': this.createPlaceholder(data.term?.end_date ? formatDate(data.term.end_date, lang) : '', 'term.end_date', eDateLabel, lang),
      '{{duration_months}}': this.createPlaceholder(data.term?.duration_months, 'term.duration_months', durLabel, lang),
      '{{duration_months_words}}': this.createPlaceholder(data.term?.duration_months ? numberToWords(data.term.duration_months, lang) : '', 'term.duration_months', '', lang),

      '{{utilities_list}}': activeUtilities,
      '{{keys_apartment}}': this.createPlaceholder(data.rules?.keys_apartment, 'rules.keys_apartment', '2', lang),
      '{{keys_building}}': this.createPlaceholder(data.rules?.keys_building, 'rules.keys_building', '2', lang),
      '{{quiet_hours}}': this.createPlaceholder(data.rules?.quiet_hours, 'rules.quiet_hours', '23:00 — 08:00', lang),

      '{{included_annexes_summary}}': includedAnnexes,

      '{{clause_5_1_text}}': data.rules?.pets_allowed ? allowedText : prohibitedText,
      '{{clause_5_2_text}}': data.rules?.smoking_allowed ? smokingAllowedText : prohibitedText,
      '{{clause_5_3_text}}': data.rules?.sublease_allowed ? allowedText : prohibitedText,
      '{{clause_7_3_text}}': regCostText,
      '{{clause_12_6_cost_bearer}}': regCostText,
      '{{clause_12_6_text}}': regCostText,

      // Commercial Lease placeholders
      '{{commercial.cadastral_purpose}}': this.createPlaceholder(comm.cadastral_purpose || 'არასაცხოვრებელი / კომერციული', 'commercial.cadastral_purpose', 'დანიშნულება', lang),
      '{{commercial_additional_area_clause}}': commAdditionalAreaClause,
      '{{commercial.common_areas}}': this.createPlaceholder(comm.common_areas || 'შესასვლელი ჰოლი, ლიფტები, სადარბაზო', 'commercial.common_areas', 'საერთო სივრცეები', lang),
      '{{commercial.business_purpose}}': this.createPlaceholder(comm.business_purpose || 'საოფისე და საკონსულტაციო საქმიანობა', 'commercial.business_purpose', 'საქმიანობის მიზანი', lang),
      '{{commercial.operating_hours}}': this.createPlaceholder(comm.operating_hours || '08:00 — 22:00', 'commercial.operating_hours', 'სამუშაო საათები', lang),
      '{{commercial.tax_condition}}': this.createPlaceholder(comm.tax_condition || 'შეიცავს კანონით დადგენილ დღგ-ს', 'commercial.tax_condition', 'დღგ-ს სტატუსი', lang),
      '{{commercial_currency_exchange_clause}}': currencyExchangeClause,
      '{{commercial_last_month_clause}}': commLastMonthClause,
      '{{commercial.fitout_days}}': this.createPlaceholder(comm.fitout_days || '14', 'commercial.fitout_days', '14', lang),
      '{{commercial.fitout_rent_condition}}': this.createPlaceholder(comm.fitout_rent_condition || 'არ ირიცხება', 'commercial.fitout_rent_condition', 'არ ირიცხება', lang),
      '{{commercial.indexation_period}}': this.createPlaceholder(comm.indexation_period || '12', 'commercial.indexation_period', '12', lang),
      '{{commercial.indexation_method}}': this.createPlaceholder(comm.indexation_method || 'ყოველ 12 თვეში 5%-ით გაზრდა', 'commercial.indexation_method', 'მეთოდი', lang),
      '{{commercial.shortage_days}}': this.createPlaceholder(comm.shortage_days || '5', 'commercial.shortage_days', '5', lang),
      '{{commercial.deposit_return_days}}': this.createPlaceholder(comm.deposit_return_days || '7', 'commercial.deposit_return_days', '7', lang),
      '{{commercial.cam_rule}}': this.createPlaceholder(comm.cam_rule || 'ფართის საერთო ფართობის პროპორციულად', 'commercial.cam_rule', 'წესი', lang),
      '{{commercial.cam_payer}}': this.createPlaceholder(comm.cam_payer || 'მოიჯარე', 'commercial.cam_payer', 'გადამხდელი', lang),
      '{{commercial.reimburse_days}}': this.createPlaceholder(comm.reimburse_days || '5', 'commercial.reimburse_days', '5', lang),
      '{{commercial.guarantor_name}}': this.createPlaceholder(comm.guarantor_name || 'სანდრო კვარაცხელია', 'commercial.guarantor_name', 'თავდები', lang),
      '{{commercial.guarantor_id}}': this.createPlaceholder(comm.guarantor_id || '01015055443', 'commercial.guarantor_id', 'პ/ნ ან ს/კ', lang),
      '{{commercial.return_condition}}': this.createPlaceholder(comm.return_condition || 'მიღებისას არსებული მდგომარეობით, ბუნებრივი ცვეთის გათვალისწინებით', 'commercial.return_condition', 'მდგომარეობა', lang),
      '{{commercial.liability_insurance_amount}}': this.createPlaceholder(comm.liability_insurance_amount || '50 000', 'commercial.liability_insurance_amount', '50 000', lang),
      '{{commercial.insurance_proof_days}}': this.createPlaceholder(comm.insurance_proof_days || '10', 'commercial.insurance_proof_days', '10', lang),
      '{{commercial_auto_renewal_clause}}': commAutoRenewalClause,
      '{{commercial.early_exit_notice}}': this.createPlaceholder(comm.early_exit_notice || '60', 'commercial.early_exit_notice', '60', lang),
      '{{commercial.early_exit_penalty}}': this.createPlaceholder(comm.early_exit_penalty || '1 თვის ქირის ოდენობით', 'commercial.early_exit_penalty', 'პირგასამტეხლო', lang),
      '{{commercial.nonpayment_days}}': this.createPlaceholder(comm.nonpayment_days || '10', 'commercial.nonpayment_days', '10', lang),
      '{{commercial.cure_days}}': this.createPlaceholder(comm.cure_days || '7', 'commercial.cure_days', '7', lang),
      '{{commercial.vacate_days}}': this.createPlaceholder(comm.vacate_days || '10', 'commercial.vacate_days', '10', lang),
      '{{commercial_included_annex_3_mention}}': comm.guarantor_enabled ? ', დანართი №3 (თავდებობა)' : '',

      // Vehicle Sale Parties
      '{{seller.name}}': this.createPlaceholder(seller.name, 'seller.name', 'გამყიდველი', lang),
      '{{seller.id}}': this.createPlaceholder(seller.id, 'seller.id', 'ს/კ ან პ/ნ', lang),
      '{{seller.address}}': this.createPlaceholder(seller.address, 'seller.address', 'მისამართი', lang),
      '{{seller.phone}}': this.createPlaceholder(seller.phone, 'seller.phone', 'ტელეფონი', lang),
      '{{seller.email}}': this.createPlaceholder(seller.email, 'seller.email', 'ელფოსტა', lang),
      '{{buyer.name}}': this.createPlaceholder(buyer.name, 'buyer.name', 'მყიდველი', lang),
      '{{buyer.id}}': this.createPlaceholder(buyer.id, 'buyer.id', 'ს/კ ან პ/ნ', lang),
      '{{buyer.address}}': this.createPlaceholder(buyer.address, 'buyer.address', 'მისამართი', lang),
      '{{buyer.phone}}': this.createPlaceholder(buyer.phone, 'buyer.phone', 'ტელეფონი', lang),
      '{{buyer.email}}': this.createPlaceholder(buyer.email, 'buyer.email', 'ელფოსტა', lang),

      // Unprefixed Vehicle Placeholders (used in templates)
      '{{make}}': this.createPlaceholder(veh.make, 'vehicle.make', 'Toyota', lang),
      '{{model}}': this.createPlaceholder(veh.model, 'vehicle.model', 'RAV4', lang),
      '{{year}}': this.createPlaceholder(veh.year, 'vehicle.year', 'წელი', lang),
      '{{vin}}': this.createPlaceholder(veh.vin, 'vehicle.vin', 'VIN კოდი', lang),
      '{{engine_no}}': this.createPlaceholder(veh.engine_no || 'არ არის მითითებული', 'vehicle.engine_no', 'ძრავის №', lang),
      '{{body_type}}': this.createPlaceholder(veh.body_type, 'vehicle.body_type', 'ძარის ტიპი', lang),
      '{{color}}': this.createPlaceholder(veh.color, 'vehicle.color', 'ფერი', lang),
      '{{fuel}}': this.createPlaceholder(veh.fuel, 'vehicle.fuel', 'საწვავი', lang),
      '{{engine_volume}}': this.createPlaceholder(veh.engine_volume, 'vehicle.engine_volume', 'მოცულობა', lang),
      '{{power}}': this.createPlaceholder(veh.power, 'vehicle.power', 'სიმძლავრე', lang),
      '{{category}}': this.createPlaceholder(veh.category || 'M1', 'vehicle.category', 'კატეგორია', lang),
      '{{seats}}': this.createPlaceholder(veh.seats || '5', 'vehicle.seats', 'ადგილები', lang),
      '{{mileage}}': this.createPlaceholder(veh.mileage, 'vehicle.mileage', 'გარბენი', lang),
      '{{plate_number}}': this.createPlaceholder(veh.plate_number, 'vehicle.plate_number', 'სახ. ნომერი', lang),
      '{{reg_cert}}': this.createPlaceholder(veh.reg_cert, 'vehicle.reg_cert', 'რეგ. მოწმობის №', lang),
      '{{origin}}': this.createPlaceholder(veh.origin || 'აშშ', 'vehicle.origin', 'წარმოშობა', lang),
      '{{customs_status}}': this.createPlaceholder(veh.customs_status || 'განბაჟებული', 'vehicle.customs_status', 'სტატუსი', lang),
      '{{price}}': this.createPlaceholder(veh.price, 'vehicle.price', 'ფასი', lang),
      '{{price_words}}': this.createPlaceholder(veh.price ? numberToWords(veh.price, lang, vCurr) : '', 'vehicle.price', '', lang),
      '{{tax_condition}}': this.createPlaceholder(veh.tax_condition || 'შეიცავს კანონით დადგენილ გადასახადებს', 'vehicle.tax_condition', 'საგადასახადო სტატუსი', lang),
      '{{payment_method_desc}}': paymentMethodDesc,
      '{{advance_amount}}': this.createPlaceholder(veh.advance_amount, 'vehicle.advance_amount', 'ავანსი', lang),
      '{{advance_amount_words}}': this.createPlaceholder(veh.advance_amount ? numberToWords(veh.advance_amount, lang, vCurr) : '', 'vehicle.advance_amount', '', lang),
      '{{remainder_amount}}': this.createPlaceholder(veh.remainder_amount, 'vehicle.remainder_amount', 'დარჩენილი თანხა', lang),
      '{{remainder_amount_words}}': this.createPlaceholder(veh.remainder_amount ? numberToWords(veh.remainder_amount, lang, vCurr) : '', 'vehicle.remainder_amount', '', lang),
      '{{remainder_date}}': this.createPlaceholder(veh.remainder_date ? formatDate(veh.remainder_date, lang) : '', 'vehicle.remainder_date', 'თარიღი', lang),
      '{{refund_days}}': this.createPlaceholder(veh.refund_days || '3', 'vehicle.refund_days', '3', lang),
      '{{installment_grace_days}}': this.createPlaceholder(veh.installment_grace_days || '5', 'vehicle.installment_grace_days', '5', lang),
      '{{condition_type_text}}': conditionTypeText,
      '{{warranty_model}}': this.createPlaceholder(veh.warranty_model || 'არსებული მდგომარეობით (As-Is)', 'vehicle.warranty_model', 'გარანტია', lang),
      '{{warranty_days}}': this.createPlaceholder(veh.warranty_days || '30', 'vehicle.warranty_days', '30', lang),
      '{{warranty_km}}': this.createPlaceholder(veh.warranty_km || '1000', 'vehicle.warranty_km', '1000', lang),
      '{{warranty_units}}': this.createPlaceholder(veh.warranty_units || 'ძრავი და გადაცემათა კოლოფი', 'vehicle.warranty_units', 'აგრეგატები', lang),
      '{{factory_warranty}}': this.createPlaceholder(veh.factory_warranty || 'არა', 'vehicle.factory_warranty', 'ქარხნული გარანტია', lang),
      '{{test_drive_desc}}': testDriveDesc,
      '{{inspection_desc}}': inspectionDesc,
      '{{accident_disclosure}}': this.createPlaceholder(veh.accident_disclosure || 'არ ყოფილა მძიმე ავარიაში', 'vehicle.accident_disclosure', 'ავარიის ისტორია', lang),
      '{{body_repair}}': this.createPlaceholder(veh.body_repair || 'არ აღენიშნება', 'vehicle.body_repair', 'შეღებვა/შეკეთება', lang),
      '{{modifications}}': this.createPlaceholder(veh.modifications || 'არ არის', 'vehicle.modifications', 'გადაკეთება/აირი', lang),
      '{{commercial_use}}': this.createPlaceholder(veh.commercial_use || 'პირადი მოხმარებისთვის', 'vehicle.commercial_use', 'ტაქსი/ქირაობა', lang),
      '{{warning_lights}}': this.createPlaceholder(veh.warning_lights || 'Check Engine და Airbag გამართულია, არ ანათებს', 'vehicle.warning_lights', 'მაჩვენებლები', lang),
      '{{tech_until}}': this.createPlaceholder(veh.tech_until ? formatDate(veh.tech_until, lang) : 'გავლილია მოქმედი წესით', 'vehicle.tech_until', 'ტექინსპექტირება', lang),
      '{{insurance_info}}': this.createPlaceholder(veh.insurance_info || 'სტანდარტული', 'vehicle.insurance_info', 'დაზღვევა', lang),
      '{{encumbrances}}': this.createPlaceholder(veh.encumbrances || 'ყადაღისა და გირავნობის გარეშე', 'vehicle.encumbrances', 'უფლებრივი ნაკლი', lang),
      '{{handover_place}}': this.createPlaceholder(veh.handover_place || 'თბილისი', 'vehicle.handover_place', 'ადგილი', lang),
      '{{handover_datetime}}': this.createPlaceholder(veh.handover_datetime || 'ხელმოწერისთანავე', 'vehicle.handover_datetime', 'დრო', lang),
      '{{title_transfer_desc}}': titleTransferDesc,
      '{{tracker_disclosure}}': this.createPlaceholder(veh.tracker_disclosure || 'არ აყენია / მოხსნილია', 'vehicle.tracker_disclosure', 'GPS თრექერი', lang),
      '{{registration_days}}': this.createPlaceholder(veh.registration_days || '3', 'vehicle.registration_days', '3', lang),
      '{{registration_fee_payer_desc}}': regFeePayerDesc,
      '{{plates_rule_desc}}': platesRuleDesc,
      '{{attorney_name}}': this.createPlaceholder(veh.attorney_name || 'მინდობილი პირი', 'vehicle.attorney_name', 'რწმუნებული', lang),
      '{{attorney_id}}': this.createPlaceholder(veh.attorney_id, 'vehicle.attorney_id', 'პ/ნ', lang),
      '{{poa_until}}': this.createPlaceholder(veh.poa_until ? formatDate(veh.poa_until, lang) : '1 თვე', 'vehicle.poa_until', 'ვადა', lang),
      '{{guarantor_name}}': this.createPlaceholder(veh.guarantor_name, 'vehicle.guarantor_name', 'თავდები', lang),
      '{{guarantor_id}}': this.createPlaceholder(veh.guarantor_id, 'vehicle.guarantor_id', 'პ/ნ', lang),
      '{{guarantor_address}}': this.createPlaceholder(veh.guarantor_address, 'vehicle.guarantor_address', 'მისამართი', lang),
      '{{guarantor_phone}}': this.createPlaceholder(veh.guarantor_phone, 'vehicle.guarantor_phone', 'ტელეფონი', lang),

      // Prefixed Vehicle Placeholders (for backward/cross compatibility)
      '{{vehicle.make}}': this.createPlaceholder(veh.make, 'vehicle.make', 'მარკა', lang),
      '{{vehicle.model}}': this.createPlaceholder(veh.model, 'vehicle.model', 'მოდელი', lang),
      '{{vehicle.year}}': this.createPlaceholder(veh.year, 'vehicle.year', 'წელი', lang),
      '{{vehicle.vin}}': this.createPlaceholder(veh.vin, 'vehicle.vin', 'VIN კოდი', lang),
      '{{vehicle.engine_no}}': this.createPlaceholder(veh.engine_no || 'არ არის მითითებული', 'vehicle.engine_no', 'ძრავის №', lang),
      '{{vehicle.body_type}}': this.createPlaceholder(veh.body_type, 'vehicle.body_type', 'ძარის ტიპი', lang),
      '{{vehicle.color}}': this.createPlaceholder(veh.color, 'vehicle.color', 'ფერი', lang),
      '{{vehicle.fuel}}': this.createPlaceholder(veh.fuel, 'vehicle.fuel', 'საწვავი', lang),
      '{{vehicle.engine_volume}}': this.createPlaceholder(veh.engine_volume, 'vehicle.engine_volume', 'მოცულობა', lang),
      '{{vehicle.power}}': this.createPlaceholder(veh.power, 'vehicle.power', 'სიმძლავრე', lang),
      '{{vehicle.category}}': this.createPlaceholder(veh.category || 'M1', 'vehicle.category', 'კატეგორია', lang),
      '{{vehicle.seats}}': this.createPlaceholder(veh.seats || '5', 'vehicle.seats', 'ადგილები', lang),
      '{{vehicle.mileage}}': this.createPlaceholder(veh.mileage, 'vehicle.mileage', 'გარბენი', lang),
      '{{vehicle.plate_number}}': this.createPlaceholder(veh.plate_number, 'vehicle.plate_number', 'სახ. ნომერი', lang),
      '{{vehicle.reg_cert}}': this.createPlaceholder(veh.reg_cert, 'vehicle.reg_cert', 'რეგ. მოწმობის №', lang),
      '{{vehicle.origin}}': this.createPlaceholder(veh.origin || 'აშშ', 'vehicle.origin', 'წარმოშობა', lang),
      '{{vehicle.customs_status}}': this.createPlaceholder(veh.customs_status || 'განბაჟებული', 'vehicle.customs_status', 'სტატუსი', lang),
      '{{vehicle.price}}': this.createPlaceholder(veh.price, 'vehicle.price', 'ფასი', lang),
      '{{vehicle.price_words}}': this.createPlaceholder(veh.price ? numberToWords(veh.price, lang, vCurr) : '', 'vehicle.price', '', lang),
      '{{vehicle.currency}}': vCurrencyLabel,
      '{{vehicle.tax_condition}}': this.createPlaceholder(veh.tax_condition || 'შეიცავს კანონით დადგენილ გადასახადებს', 'vehicle.tax_condition', 'საგადასახადო სტატუსი', lang),
      '{{vehicle.bank_name}}': this.createPlaceholder(veh.bank_name, 'vehicle.bank_name', 'ბანკი', lang),
      '{{vehicle.iban}}': this.createPlaceholder(veh.iban, 'vehicle.iban', 'IBAN', lang),
      '{{vehicle.account_holder}}': this.createPlaceholder(veh.account_holder || seller.name, 'vehicle.account_holder', 'მიმღები', lang),
      '{{vehicle_nbg_clause}}': vNbgClause,
      '{{vehicle.advance_amount}}': this.createPlaceholder(veh.advance_amount, 'vehicle.advance_amount', 'ავანსი', lang),
      '{{vehicle.advance_amount_words}}': this.createPlaceholder(veh.advance_amount ? numberToWords(veh.advance_amount, lang, vCurr) : '', 'vehicle.advance_amount', '', lang),
      '{{vehicle.remainder_amount}}': this.createPlaceholder(veh.remainder_amount, 'vehicle.remainder_amount', 'დარჩენილი თანხა', lang),
      '{{vehicle.remainder_amount_words}}': this.createPlaceholder(veh.remainder_amount ? numberToWords(veh.remainder_amount, lang, vCurr) : '', 'vehicle.remainder_amount', '', lang),
      '{{vehicle.remainder_date}}': this.createPlaceholder(veh.remainder_date ? formatDate(veh.remainder_date, lang) : '', 'vehicle.remainder_date', 'თარიღი', lang),
      '{{vehicle.refund_days}}': this.createPlaceholder(veh.refund_days || '3', 'vehicle.refund_days', '3', lang),
      '{{vehicle.installment_grace_days}}': this.createPlaceholder(veh.installment_grace_days || '5', 'vehicle.installment_grace_days', '5', lang),
      '{{vehicle.condition_type}}': this.createPlaceholder(veh.condition_type || 'მეორადი', 'vehicle.condition_type', 'მდგომარეობა', lang),
      '{{vehicle.warranty_model}}': this.createPlaceholder(veh.warranty_model || 'არსებული მდგომარეობით (As-Is)', 'vehicle.warranty_model', 'გარანტია', lang),
      '{{vehicle.warranty_days}}': this.createPlaceholder(veh.warranty_days || '30', 'vehicle.warranty_days', '30', lang),
      '{{vehicle.warranty_km}}': this.createPlaceholder(veh.warranty_km || '1000', 'vehicle.warranty_km', '1000', lang),
      '{{vehicle.warranty_units}}': this.createPlaceholder(veh.warranty_units || 'ძრავი და გადაცემათა კოლოფი', 'vehicle.warranty_units', 'აგრეგატები', lang),
      '{{vehicle.factory_warranty}}': this.createPlaceholder(veh.factory_warranty || 'არა', 'vehicle.factory_warranty', 'ქარხნული გარანტია', lang),
      '{{vehicle.test_drive}}': this.createPlaceholder(veh.test_drive || 'ჩატარდა, მყიდველი კმაყოფილია', 'vehicle.test_drive', 'ტესტ-დრაივი', lang),
      '{{vehicle.independent_inspection}}': this.createPlaceholder(veh.independent_inspection || 'მყიდველს მიეცა შესაძლებლობა', 'vehicle.independent_inspection', 'ინსპექტირება', lang),
      '{{vehicle.accident_disclosure}}': this.createPlaceholder(veh.accident_disclosure || 'არ ყოფილა მძიმე ავარიაში', 'vehicle.accident_disclosure', 'ავარიის ისტორია', lang),
      '{{vehicle.body_repair}}': this.createPlaceholder(veh.body_repair || 'არ აღენიშნება', 'vehicle.body_repair', 'შეღებვა/შეკეთება', lang),
      '{{vehicle.modifications}}': this.createPlaceholder(veh.modifications || 'არ არის', 'vehicle.modifications', 'გადაკეთება/აირი', lang),
      '{{vehicle.commercial_use}}': this.createPlaceholder(veh.commercial_use || 'პირადი მოხმარებისთვის', 'vehicle.commercial_use', 'ტაქსი/ქირაობა', lang),
      '{{vehicle.warning_lights}}': this.createPlaceholder(veh.warning_lights || 'Check Engine და Airbag გამართულია, არ ანათებს', 'vehicle.warning_lights', 'მაჩვენებლები', lang),
      '{{vehicle.tech_until}}': this.createPlaceholder(veh.tech_until ? formatDate(veh.tech_until, lang) : 'გავლილია მოქმედი წესით', 'vehicle.tech_until', 'ტექინსპექტირება', lang),
      '{{vehicle.insurance_info}}': this.createPlaceholder(veh.insurance_info || 'სტანდარტული', 'vehicle.insurance_info', 'დაზღვევა', lang),
      '{{vehicle.encumbrances}}': this.createPlaceholder(veh.encumbrances || 'ყადაღისა და გირავნობის გარეშე', 'vehicle.encumbrances', 'უფლებრივი ნაკლი', lang),
      '{{vehicle.handover_place}}': this.createPlaceholder(veh.handover_place || 'თბილისი', 'vehicle.handover_place', 'ადგილი', lang),
      '{{vehicle.handover_datetime}}': this.createPlaceholder(veh.handover_datetime || 'ხელმოწერისთანავე', 'vehicle.handover_datetime', 'დრო', lang),
      '{{vehicle.title_transfer}}': this.createPlaceholder(veh.title_transfer || 'სააგენტოში რეგისტრაციისთანავე', 'vehicle.title_transfer', 'მომენტი', lang),
      '{{vehicle.tracker_disclosure}}': this.createPlaceholder(veh.tracker_disclosure || 'არ აყენია / მოხსნილია', 'vehicle.tracker_disclosure', 'GPS თრექერი', lang),
      '{{vehicle.registration_days}}': this.createPlaceholder(veh.registration_days || '3', 'vehicle.registration_days', '3', lang),
      '{{vehicle.registration_fee_payer}}': this.createPlaceholder(veh.registration_fee_payer || 'მყიდველი', 'vehicle.registration_fee_payer', 'მყიდველი', lang),
      '{{vehicle.plates_rule}}': this.createPlaceholder(veh.plates_rule || 'რჩება მყიდველს', 'vehicle.plates_rule', 'ნომრები', lang),
      '{{vehicle.poa_enabled}}': veh.poa_enabled ? 'კი' : 'არა',
      '{{vehicle.attorney_name}}': this.createPlaceholder(veh.attorney_name || 'მინდობილი პირი', 'vehicle.attorney_name', 'რწმუნებული', lang),
      '{{vehicle.attorney_id}}': this.createPlaceholder(veh.attorney_id, 'vehicle.attorney_id', 'პ/ნ', lang),
      '{{vehicle.poa_until}}': this.createPlaceholder(veh.poa_until ? formatDate(veh.poa_until, lang) : '1 თვე', 'vehicle.poa_until', 'ვადა', lang),
      '{{vehicle.guarantor_enabled}}': veh.guarantor_enabled ? 'კი' : 'არა',
      '{{vehicle.guarantor_name}}': this.createPlaceholder(veh.guarantor_name, 'vehicle.guarantor_name', 'თავდები', lang),
      '{{vehicle.guarantor_id}}': this.createPlaceholder(veh.guarantor_id, 'vehicle.guarantor_id', 'პ/ნ', lang),
      '{{vehicle.guarantor_address}}': this.createPlaceholder(veh.guarantor_address, 'vehicle.guarantor_address', 'მისამართი', lang),
      '{{vehicle.guarantor_phone}}': this.createPlaceholder(veh.guarantor_phone, 'vehicle.guarantor_phone', 'ტელეფონი', lang),
      '{{vehicle_included_annex_3_mention}}': (veh.payment_model === 'installment' || veh.poa_enabled || veh.guarantor_enabled) ? ', დანართი №3 (დამატებითი შეთანხმება)' : ''
    };
  }

    processTextWithVars(text, vars) {
    if (!text) return '';
    let output = text;
    for (const [key, value] of Object.entries(vars)) {
      output = output.split(key).join(value);
    }
    return output;
  }

  renderPartiesPreamble(data, lang, vars) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const lName = this.createPlaceholder(data.landlord.name, 'landlord.name', dict['field.full_name'], lang);
    const lId = this.createPlaceholder(data.landlord.id, 'landlord.id', dict['field.personal_id'], lang);
    const lAddr = this.createPlaceholder(data.landlord.address, 'landlord.address', dict['field.legal_address'], lang);
    const lPhone = this.createPlaceholder(data.landlord.phone, 'landlord.phone', dict['field.phone'], lang);
    const lEmail = this.createPlaceholder(data.landlord.email, 'landlord.email', dict['field.email'], lang);

    const idLabel = lang === 'en' ? 'Personal/Passport ID' : (lang === 'ru' ? 'Личный/Паспорт №' : 'პირადი/პასპორტის №');
    const addrLabel = lang === 'en' ? 'Address' : (lang === 'ru' ? 'Адрес' : 'მისამართი');
    const phoneLabel = lang === 'en' ? 'Phone' : (lang === 'ru' ? 'Тел' : 'ტელ');
    const emailLabel = lang === 'en' ? 'Email' : (lang === 'ru' ? 'Email' : 'ელფოსტა');

    const tenantSummaries = data.tenants.map((t, i) => {
      const tName = this.createPlaceholder(t.name, `tenants.${i}.name`, dict['field.full_name'], lang);
      const tId = this.createPlaceholder(t.id, `tenants.${i}.id`, dict['field.personal_id'], lang);
      const tAddr = this.createPlaceholder(t.address, `tenants.${i}.address`, dict['field.legal_address'], lang);
      const tPhone = this.createPlaceholder(t.phone, `tenants.${i}.phone`, dict['field.phone'], lang);
      const tEmail = this.createPlaceholder(t.email, `tenants.${i}.email`, dict['field.email'], lang);
      return `<strong>${tName}</strong> (${idLabel}: ${tId}, ${addrLabel}: ${tAddr}, ${phoneLabel}: ${tPhone}, ${emailLabel}: ${tEmail})`;
    }).join('; ');

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">On the one part, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), hereinafter referred to as the <strong>"Landlord"</strong>,</p>
          <p class="clause-p">and on the other part, ${tenantSummaries}, hereinafter referred to as the <strong>"Tenant"</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">jointly referred to as the <strong>"Parties"</strong>, pursuant to the Civil Code of Georgia, hereby enter into this Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">С одной стороны, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), именуемый в дальнейшем <strong>«Арендодатель»</strong>,</p>
          <p class="clause-p">и с другой стороны, ${tenantSummaries}, именуемый в дальнейшем <strong>«Арендатор»</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">совместно именуемые <strong>«Стороны»</strong>, в соответствии с Гражданским кодексом Грузии заключили настоящий Договор о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">ერთის მხრივ, <strong>${lName}</strong> (${idLabel}: ${lId}, ${addrLabel}: ${lAddr}, ${phoneLabel}: ${lPhone}, ${emailLabel}: ${lEmail}), შემდგომში, ცალ-ცალკე და ერთობლივად, <strong>„გამქირავებელი“</strong>,</p>
          <p class="clause-p">და მეორეს მხრივ, ${tenantSummaries}, შემდგომში, ცალ-ცალკე და ერთობლივად, <strong>„დამქირავებელი“</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, საქართველოს სამოქალაქო კოდექსის შესაბამისად ვდებთ წინამდებარე ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  renderCommercialPartiesPreamble(data, lang, vars) {
    const comm = data.commercial || {};
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const lessorName = this.createPlaceholder(comm.lessor_legal_form || comm.lessor_rep_name, 'commercial.lessor_legal_form', 'მეიჯარის დასახელება', lang);
    const lessorId = this.createPlaceholder(comm.lessor_id, 'commercial.lessor_id', 'ს/კ ან პ/ნ', lang);
    const lessorAddr = this.createPlaceholder(comm.lessor_address, 'commercial.lessor_address', 'მისამართი', lang);
    const lessorPhone = this.createPlaceholder(comm.lessor_phone, 'commercial.lessor_phone', 'ტელეფონი', lang);
    const lessorEmail = this.createPlaceholder(comm.lessor_email, 'commercial.lessor_email', 'ელფოსტა', lang);
    const lessorVat = comm.lessor_has_vat && comm.lessor_vat_id ? `, დღგ-ის გადამხდელის №: ${this.createPlaceholder(comm.lessor_vat_id, 'commercial.lessor_vat_id', 'დღგ №', lang)}` : '';
    const lessorRep = (comm.lessor_rep_name && comm.lessor_rep_name.trim() !== '') ? `, წარმოდგენილი მისი ${this.createPlaceholder(comm.lessor_rep_title || 'დირექტორის', 'commercial.lessor_rep_title', 'თანამდებობა', lang)} ${this.createPlaceholder(comm.lessor_rep_name, 'commercial.lessor_rep_name', 'წარმომადგენელი', lang)} მიერ` : '';

    const lesseeName = this.createPlaceholder(comm.lessee_legal_form || comm.lessee_rep_name, 'commercial.lessee_legal_form', 'მოიჯარის დასახელება', lang);
    const lesseeId = this.createPlaceholder(comm.lessee_id, 'commercial.lessee_id', 'ს/კ ან პ/ნ', lang);
    const lesseeAddr = this.createPlaceholder(comm.lessee_address, 'commercial.lessee_address', 'მისამართი', lang);
    const lesseePhone = this.createPlaceholder(comm.lessee_phone, 'commercial.lessee_phone', 'ტელეფონი', lang);
    const lesseeEmail = this.createPlaceholder(comm.lessee_email, 'commercial.lessee_email', 'ელფოსტა', lang);
    const lesseeVat = comm.lessee_has_vat && comm.lessee_vat_id ? `, დღგ-ის გადამხდელის №: ${this.createPlaceholder(comm.lessee_vat_id, 'commercial.lessee_vat_id', 'დღგ №', lang)}` : '';
    const lesseeRep = (comm.lessee_rep_name && comm.lessee_rep_name.trim() !== '') ? `, წარმოდგენილი მისი ${this.createPlaceholder(comm.lessee_rep_title || 'დირექტორის', 'commercial.lessee_rep_title', 'თანამდებობა', lang)} ${this.createPlaceholder(comm.lessee_rep_name, 'commercial.lessee_rep_name', 'წარმომადგენელი', lang)} მიერ` : '';

    return `
      <div class="doc-parties-block">
        <p class="clause-p">საქართველოს სამოქალაქო კოდექსის შესაბამისად, ერთის მხრივ,</p>
        <p class="clause-p"><strong>${lessorName}</strong> (პ/ნ ან ს/კ: ${lessorId}, იურიდიული/რეგისტრაციის მისამართი: ${lessorAddr}, ტელ: ${lessorPhone}, ელფოსტა: ${lessorEmail}${lessorVat})${lessorRep}, შემდგომში <strong>„მეიჯარე“</strong>,</p>
        <p class="clause-p" style="margin-top: 6px;">და მეორეს მხრივ,</p>
        <p class="clause-p"><strong>${lesseeName}</strong> (პ/ნ ან ს/კ: ${lesseeId}, იურიდიული/რეგისტრაციის მისამართი: ${lesseeAddr}, ტელ: ${lesseePhone}, ელფოსტა: ${lesseeEmail}${lesseeVat})${lesseeRep}, შემდგომში <strong>„მოიჯარე“</strong>,</p>
        <p class="clause-p" style="margin-top: 6px;">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე ხელშეკრულებას შემდეგ პირობებზე:</p>
      </div>
    `;
  }

  renderVehiclePartiesPreamble(data, lang, vars) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const sName = this.createPlaceholder(s.name, 'seller.name', 'გამყიდველის სახელი/დასახელება', lang);
    const sId = this.createPlaceholder(s.id, 'seller.id', 'ს/კ ან პ/ნ', lang);
    const sAddr = this.createPlaceholder(s.address, 'seller.address', 'მისამართი', lang);
    const sPhone = this.createPlaceholder(s.phone, 'seller.phone', 'ტელეფონი', lang);
    const sEmail = this.createPlaceholder(s.email, 'seller.email', 'ელფოსტა', lang);
    const sVat = (s.has_vat && s.vat_id) ? `, დღგ №: ${this.createPlaceholder(s.vat_id, 'seller.vat_id', 'დღგ №', lang)}` : '';
    const sRep = (s.rep_name && s.rep_name.trim() !== '') ? `, წარმოდგენილი მისი ${this.createPlaceholder(s.rep_title || 'დირექტორის', 'seller.rep_title', 'თანამდებობა', lang)} ${this.createPlaceholder(s.rep_name, 'seller.rep_name', 'წარმომადგენელი', lang)} მიერ` : '';

    const bName = this.createPlaceholder(b.name, 'buyer.name', 'მყიდველის სახელი/დასახელება', lang);
    const bId = this.createPlaceholder(b.id, 'buyer.id', 'ს/კ ან პ/ნ', lang);
    const bAddr = this.createPlaceholder(b.address, 'buyer.address', 'მისამართი', lang);
    const bPhone = this.createPlaceholder(b.phone, 'buyer.phone', 'ტელეფონი', lang);
    const bEmail = this.createPlaceholder(b.email, 'buyer.email', 'ელფოსტა', lang);
    const bVat = (b.has_vat && b.vat_id) ? `, დღგ №: ${this.createPlaceholder(b.vat_id, 'buyer.vat_id', 'დღგ №', lang)}` : '';
    const bRep = (b.rep_name && b.rep_name.trim() !== '') ? `, წარმოდგენილი მისი ${this.createPlaceholder(b.rep_title || 'დირექტორის', 'buyer.rep_title', 'თანამდებობა', lang)} ${this.createPlaceholder(b.rep_name, 'buyer.rep_name', 'წარმომადგენელი', lang)} მიერ` : '';

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">Pursuant to the Civil Code of Georgia, on the one part,</p>
          <p class="clause-p"><strong>${sName}</strong> (Personal/ID: ${sId}, Address: ${sAddr}, Phone: ${sPhone}, Email: ${sEmail}${sVat})${sRep}, hereinafter referred to as the <strong>"Seller"</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">and on the other part,</p>
          <p class="clause-p"><strong>${bName}</strong> (Personal/ID: ${bId}, Address: ${bAddr}, Phone: ${bPhone}, Email: ${bEmail}${bVat})${bRep}, hereinafter referred to as the <strong>"Buyer"</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">jointly referred to as the <strong>"Parties"</strong>, hereby enter into this Vehicle Purchase and Sale Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии с Гражданским кодексом Грузии, с одной стороны,</p>
          <p class="clause-p"><strong>${sName}</strong> (Личный/Идент. №: ${sId}, Адрес: ${sAddr}, Тел: ${sPhone}, Email: ${sEmail}${sVat})${sRep}, именуемый в дальнейшем <strong>«Продавец»</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">и с другой стороны,</p>
          <p class="clause-p"><strong>${bName}</strong> (Личный/Идент. №: ${bId}, Адрес: ${bAddr}, Тел: ${bPhone}, Email: ${bEmail}${bVat})${bRep}, именуемый в дальнейшем <strong>«Покупатель»</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">совместно именуемые <strong>«Стороны»</strong>, заключили настоящий Договор купли-продажи транспортного средства о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს სამოქალაქო კოდექსის შესაბამისად, ერთის მხრივ,</p>
          <p class="clause-p"><strong>${sName}</strong> (პ/ნ ან ს/კ: ${sId}, იურიდიული/რეგისტრაციის მისამართი: ${sAddr}, ტელ: ${sPhone}, ელფოსტა: ${sEmail}${sVat})${sRep}, შემდგომში <strong>„გამყიდველი“</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">და მეორეს მხრივ,</p>
          <p class="clause-p"><strong>${bName}</strong> (პ/ნ ან ს/კ: ${bId}, იურიდიული/რეგისტრაციის მისამართი: ${bAddr}, ტელ: ${bPhone}, ელფოსტა: ${bEmail}${bVat})${bRep}, შემდგომში <strong>„მყიდველი“</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე ავტონასყიდობის ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  
  renderEmploymentPartiesPreamble(data, lang, vars) {
    const employer = data.employer || {};
    const employee = data.employee || {};

    const erName = this.createPlaceholder(employer.name, 'employer.name', 'დამსაქმებლის დასახელება', lang);
    const erId = this.createPlaceholder(employer.id, 'employer.id', 'ს/კ ან პ/ნ', lang);
    const erAddr = this.createPlaceholder(employer.address, 'employer.address', 'იურიდიული მისამართი', lang);
    const erPhone = this.createPlaceholder(employer.phone, 'employer.phone', 'ტელეფონი', lang);
    const erEmail = this.createPlaceholder(employer.email, 'employer.email', 'ელფოსტა', lang);
    const erRep = (employer.rep_name && employer.rep_name.trim() !== '')
      ? `, წარმოდგენილი მისი ${this.createPlaceholder(employer.rep_title || 'დირექტორის', 'employer.rep_title', 'თანამდებობა', lang)} ${this.createPlaceholder(employer.rep_name, 'employer.rep_name', 'წარმომადგენელი', lang)} მიერ`
      : '';

    const eeName = this.createPlaceholder(employee.name, 'employee.name', 'დასაქმებულის სახელი და გვარი', lang);
    const eeId = this.createPlaceholder(employee.id, 'employee.id', 'პირადი ნომერი (11 ციფრი)', lang);
    const eeAddr = this.createPlaceholder(employee.address, 'employee.address', 'მისამართი', lang);
    const eePhone = this.createPlaceholder(employee.phone, 'employee.phone', 'ტელეფონი', lang);
    const eeEmail = this.createPlaceholder(employee.email, 'employee.email', 'ელფოსტა', lang);

    if (lang === 'en') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">In accordance with the Organic Law of Georgia "Labor Code of Georgia", on the one part,</p>
          <p class="clause-p"><strong>${erName}</strong> (Tax ID / PIN: ${erId}, Address: ${erAddr}, Phone: ${erPhone}, Email: ${erEmail})${erRep}, hereinafter referred to as the <strong>"Employer"</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">and on the other part,</p>
          <p class="clause-p"><strong>${eeName}</strong> (Personal No: ${eeId}, Address: ${eeAddr}, Phone: ${eePhone}, Email: ${eeEmail}), hereinafter referred to as the <strong>"Employee"</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">jointly referred to as the <strong>"Parties"</strong>, hereby enter into this Employment Agreement on the following terms:</p>
        </div>
      `;
    } else if (lang === 'ru') {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">В соответствии с Органическим законом Грузии «Трудовой кодекс Грузии», с одной стороны,</p>
          <p class="clause-p"><strong>${erName}</strong> (Идент./Личный №: ${erId}, Адрес: ${erAddr}, Тел: ${erPhone}, Email: ${erEmail})${erRep}, именуемый в дальнейшем <strong>«Работодатель»</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">и с другой стороны,</p>
          <p class="clause-p"><strong>${eeName}</strong> (Личный №: ${eeId}, Адрес: ${eeAddr}, Тел: ${eePhone}, Email: ${eeEmail}), именуемый в дальнейшем <strong>«Работник»</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">совместно именуемые <strong>«Стороны»</strong>, заключили настоящий Трудовой договор о нижеследующем:</p>
        </div>
      `;
    } else {
      return `
        <div class="doc-parties-block">
          <p class="clause-p">საქართველოს ორგანული კანონის „საქართველოს შრომის კოდექსის“ შესაბამისად, ერთის მხრივ,</p>
          <p class="clause-p"><strong>${erName}</strong> (ს/კ ან პ/ნ: ${erId}, იურიდიული მისამართი: ${erAddr}, ტელ: ${erPhone}, ელფოსტა: ${erEmail})${erRep}, შემდგომში <strong>„დამსაქმებელი“</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">და მეორეს მხრივ,</p>
          <p class="clause-p"><strong>${eeName}</strong> (პირადი №: ${eeId}, რეგისტრაციის/ფაქტობრივი მისამართი: ${eeAddr}, ტელ: ${eePhone}, ელფოსტა: ${eeEmail}), შემდგომში <strong>„დასაქმებული“</strong>,</p>
          <p class="clause-p" style="margin-top: 6px;">ხოლო ორივე ერთად — <strong>„მხარეები“</strong>, ვდებთ წინამდებარე შრომით ხელშეკრულებას შემდეგ პირობებზე:</p>
        </div>
      `;
    }
  }

  buildEmploymentSignaturesBlockHTML(data, lang) {
    const er = data.employer || {};
    const ee = data.employee || {};

    const erSig = er.signature
      ? `<img src="${er.signature}" class="sig-img" alt="Employer Signature" />`
      : `<div class="sig-line"></div>`;

    const eeSig = ee.signature
      ? `<img src="${ee.signature}" class="sig-img" alt="Employee Signature" />`
      : `<div class="sig-line"></div>`;

    return `
      <div class="doc-signatures-container" style="margin-top: 25px;">
        <div class="sig-box">
          <div class="sig-title">${lang === 'en' ? 'Employer' : (lang === 'ru' ? 'Работодатель' : 'დამსაქმებელი')}</div>
          <div class="sig-name"><strong>${er.name || '...'}</strong></div>
          <div class="sig-sub" style="font-size: 0.8rem; color: var(--text-muted);">${er.rep_title || 'დირექტორი'}: ${er.rep_name || '...'}</div>
          <div class="sig-space">${erSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${lang === 'en' ? 'Employee' : (lang === 'ru' ? 'Работник' : 'დასაქმებული')}</div>
          <div class="sig-name"><strong>${ee.name || '...'}</strong></div>
          <div class="sig-sub" style="font-size: 0.8rem; color: var(--text-muted);">პ/ნ: ${ee.id || '...'}</div>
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

  // Employment Annex 1: Job Description
  buildEmploymentAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const emp = data.employment || {};
    const er = data.employer || {};
    const ee = data.employee || {};
    const duties = emp.job_duties || 'პროგრამული სისტემების არქიტექტურის შექმნა, კოდის წერა და ტესტირება.';

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${lang === 'en' ? 'Annex No. 1 — Job Description & Responsibilities' : (lang === 'ru' ? 'Приложение №1 — Должностная инструкция и обязанности' : 'დანართი №1 — სამუშაოს აღწერილობა და მოვალეობები')}</h2>
        <div class="doc-meta-row">
          <div>${lang === 'en' ? 'Position' : (lang === 'ru' ? 'Должность' : 'თანამდებობა')}: <strong>${emp.position || '...'}</strong></div>
          <div>${lang === 'en' ? 'Department' : (lang === 'ru' ? 'Отдел' : 'დეპარტამენტი')}: <strong>${emp.department || '...'}</strong></div>
        </div>
      </div>
      <div class="doc-section" style="margin-top: 15px;">
        <h3 class="section-title">${lang === 'en' ? '1. Scope of Duties and Tasks' : (lang === 'ru' ? '1. Трудовые функции и обязанности' : '1. ფუნქცია-მოვალეობები და სამუშაო დავალებები')}</h3>
        <p class="clause-p" style="white-space: pre-line;">${duties}</p>
      </div>
      <div class="doc-section">
        <h3 class="section-title">${lang === 'en' ? '2. Direct Reporting & Collaboration' : (lang === 'ru' ? '2. Подчинение и взаимодействие' : '2. დაქვემდებარება და ანგარიშგება')}</h3>
        <p class="clause-p">${lang === 'en' ? `The Employee reports directly to: ${emp.supervisor_title || 'CTO'} (${emp.supervisor_name || '...'})` : (lang === 'ru' ? `Работник подчиняется непосредственно: ${emp.supervisor_title || 'Руководитель'} (${emp.supervisor_name || '...'})` : `დასაქმებული უშუალოდ ექვემდებარება: ${emp.supervisor_title || 'დირექტორი'} (${emp.supervisor_name || '...'})`)}.</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  // Employment Annex 2: Equipment Handover
  buildEmploymentAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const list = data.equipment_list || [];
    const rows = list.map((eq, i) => `
      <tr>
        <td style="padding: 6px 10px; border: 1px solid #e2e8f0;">${i + 1}</td>
        <td style="padding: 6px 10px; border: 1px solid #e2e8f0;"><strong>${eq.name || '...'}</strong></td>
        <td style="padding: 6px 10px; border: 1px solid #e2e8f0; font-family: monospace;">${eq.serial_no || '-'}</td>
        <td style="padding: 6px 10px; border: 1px solid #e2e8f0;">${eq.condition || 'ახალი / იდეალური'}</td>
        <td style="padding: 6px 10px; border: 1px solid #e2e8f0;">${eq.note || '-'}</td>
      </tr>
    `).join('');

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${lang === 'en' ? 'Annex No. 2 — Equipment and Material Handover-Acceptance Act' : (lang === 'ru' ? 'Приложение №2 — Акт приёма-передачи материальных ценностей и оборудования' : 'დანართი №2 — მატერიალურ ფასეულობათა და ინვენტარის მიღება-ჩაბარების აქტი')}</h2>
      </div>
      <div class="doc-section" style="margin-top: 15px;">
        <p class="clause-p">${lang === 'en' ? 'The Employer transfers and the Employee accepts into responsible use the following equipment:' : (lang === 'ru' ? 'Работодатель передает, а Работник принимает в ответственное пользование следующее оборудование:' : 'დამსაქმებელი გადასცემს, ხოლო დასაქმებული იბარებს პასუხისმგებელ სარგებლობაში შემდეგ ტექნიკურ აღჭურვილობასა და ინვენტარს:')}</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.9rem;">
          <thead>
            <tr style="background: #f8fafc;">
              <th style="padding: 6px 10px; border: 1px solid #cbd5e1;">№</th>
              <th style="padding: 6px 10px; border: 1px solid #cbd5e1;">${lang === 'en' ? 'Item Name' : (lang === 'ru' ? 'Наименование' : 'დასახელება / მოდელი')}</th>
              <th style="padding: 6px 10px; border: 1px solid #cbd5e1;">${lang === 'en' ? 'Serial No' : (lang === 'ru' ? 'Серийный №' : 'სერიული №')}</th>
              <th style="padding: 6px 10px; border: 1px solid #cbd5e1;">${lang === 'en' ? 'Condition' : (lang === 'ru' ? 'Состояние' : 'მდგომარეობა')}</th>
              <th style="padding: 6px 10px; border: 1px solid #cbd5e1;">${lang === 'en' ? 'Notes' : (lang === 'ru' ? 'Примечания' : 'შენიშვნა')}</th>
            </tr>
          </thead>
          <tbody>
            ${rows || '<tr><td colspan="5" style="text-align: center; padding: 10px;">ინვენტარი არ არის მითითებული</td></tr>'}
          </tbody>
        </table>
        <p class="clause-p" style="margin-top: 10px;">${lang === 'en' ? 'The Employee undertakes to safeguard the transferred equipment and return it in working condition upon termination of employment.' : (lang === 'ru' ? 'Работник обязуется бережно использовать имущество и вернуть его в исправном состоянии при увольнении.' : 'დასაქმებული იღებს ვალდებულებას გაუფრთხილდეს გადაცემულ ქონებას და შრომითი ურთიერთობის შეწყვეტისთანავე დაუბრუნოს იგი დამსაქმებელს გამართულ მდგომარეობაში.')}</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  // Employment Annex 3: NDA & Confidentiality
  buildEmploymentAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const emp = data.employment || {};
    const dur = emp.confidentiality_duration || '3';

    return `
      <div class="doc-header-block">
        <h2 class="annex-title">${lang === 'en' ? 'Annex No. 3 — Non-Disclosure & Personal Data Protection Agreement' : (lang === 'ru' ? 'Приложение №3 — Соглашение о конфиденциальности и защите данных' : 'დანართი №3 — კონფიდენციალურობისა და პერსონალურ მონაცემთა დაცვის შეთანხმება')}</h2>
      </div>
      <div class="doc-section" style="margin-top: 15px;">
        <h3 class="section-title">1. ${lang === 'en' ? 'Scope of Confidential Information' : (lang === 'ru' ? 'Объем конфиденциальной информации' : 'კონფიდენციალური ინფორმაციის სფერო')}</h3>
        <p class="clause-p">${lang === 'en' ? 'Confidential information includes, without limitation, source code, system architectures, credentials, client lists, business strategies, pricing policies and personal data of customers and employees.' : (lang === 'ru' ? 'К конфиденциальной информации относятся исходный код, пароли доступа, клиентские базы, коммерческие тайны, финансовые показатели и персональные данные.' : 'კონფიდენციალურ ინფორმაციას განეკუთვნება პროგრამული კოდი, სისტემური პაროლები და წვდომები, კლიენტთა და პარტნიორთა ბაზები, ფინანსური მაჩვენებლები, ბიზნეს-სტრატეგია და პერსონალური მონაცემები.')}</p>
      </div>
      <div class="doc-section">
        <h3 class="section-title">2. ${lang === 'en' ? 'Non-Disclosure Obligations' : (lang === 'ru' ? 'Обязательства по неразглашению' : 'გაუმჟღავნებლობის ვალდებულება')}</h3>
        <p class="clause-p">${lang === 'en' ? `The Employee shall not disclose confidential data to third parties during employment and for ${dur} years thereafter.` : (lang === 'ru' ? `Работник обязуется не разглашать конфиденциальные данные в период работы и в течение ${dur} лет после расторжения договора.` : `დასაქმებული იღებს ვალდებულებას არ გაამჟღავნოს და მესამე პირებს არ გადასცეს კონფიდენციალური ინფორმაცია ხელშეკრულების მოქმედებისას და მისი შეწყვეტიდან ${dur} (სამი) წლის განმავლობაში.`)}</p>
      </div>
      ${this.buildEmploymentSignaturesBlockHTML(data, lang)}
    `;
  }

  buildCommercialSignaturesBlockHTML(data, lang) {
    const comm = data.commercial || {};
    const lessorSig = data.landlord.signature
      ? `<img src="${data.landlord.signature}" class="sig-img" alt="Lessor Signature" />`
      : `<div class="sig-line"></div>`;

    const lesseeSig = (data.tenants && data.tenants[0] && data.tenants[0].signature)
      ? `<img src="${data.tenants[0].signature}" class="sig-img" alt="Lessee Signature" />`
      : `<div class="sig-line"></div>`;

    const guarantorBlock = comm.guarantor_enabled ? `
      <div class="sig-box">
        <div class="sig-title">თავდები</div>
        <div class="sig-name"><strong>${comm.guarantor_name || '...'}</strong> (ID: ${comm.guarantor_id || '...'})</div>
        <div class="sig-space"><div class="sig-line"></div></div>
      </div>
    ` : '';

    return `
      <div class="doc-signatures-container" style="margin-top: 25px;">
        <div class="sig-box">
          <div class="sig-title">მეიჯარე</div>
          <div class="sig-name"><strong>${comm.lessor_legal_form || comm.lessor_rep_name || data.landlord.name || '...'}</strong> (ID: ${comm.lessor_id || data.landlord.id || '...'})</div>
          <div class="sig-space">${lessorSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">მოიჯარე</div>
          <div class="sig-name"><strong>${comm.lessee_legal_form || comm.lessee_rep_name || (data.tenants && data.tenants[0]?.name) || '...'}</strong> (ID: ${comm.lessee_id || (data.tenants && data.tenants[0]?.id) || '...'})</div>
          <div class="sig-space">${lesseeSig}</div>
        </div>
        ${guarantorBlock}
      </div>
    `;
  }

  buildVehicleSignaturesBlockHTML(data, lang) {
    const s = data.seller || {};
    const b = data.buyer || {};
    const v = data.vehicle || {};

    const sellerSig = s.signature
      ? `<img src="${s.signature}" class="sig-img" alt="Seller Signature" />`
      : `<div class="sig-line"></div>`;

    const buyerSig = b.signature
      ? `<img src="${b.signature}" class="sig-img" alt="Buyer Signature" />`
      : `<div class="sig-line"></div>`;

    const guarantorBlock = (v.guarantor_enabled && v.guarantor_name) ? `
      <div class="sig-box">
        <div class="sig-title">სოლიდარული თავდები</div>
        <div class="sig-name"><strong>${v.guarantor_name}</strong> (ID: ${v.guarantor_id || '...'})</div>
        <div class="sig-space">${v.guarantor_signature ? `<img src="${v.guarantor_signature}" class="sig-img" alt="Guarantor Signature" />` : `<div class="sig-line"></div>`}</div>
      </div>
    ` : '';

    return `
      <div class="doc-signatures-container" style="margin-top: 25px;">
        <div class="sig-box">
          <div class="sig-title">გამყიდველი</div>
          <div class="sig-name"><strong>${s.name || '...'}</strong> (ID: ${s.id || '...'})</div>
          <div class="sig-space">${sellerSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">მყიდველი</div>
          <div class="sig-name"><strong>${b.name || '...'}</strong> (ID: ${b.id || '...'})</div>
          <div class="sig-space">${buyerSig}</div>
        </div>
        ${guarantorBlock}
      </div>
    `;
  }

  buildBilingualVehicleSignaturesBlock(data, l1, l2) {
    const s = data.seller || {};
    const b = data.buyer || {};

    const sellerSig = s.signature
      ? `<img src="${s.signature}" class="sig-img" alt="Seller Signature" />`
      : `<div class="sig-line"></div>`;

    const buyerSig = b.signature
      ? `<img src="${b.signature}" class="sig-img" alt="Buyer Signature" />`
      : `<div class="sig-line"></div>`;

    const sTitle1 = l1 === 'en' ? 'Seller' : (l1 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const sTitle2 = l2 === 'en' ? 'Seller' : (l2 === 'ru' ? 'Продавец' : 'გამყიდველი');
    const bTitle1 = l1 === 'en' ? 'Buyer' : (l1 === 'ru' ? 'Покупатель' : 'მყიდველი');
    const bTitle2 = l2 === 'en' ? 'Buyer' : (l2 === 'ru' ? 'Покупатель' : 'მყიდველი');

    return `
      <div class="doc-signatures-container" style="margin-top: 25px;">
        <div class="sig-box">
          <div class="sig-title">${sTitle1} / ${sTitle2}</div>
          <div class="sig-name"><strong>${s.name || '...'}</strong> (ID: ${s.id || '...'})</div>
          <div class="sig-space">${sellerSig}</div>
        </div>
        <div class="sig-box">
          <div class="sig-title">${bTitle1} / ${bTitle2}</div>
          <div class="sig-name"><strong>${b.name || '...'}</strong> (ID: ${b.id || '...'})</div>
          <div class="sig-space">${buyerSig}</div>
        </div>
      </div>
    `;
  }

  renderSingleAgreement(container, lang) {
    const bundle = this.getActiveTemplateBundle();
    const tmpl = bundle[lang] || bundle.ka;
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const vars = this.buildResolvedVariables(this.state, lang);

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page';

    let html = '';
    let secCounter = 0;

    tmpl.sections.forEach(section => {
      if (section.type === 'header' || section.type === 'commercial_header' || section.type === 'vehicle_header') {
        const contractNo = this.state.meta.contract_number ? `<div style="font-size:12px; font-weight:700; margin-top:2px;">ხელშეკრულების №: ${vars['{{contract_number}}']}</div>` : '';
        html += `
          <div class="doc-header-block">
            <h1 class="doc-title">${tmpl.meta.title}</h1>
            ${contractNo}
            <div class="doc-meta-row" style="margin-top: 6px;">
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
      } else if (section.type === 'signatures') {
        html += this.buildSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'commercial_signatures') {
        html += this.buildCommercialSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'vehicle_signatures') {
        html += this.buildVehicleSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'employment_signatures') {
        html += this.buildEmploymentSignaturesBlockHTML(this.state, lang);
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
            const processed = this.processTextWithVars(customizedText, vars);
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

    const vars1 = this.buildResolvedVariables(this.state, l1);
    const vars2 = this.buildResolvedVariables(this.state, l2);

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page a4-bilingual-page';

    let html = '';
    let secCounter = 0;

    t1.sections.forEach((sec1, idx) => {
      const sec2 = (t2.sections && t2.sections[idx]) ? t2.sections[idx] : sec1;
      
      if (sec1.type === 'header' || sec1.type === 'commercial_header' || sec1.type === 'vehicle_header') {
        const cNum1 = vars1['{{contract_number}}'] || vars1['{{meta.contract_number}}'] || '';
        const cNum2 = vars2['{{contract_number}}'] || vars2['{{meta.contract_number}}'] || '';
        const cNumHtml1 = cNum1 ? `<div class="doc-contract-number">${dict1['field.contract_num'] || 'ხელშეკრულების №'}: <strong>${cNum1}</strong></div>` : '';
        const cNumHtml2 = cNum2 ? `<div class="doc-contract-number">${dict2['field.contract_num'] || 'ხელშეკრულების №'}: <strong>${cNum2}</strong></div>` : '';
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
      } else if (sec1.type === 'parties' || sec1.type === 'commercial_parties') {
        html += `
          <div class="bilingual-clause-row">
            <div class="bi-col">${this.renderPartiesPreamble(this.state, l1, vars1)}</div>
            <div class="bi-col">${this.renderPartiesPreamble(this.state, l2, vars2)}</div>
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
      } else if (sec1.type === 'signatures' || sec1.type === 'commercial_signatures') {
        html += this.buildBilingualSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'vehicle_signatures') {
        html += this.buildBilingualVehicleSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'employment_signatures') {
        html += this.buildBilingualEmploymentSignaturesBlock(this.state, l1, l2);
      } else if (sec1.type === 'section') {
        secCounter++;
        const sNum = sec1.id.replace('section_', '') || secCounter;

        let rowsHTML = '';
        let activeClauseIdx = 0;

        sec1.clauses.forEach((cl1, cidx) => {
          if (this.isClauseActive(sec1.id, cl1.id, this.state)) {
            activeClauseIdx++;
            const displayNum = `${sNum}.${activeClauseIdx}`;
            const cl2 = (sec2.clauses && sec2.clauses[cidx]) ? sec2.clauses[cidx] : cl1;

            const textCustom1 = this.getCustomClauseText(cl1.id, cl1.text, this.state, l1);
            const textCustom2 = this.getCustomClauseText(cl2.id, cl2.text, this.state, l2);

            const text1 = this.processTextWithVars(textCustom1, vars1);
            const text2 = this.processTextWithVars(textCustom2, vars2);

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
            <div class="bilingual-clause-row" style="margin-top: 15px;">
              <div class="bi-col"><h3 class="section-title" style="margin-top:0">${sec1.title}</h3></div>
              <div class="bi-col"><h3 class="section-title" style="margin-top:0">${sec2.title}</h3></div>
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
    if (incA3) {
      const a3 = document.createElement('div');
      a3.className = isBilingual ? 'a4-page a4-bilingual-page' : 'a4-page';
      a3.innerHTML = this.buildAnnex3HTML(this.state, lang, isBilingual, l2);
      container.appendChild(a3);
    }
  }

  // Vehicle Annex 1: Handover Act
  buildVehicleAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const v = data.vehicle || {};
    const s = data.seller || {};
    const b = data.buyer || {};
    const dateFormatted1 = data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';

    const defects1 = (data.handover.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${resolveTextForLang(d.description || '', lang)}</li>`).join('')
      : `<li>ნაკლი არ გამოვლენილა.</li>`;

    let photosMarkup = '';
    if (data.handover.photos && data.handover.photos.length > 0) {
      photosMarkup = `<div class="annex-photos-grid">${data.handover.photos.map(p => `<img src="${p}" class="annex-photo-thumb" alt="Attachment" />`).join('')}</div>`;
    }

    const odo = this.createPlaceholder(v.mileage, 'vehicle.mileage', 'ოდომეტრი', lang);
    const fuel = this.createPlaceholder(v.fuel_level || '1/2', 'vehicle.fuel_level', 'საწვავის დონე', lang);
    const keys = this.createPlaceholder(v.keys_count || '2', 'vehicle.keys_count', '2', lang);
    const alarm = this.createPlaceholder(v.alarm_access || 'გამართულია, გადაცემულია 1 პულტი', 'vehicle.alarm_access', 'სიგნალიზაცია', lang);

    const chkStatus = (val) => val ? '✔️ გამართულია' : '❌ საჭიროებს შემოწმებას';

    return `
      <div class="doc-header-block annex-header">
        <div class="annex-label">დანართი №1</div>
        <h2 class="doc-title">ავტომობილის მიღება-ჩაბარების აქტი</h2>
        <div class="doc-meta-row" style="margin-bottom: 8px;">
          <div>ადგილი: <strong>${resolveTextForLang(v.handover_place || 'თბილისი', lang)}</strong></div>
          <div>${dateFormatted1}</div>
        </div>
        <div class="doc-meta-row">
          <div>ავტომობილი: <strong>${v.make || ''} ${v.model || ''} (${v.year || ''})</strong>, VIN: <strong>${v.vin || '...'}</strong>, სახ. №: <strong>${v.plate_number || '...'}</strong></div>
        </div>
      </div>
      <p class="clause-p">წინამდებარე აქტით გამყიდველმა (<strong>${s.name || '...'}</strong>) გადასცა, ხოლო მყიდველმა (<strong>${b.name || '...'}</strong>) ჩაიბარა ზემოაღნიშნული სატრანსპორტო საშუალება შემდეგი ფაქტობრივი მდგომარეობით:</p>

      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">1. ტექნიკური მონაცემები და წვდომა გადაცემისას</h4>
      <table class="doc-table">
        <thead>
          <tr><th>პარამეტრი</th><th>მაჩვენებელი</th></tr>
        </thead>
        <tbody>
          <tr><td>გარბენი გადაცემის მომენტში (ოდომეტრი)</td><td><strong>${odo} კმ / მილი</strong></td></tr>
          <tr><td>საწვავის დონე ავზში</td><td><strong>${fuel}</strong></td></tr>
          <tr><td>გასაღებების რაოდენობა</td><td><strong>${keys} ცალი</strong></td></tr>
          <tr><td>დაცვის სისტემა / სიგნალიზაციის პულტი</td><td><strong>${alarm}</strong></td></tr>
        </tbody>
      </table>

      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">2. ძირითადი კვანძებისა და აღჭურვილობის შემოწმება</h4>
      <table class="doc-table">
        <thead>
          <tr><th>კვანძი / სისტემა</th><th>შემოწმების შედეგი</th></tr>
        </thead>
        <tbody>
          <tr><td>გარე და შიდა განათება (ფარები, ციმციმები)</td><td>${chkStatus(v.chk_lights !== false)}</td></tr>
          <tr><td>სამუხრუჭე სისტემა და სადგომი მუხრუჭი</td><td>${chkStatus(v.chk_brakes !== false)}</td></tr>
          <tr><td>საჭის მართვა და სავალი ნაწილი</td><td>${chkStatus(v.chk_steering !== false)}</td></tr>
          <tr><td>კონდიციონერი, კლიმატ-კონტროლი და გათბობა</td><td>${chkStatus(v.chk_ac !== false)}</td></tr>
          <tr><td>მინების ელ. ამწეები და სარკეები</td><td>${chkStatus(v.chk_windows !== false)}</td></tr>
          <tr><td>აუდიო სისტემა, მულტიმედია და ეკრანი</td><td>${chkStatus(v.chk_audio !== false)}</td></tr>
          <tr><td>სათადარიგო საბურავი, დომკრატი და ქანჩი</td><td>${chkStatus(v.chk_spare !== false)}</td></tr>
        </tbody>
      </table>

      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">3. გამოვლენილი ნაკლი და ვიზუალური დეფექტები</h4>
      <ul class="doc-list" style="margin-bottom:0">${defects1}</ul>

      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">4. ფოტოფიქსაცია</h4>
      <p class="clause-p">${(data.handover.photos && data.handover.photos.length > 0) ? `აქტს ერთვის ფოტოები (${data.handover.photos.length} ცალი): VIN დაფა, ოდომეტრი, ექსტერიერის 4 მხარე, სალონი, ძრავის განყოფილება.` : 'ფოტოფიქსაცია არ განხორციელებულა.'}</p>
      ${photosMarkup}

      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">5. დასკვნა და დადასტურება</h4>
      <p class="clause-p">მყიდველი ადასტურებს, რომ ავტომობილი პირადად დაათვალიერა, შეამოწმა მისი ტექნიკური და ვიზუალური მდგომარეობა და ჩაიბარა იგი წინამდებარე აქტში აღწერილი სახით.</p>

      ${this.buildVehicleSignaturesBlockHTML(data, lang)}
    `;
  }

  // Vehicle Annex 2: Documents & Equipment List
  buildVehicleAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const v = data.vehicle || {};
    const items = (data.equipment_list || []);

    let rows = items.map((item, i) => `
      <tr>
        <td style="text-align:center;">${i + 1}</td>
        <td><strong>${resolveTextForLang(item.item || item.description || '', lang)}</strong></td>
        <td style="text-align:center;">${item.quantity || '1'}</td>
        <td>${resolveTextForLang(item.status || item.condition || 'ადგილზეა / გამართული', lang)}</td>
        <td>${resolveTextForLang(item.note || '—', lang)}</td>
      </tr>
    `).join('');

    if (rows === '') {
      rows = `<tr><td colspan="5" style="text-align:center;">ნუსხა ცარიელია</td></tr>`;
    }

    return `
      <div class="doc-header-block annex-header">
        <div class="annex-label">დანართი №2</div>
        <h2 class="doc-title">ავტომობილის დოკუმენტაციისა და კომპლექტაციის ნუსხა</h2>
        <div class="doc-meta-row">
          <div>ავტომობილი: <strong>${v.make || ''} ${v.model || ''}</strong> (VIN: <strong>${v.vin || '...'}</strong>)</div>
        </div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th style="width: 25px;">№</th>
            <th>დოკუმენტი / ნივთი</th>
            <th style="width: 50px;">რაოდ.</th>
            <th>სტატუსი / მდგომარეობა</th>
            <th>შენიშვნა</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">შენიშვნები და ვალდებულებები</h4>
      <p class="clause-p">1. ნუსხაში მითითებული რეგისტრაციის მოწმობა, გასაღებები და აღჭურვილობა სრულად გადაეცა მყიდველს.<br>2. მყიდველი პასუხისმგებელია გადაცემული დოკუმენტაციისა და აქსესუარების სათანადო შენახვაზე.</p>
      ${this.buildVehicleSignaturesBlockHTML(data, lang)}
    `;
  }

  // Vehicle Annex 3: Installments Schedule / POA / Guarantor
  buildVehicleAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const v = data.vehicle || {};
    const s = data.seller || {};
    const b = data.buyer || {};
    const isInst = v.payment_model === 'installment';
    const isPoa = Boolean(v.poa_enabled);
    const isGuar = Boolean(v.guarantor_enabled);

    if (isInst) {
      const items = data.installments || [];
      let rows = items.map((inst, i) => `
        <tr>
          <td style="text-align:center;">${i + 1}</td>
          <td>${inst.date ? formatDate(inst.date, lang) : '—'}</td>
          <td style="text-align:right;"><strong>${inst.total || '—'}</strong></td>
          <td style="text-align:right;">${inst.principal || '—'}</td>
          <td style="text-align:right;">${inst.interest || '0'}</td>
          <td style="text-align:right;">${inst.remaining || '—'}</td>
        </tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="6" style="text-align:center;">განვადების გრაფიკი ცარიელია</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">დანართი №3</div>
          <h2 class="doc-title">განვადებით გადახდის გრაფიკი და საკუთრების დათქმა</h2>
          <div class="doc-meta-row">
            <div>ავტომობილი: <strong>${v.make || ''} ${v.model || ''}</strong> (VIN: <strong>${v.vin || '...'}</strong>)</div>
            <div>ფასი: <strong>${v.price || ''} ${v.currency || 'USD'}</strong></div>
          </div>
        </div>
        <p class="clause-p">მხარეები შეთანხმდნენ ავტომობილის საფასურის გადახდის შემდეგ განრიგზე:</p>
        <table class="doc-table">
          <thead>
            <tr>
              <th style="width: 25px;">№</th>
              <th>გადახდის თარიღი</th>
              <th style="text-align:right;">შენატანი (${v.currency || 'USD'})</th>
              <th style="text-align:right;">ძირი</th>
              <th style="text-align:right;">პროცენტი</th>
              <th style="text-align:right;">ნაშთი</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="doc-section" style="margin-top:14px;">
          <h3 class="section-title">განვადების სპეციალური პირობები</h3>
          <p class="clause-p"><span class="clause-num">1.</span> <strong>საკუთრების უფლების დათქმა (სსკ 509-ე მუხლი):</strong> ავტომობილზე საკუთრების უფლება მყიდველს გადაეცემა მხოლოდ წინამდებარე გრაფიკით გათვალისწინებული მთლიანი თანხის სრულად დაფარვის მომენტიდან. თანხის სრულ დაფარვამდე მყიდველი ითვლება პირდაპირ მფლობელად და არ აქვს უფლება გაასხვისოს ან დააგირაოს ავტომობილი გამყიდველის წერილობითი თანხმობის გარეშე.</p>
          <p class="clause-p"><span class="clause-num">2.</span> <strong>საშეღავათო პერიოდი:</strong> ყოველი შენატანის გადაცილებისას მოქმედებს ${v.installment_grace_days || 5} კალენდარული დღის საშეღავათო ვადა. ვადის უშედეგოდ გასვლის შემთხვევაში ერიცხება პირგასამტეხლო 0.1% ყოველ ვადაგადაცილებულ დღეზე.</p>
          <p class="clause-p"><span class="clause-num">3.</span> <strong>ვადაზე ადრე დაფარვა:</strong> მყიდველი უფლებამოსილია ნებისმიერ დროს ვადაზე ადრე სრულად დაფაროს დარჩენილი ძირითადი თანხა ყოველგვარი ჯარიმისა და დამატებითი საკომისიოს გარეშე.</p>
        </div>
        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    if (isPoa) {
      const attName = this.createPlaceholder(v.attorney_name || b.name, 'vehicle.attorney_name', 'რწმუნებული', lang);
      const attId = this.createPlaceholder(v.attorney_id || b.id, 'vehicle.attorney_id', 'პ/ნ', lang);
      const poaUntil = v.poa_until ? formatDate(v.poa_until, lang) : '1 თვე';

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">დანართი №3</div>
          <h2 class="doc-title">რწმუნებულება (მინდობილობა სააგენტოში)</h2>
          <div class="doc-meta-row">
            <div>ადგილი: <strong>${resolveTextForLang(v.handover_place || 'თბილისი', lang)}</strong></div>
            <div>${data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : ''}</div>
          </div>
        </div>
        <div class="doc-parties-block">
          <p class="clause-p">წინამდებარე რწმუნებულებით, გამყიდველი <strong>${s.name || '...'}</strong> (პ/ნ ან ს/კ: ${s.id || '...'}) ანიჭებს სრულ უფლებამოსილებას რწმუნებულს — <strong>${attName}</strong> (პირადი №: ${attId}), რათა მან წარმოადგინოს გამყიდველი საქართველოს შსს მომსახურების სააგენტოში ავტომობილის (მარკა: <strong>${v.make || ''} ${v.model || ''}</strong>, VIN: <strong>${v.vin || '...'}</strong>, სახ. №: <strong>${v.plate_number || '...'}</strong>) მყიდველის სახელზე გადაფორმებისა და რეგისტრაციის ყველა პროცედურის შესასრულებლად.</p>
        </div>
        <div class="doc-section">
          <h3 class="section-title">რწმუნებულების მოქმედების ვადა და უფლებამოსილება</h3>
          <p class="clause-p"><span class="clause-num">1.</span> რწმუნებული უფლებამოსილია გამყიდველის სახელით ხელი მოაწეროს სარეგისტრაციო დოკუმენტაციას, გადაიხადოს მოსაკრებლები და მიიღოს ახალი რეგისტრაციის მოწმობა.</p>
          <p class="clause-p"><span class="clause-num">2.</span> რწმუნებულება ძალაშია ${poaUntil} ვადით და გაცემულია გადადომის უფლების გარეშე.</p>
        </div>
        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    if (isGuar) {
      const gName = this.createPlaceholder(v.guarantor_name, 'vehicle.guarantor_name', 'თავდები', lang);
      const gId = this.createPlaceholder(v.guarantor_id, 'vehicle.guarantor_id', 'პ/ნ', lang);

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">დანართი №3</div>
          <h2 class="doc-title">სოლიდარული თავდებობის ხელშეკრულება</h2>
          <div class="doc-meta-row">
            <div>ადგილი: <strong>${resolveTextForLang(v.handover_place || 'თბილისი', lang)}</strong></div>
            <div>${data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : ''}</div>
          </div>
        </div>
        <div class="doc-parties-block">
          <p class="clause-p">წინამდებარე დანართით, <strong>${gName}</strong> (პ/ნ: ${gId}, მისამართი: ${v.guarantor_address || '...'}, ტელ: ${v.guarantor_phone || '...'}), შემდგომში <strong>„თავდები“</strong>, უპირობოდ და სოლიდარულად იღებს ვალდებულებას გამყიდველის (<strong>${s.name || '...'}</strong>) წინაშე, რომ სრულად აგებს პასუხს მყიდველის (<strong>${b.name || '...'}</strong>) მიერ ავტონასყიდობის ხელშეკრულებით ნაკისრი ყველა ფულადი ვალდებულების ჯეროვან და დროულ შესრულებაზე.</p>
        </div>
        <div class="doc-section">
          <h3 class="section-title">თავდებობის პირობები</h3>
          <p class="clause-p"><span class="clause-num">1.</span> თავდებობა წარმოადგენს სოლიდარულ პასუხისმგებლობას. მყიდველის მიერ საფასურის ან პირგასამტეხლოს გადაუხდელობისას, გამყიდველი უფლებამოსილია თანხის გადახდა პირდაპირ მოსთხოვოს თავდებს.</p>
          <p class="clause-p"><span class="clause-num">2.</span> თავდებობა ძალაშია ძირითადი ხელშეკრულებით გათვალისწინებული ყველა ვალდებულების სრულ დაფარვამდე.</p>
        </div>
        ${this.buildVehicleSignaturesBlockHTML(data, lang)}
      `;
    }

    return `
      <div class="doc-header-block annex-header">
        <div class="annex-label">დანართი №3</div>
        <h2 class="doc-title">დამატებითი შეთანხმება</h2>
      </div>
      <p class="clause-p">დამატებითი პირობები შეთანხმებულია მხარეთა მიერ.</p>
      ${this.buildVehicleSignaturesBlockHTML(data, lang)}
    `;
  }

  // Annex 1: Handover Act
  buildAnnex1HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const dateFormatted1 = data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : '';
    const isReturn = data.handover.act_type === 'return';

    const elNum = this.createPlaceholder(data.handover.meters.electricity.number, 'handover.meters.electricity.number', '№');
    const elRead = this.createPlaceholder(data.handover.meters.electricity.reading, 'handover.meters.electricity.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'));
    const gasNum = this.createPlaceholder(data.handover.meters.gas.number, 'handover.meters.gas.number', '№');
    const gasRead = this.createPlaceholder(data.handover.meters.gas.reading, 'handover.meters.gas.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'));
    const waterNum = this.createPlaceholder(data.handover.meters.cold_water.number, 'handover.meters.cold_water.number', '№');
    const waterRead = this.createPlaceholder(data.handover.meters.cold_water.reading, 'handover.meters.cold_water.reading', lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება'));

    const isCommercial = data.meta && data.meta.docType === 'commercial_lease';
    const comm = data.commercial || {};

    const getTexts = (l) => {
      const isRet = data.handover.act_type === 'return';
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
        ? `ფართის გასაღები — <strong>${comm.keys_count || 4}</strong> ცალი, ელექტრონული დაშვების ბარათები/ჩიპები — <strong>${comm.access_chips || 6}</strong> ცალი, დაცვის სიგნალიზაცია/წვდომა — <strong>${comm.alarm_access || 'გადაცემულია სრულად'}</strong>.`
        : `ბინის კარის გასაღები — <strong>${data.rules.keys_apartment || 2}</strong> ცალი, სადარბაზოს/ლიფტის გასაღები — <strong>${data.rules.keys_building || 2}</strong> ცალი.`;
      let noDef = 'ნაკლი არ გამოვლენილა.';
      let photoTxt = (data.handover.photos && data.handover.photos.length > 0)
        ? `აქტს ერთვის ფოტოები — ${data.handover.photos.length} ცალი. ფიქსაცია წარმოადგენს ამ აქტის განუყოფელ ნაწილს.`
        : 'ფიქსაცია არ განხორციელებულა.';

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
          ? `Premises keys — <strong>${comm.keys_count || 4}</strong> pcs, electronic access cards/chips — <strong>${comm.access_chips || 6}</strong> pcs, alarm/access — <strong>${comm.alarm_access || 'fully transferred'}</strong>.`
          : `Apartment door keys — <strong>${data.rules.keys_apartment || 2}</strong> pcs, building/elevator keys — <strong>${data.rules.keys_building || 2}</strong> pcs.`;
        noDef = 'No defects identified.';
        photoTxt = (data.handover.photos && data.handover.photos.length > 0)
          ? `Attached photos: ${data.handover.photos.length} item(s). Forms an integral part of this Act.`
          : 'No photos attached.';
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
          ? `Ключи от помещения — <strong>${comm.keys_count || 4}</strong> шт, карты/чипы доступа — <strong>${comm.access_chips || 6}</strong> шт, сигнализация — <strong>${comm.alarm_access || 'передана полностью'}</strong>.`
          : `Ключи от входной двери — <strong>${data.rules.keys_apartment || 2}</strong> шт, ключи от подъезда/лифта — <strong>${data.rules.keys_building || 2}</strong> шт.`;
        noDef = 'Дефектов не обнаружено.';
        photoTxt = (data.handover.photos && data.handover.photos.length > 0)
          ? `Прилагаются фотографии — ${data.handover.photos.length} шт. Фотофиксация является неотъемлемой частью Акта.`
          : 'Фотофиксация не проводилась.';
      }

      return { aType, title, label, aTypeLbl, preamble, s1, s2, s3, s4, s5, s5Text, s6, s6Text, keys, noDef, photoTxt };
    };

    const t1 = getTexts(lang);
    const defects1 = (data.handover.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${resolveTextForLang(d.description || '', lang)}</li>`).join('')
      : `<li>${t1.noDef}</li>`;

    let photosMarkup = '';
    if (data.handover.photos && data.handover.photos.length > 0) {
      photosMarkup = `<div class="annex-photos-grid">${data.handover.photos.map(p => `<img src="${p}" class="annex-photo-thumb" alt="Attachment" />`).join('')}</div>`;
    }

    if (!isBilingual || !l2) {
      let retBlock = isReturn ? `<h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s5}</h4><p class="clause-p">${t1.s5Text}</p>` : '';
      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row" style="margin-bottom: 8px;">
            <div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div>
            <div>${dateFormatted1}</div>
          </div>
          <div class="doc-meta-row">
            <div>${t1.aTypeLbl}: <strong>${t1.aType}</strong></div>
          </div>
        </div>
        <p class="clause-p">${t1.preamble}</p>

        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s1}</h4>
        <table class="doc-table">
          <thead>
            <tr><th>${lang === 'en' ? 'Utility' : (lang === 'ru' ? 'Коммунальная услуга' : 'კომუნალური')}</th><th>${lang === 'en' ? 'Meter No.' : (lang === 'ru' ? '№ счетчика' : 'მრიცხველის №')}</th><th>${lang === 'en' ? 'Reading' : (lang === 'ru' ? 'Показание' : 'ჩვენება')}</th></tr>
          </thead>
          <tbody>
            <tr><td>💡 ${lang === 'en' ? 'Electricity' : (lang === 'ru' ? 'Электричество' : 'ელექტროენერგია')}</td><td>${elNum}</td><td>${elRead}</td></tr>
            <tr><td>🔥 ${lang === 'en' ? 'Natural Gas' : (lang === 'ru' ? 'Природный газ' : 'ბუნებრივი აირი')}</td><td>${gasNum}</td><td>${gasRead}</td></tr>
            <tr><td>💧 ${lang === 'en' ? 'Cold Water' : (lang === 'ru' ? 'Холодная вода' : 'ცივი წყალი')}</td><td>${waterNum}</td><td>${waterRead}</td></tr>
          </tbody>
        </table>

        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s2}</h4>
        <p class="clause-p">${t1.keys}</p>

        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s3}</h4>
        <ul class="doc-list" style="margin-bottom:0">${defects1}</ul>

        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s4}</h4>
        <p class="clause-p">${t1.photoTxt}</p>
        ${photosMarkup}

        ${retBlock}

        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.s6}</h4>
        <p class="clause-p">${t1.s6Text}</p>

        ${this.buildSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Annex 1
    const t2 = getTexts(l2);
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;
    const dateFormatted2 = data.meta.agreement_date ? formatDate(data.meta.agreement_date, l2) : '';
    const defects2 = (data.handover.defects && data.handover.defects.length > 0)
      ? data.handover.defects.map((d, i) => `<li>${i + 1}. ${resolveTextForLang(d.description || '', l2)}</li>`).join('')
      : `<li>${t2.noDef}</li>`;

    let retBlockBi = isReturn ? `
      <div class="bilingual-clause-row" style="margin-top: 12px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s5}</h4><p class="clause-p">${t1.s5Text}</p></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s5}</h4><p class="clause-p">${t2.s5Text}</p></div>
      </div>
    ` : '';

    const elLabelBi = l2 === 'ru' ? '💡 ელექტროენერგია / Электричество' : '💡 ელექტროენერგია / Electricity';
    const gasLabelBi = l2 === 'ru' ? '🔥 ბუნებრივი აირი / Природный газ' : '🔥 ბუნებრივი აირი / Natural Gas';
    const waterLabelBi = l2 === 'ru' ? '💧 ცივი წყალი / Холодная вода' : '💧 ცივი წყალი / Cold Water';
    const colUtilBi = l2 === 'ru' ? 'კომუნალური / Услуга' : 'კომუნალური / Utility';
    const colNumBi = l2 === 'ru' ? 'მრიცხველის № / № счетчика' : 'მრიცხველის № / Meter No.';
    const colReadBi = l2 === 'ru' ? 'ჩვენება / Показание' : 'ჩვენება / Reading';

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div><div>${dateFormatted1}</div></div>
          <div class="doc-meta-row"><div>${t1.aTypeLbl}: <strong>${t1.aType}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${resolveTextForLang(data.property.address, l2) || '...'}</strong></div><div>${dateFormatted2}</div></div>
          <div class="doc-meta-row"><div>${t2.aTypeLbl}: <strong>${t2.aType}</strong></div></div>
        </div>
      </div>

      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.preamble}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.preamble}</p></div>
      </div>

      <div class="bilingual-clause-row" style="margin-top: 10px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s1}</h4></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s1}</h4></div>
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

      <div class="bilingual-clause-row" style="margin-top: 12px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s2}</h4><p class="clause-p">${t1.keys}</p></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s2}</h4><p class="clause-p">${t2.keys}</p></div>
      </div>

      <div class="bilingual-clause-row" style="margin-top: 12px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s3}</h4><ul class="doc-list" style="margin-bottom:0">${defects1}</ul></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s3}</h4><ul class="doc-list" style="margin-bottom:0">${defects2}</ul></div>
      </div>

      <div class="bilingual-clause-row" style="margin-top: 12px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s4}</h4><p class="clause-p">${t1.photoTxt}</p></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s4}</h4><p class="clause-p">${t2.photoTxt}</p></div>
      </div>
      ${photosMarkup}

      ${retBlockBi}

      <div class="bilingual-clause-row" style="margin-top: 12px;">
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.s6}</h4><p class="clause-p">${t1.s6Text}</p></div>
        <div class="bi-col"><h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.s6}</h4><p class="clause-p">${t2.s6Text}</p></div>
      </div>

      ${this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  // Annex 2: Inventory List
  buildAnnex2HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const items = (data.inventory || []).filter(item => item.description && item.description.trim() !== '');

    const getCondText = (c, l) => {
      if (l === 'en') {
        if (c === 'new') return 'New';
        if (c === 'fair') return 'Fair';
        return 'Good';
      } else if (l === 'ru') {
        if (c === 'new') return 'Новое';
        if (c === 'fair') return 'Удовл.';
        return 'Хорошее';
      } else {
        if (c === 'new') return 'ახალი';
        if (c === 'fair') return 'დამაკმაყოფილებელი';
        return 'კარგი';
      }
    };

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
          empty: 'Inventory list is empty'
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
          empty: 'Опись пуста'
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
          empty: 'ნუსხა ცარიელია'
        };
      }
    };

    const t1 = getNotes(lang);

    if (!isBilingual || !l2) {
      let rows = items.map((item, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${resolveTextForLang(item.description || '', lang)}</strong></td>
          <td>${item.quantity || '1'}</td>
          <td>${item.serial || '—'}</td>
          <td>${getCondText(item.condition, lang)}</td>
          <td>${resolveTextForLang(item.note || '—', lang)}</td>
        </tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="6" style="text-align:center;">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div>
          </div>
        </div>
        <table class="doc-table">
          <thead>
            <tr>
              <th style="width: 25px;">№</th>
              <th>${lang === 'en' ? 'Item Description' : (lang === 'ru' ? 'Наименование' : 'დასახელება')}</th>
              <th style="width: 40px;">${lang === 'en' ? 'Qty' : (lang === 'ru' ? 'Кол.' : 'რაოდ.')}</th>
              <th>${lang === 'en' ? 'Serial / Model No.' : (lang === 'ru' ? 'Серийный / Инв. №' : 'სერიული / ინვ. ნომერი')}</th>
              <th style="width: 90px;">${lang === 'en' ? 'Condition' : (lang === 'ru' ? 'Состояние' : 'მდგომარეობა')}</th>
              <th>${lang === 'en' ? 'Remarks' : (lang === 'ru' ? 'Примечание' : 'შენიშვნა')}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.heading}</h4>
        <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        ${this.buildSignaturesBlockHTML(data, lang)}
      `;
    }

    // Bilingual Annex 2
    const t2 = getNotes(l2);
    const dict2 = UI_TRANSLATIONS[l2] || UI_TRANSLATIONS.en;

    let rowsBi = items.map((item, i) => {
      const desc1 = resolveTextForLang(item.description || '', lang);
      const desc2 = resolveTextForLang(item.description || '', l2);
      const descBi = desc1 === desc2 ? desc1 : `${desc1} / ${desc2}`;
      const c1 = getCondText(item.condition, lang);
      const c2 = getCondText(item.condition, l2);
      const condBi = c1 === c2 ? c1 : `${c1} / ${c2}`;
      const note1 = resolveTextForLang(item.note || '—', lang);
      const note2 = resolveTextForLang(item.note || '—', l2);
      const noteBi = (note1 === '—' && note2 === '—') ? '—' : (note1 === note2 ? note1 : `${note1} / ${note2}`);
      return `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${descBi}</strong></td>
          <td>${item.quantity || '1'}</td>
          <td>${item.serial || '—'}</td>
          <td>${condBi}</td>
          <td>${noteBi}</td>
        </tr>
      `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="6" style="text-align:center;">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    const colItemBi = l2 === 'ru' ? 'დასახელება / Наименование' : 'დასახელება / Item Description';
    const colQtyBi = l2 === 'ru' ? 'რაოდ. / Кол.' : 'რაოდ. / Qty';
    const colSerialBi = l2 === 'ru' ? 'სერიული № / Серийный №' : 'სერიული № / Serial No.';
    const colCondBi = l2 === 'ru' ? 'მდგომარეობა / Состояние' : 'მდგომარეობა / Condition';
    const colNoteBi = l2 === 'ru' ? 'შენიშვნა / Примечание' : 'შენიშვნა / Remarks';

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${resolveTextForLang(data.property.address, l2) || '...'}</strong></div></div>
        </div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th style="width: 25px;">№</th>
            <th>${colItemBi}</th>
            <th style="width: 50px;">${colQtyBi}</th>
            <th>${colSerialBi}</th>
            <th style="width: 120px;">${colCondBi}</th>
            <th>${colNoteBi}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row" style="margin-top: 14px;">
        <div class="bi-col">
          <h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.heading}</h4>
          <p class="clause-p">${t1.n1}<br>${t1.n2}</p>
        </div>
        <div class="bi-col">
          <h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.heading}</h4>
          <p class="clause-p">${t2.n1}<br>${t2.n2}</p>
        </div>
      </div>
      ${this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  // Annex 3: Occupants List
  buildAnnex3HTML(data, lang, isBilingual = false, l2 = null) {
    const dict1 = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const isCommercial = data.meta && data.meta.docType === 'commercial_lease';
    const comm = data.commercial || {};

    if (isCommercial) {
      const gName = this.createPlaceholder(comm.guarantor_name || 'სანდრო კვარაცხელია', 'commercial.guarantor_name', 'თავდების სახელი', lang);
      const gId = this.createPlaceholder(comm.guarantor_id || '01015055443', 'commercial.guarantor_id', 'პ/ნ ან ს/კ', lang);
      const lessorName = comm.lessor_legal_form || comm.lessor_rep_name || data.landlord.name || '...';
      const lesseeName = comm.lessee_legal_form || comm.lessee_rep_name || (data.tenants && data.tenants[0]?.name) || '...';

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">დანართი №3</div>
          <h2 class="doc-title">სოლიდარული თავდებობის ხელშეკრულება</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div>
            <div>${data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : ''}</div>
          </div>
        </div>
        <div class="doc-parties-block">
          <p class="clause-p">წინამდებარე დანართით, <strong>${gName}</strong> (პ/ნ ან ს/კ: ${gId}), შემდგომში <strong>„თავდები“</strong>, უპირობოდ და სოლიდარულად იღებს ვალდებულებას მეიჯარის (<strong>${lessorName}</strong>) წინაშე, რომ სრულად აგებს პასუხს მოიჯარის (<strong>${lesseeName}</strong>) მიერ ძირითადი ხელშეკრულებით ნაკისრი ყველა ფულადი და სხვა ვალდებულების ჯეროვან და დროულ შესრულებაზე.</p>
        </div>
        <div class="doc-section">
          <h3 class="section-title">თავდებობის პირობები</h3>
          <p class="clause-p"><span class="clause-num">1.</span> თავდებობა წარმოადგენს სოლიდარულ პასუხისმგებლობას. მეიჯარე უფლებამოსილია მოიჯარის მიერ ქირის, პირგასამტეხლოს, კომუნალური დავალიანების ან მიყენებული ზიანის გადაუხდელობის შემთხვევაში, თანხის გადახდა პირდაპირ მოსთხოვოს თავდებს მოიჯარისთვის წინასწარი იძულებითი აღსრულების მოთხოვნის გარეშე.</p>
          <p class="clause-p"><span class="clause-num">2.</span> თავდებობა ძალაშია ძირითადი იჯარის ხელშეკრულების მოქმედების მთელი ვადის განმავლობაში და წყდება მოიჯარის მიერ ყველა ვალდებულების სრული დაფარვის მომენტიდან.</p>
          <p class="clause-p"><span class="clause-num">3.</span> თავდები ადასტურებს, რომ სრულად გაეცნო ძირითადი ხელშეკრულების ყველა პირობას და ეთანხმება მათ.</p>
        </div>
        <div class="doc-signatures-container" style="margin-top: 30px;">
          <div class="sig-box">
            <div class="sig-title">თავდები</div>
            <div class="sig-name"><strong>${comm.guarantor_name || '...'}</strong> (ID: ${comm.guarantor_id || '...'})</div>
            <div class="sig-space"><div class="sig-line"></div></div>
          </div>
          <div class="sig-box">
            <div class="sig-title">მეიჯარე</div>
            <div class="sig-name"><strong>${lessorName}</strong></div>
            <div class="sig-space">${data.landlord.signature ? `<img src="${data.landlord.signature}" class="sig-img" alt="Signature" />` : `<div class="sig-line"></div>`}</div>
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
        <tr><td>${i + 1}</td><td><strong>${resolveTextForLang(occ.name || '', lang)}</strong></td><td>${occ.id || '—'}</td><td>${resolveTextForLang(occ.rel || '—', lang)}</td></tr>
      `).join('');

      if (rows === '') {
        rows = `<tr><td colspan="4" style="text-align:center;">${t1.empty}</td></tr>`;
      }

      return `
        <div class="doc-header-block annex-header">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row">
            <div>${dict1['field.address']}: <strong>${resolveTextForLang(data.property.address, lang) || '...'}</strong></div>
          </div>
        </div>
        <p class="clause-p">${t1.preamble}</p>
        <table class="doc-table">
          <thead>
            <tr>
              <th style="width: 30px;">№</th>
              <th>${t1.colName}</th>
              <th>${t1.colId}</th>
              <th>${t1.colRel}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h4 style="font-size: 11.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">${t1.termsHeading}</h4>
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
      <tr><td>${i + 1}</td><td><strong>${nameBi}</strong></td><td>${occ.id || '—'}</td><td>${relBi}</td></tr>
    `;
    }).join('');

    if (rowsBi === '') {
      rowsBi = `<tr><td colspan="4" style="text-align:center;">${t1.empty} / ${t2.empty}</td></tr>`;
    }

    const colNameBi = `${t1.colName} / ${t2.colName}`;
    const colIdBi = `${t1.colId} / ${t2.colId}`;
    const colRelBi = `${t1.colRel} / ${t2.colRel}`;

    return `
      <div class="bilingual-header-grid annex-header">
        <div class="bi-col">
          <div class="annex-label">${t1.label}</div>
          <h2 class="doc-title">${t1.title}</h2>
          <div class="doc-meta-row"><div>${dict1['field.address']}: <strong>${data.property.address || '...'}</strong></div></div>
        </div>
        <div class="bi-col">
          <div class="annex-label">${t2.label}</div>
          <h2 class="doc-title">${t2.title}</h2>
          <div class="doc-meta-row"><div>${dict2['field.address']}: <strong>${data.property.address || '...'}</strong></div></div>
        </div>
      </div>
      <div class="bilingual-clause-row">
        <div class="bi-col"><p class="clause-p">${t1.preamble}</p></div>
        <div class="bi-col"><p class="clause-p">${t2.preamble}</p></div>
      </div>
      <table class="doc-table">
        <thead>
          <tr>
            <th style="width: 30px;">№</th>
            <th>${colNameBi}</th>
            <th>${colIdBi}</th>
            <th>${colRelBi}</th>
          </tr>
        </thead>
        <tbody>${rowsBi}</tbody>
      </table>
      <div class="bilingual-clause-row" style="margin-top: 14px;">
        <div class="bi-col">
          <h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t1.termsHeading}</h4>
          <p class="clause-p">${t1.t1}<br>${t1.t2}</p>
        </div>
        <div class="bi-col">
          <h4 style="font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">${t2.termsHeading}</h4>
          <p class="clause-p">${t2.t1}<br>${t2.t2}</p>
        </div>
      </div>
      ${this.buildBilingualSignaturesBlock(data, lang, l2)}
    `;
  }

  buildSignaturesBlockHTML(data, lang) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const landlordSig = data.landlord.signature
      ? `<img src="${data.landlord.signature}" class="sig-img" alt="Landlord Signature" />`
      : `<div class="sig-line"></div>`;

    const tenantsSigBlocks = data.tenants.map((t, idx) => {
      const sigContent = t.signature
        ? `<img src="${t.signature}" class="sig-img" alt="Tenant Signature" />`
        : `<div class="sig-line"></div>`;
      const label = data.tenants.length > 1 ? `${dict['sig.tenant_sign']} #${idx + 1}` : dict['sig.tenant_sign'];
      return `
        <div class="sig-box">
          <div class="sig-title">${label}</div>
          <div class="sig-name"><strong>${resolveTextForLang(t.name, lang) || '...'}</strong> (ID: ${t.id || '...'})</div>
          <div class="sig-space">${sigContent}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="doc-signatures-container">
        <div class="sig-box">
          <div class="sig-title">${dict['sig.landlord_sign']}</div>
          <div class="sig-name"><strong>${resolveTextForLang(data.landlord.name, lang) || '...'}</strong> (ID: ${data.landlord.id || '...'})</div>
          <div class="sig-space">${landlordSig}</div>
        </div>
        ${tenantsSigBlocks}
      </div>
    `;
  }

  buildBilingualSignaturesBlock(data, l1, l2) {
    const dict1 = UI_TRANSLATIONS[l1] || UI_TRANSLATIONS.ka;
    const dict2 = UI_TRANSLATIONS[l2] || (l2 === 'ru' ? UI_TRANSLATIONS.ru : UI_TRANSLATIONS.en);

    const landlordSig = data.landlord.signature
      ? `<img src="${data.landlord.signature}" class="sig-img" alt="Landlord Signature" />`
      : `<div class="sig-line"></div>`;

    const lName1 = resolveTextForLang(data.landlord.name, l1) || '...';
    const lName2 = resolveTextForLang(data.landlord.name, l2) || '...';
    const lNameBi = (l1 === l2 || lName1 === lName2) ? lName1 : `${lName1} / ${lName2}`;

    const tenantsSigBlocks = data.tenants.map((t, idx) => {
      const sigContent = t.signature
        ? `<img src="${t.signature}" class="sig-img" alt="Tenant Signature" />`
        : `<div class="sig-line"></div>`;
      const label1 = data.tenants.length > 1 ? `${dict1['sig.tenant_sign']} #${idx + 1}` : dict1['sig.tenant_sign'];
      const label2 = data.tenants.length > 1 ? `${dict2['sig.tenant_sign']} #${idx + 1}` : dict2['sig.tenant_sign'];
      const tName1 = resolveTextForLang(t.name, l1) || '...';
      const tName2 = resolveTextForLang(t.name, l2) || '...';
      const tNameBi = (l1 === l2 || tName1 === tName2) ? tName1 : `${tName1} / ${tName2}`;
      return `
        <div class="sig-box">
          <div class="sig-title">${label1} / ${label2}</div>
          <div class="sig-name"><strong>${tNameBi}</strong> (ID: ${t.id || '...'})</div>
          <div class="sig-space">${sigContent}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="doc-signatures-container" style="margin-top: 35px;">
        <div class="sig-box">
          <div class="sig-title">${dict1['sig.landlord_sign']} / ${dict2['sig.landlord_sign']}</div>
          <div class="sig-name"><strong>${lNameBi}</strong> (ID: ${data.landlord.id || '...'})</div>
          <div class="sig-space">${landlordSig}</div>
        </div>
        ${tenantsSigBlocks}
      </div>
    `;
  }

  bindHighlightClickHandlers() {
    const missingPills = document.querySelectorAll('.doc-missing');
    missingPills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        const path = e.currentTarget.getAttribute('data-focus-path');
        if (!path) return;
        const targetInput = document.querySelector(`[data-path="${path}"]`);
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
    });
  }
}
