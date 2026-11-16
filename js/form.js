/**
 * Form Controller & Dynamic UI Management
 */

import { UI_TRANSLATIONS, numberToWords } from './i18n.js';
import { StorageManager } from './storage.js';
import { escapeHTML } from './security.js';

export function isValidGeorgianIBAN(iban) {
  if (!iban) return true;
  const clean = String(iban).replace(/\s+/g, '').toUpperCase();
  if (!/^GE\d{2}[A-Z0-9]{2}\d{16}$/.test(clean)) return false;
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  const converted = rearranged.replace(/[A-Z]/g, ch => ch.charCodeAt(0) - 55);
  try {
    return BigInt(converted) % 97n === 1n;
  } catch (e) {
    return false;
  }
}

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
    this.renderDynamicEquipment();
    this.renderDynamicInstallments();
    this.calculateDatesAndDuration();
    this.updateGuaranteeVisibility();
    this.updateDocTypeVisibility();
    this.validateForm();
    this.updateFormProgress();
  }

  updateDocTypeVisibility() {
    const docType = this.state.meta ? this.state.meta.docType : 'residential_lease';
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const isRealEstate = docType === 'real_estate_sale';
    const isResidential = docType === 'residential_lease';
    const isLease = isResidential || isCommercial;
    const isLeaseOrRE = isLease || isRealEstate;

    // Parties Blocks (Section 1)
    const resParties = document.getElementById('residential-parties-block');
    const comParties = document.getElementById('commercial-parties-block');
    const vehParties = document.getElementById('vehicle-parties-block');
    const empParties = document.getElementById('employment-parties-block');
    const reParties = document.getElementById('real-estate-parties-block');
    if (resParties) resParties.classList.toggle('hidden', !isResidential);
    if (comParties) comParties.classList.toggle('hidden', !isCommercial);
    if (vehParties) vehParties.classList.toggle('hidden', !isVehicle);
    if (empParties) empParties.classList.toggle('hidden', !isEmployment);
    if (reParties) reParties.classList.toggle('hidden', !isRealEstate);

    // Section 2 Blocks (Property / Vehicle Specs / Employment Position / Real Estate Specs)
    const propBlock = document.getElementById('property-specs-block');
    const vehSpecsBlock = document.getElementById('vehicle-specs-block');
    const empPosBlock = document.getElementById('employment-position-block');
    const reSpecsBlock = document.getElementById('real-estate-specs-block');
    if (propBlock) propBlock.classList.toggle('hidden', !isLease);
    if (vehSpecsBlock) vehSpecsBlock.classList.toggle('hidden', !isVehicle);
    if (empPosBlock) empPosBlock.classList.toggle('hidden', !isEmployment);
    if (reSpecsBlock) reSpecsBlock.classList.toggle('hidden', !isRealEstate);

    // Section 3 Blocks (Rent / Vehicle Price / Employment Salary / Real Estate Price)
    const leaseRentBlock = document.getElementById('lease-rent-block');
    const vehPricingBlock = document.getElementById('vehicle-pricing-block');
    const empSalaryBlock = document.getElementById('employment-salary-block');
    const rePricingBlock = document.getElementById('real-estate-pricing-block');
    if (leaseRentBlock) leaseRentBlock.classList.toggle('hidden', !isLease);
    if (vehPricingBlock) vehPricingBlock.classList.toggle('hidden', !isVehicle);
    if (empSalaryBlock) empSalaryBlock.classList.toggle('hidden', !isEmployment);
    if (rePricingBlock) rePricingBlock.classList.toggle('hidden', !isRealEstate);

    // Section 4 Blocks (Term / Vehicle Inspection / Employment Term / Real Estate Terms)
    const leaseTermBlock = document.getElementById('lease-term-block');
    const vehCondBlock = document.getElementById('vehicle-condition-block');
    const empTermBlock = document.getElementById('employment-term-block');
    const reTermsBlock = document.getElementById('real-estate-terms-block');
    if (leaseTermBlock) leaseTermBlock.classList.toggle('hidden', !isLease);
    if (vehCondBlock) vehCondBlock.classList.toggle('hidden', !isVehicle);
    if (empTermBlock) empTermBlock.classList.toggle('hidden', !isEmployment);
    if (reTermsBlock) reTermsBlock.classList.toggle('hidden', !isRealEstate);

    // Section 5 (Occupants - Residential Only)
    const sec5Occupants = document.getElementById('section-5-occupants') || document.querySelector('.accordion-item.residential-only');
    if (sec5Occupants) sec5Occupants.classList.toggle('hidden', !isResidential);

    // Section 6 Blocks (Rules / Employment Schedule)
    const leaseRulesBlock = document.getElementById('lease-rules-block');
    const empCondBlock = document.getElementById('employment-conditions-block');
    if (leaseRulesBlock) leaseRulesBlock.classList.toggle('hidden', !isLease);
    if (empCondBlock) empCondBlock.classList.toggle('hidden', !isEmployment);

    // Section 7 (Utilities - Lease Only)
    const sec7Utilities = document.getElementById('section-7-utilities');
    if (sec7Utilities) sec7Utilities.classList.toggle('hidden', !isLease);

    // Annex Detail Accordions
    const leaseAnn1 = document.getElementById('lease-annex1-accordion');
    const leaseAnn2 = document.getElementById('lease-annex2-accordion');
    const resAnn3 = document.getElementById('residential-annex3-accordion');
    const comAnn3 = document.getElementById('commercial-annex3-accordion');
    if (leaseAnn1) leaseAnn1.classList.toggle('hidden', !isLeaseOrRE);
    if (leaseAnn2) leaseAnn2.classList.toggle('hidden', !isLeaseOrRE);
    if (resAnn3) resAnn3.classList.toggle('hidden', !isResidential);
    if (comAnn3) comAnn3.classList.toggle('hidden', !isCommercial);

    // Generic class togglers
    document.querySelectorAll('.commercial-only').forEach(el => el.classList.toggle('hidden', !isCommercial));
    document.querySelectorAll('.residential-only').forEach(el => el.classList.toggle('hidden', !isResidential));
    document.querySelectorAll('.vehicle-only').forEach(el => el.classList.toggle('hidden', !isVehicle));
    document.querySelectorAll('.employment-only').forEach(el => el.classList.toggle('hidden', !isEmployment));
    document.querySelectorAll('.real-estate-only').forEach(el => el.classList.toggle('hidden', !isRealEstate));

    if (isEmployment) {
      const termType = this.state.employment?.term_type || 'indefinite';
      const fixedBlock = document.getElementById('employment-fixed-term-block');
      if (fixedBlock) fixedBlock.classList.toggle('hidden', termType !== 'fixed_term');

      const isProbation = Boolean(this.state.employment?.probation_enabled !== false);
      const probBlock = document.getElementById('employment-probation-months-block');
      if (probBlock) probBlock.style.display = isProbation ? 'block' : 'none';

      const isBonus = Boolean(this.state.employment?.bonus_enabled);
      const bonusBlock = document.getElementById('employment-bonus-block');
      if (bonusBlock) bonusBlock.style.display = isBonus ? 'block' : 'none';

      this.renderEmploymentEquipment();
    }

    if (isVehicle) {
      const pModel = this.state.vehicle?.payment_model || 'full';
      const isAdv = pModel === 'advance_remainder';
      const isInst = pModel === 'installment';

      const advGrp = document.getElementById('vehicle-advance-group');
      const remGrp = document.getElementById('vehicle-remainder-group');
      const remDateGrp = document.getElementById('vehicle-remainder-date-group');
      const refDaysGrp = document.getElementById('vehicle-refund-days-group');
      const graceGrp = document.getElementById('vehicle-grace-group');

      if (advGrp) advGrp.style.display = isAdv ? 'block' : 'none';
      if (remGrp) remGrp.style.display = isAdv ? 'block' : 'none';
      if (remDateGrp) remDateGrp.style.display = isAdv ? 'block' : 'none';
      if (refDaysGrp) refDaysGrp.style.display = isAdv ? 'block' : 'none';
      if (graceGrp) graceGrp.style.display = isInst ? 'block' : 'none';

      const wModel = this.state.vehicle?.warranty_model || 'as_is';
      const isLimited = wModel === 'limited';
      const wDays = document.getElementById('vehicle-warranty-days-group');
      const wKm = document.getElementById('vehicle-warranty-km-group');
      const wUnits = document.getElementById('vehicle-warranty-units-group');
      if (wDays) wDays.style.display = isLimited ? 'block' : 'none';
      if (wKm) wKm.style.display = isLimited ? 'block' : 'none';
      if (wUnits) wUnits.style.display = isLimited ? 'block' : 'none';

      const isPoa = Boolean(this.state.vehicle?.poa_enabled);
      const poaName = document.getElementById('vehicle-poa-name-group');
      const poaId = document.getElementById('vehicle-poa-id-group');
      const poaDate = document.getElementById('vehicle-poa-date-group');
      if (poaName) poaName.style.display = isPoa ? 'block' : 'none';
      if (poaId) poaId.style.display = isPoa ? 'block' : 'none';
      if (poaDate) poaDate.style.display = isPoa ? 'block' : 'none';

      const isGuar = Boolean(this.state.vehicle?.guarantor_enabled);
      const gName = document.getElementById('vehicle-guarantor-name-group');
      const gId = document.getElementById('vehicle-guarantor-id-group');
      const gPhone = document.getElementById('vehicle-guarantor-phone-group');
      const gAddr = document.getElementById('vehicle-guarantor-addr-group');
      if (gName) gName.style.display = isGuar ? 'block' : 'none';
      if (gId) gId.style.display = isGuar ? 'block' : 'none';
      if (gPhone) gPhone.style.display = isGuar ? 'block' : 'none';
      if (gAddr) gAddr.style.display = isGuar ? 'block' : 'none';
    }

    if (isRealEstate) {
      this.updateRealEstateVisibility();
    }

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

  updateRealEstateVisibility() {
    const re = this.state.real_estate || {};

    // Co-sellers
    const coSellersGrp = document.getElementById('re-co-sellers-group');
    if (coSellersGrp) coSellersGrp.style.display = (re.has_co_sellers || re.multiple_sellers) ? 'block' : 'none';

    // Co-buyers
    const coBuyersGrp = document.getElementById('re-co-buyers-group');
    if (coBuyersGrp) coBuyersGrp.style.display = (re.multiple_buyers || re.has_co_buyers) ? 'block' : 'none';

    // Parking & Storage
    const parkGrp = document.getElementById('re-parking-details-group');
    if (parkGrp) parkGrp.style.display = (re.has_parking || re.parking_included) ? 'block' : 'none';
    const storeGrp = document.getElementById('re-storage-details-group');
    if (storeGrp) storeGrp.style.display = (re.has_storage || re.storage_included) ? 'block' : 'none';

    // Construction
    const isConstruction = Boolean(re.is_under_construction || re.under_construction || re.property_type === 'მშენებარე' || re.property_type === 'under_construction');
    const constDateGrp = document.getElementById('re-construction-date-group');
    const constPermitGrp = document.getElementById('re-construction-permit-group');
    if (constDateGrp) constDateGrp.style.display = isConstruction ? 'block' : 'none';
    if (constPermitGrp) constPermitGrp.style.display = isConstruction ? 'block' : 'none';

    // Existing mortgage & Tenants
    const mortGrp = document.getElementById('re-existing-mortgage-group');
    if (mortGrp) mortGrp.style.display = re.has_existing_mortgage ? 'block' : 'none';
    const tenGrp = document.getElementById('re-tenants-vacate-group');
    if (tenGrp) tenGrp.style.display = (re.is_occupied_by_tenants || re.occupied_by_tenants) ? 'block' : 'none';

    // Payment model
    const pModel = re.payment_model || re.payment_plan || 'full';
    const isAdv = pModel === 'advance_earnest' || pModel === 'advance' || pModel === 'advance_remainder';
    const isMort = pModel === 'mortgage' || pModel === 'bank_mortgage';
    const isInst = pModel === 'installments';

    const advGrp = document.getElementById('re-advance-group');
    const earnGrp = document.getElementById('re-earnest-group');
    const advDateGrp = document.getElementById('re-advance-date-group');
    const remGrp = document.getElementById('re-remainder-group');
    const remDateGrp = document.getElementById('re-remainder-date-group');
    if (advGrp) advGrp.style.display = isAdv ? 'block' : 'none';
    if (earnGrp) earnGrp.style.display = isAdv ? 'block' : 'none';
    if (advDateGrp) advDateGrp.style.display = isAdv ? 'block' : 'none';
    if (remGrp) remGrp.style.display = isAdv ? 'block' : 'none';
    if (remDateGrp) remDateGrp.style.display = isAdv ? 'block' : 'none';

    const mortBlock = document.getElementById('re-mortgage-group');
    if (mortBlock) mortBlock.style.display = isMort ? 'block' : 'none';

    const vehAnn3 = document.getElementById('vehicle-annex3-accordion');
    if (vehAnn3 && (this.state.meta?.docType === 'real_estate_sale')) {
      vehAnn3.classList.toggle('hidden', !isInst);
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

        // Synchronize duplicate inputs bound to the same data-path
        document.querySelectorAll(`[data-path="${path}"]`).forEach(other => {
          if (other !== input) {
            this.setInputValue(other, val);
          }
        });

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
          this.syncRentAmounts(this.state.rent.amount);
        } else if (path === 'term.start_date' || path === 'term.end_date') {
          this.calculateDatesAndDuration();
          this.updateGuaranteeVisibility();
        } else if (path.startsWith('real_estate.')) {
          this.updateRealEstateVisibility();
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

    // Add Equipment item button (Vehicle Annex 2)
    
    const addEmpEquipBtn = document.getElementById('btn-add-employment-equipment');
    if (addEmpEquipBtn) {
      addEmpEquipBtn.addEventListener('click', () => {
        if (!this.state.equipment_list) this.state.equipment_list = [];
        this.state.equipment_list.push({ name: '', serial_no: '', condition: 'ახალი / იდეალური', note: '' });
        this.renderEmploymentEquipment();
        this.triggerChange();
      });
    }

    const empTermTypeSelect = document.getElementById('employment-term-type-select');
    if (empTermTypeSelect) {
      empTermTypeSelect.addEventListener('change', (e) => {
        const fixedBlock = document.getElementById('employment-fixed-term-block');
        if (fixedBlock) fixedBlock.classList.toggle('hidden', e.target.value !== 'fixed_term');
      });
    }

    const empProbToggle = document.getElementById('employment-probation-toggle');
    if (empProbToggle) {
      empProbToggle.addEventListener('change', (e) => {
        const probBlock = document.getElementById('employment-probation-months-block');
        if (probBlock) probBlock.style.display = e.target.checked ? 'block' : 'none';
      });
    }

    const empBonusToggle = document.getElementById('employment-bonus-toggle');
    if (empBonusToggle) {
      empBonusToggle.addEventListener('change', (e) => {
        const bonusBlock = document.getElementById('employment-bonus-block');
        if (bonusBlock) bonusBlock.style.display = e.target.checked ? 'block' : 'none';
      });
    }

    const addEquipBtn = document.getElementById('add-equipment-btn');
    if (addEquipBtn) {
      addEquipBtn.addEventListener('click', () => {
        if (!this.state.equipment_list) this.state.equipment_list = [];
        this.state.equipment_list.push({ item: '', quantity: '1', status: 'ადგილზეა / გამართული', note: '' });
        this.renderDynamicEquipment();
        this.triggerChange();
      });
    }

    // Add Installment payment button (Vehicle Annex 3)
    const addInstBtn = document.getElementById('add-installment-btn');
    if (addInstBtn) {
      addInstBtn.addEventListener('click', () => {
        if (!this.state.installments) this.state.installments = [];
        const nextNum = this.state.installments.length + 1;
        this.state.installments.push({ num: String(nextNum), date: '', total: '', principal: '', interest: '0', remaining: '' });
        this.renderDynamicInstallments();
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
    const startStr = this.state.term?.start_date;
    const endStr = this.state.term?.end_date;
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
        if (!this.state.term) this.state.term = {};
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
    const removeLabel = dict['field.remove_tenant'] || 'Remove';
    const tenants = this.state.tenants || [];

    tenants.forEach((tenant, idx) => {
      const tenantCard = document.createElement('div');
      tenantCard.className = 'dynamic-card';
      tenantCard.innerHTML = `
        <div class="dynamic-card-header">
          <h4>${dict['field.tenant_info']} #${idx + 1}</h4>
          ${idx > 0 ? `<button type="button" class="btn-remove" data-tenant-idx="${idx}" aria-label="${removeLabel}">✕ ${removeLabel}</button>` : ''}
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="required">${dict['field.full_name']}</label>
            <input type="text" value="${escapeHTML(tenant.name || '')}" placeholder="მაგ. გიორგი ბერიძე" data-t-field="name" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label class="required">${dict['field.personal_id']}</label>
            <input type="text" value="${escapeHTML(tenant.id || '')}" placeholder="${dict['field.id_placeholder'] || '11-ნიშნა პ/ნ ან პასპორტის №'}" data-t-field="id" data-idx="${idx}" />
          </div>
          <div class="form-group full-width">
            <label class="required">${dict['field.legal_address']}</label>
            <input type="text" value="${escapeHTML(tenant.address || '')}" placeholder="რეგისტრაციის მისამართი" data-t-field="address" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label>${dict['field.phone']}</label>
            <input type="tel" value="${escapeHTML(tenant.phone || '')}" placeholder="+995 599 00 00 00" data-t-field="phone" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label>${dict['field.email']}</label>
            <input type="email" value="${escapeHTML(tenant.email || '')}" placeholder="tenant@example.com" data-t-field="email" data-idx="${idx}" />
          </div>
        </div>
      `;

      // bind inputs
      tenantCard.querySelectorAll('[data-t-field]').forEach(inp => {
        inp.addEventListener('input', (e) => {
          const field = inp.getAttribute('data-t-field');
          if (this.state.tenants && this.state.tenants[idx]) {
            this.state.tenants[idx][field] = inp.value;
          }
          this.triggerChange();
        });
      });

      // bind remove
      const removeBtn = tenantCard.querySelector('.btn-remove');
      if (removeBtn) {
        removeBtn.addEventListener('click', () => {
          if (this.state.tenants) {
            this.state.tenants.splice(idx, 1);
            this.renderDynamicTenants();
            this.triggerChange();
          }
        });
      }

      container.appendChild(tenantCard);
    });

    const solidaryNotice = document.getElementById('solidary-notice');
    if (solidaryNotice) {
      solidaryNotice.style.display = (this.state.tenants && this.state.tenants.length > 1) ? 'flex' : 'none';
    }
  }

  renderDynamicOccupants() {
    const container = document.getElementById('occupants-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const occupants = this.state.occupants || [];

    occupants.forEach((occ, idx) => {
      const row = document.createElement('div')
      row.className = 'dynamic-row';
      row.innerHTML = `
        <input type="text" placeholder="${dict['field.occupant_name']}" value="${escapeHTML(occ.name || '')}" data-occ-field="name" />
        <input type="text" placeholder="${dict['field.occupant_id']}" value="${escapeHTML(occ.id || '')}" data-occ-field="id" />
        <input type="text" placeholder="${dict['field.occupant_rel']}" value="${escapeHTML(occ.rel || '')}" data-occ-field="rel" />
        <button type="button" class="btn-icon btn-remove" title="${dict['field.remove_tenant']}">✕</button>
      `;

      row.querySelectorAll('[data-occ-field]').forEach(inp => {
        inp.addEventListener('input', () => {
          const f = inp.getAttribute('data-occ-field');
          if (this.state.occupants && this.state.occupants[idx]) {
            this.state.occupants[idx][f] = inp.value;
          }
          this.triggerChange();
        });
      });

      row.querySelector('.btn-remove').addEventListener('click', () => {
        if (this.state.occupants) {
          this.state.occupants.splice(idx, 1);
          this.renderDynamicOccupants();
          this.triggerChange();
        }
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
    const inventory = this.state.inventory || [];

    inventory.forEach((item, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="${dict['annex2.col_item'] || 'ნივთი'}"><input type="text" value="${escapeHTML(item.description || '')}" data-inv-field="description" placeholder="ნივთის სახელი" /></td>
        <td data-label="${dict['annex2.col_qty'] || 'რაოდ.'}"><input type="number" inputmode="numeric" value="${escapeHTML(item.quantity || '1')}" style="width: 60px; text-align: center;" data-inv-field="quantity" /></td>
        <td data-label="${dict['annex2.col_serial'] || 'სერია'}"><input type="text" value="${escapeHTML(item.serial || '')}" placeholder="მოდელი/სერია" data-inv-field="serial" /></td>
        <td data-label="${dict['annex2.col_condition'] || 'მდგომარეობა'}">
          <select data-inv-field="condition">
            <option value="good" ${item.condition === 'good' ? 'selected' : ''}>${dict['annex2.cond_good']}</option>
            <option value="normal" ${item.condition === 'normal' ? 'selected' : ''}>${dict['annex2.cond_normal']}</option>
            <option value="used" ${item.condition === 'used' ? 'selected' : ''}>${dict['annex2.cond_used']}</option>
          </select>
        </td>
        <td data-label="${dict['annex2.col_note'] || 'შენიშვნა'}"><input type="text" value="${escapeHTML(item.note || '')}" placeholder="შენიშვნა" data-inv-field="note" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${dict['field.remove_tenant']}">✕</button></td>
      `;

      tr.querySelectorAll('[data-inv-field]').forEach(ctrl => {
        ctrl.addEventListener('input', () => {
          const f = ctrl.getAttribute('data-inv-field');
          if (this.state.inventory && this.state.inventory[idx]) {
            this.state.inventory[idx][f] = ctrl.value;
          }
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        if (this.state.inventory) {
          this.state.inventory.splice(idx, 1);
          this.renderDynamicInventory();
          this.triggerChange();
        }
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
    const removeLabel = dict['field.remove_tenant'] || 'Remove';
    const defects = this.state.handover?.defects || [];

    defects.forEach((defect, idx) => {
      const row = document.createElement('div');
      row.className = 'dynamic-row';
      row.innerHTML = `
        <input type="text" placeholder="${dict['annex1.defect_placeholder']}" value="${escapeHTML(defect.description || '')}" data-def-idx="${idx}" />
        <button type="button" class="btn-icon btn-remove" title="${removeLabel}" aria-label="${removeLabel}">✕</button>
      `;

      row.querySelector('input').addEventListener('input', (e) => {
        if (this.state.handover && this.state.handover.defects && this.state.handover.defects[idx]) {
          this.state.handover.defects[idx].description = e.target.value;
        }
        this.triggerChange();
      });

      row.querySelector('.btn-remove').addEventListener('click', () => {
        if (this.state.handover && this.state.handover.defects) {
          this.state.handover.defects.splice(idx, 1);
          this.renderDynamicDefects();
          this.triggerChange();
        }
      });

      container.appendChild(row);
    });
  }

  
  renderEmploymentEquipment() {
    const tbody = document.getElementById('employment-equipment-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const removeLabel = dict['field.remove_tenant'] || 'Remove';

    const list = this.state.equipment_list || [];
    list.forEach((eq, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="დასახელება"><input type="text" value="${escapeHTML(eq.name || '')}" data-emp-eq="name" placeholder="მაგ. MacBook Pro, iPhone, მონიტორი" /></td>
        <td data-label="სერიული №"><input type="text" value="${escapeHTML(eq.serial_no || '')}" data-emp-eq="serial_no" placeholder="სერიული ნომერი" /></td>
        <td data-label="მდგომარეობა"><input type="text" value="${escapeHTML(eq.condition || 'ახალი / იდეალური')}" data-emp-eq="condition" placeholder="მდგომარეობა" /></td>
        <td data-label="შენიშვნა"><input type="text" value="${escapeHTML(eq.note || '')}" data-emp-eq="note" placeholder="დამტენი, ჩანთა და ა.შ." /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${removeLabel}" aria-label="${removeLabel}">✕</button></td>
      `;

      tr.querySelectorAll('[data-emp-eq]').forEach(ctrl => {
        ctrl.addEventListener('input', () => {
          const f = ctrl.getAttribute('data-emp-eq');
          this.state.equipment_list[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.equipment_list.splice(idx, 1);
        this.renderEmploymentEquipment();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  renderDynamicEquipment() {
    const tbody = document.getElementById('equipment-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const list = this.state.equipment_list || [];
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const removeLabel = dict['field.remove_tenant'] || 'Remove';
    list.forEach((eq, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="დასახელება"><input type="text" value="${escapeHTML(eq.item || '')}" data-eq-field="item" placeholder="დოკუმენტი / ნივთი" /></td>
        <td data-label="რაოდ."><input type="text" value="${escapeHTML(eq.quantity || '1')}" style="width: 50px; text-align: center;" data-eq-field="quantity" /></td>
        <td data-label="სტატუსი"><input type="text" value="${escapeHTML(eq.status || '')}" data-eq-field="status" placeholder="მდგომარეობა" /></td>
        <td data-label="შენიშვნა"><input type="text" value="${escapeHTML(eq.note || '')}" data-eq-field="note" placeholder="შენიშვნა" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${removeLabel}" aria-label="${removeLabel}">✕</button></td>
      `;

      tr.querySelectorAll('[data-eq-field]').forEach(ctrl => {
        ctrl.addEventListener('input', () => {
          const f = ctrl.getAttribute('data-eq-field');
          this.state.equipment_list[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.equipment_list.splice(idx, 1);
        this.renderDynamicEquipment();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  renderDynamicInstallments() {
    const tbody = document.getElementById('installments-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const list = this.state.installments || [];
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const removeLabel = dict['field.remove_tenant'] || 'Remove';
    list.forEach((inst, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="№" style="text-align:center; font-weight:700;">${idx + 1}</td>
        <td data-label="თარიღი"><input type="date" value="${escapeHTML(inst.date || '')}" data-inst-field="date" /></td>
        <td data-label="შენატანი"><input type="number" value="${escapeHTML(inst.total || '')}" data-inst-field="total" placeholder="1000" /></td>
        <td data-label="ძირი"><input type="number" value="${escapeHTML(inst.principal || '')}" data-inst-field="principal" placeholder="900" /></td>
        <td data-label="პროცენტი"><input type="number" value="${escapeHTML(inst.interest || '0')}" data-inst-field="interest" placeholder="100" /></td>
        <td data-label="ნაშთი"><input type="number" value="${escapeHTML(inst.remaining || '')}" data-inst-field="remaining" placeholder="5000" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${removeLabel}" aria-label="${removeLabel}">✕</button></td>
      `;

      tr.querySelectorAll('[data-inst-field]').forEach(ctrl => {
        ctrl.addEventListener('input', () => {
          const f = ctrl.getAttribute('data-inst-field');
          this.state.installments[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.installments.splice(idx, 1);
        this.renderDynamicInstallments();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  updateGuaranteeVisibility() {
    const type = this.state.rent?.guarantee_type || 'first_last';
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
    this.renderDynamicEquipment();
    this.renderEmploymentEquipment();
    this.renderDynamicInstallments();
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

      // Do not flag errors on hidden sections or fields
      if (input.closest('.hidden') || input.closest('[style*="display: none"]')) {
        group.classList.remove('has-error');
        const errSpan = group.querySelector('.validation-error-msg');
        if (errSpan) errSpan.remove();
        return;
      }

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

    // 9. Vehicle Validations
    const vinInput = document.querySelector('[data-path="vehicle.vin"]');
    if (vinInput) {
      const val = (this.state.vehicle?.vin || '').trim();
      const isVinValid = !val || (val.length === 17 && /^[A-HJ-NPR-Z0-9]{17}$/i.test(val));
      setFieldError(vinInput, !isVinValid, 'VIN კოდი უნდა შედგებოდეს ზუსტად 17 სიმბოლოსგან (I, O, Q გარეშე)');
    }

    const yearInput = document.querySelector('[data-path="vehicle.year"]');
    if (yearInput) {
      const val = parseInt((this.state.vehicle?.year || '').trim(), 10);
      const currentYear = new Date().getFullYear() + 1;
      const isYearValid = !this.state.vehicle?.year || (!isNaN(val) && val >= 1900 && val <= currentYear);
      setFieldError(yearInput, !isYearValid, `გამოშვების წელი უნდა იყოს 1900-დან ${currentYear}-მდე`);
    }

    const mileageInput = document.querySelector('[data-path="vehicle.mileage"]');
    if (mileageInput) {
      const val = parseInt((this.state.vehicle?.mileage || '').trim(), 10);
      const isMileageValid = !this.state.vehicle?.mileage || (!isNaN(val) && val >= 0 && val <= 999999);
      setFieldError(mileageInput, !isMileageValid, 'გარბენი უნდა იყოს 0-დან 999,999 კმ-მდე');
    }

    const customsWarn = document.getElementById('customs-status-warning');
    if (customsWarn) {
      customsWarn.style.display = this.state.vehicle?.customs_status === 'განუბაჟებელი' ? 'block' : 'none';
    }

    // 10. Vehicle Seller Validation
    const sellerId = document.querySelector('[data-path="seller.id"]');
    if (sellerId) {
      const val = (this.state.seller?.id || '').trim();
      setFieldError(sellerId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
    }
    const sellerPhone = document.querySelector('[data-path="seller.phone"]');
    if (sellerPhone) {
      const val = (this.state.seller?.phone || '').trim();
      setFieldError(sellerPhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
    }
    const sellerEmail = document.querySelector('[data-path="seller.email"]');
    if (sellerEmail) {
      const val = (this.state.seller?.email || '').trim();
      setFieldError(sellerEmail, val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), dict['validation.email_invalid']);
    }

    // 11. Vehicle Buyer Validation
    const buyerId = document.querySelector('[data-path="buyer.id"]');
    if (buyerId) {
      const val = (this.state.buyer?.id || '').trim();
      setFieldError(buyerId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
    }
    const buyerPhone = document.querySelector('[data-path="buyer.phone"]');
    if (buyerPhone) {
      const val = (this.state.buyer?.phone || '').trim();
      setFieldError(buyerPhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
    }
    const buyerEmail = document.querySelector('[data-path="buyer.email"]');
    if (buyerEmail) {
      const val = (this.state.buyer?.email || '').trim();
      setFieldError(buyerEmail, val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), dict['validation.email_invalid']);
    }

    // 12. Employment Contract Validations
    if (this.state.meta?.docType === 'employment_contract') {
      const empId = document.querySelector('[data-path="employee.id"]');
      if (empId) {
        const val = (this.state.employee?.id || '').trim();
        setFieldError(empId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
      }
      const employerId = document.querySelector('[data-path="employer.id"]');
      if (employerId) {
        const val = (this.state.employer?.id || '').trim();
        setFieldError(employerId, val && !isIdValid(val), dict['validation.id_invalid'] || dict['validation.id_11_digits']);
      }
      const empPhone = document.querySelector('[data-path="employee.phone"]');
      if (empPhone) {
        const val = (this.state.employee?.phone || '').trim();
        setFieldError(empPhone, val && !/^\+?[0-9\s\-()]{7,20}$/.test(val), dict['validation.phone_invalid']);
      }
      const empEmail = document.querySelector('[data-path="employee.email"]');
      if (empEmail) {
        const val = (this.state.employee?.email || '').trim();
        setFieldError(empEmail, val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), dict['validation.email_invalid']);
      }
      const empIban = document.querySelector('[data-path="employee.iban"]');
      if (empIban) {
        const val = (this.state.employee?.iban || '').trim();
        const isValidIban = !val || isValidGeorgianIBAN(val);
        setFieldError(empIban, !isValidIban, dict['validation.iban_invalid'] || 'IBAN უნდა აკმაყოფილებდეს GE-ის 22-სიმბოლოიან Mod-97 სტანდარტს');
      }
    }

    // 13. Real Estate Validations
    if (this.state.meta?.docType === 'real_estate_sale') {
      const cadastralInput = document.querySelector('[data-path="real_estate.cadastral_code"]');
      if (cadastralInput) {
        const val = (this.state.real_estate?.cadastral_code || '').trim();
        const isValidCadastral = !val || /^[0-9]{2}(\.[0-9]{2}){3,6}(\.[0-9]{2,3})?$/i.test(val) || val.length >= 8;
        setFieldError(cadastralInput, !isValidCadastral, 'საკადასტრო კოდი უნდა იყოს სწორი ფორმატის (მაგ. 01.14.03.012.045...)');
      }

      const reIban = document.querySelector('[data-path="real_estate.iban"]') || document.querySelector('[data-path="rent.iban"]');
      if (reIban) {
        const val = (this.state.real_estate?.iban || this.state.rent?.iban || '').trim();
        const isValidIban = !val || isValidGeorgianIBAN(val);
        setFieldError(reIban, !isValidIban, dict['validation.iban_invalid'] || 'IBAN უნდა აკმაყოფილებდეს GE-ის 22-სიმბოლოიან Mod-97 სტანდარტს');
      }
    }
  }

  updateFormProgress() {
    const docType = this.state.meta ? this.state.meta.docType : 'residential_lease';
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const isRealEstate = docType === 'real_estate_sale';
    const comm = this.state.commercial || {};
    const veh = this.state.vehicle || {};
    const re = this.state.real_estate || {};
    const seller = this.state.seller || {};
    const buyer = this.state.buyer || {};
    const emp = this.state.employment || {};
    const employer = this.state.employer || {};
    const employee = this.state.employee || {};

    let requiredChecks = [];
    if (isRealEstate) {
      requiredChecks = [
        Boolean((this.state.meta.city || '').trim()),
        Boolean((this.state.meta.agreement_date || '').trim()),
        Boolean((seller.name || '').trim()),
        Boolean((seller.id || '').trim()),
        Boolean((seller.address || '').trim()),
        Boolean((buyer.name || '').trim()),
        Boolean((buyer.id || '').trim()),
        Boolean((buyer.address || '').trim()),
        Boolean((re.address || '').trim()),
        Boolean((re.cadastral_code || '').trim()),
        Boolean((re.total_area || '').trim()),
        Boolean((re.price || '').trim()),
        Boolean((re.payment_model || '').trim()),
        Boolean((re.possession_transfer_date || '').trim())
      ];
    } else if (isEmployment) {
      requiredChecks = [
        Boolean((this.state.meta.city || '').trim()),
        Boolean((this.state.meta.agreement_date || '').trim()),
        Boolean((employer.name || '').trim()),
        Boolean((employer.id || '').trim()),
        Boolean((employer.address || '').trim()),
        Boolean((employee.name || '').trim()),
        Boolean((employee.id || '').trim()),
        Boolean((employee.address || '').trim()),
        Boolean((emp.position || '').trim()),
        Boolean((emp.salary || '').trim()),
        Boolean((emp.start_date || '').trim()),
        Boolean((employee.iban || '').trim())
      ];
    } else if (isVehicle) {
      requiredChecks = [
        Boolean((this.state.meta.city || '').trim()),
        Boolean((this.state.meta.agreement_date || '').trim()),
        Boolean((seller.name || '').trim()),
        Boolean((seller.id || '').trim()),
        Boolean((seller.address || '').trim()),
        Boolean((buyer.name || '').trim()),
        Boolean((buyer.id || '').trim()),
        Boolean((buyer.address || '').trim()),
        Boolean((veh.make || '').trim()),
        Boolean((veh.model || '').trim()),
        Boolean((veh.year || '').trim()),
        Boolean((veh.vin || '').trim()),
        Boolean((veh.plate_number || '').trim()),
        Boolean((veh.price || '').trim()),
        Boolean((veh.handover_place || '').trim())
      ];
    } else if (isCommercial) {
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
