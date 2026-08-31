/**
 * Form Controller & Dynamic UI Management
 */

import { UI_TRANSLATIONS, numberToWords } from './i18n.js';
import { StorageManager } from './storage.js';

export class FormController {
  constructor(appState, onChangeCallback) {
    this.state = appState;
    this.onChange = onChangeCallback;
    this.saveTimeout = null;
    this.initAccordions();
    this.initBindings();
    this.renderDynamicTenants();
    this.renderDynamicOccupants();
    this.renderDynamicInventory();
    this.renderDynamicDefects();
    this.calculateDatesAndDuration();
    this.updateGuaranteeVisibility();
    this.updateDocTypeVisibility();
    this.validateForm();
    this.updateFormProgress();
  }

  updateDocTypeVisibility() {
    const isCommercial = this.state.meta && this.state.meta.docType === 'commercial_lease';
    const resParties = document.getElementById('residential-parties-block');
    const comParties = document.getElementById('commercial-parties-block');
    if (resParties) resParties.classList.toggle('hidden', isCommercial);
    if (comParties) comParties.classList.toggle('hidden', !isCommercial);

    document.querySelectorAll('.commercial-only').forEach(el => {
      el.classList.toggle('hidden', !isCommercial);
    });
    document.querySelectorAll('.residential-only').forEach(el => {
      el.classList.toggle('hidden', isCommercial);
    });

    const docTypeSelect = document.getElementById('doctype-select');
    if (docTypeSelect && docTypeSelect.value !== this.state.meta.docType) {
      docTypeSelect.value = this.state.meta.docType || 'residential_lease';
    }

    const regHint = document.getElementById('hint-registration-clause');
    if (regHint) {
      regHint.textContent = isCommercial
        ? 'თუ გამორთავთ, პუნქტი 15.6 ამოიშლება ხელშეკრულებიდან'
        : 'თუ გამორთავთ, პუნქტი 12.6 ამოიშლება ხელშეკრულებიდან';
    }
  }

  initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', (e) => {
        const item = header.closest('.accordion-item') || header.parentElement;
        if (!item) return;
        item.classList.toggle('open');
        if (item.classList.contains('open') && window.innerWidth <= 768) {
          setTimeout(() => {
            header.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 120);
        }
      });
    });

    // Quick Nav Pills
    const allAccItems = document.querySelectorAll('.accordion-item');
    document.querySelectorAll('.quick-nav-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const targetIdx = parseInt(pill.getAttribute('data-target-acc'), 10);
        const targetItem = allAccItems[targetIdx];
        if (targetItem) {
          targetItem.classList.add('open');
          document.querySelectorAll('.quick-nav-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          targetItem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Toggle All Accordions
    const toggleAllBtn = document.getElementById('btn-toggle-all-accordions');
    const toggleAllLabel = document.getElementById('label-toggle-accordions');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const openItems = document.querySelectorAll('.accordion-item.open');
        const shouldCloseAll = openItems.length > 0;
        document.querySelectorAll('.accordion-item').forEach(item => {
          item.classList.toggle('open', !shouldCloseAll);
        });
        if (toggleAllLabel) {
          toggleAllLabel.textContent = shouldCloseAll ? 'ყველას გახსნა' : 'ყველას ჩაკეცვა';
        }
      });
    }

    // Open first accordion by default
    const firstAcc = document.querySelector('.accordion-item');
    if (firstAcc) {
      firstAcc.classList.add('open');
    }
  }

  initBindings() {
    // Inputs with data-path (e.g. data-path="property.address")
    document.querySelectorAll('[data-path]').forEach(input => {
      const path = input.getAttribute('data-path');
      this.setInputValue(input, this.getDeepValue(this.state, path));

      const handleUpdate = () => {
        let val = input.type === 'checkbox' ? input.checked : input.value;
        this.setDeepValue(this.state, path, val);

        if (path === 'meta.docType') {
          this.updateDocTypeVisibility();
        } else if (path === 'annexes.include_annex_3') {
          if (this.state.meta && this.state.meta.docType === 'commercial_lease') {
            if (!this.state.commercial) this.state.commercial = {};
            this.state.commercial.guarantor_enabled = Boolean(val);
            document.querySelectorAll('[data-path="commercial.guarantor_enabled"]').forEach(g => { g.checked = Boolean(val); });
          }
        } else if (path === 'commercial.guarantor_enabled') {
          if (!this.state.annexes) this.state.annexes = {};
          this.state.annexes.include_annex_3 = Boolean(val);
          document.querySelectorAll('[data-path="annexes.include_annex_3"]').forEach(a => { a.checked = Boolean(val); });
        } else if (path === 'rent.amount') {
          this.syncRentAmounts(val);
        } else if (path === 'rent.guarantee_type') {
          this.updateGuaranteeVisibility();
          this.syncRentAmounts(val);
        } else if (path === 'term.start_date' || path === 'term.end_date') {
          this.calculateDatesAndDuration();
          this.updateGuaranteeVisibility();
        }

        this.triggerChange();
      };

      input.addEventListener('input', handleUpdate);
      input.addEventListener('change', handleUpdate);
    });

    // Note: doctype-select is handled exclusively by app.js switchDocType()

    // Add Tenant button
    const addTenantBtn = document.getElementById('add-tenant-btn');
    if (addTenantBtn) {
      addTenantBtn.addEventListener('click', () => {
        this.state.tenants.push({ name: '', id: '', address: '', phone: '', email: '', signature: '' });
        this.renderDynamicTenants();
        this.triggerChange();
      });
    }

    // Add Occupant button
    const addOccupantBtn = document.getElementById('add-occupant-btn');
    if (addOccupantBtn) {
      addOccupantBtn.addEventListener('click', () => {
        this.state.occupants.push({ name: '', id: '', rel: '' });
        this.renderDynamicOccupants();
        this.triggerChange();
      });
    }

    // Add Inventory item button
    const addInvBtn = document.getElementById('add-inventory-btn');
    if (addInvBtn) {
      addInvBtn.addEventListener('click', () => {
        this.state.inventory.push({ description: '', quantity: '1', serial: '', condition: 'normal', note: '' });
        this.renderDynamicInventory();
        this.triggerChange();
      });
    }

    // Add Defect button
    const addDefectBtn = document.getElementById('add-defect-btn');
    if (addDefectBtn) {
      addDefectBtn.addEventListener('click', () => {
        this.state.handover.defects.push({ description: '' });
        this.renderDynamicDefects();
        this.triggerChange();
      });
    }
  }

  syncRentAmounts(rentAmount) {
    const rentNum = parseFloat(rentAmount) || 0;
    if (!this.state.rent.first_month_rent || this.state.rent.first_month_rent === '0') {
      this.state.rent.first_month_rent = rentAmount;
      const firstMonthInput = document.querySelector('[data-path="rent.first_month_rent"]');
      if (firstMonthInput) firstMonthInput.value = rentAmount;
    }
    if (!this.state.rent.deposit_amount || this.state.rent.deposit_amount === '0') {
      this.state.rent.deposit_amount = rentAmount;
      const depositInput = document.querySelector('[data-path="rent.deposit_amount"]');
      if (depositInput) depositInput.value = rentAmount;
    }
  }

  calculateDatesAndDuration() {
    const startStr = this.state.term.start_date;
    const endStr = this.state.term.end_date;
    const noticeEl = document.getElementById('long-term-notice');

    if (startStr && endStr) {
      const start = new Date(startStr);
      const end = new Date(endStr);

      if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
        let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
        if (end.getDate() < start.getDate()) {
          months -= 1;
        }
        if (months <= 0) months = 1;
        this.state.term.duration_months = String(months);
        const durationInput = document.querySelector('[data-path="term.duration_months"]');
        if (durationInput) durationInput.value = months;

        if (noticeEl) {
          if (months > 12) {
            noticeEl.style.display = 'flex';
          } else {
            noticeEl.style.display = 'none';
          }
        }
      }
    }
  }

  renderDynamicTenants() {
    const container = document.getElementById('tenants-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    this.state.tenants.forEach((tenant, idx) => {
      const tenantCard = document.createElement('div');
      tenantCard.className = 'dynamic-card';
      tenantCard.innerHTML = `
        <div class="dynamic-card-header">
          <h4>${dict['field.tenant_info']} #${idx + 1}</h4>
          ${idx > 0 ? `<button type="button" class="btn-remove" data-tenant-idx="${idx}">✕ ${dict['field.remove_tenant']}</button>` : ''}
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="required">${dict['field.full_name']}</label>
            <input type="text" value="${tenant.name || ''}" placeholder="მაგ. გიორგი ბერიძე" data-t-field="name" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label class="required">${dict['field.personal_id']}</label>
            <input type="text" value="${tenant.id || ''}" placeholder="${dict['field.id_placeholder'] || '11-ნიშნა პ/ნ ან პასპორტის №'}" data-t-field="id" data-idx="${idx}" />
          </div>
          <div class="form-group full-width">
            <label class="required">${dict['field.legal_address']}</label>
            <input type="text" value="${tenant.address || ''}" placeholder="რეგისტრაციის მისამართი" data-t-field="address" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label>${dict['field.phone']}</label>
            <input type="tel" value="${tenant.phone || ''}" placeholder="+995 599 00 00 00" data-t-field="phone" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label>${dict['field.email']}</label>
            <input type="email" value="${tenant.email || ''}" placeholder="tenant@example.com" data-t-field="email" data-idx="${idx}" />
          </div>
        </div>
      `;

      // bind inputs
      tenantCard.querySelectorAll('[data-t-field]').forEach(inp => {
        inp.addEventListener('input', (e) => {
          const field = inp.getAttribute('data-t-field');
          this.state.tenants[idx][field] = inp.value;
          this.triggerChange();
        });
      });

      // bind remove
      const removeBtn = tenantCard.querySelector('.btn-remove');
      if (removeBtn) {
        removeBtn.addEventListener('click', () => {
          this.state.tenants.splice(idx, 1);
          this.renderDynamicTenants();
          this.triggerChange();
        });
      }

      container.appendChild(tenantCard);
    });

    const solidaryNotice = document.getElementById('solidary-notice');
    if (solidaryNotice) {
      solidaryNotice.style.display = this.state.tenants.length > 1 ? 'flex' : 'none';
    }
  }

  renderDynamicOccupants() {
    const container = document.getElementById('occupants-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    this.state.occupants.forEach((occ, idx) => {
      const row = document.createElement('div')
      row.className = 'dynamic-row';
      row.innerHTML = `
        <input type="text" placeholder="${dict['field.occupant_name']}" value="${occ.name || ''}" data-occ-field="name" />
        <input type="text" placeholder="${dict['field.occupant_id']}" value="${occ.id || ''}" data-occ-field="id" />
        <input type="text" placeholder="${dict['field.occupant_rel']}" value="${occ.rel || ''}" data-occ-field="rel" />
        <button type="button" class="btn-icon btn-remove" title="${dict['field.remove_tenant']}">✕</button>
      `;

      row.querySelectorAll('[data-occ-field]').forEach(inp => {
        inp.addEventListener('input', () => {
          const f = inp.getAttribute('data-occ-field');
          this.state.occupants[idx][f] = inp.value;
          this.triggerChange();
        });
      });

      row.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.occupants.splice(idx, 1);
        this.renderDynamicOccupants();
        this.triggerChange();
      });

      container.appendChild(row);
    });
  }

  renderDynamicInventory() {
    const tbody = document.getElementById('inventory-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    this.state.inventory.forEach((item, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="${dict['annex2.col_item'] || 'ნივთი'}"><input type="text" value="${item.description || ''}" data-inv-field="description" placeholder="ნივთის სახელი" /></td>
        <td data-label="${dict['annex2.col_qty'] || 'რაოდ.'}"><input type="number" inputmode="numeric" value="${item.quantity || '1'}" style="width: 60px; text-align: center;" data-inv-field="quantity" /></td>
        <td data-label="${dict['annex2.col_serial'] || 'სერია'}"><input type="text" value="${item.serial || ''}" placeholder="მოდელი/სერია" data-inv-field="serial" /></td>
        <td data-label="${dict['annex2.col_condition'] || 'მდგომარეობა'}">
          <select data-inv-field="condition">
            <option value="good" ${item.condition === 'good' ? 'selected' : ''}>${dict['annex2.cond_good']}</option>
            <option value="normal" ${item.condition === 'normal' ? 'selected' : ''}>${dict['annex2.cond_normal']}</option>
            <option value="used" ${item.condition === 'used' ? 'selected' : ''}>${dict['annex2.cond_used']}</option>
          </select>
        </td>
        <td data-label="${dict['annex2.col_note'] || 'შენიშვნა'}"><input type="text" value="${item.note || ''}" placeholder="შენიშვნა" data-inv-field="note" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${dict['field.remove_tenant']}">✕</button></td>
      `;

      tr.querySelectorAll('[data-inv-field]').forEach(ctrl => {
        ctrl.addEventListener('input', () => {
          const f = ctrl.getAttribute('data-inv-field');
          this.state.inventory[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.inventory.splice(idx, 1);
        this.renderDynamicInventory();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  renderDynamicDefects() {
    const container = document.getElementById('defects-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    this.state.handover.defects.forEach((defect, idx) => {
      const row = document.createElement('div');
      row.className = 'dynamic-row';
      row.innerHTML = `
        <input type="text" placeholder="${dict['annex1.defect_placeholder']}" value="${defect.description || ''}" data-def-idx="${idx}" />
        <button type="button" class="btn-icon btn-remove">✕</button>
      `;

      row.querySelector('input').addEventListener('input', (e) => {
        this.state.handover.defects[idx].description = e.target.value;
        this.triggerChange();
      });

      row.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.handover.defects.splice(idx, 1);
        this.renderDynamicDefects();
        this.triggerChange();
      });

      container.appendChild(row);
    });
  }

  updateGuaranteeVisibility() {
    const type = this.state.rent.guarantee_type || 'first_last';
    const firstFld = document.getElementById('first-month-field');
    const lastFld = document.getElementById('last-month-field');
    const depFld = document.getElementById('deposit-field');

    if (firstFld) firstFld.style.display = 'block';
    if (lastFld) lastFld.style.display = (type === 'first_last' || type === 'first_last_deposit') ? 'block' : 'none';
    if (depFld) depFld.style.display = (type === 'deposit' || type === 'first_last_deposit') ? 'block' : 'none';
  }

  getDeepValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined) ? acc[part] : '', obj);
  }

  setDeepValue(obj, path, value) {
    const parts = path.split('.');
    let curr = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!curr[parts[i]]) curr[parts[i]] = {};
      curr = curr[parts[i]];
    }
    curr[parts[parts.length - 1]] = value;
  }

  setInputValue(input, val) {
    if (input.type === 'checkbox') {
      input.checked = Boolean(val);
    } else {
      input.value = val !== undefined ? val : '';
    }
  }

  updateAllFieldsFromState() {
    document.querySelectorAll('[data-path]').forEach(input => {
      const path = input.getAttribute('data-path');
      this.setInputValue(input, this.getDeepValue(this.state, path));
    });
    this.renderDynamicTenants();
    this.renderDynamicOccupants();
    this.renderDynamicInventory();
    this.renderDynamicDefects();
    this.calculateDatesAndDuration();
    this.updateGuaranteeVisibility();
    this.updateDocTypeVisibility();
    this.validateForm();
    this.updateFormProgress();
  }

  validateForm() {
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    const setFieldError = (input, isError, errorMsg = '') => {
      if (!input) return;
      const group = input.closest('.form-group');
      if (!group) return;
      let errSpan = group.querySelector('.validation-error-msg');
      if (isError) {
        group.classList.add('has-error');
        if (!errSpan) {
          errSpan = document.createElement('div');
          errSpan.className = 'validation-error-msg';
          group.appendChild(errSpan);
        }
        errSpan.textContent = errorMsg;
      } else {
        group.classList.remove('has-error');
        if (errSpan) errSpan.remove();
      }
    };

    const isIdValid = (raw) => {
      if (!raw) return true;
      const val = raw.trim();
      if (val.length < 4 || val.length > 30) return false;
      return /^[\p{L}\p{N}\s\-–—/]{4,30}$/u.test(val);
    };

    // 1. Landlord ID
    const landlordIdInput = document.querySelector('[data-path="landlord.id"]');
    if (landlordIdInput) {
      const val = (this.state.landlord.id || '').trim();
      if (val && !isIdValid(val)) {
        setFieldError(landlordIdInput, true, dict['validation.id_invalid'] || dict['validation.id_11_digits']);
      } else {
        setFieldError(landlordIdInput, false);
      }
    }

    // 2. Landlord Phone
    const landlordPhoneInput = document.querySelector('[data-path="landlord.phone"]');
    if (landlordPhoneInput) {
      const val = (this.state.landlord.phone || '').trim();
      if (val && !/^\+?[0-9\s\-()]{7,20}$/.test(val)) {
        setFieldError(landlordPhoneInput, true, dict['validation.phone_invalid']);
      } else {
        setFieldError(landlordPhoneInput, false);
      }
    }

    // 3. Landlord Email
    const landlordEmailInput = document.querySelector('[data-path="landlord.email"]');
    if (landlordEmailInput) {
      const val = (this.state.landlord.email || '').trim();
      if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setFieldError(landlordEmailInput, true, dict['validation.email_invalid']);
      } else {
        setFieldError(landlordEmailInput, false);
      }
    }

    // 4. Dates
    const startDateInput = document.querySelector('[data-path="term.start_date"]');
    const endDateInput = document.querySelector('[data-path="term.end_date"]');
    if (startDateInput && endDateInput && this.state.term.start_date && this.state.term.end_date) {
      const start = new Date(this.state.term.start_date);
      const end = new Date(this.state.term.end_date);
      if (end <= start) {
        setFieldError(endDateInput, true, dict['validation.dates_invalid']);
      } else {
        setFieldError(endDateInput, false);
      }
    }

    // 5. Tenant IDs, Phones and Emails
    const container = document.getElementById('tenants-container');
    if (container) {
      this.state.tenants.forEach((t, idx) => {
        const idInp = container.querySelector(`[data-t-field="id"][data-idx="${idx}"]`);
        if (idInp) {
          const val = (t.id || '').trim();
          if (val && !isIdValid(val)) {
            setFieldError(idInp, true, dict['validation.id_invalid'] || dict['validation.id_11_digits']);
          } else {
            setFieldError(idInp, false);
          }
        }
        const phoneInp = container.querySelector(`[data-t-field="phone"][data-idx="${idx}"]`);
        if (phoneInp) {
          const val = (t.phone || '').trim();
          if (val && !/^\+?[0-9\s\-()]{7,20}$/.test(val)) {
            setFieldError(phoneInp, true, dict['validation.phone_invalid']);
          } else {
            setFieldError(phoneInp, false);
          }
        }
        const emailInp = container.querySelector(`[data-t-field="email"][data-idx="${idx}"]`);
        if (emailInp) {
          const val = (t.email || '').trim();
          if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            setFieldError(emailInp, true, dict['validation.email_invalid']);
          } else {
            setFieldError(emailInp, false);
          }
        }
      });
    }

    // 6. Commercial Lessor Validation
    const comLessorId = document.querySelector('[data-path="commercial.lessor_id"]');
    if (comLessorId) {
      const val = (this.state.commercial?.lessor_id || '').trim();
      setFieldError(comLessorId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
    }
    const comLessorPhone = document.querySelector('[data-path="commercial.lessor_phone"]');
    if (comLessorPhone) {
      const val = (this.state.commercial?.lessor_phone || '').trim();
      setFieldError(comLessorPhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
    }
    const comLessorEmail = document.querySelector('[data-path="commercial.lessor_email"]');
    if (comLessorEmail) {
      const val = (this.state.commercial?.lessor_email || '').trim();
      setFieldError(comLessorEmail, val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), dict['validation.email_invalid']);
    }

    // 7. Commercial Lessee Validation
    const comLesseeId = document.querySelector('[data-path="commercial.lessee_id"]');
    if (comLesseeId) {
      const val = (this.state.commercial?.lessee_id || '').trim();
      setFieldError(comLesseeId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
    }
    const comLesseePhone = document.querySelector('[data-path="commercial.lessee_phone"]');
    if (comLesseePhone) {
      const val = (this.state.commercial?.lessee_phone || '').trim();
      setFieldError(comLesseePhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
    }
    const comLesseeEmail = document.querySelector('[data-path="commercial.lessee_email"]');
    if (comLesseeEmail) {
      const val = (this.state.commercial?.lessee_email || '').trim();
      setFieldError(comLesseeEmail, val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), dict['validation.email_invalid']);
    }

    // 8. Commercial Guarantor Validation
    if (this.state.commercial?.guarantor_enabled) {
      const gId = document.querySelector('[data-path="commercial.guarantor_id"]');
      if (gId) {
        const val = (this.state.commercial?.guarantor_id || '').trim();
        setFieldError(gId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
      }
      const gPhone = document.querySelector('[data-path="commercial.guarantor_phone"]');
      if (gPhone) {
        const val = (this.state.commercial?.guarantor_phone || '').trim();
        setFieldError(gPhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
      }
    }
  }

  updateFormProgress() {
    const isCommercial = this.state.meta && this.state.meta.docType === 'commercial_lease';
    const comm = this.state.commercial || {};

    let requiredChecks = [];
    if (isCommercial) {
      requiredChecks = [
        Boolean((this.state.meta.city || '').trim()),
        Boolean((this.state.meta.agreement_date || '').trim()),
        Boolean((comm.lessor_legal_form || '').trim()),
        Boolean((comm.lessor_id || '').trim()),
        Boolean((comm.lessor_address || '').trim()),
        Boolean((comm.lessee_legal_form || '').trim()),
        Boolean((comm.lessee_id || '').trim()),
        Boolean((comm.lessee_address || '').trim()),
        Boolean((this.state.property.address || '').trim()),
        Boolean((this.state.property.cadastral_code || '').trim()),
        Boolean((this.state.property.area || '').trim()),
        Boolean((comm.business_purpose || '').trim()),
        Boolean((this.state.rent.amount || '').trim()),
        Boolean((this.state.rent.payment_day || '').trim()),
        Boolean((this.state.term.start_date || '').trim()),
        Boolean((this.state.term.end_date || '').trim())
      ];
    } else {
      requiredChecks = [
        Boolean((this.state.meta.city || '').trim()),
        Boolean((this.state.meta.agreement_date || '').trim()),
        Boolean((this.state.landlord.name || '').trim()),
        Boolean((this.state.landlord.id || '').trim()),
        Boolean((this.state.landlord.address || '').trim()),
        Boolean(this.state.tenants && this.state.tenants[0] && (this.state.tenants[0].name || '').trim()),
        Boolean(this.state.tenants && this.state.tenants[0] && (this.state.tenants[0].id || '').trim()),
        Boolean(this.state.tenants && this.state.tenants[0] && (this.state.tenants[0].address || '').trim()),
        Boolean((this.state.property.address || '').trim()),
        Boolean((this.state.property.cadastral_code || '').trim()),
        Boolean((this.state.property.area || '').trim()),
        Boolean((this.state.property.rooms || '').trim()),
        Boolean((this.state.rent.amount || '').trim()),
        Boolean((this.state.rent.payment_day || '').trim()),
        Boolean((this.state.term.start_date || '').trim()),
        Boolean((this.state.term.end_date || '').trim())
      ];
    }

    const filled = requiredChecks.filter(Boolean).length;
    const percent = Math.round((filled / requiredChecks.length) * 100);

    const badge = document.getElementById('progress-percent-badge');
    const fill = document.getElementById('form-progress-fill');

    if (badge) {
      badge.textContent = `${percent}%`;
      badge.classList.toggle('complete', percent === 100);
    }
    if (fill) {
      fill.style.width = `${percent}%`;
    }
  }

  triggerChange() {
    this.validateForm();
    this.updateFormProgress();

    if (this.saveTimeout) clearTimeout(this.saveTimeout);
    this.saveTimeout = setTimeout(() => {
      StorageManager.saveData(this.state);
    }, 400);

    if (this.onChange) {
      this.onChange(this.state);
    }
  }
}
