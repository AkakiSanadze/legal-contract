/**
 * Form Controller & Dynamic UI Management
 */

import { UI_TRANSLATIONS } from './i18n.js';
import { StorageManager, addMonthsIsoDate } from './storage.js';
import { escapeHTML } from './security.js';

export function isValidGeorgianIBAN(iban) {
  if (!iban) return true;
  const clean = String(iban).replace(/\s+/g, '').toUpperCase();
  if (!/^GE\d{2}[A-Z0-9]{18}$/.test(clean)) return false;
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
    this.renderEmploymentEquipment();
    this.renderDynamicInstallments();
    this.calculateDatesAndDuration('auto');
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
    const sec5Occupants = document.getElementById('section-5-occupants');
    if (sec5Occupants) sec5Occupants.classList.toggle('hidden', !isResidential);

    // Section 6 (Rules / Employment Schedule / Vehicle Handover & Additional Terms — hidden on Real Estate)
    const sec6Accordion = document.getElementById('section-6-accordion');
    if (sec6Accordion) sec6Accordion.classList.toggle('hidden', isRealEstate);

    const leaseRulesBlock = document.getElementById('lease-rules-block');
    const empCondBlock = document.getElementById('employment-conditions-block');
    const vehAddBlock = document.getElementById('vehicle-additional-block');
    if (leaseRulesBlock) leaseRulesBlock.classList.toggle('hidden', !isLease);
    if (empCondBlock) empCondBlock.classList.toggle('hidden', !isEmployment);
    if (vehAddBlock) vehAddBlock.classList.toggle('hidden', !isVehicle);

    // Section 7 (Utilities - Lease Only)
    const sec7Utilities = document.getElementById('section-7-utilities');
    if (sec7Utilities) sec7Utilities.classList.toggle('hidden', !isLease);

    // Annex Detail Accordions
    const leaseAnn1 = document.getElementById('lease-annex1-accordion');
    const leaseAnn2 = document.getElementById('lease-annex2-accordion');
    const comAnn3 = document.getElementById('commercial-annex3-accordion');
    if (leaseAnn1) leaseAnn1.classList.toggle('hidden', !isLeaseOrRE);
    if (leaseAnn2) leaseAnn2.classList.toggle('hidden', !isLeaseOrRE);
    if (comAnn3) comAnn3.classList.toggle('hidden', !isCommercial);

    // Generic class togglers
    document.querySelectorAll('.commercial-only').forEach(el => el.classList.toggle('hidden', !isCommercial));
    document.querySelectorAll('.residential-only').forEach(el => el.classList.toggle('hidden', !isResidential));
    document.querySelectorAll('.vehicle-only').forEach(el => el.classList.toggle('hidden', !isVehicle));
    document.querySelectorAll('.employment-only').forEach(el => el.classList.toggle('hidden', !isEmployment));
    document.querySelectorAll('.real-estate-only').forEach(el => el.classList.toggle('hidden', !isRealEstate));

    const vehAnn3 = document.getElementById('vehicle-annex3-accordion');
    const vehInstBlock = document.getElementById('vehicle-installments-block');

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

      if (vehAnn3) vehAnn3.classList.toggle('hidden', !(isInst || isPoa || isGuar));
      if (vehInstBlock) vehInstBlock.classList.toggle('hidden', !isInst);
    } else if (isRealEstate) {
      this.updateRealEstateVisibility();
    } else {
      if (vehAnn3) vehAnn3.classList.add('hidden');
      if (vehInstBlock) vehInstBlock.classList.add('hidden');
    }

    const docTypeSelect = document.getElementById('doctype-select');
    if (docTypeSelect && docTypeSelect.value !== this.state.meta.docType) {
      docTypeSelect.value = this.state.meta.docType || 'residential_lease';
    }

    const regHint = document.getElementById('hint-registration-clause');
    if (regHint) {
      const uiLang = this.state.meta?.uiLanguage || 'ka';
      const dict = UI_TRANSLATIONS[uiLang] || UI_TRANSLATIONS.ka;
      if (isCommercial) {
        regHint.textContent = uiLang === 'en'
          ? 'If unchecked, Clause 15.6 will be omitted from the contract'
          : (uiLang === 'ru'
              ? 'Если отключить, пункт 15.6 будет исключен из договора'
              : 'თუ გამორთავთ, პუნქტი 15.6 ამოიშლება ხელშეკრულებიდან');
      } else {
        regHint.textContent = dict['hint.include_reg'] || 'თუ გამორთავთ, პუნქტი 12.6 ამოიშლება ხელშეკრულებიდან';
      }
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
    const vehInstBlock = document.getElementById('vehicle-installments-block');
    if (vehAnn3 && (this.state.meta?.docType === 'real_estate_sale')) {
      vehAnn3.classList.toggle('hidden', !isInst);
      if (vehInstBlock) vehInstBlock.classList.toggle('hidden', !isInst);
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
        const escPath = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(path) : path.replace(/["\\]/g, '\\$&');
        document.querySelectorAll(`[data-path="${escPath}"]`).forEach(other => {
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
        } else if (path === 'term.start_date') {
          this.calculateDatesAndDuration('start');
          this.updateGuaranteeVisibility();
        } else if (path === 'term.end_date') {
          this.calculateDatesAndDuration('end');
          this.updateGuaranteeVisibility();
        } else if (path === 'term.duration_months') {
          this.calculateDatesAndDuration('duration');
          this.updateGuaranteeVisibility();
        } else if (path === 'employment.term_type') {
          if (!this.state.employment) this.state.employment = {};
          this.state.employment.is_fixed_term = (val === 'fixed_term');
          this.updateDocTypeVisibility();
        } else if (path.startsWith('vehicle.') || path.startsWith('employment.')) {
          this.updateDocTypeVisibility();
        } else if (path.startsWith('real_estate.')) {
          this.updateRealEstateVisibility();
        }

        this.triggerChange();
      };

      const isDiscrete = input.tagName === 'SELECT' || input.type === 'checkbox' || input.type === 'radio';
      input.addEventListener(isDiscrete ? 'change' : 'input', handleUpdate);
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

    // Add Employment Equipment button
    const addEmpEquipBtn = document.getElementById('btn-add-employment-equipment');
    if (addEmpEquipBtn) {
      addEmpEquipBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.employment_equipment) || this.state.employment_equipment.length === 0) {
          this.state.employment_equipment = Array.isArray(this.state.employment_equipment) ? this.state.employment_equipment : [];
        }
        this.state.employment_equipment.push({ name: '', serial_no: '', condition: 'ახალი / იდეალური', note: '' });
        this.renderEmploymentEquipment();
        this.triggerChange();
      });
    }

    // Add Vehicle Equipment item button (Vehicle Annex 2)
    const addEquipBtn = document.getElementById('add-equipment-btn');
    if (addEquipBtn) {
      addEquipBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.vehicle_equipment)) {
          this.state.vehicle_equipment = [];
        }
        this.state.vehicle_equipment.push({ item: '', quantity: '1', status: 'ადგილზეა / გამართული', note: '' });
        this.renderDynamicEquipment();
        this.triggerChange();
      });
    }

    // Add Installment payment button (Vehicle Annex 3 & Real Estate Annex 3)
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

  parseLocalIsoDate(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return null;
    const m = isoStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  calculateDatesAndDuration(source = 'auto') {
    if (!this.state.term) this.state.term = {};
    const startStr = this.state.term.start_date;
    const endStr = this.state.term.end_date;
    const durNum = parseInt(this.state.term.duration_months, 10);
    const noticeEl = document.getElementById('long-term-notice');

    if (source === 'duration' || source === 'start' || (source === 'auto' && !endStr && startStr && durNum > 0)) {
      if (startStr && !isNaN(durNum) && durNum > 0) {
        const computedEnd = addMonthsIsoDate(startStr, durNum);
        if (computedEnd) {
          this.state.term.end_date = computedEnd;
          document.querySelectorAll('[data-path="term.end_date"]').forEach(el => {
            el.value = computedEnd;
          });
        }
      }
    } else if (startStr && endStr) {
      const start = this.parseLocalIsoDate(startStr);
      const end = this.parseLocalIsoDate(endStr);
      if (start && end && end > start) {
        let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
        if (end.getDate() < start.getDate()) {
          months -= 1;
        }
        if (months <= 0) months = 1;
        this.state.term.duration_months = String(months);
        document.querySelectorAll('[data-path="term.duration_months"]').forEach(el => {
          el.value = String(months);
        });
      }
    }

    if (noticeEl) {
      const finalMonths = parseInt(this.state.term.duration_months, 10) || 0;
      noticeEl.style.display = finalMonths > 12 ? 'flex' : 'none';
    }
  }

  renderDynamicTenants() {
    const container = document.getElementById('tenants-container');
    if (!container) return;
    container.replaceChildren();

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
        inp.addEventListener('input', () => {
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
    container.replaceChildren();

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const occupants = this.state.occupants || [];

    occupants.forEach((occ, idx) => {
      const row = document.createElement('div');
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
    tbody.replaceChildren();

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const idealLabel = dict['annex2.cond_ideal'] || (lang === 'en' ? 'Ideal / Mint' : (lang === 'ru' ? 'Идеальное' : 'იდეალური'));
    const inventory = this.state.inventory || [];

    inventory.forEach((item, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="${dict['annex2.col_item'] || 'ნივთი'}"><input type="text" value="${escapeHTML(item.description || '')}" data-inv-field="description" placeholder="ნივთის სახელი" /></td>
        <td data-label="${dict['annex2.col_qty'] || 'რაოდ.'}"><input type="number" inputmode="numeric" value="${escapeHTML(item.quantity || '1')}" style="width: 60px; text-align: center;" data-inv-field="quantity" /></td>
        <td data-label="${dict['annex2.col_serial'] || 'სერია'}"><input type="text" value="${escapeHTML(item.serial || '')}" placeholder="მოდელი/სერია" data-inv-field="serial" /></td>
        <td data-label="${dict['annex2.col_condition'] || 'მდგომარეობა'}">
          <select data-inv-field="condition">
            <option value="ideal" ${item.condition === 'ideal' ? 'selected' : ''}>${idealLabel}</option>
            <option value="good" ${item.condition === 'good' ? 'selected' : ''}>${dict['annex2.cond_good']}</option>
            <option value="normal" ${item.condition === 'normal' ? 'selected' : ''}>${dict['annex2.cond_normal']}</option>
            <option value="used" ${item.condition === 'used' ? 'selected' : ''}>${dict['annex2.cond_used']}</option>
          </select>
        </td>
        <td data-label="${dict['annex2.col_note'] || 'შენიშვნა'}"><input type="text" value="${escapeHTML(item.note || '')}" placeholder="შენიშვნა" data-inv-field="note" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${dict['field.remove_tenant']}">✕</button></td>
      `;

      tr.querySelectorAll('[data-inv-field]').forEach(ctrl => {
        ctrl.addEventListener(ctrl.tagName === 'SELECT' ? 'change' : 'input', () => {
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
    container.replaceChildren();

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
    tbody.replaceChildren();
    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const removeLabel = dict['field.remove_tenant'] || 'Remove';

    if ((!Array.isArray(this.state.employment_equipment) || this.state.employment_equipment.length === 0)
      && this.state.meta?.docType === 'employment_contract'
      && Array.isArray(this.state.equipment_list) && this.state.equipment_list.length > 0) {
      this.state.employment_equipment = this.state.equipment_list;
    }
    if (!Array.isArray(this.state.employment_equipment)) {
      this.state.employment_equipment = [];
    }
    const list = this.state.employment_equipment;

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
          this.state.employment_equipment[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.employment_equipment.splice(idx, 1);
        this.renderEmploymentEquipment();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  renderDynamicEquipment() {
    const tbody = document.getElementById('equipment-tbody');
    if (!tbody) return;
    tbody.replaceChildren();

    if ((!Array.isArray(this.state.vehicle_equipment) || this.state.vehicle_equipment.length === 0)
      && this.state.meta?.docType === 'vehicle_sale'
      && Array.isArray(this.state.equipment_list) && this.state.equipment_list.length > 0) {
      this.state.vehicle_equipment = this.state.equipment_list;
    }
    if (!Array.isArray(this.state.vehicle_equipment)) {
      this.state.vehicle_equipment = [];
    }
    const list = this.state.vehicle_equipment;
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
          this.state.vehicle_equipment[idx][f] = ctrl.value;
          this.triggerChange();
        });
      });

      tr.querySelector('.btn-remove').addEventListener('click', () => {
        this.state.vehicle_equipment.splice(idx, 1);
        this.renderDynamicEquipment();
        this.triggerChange();
      });

      tbody.appendChild(tr);
    });
  }

  renderDynamicInstallments() {
    const tbody = document.getElementById('installments-tbody');
    if (!tbody) return;
    tbody.replaceChildren();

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

    const validatePath = (path, rawVal, isInvalidFn, msg) => {
      const escPath = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(path) : path.replace(/["\\]/g, '\\$&');
      const val = (rawVal === undefined || rawVal === null) ? '' : String(rawVal).trim();
      const hasError = Boolean(val && isInvalidFn(val));
      document.querySelectorAll(`[data-path="${escPath}"]`).forEach(input => {
        setFieldError(input, hasError, msg);
      });
    };

    const isIdValid = (val) => val.length >= 4 && val.length <= 30 && /^[\p{L}\p{N}\s\-–—/]{4,30}$/u.test(val);
    const isPhoneValid = (val) => /^\+?[0-9\s\-()]{7,20}$/.test(val);
    const isEmailValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const idMsg = dict['validation.id_invalid'] || dict['validation.id_11_digits'];
    const phoneMsg = dict['validation.phone_invalid'];
    const emailMsg = dict['validation.email_invalid'];
    const ibanMsg = dict['validation.iban_invalid'];

    // 1–3. Landlord
    validatePath('landlord.id', this.state.landlord?.id, v => !isIdValid(v), idMsg);
    validatePath('landlord.phone', this.state.landlord?.phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('landlord.email', this.state.landlord?.email, v => !isEmailValid(v), emailMsg);

    // 4. Dates
    if (this.state.term?.start_date && this.state.term?.end_date) {
      const start = this.parseLocalIsoDate(this.state.term.start_date) || new Date(this.state.term.start_date);
      const end = this.parseLocalIsoDate(this.state.term.end_date) || new Date(this.state.term.end_date);
      const datesBad = end <= start;
      document.querySelectorAll('[data-path="term.end_date"]').forEach(endInput => {
        setFieldError(endInput, datesBad, dict['validation.dates_invalid']);
      });
    } else {
      document.querySelectorAll('[data-path="term.end_date"]').forEach(endInput => setFieldError(endInput, false));
    }

    // 5. Tenant IDs, Phones and Emails
    const container = document.getElementById('tenants-container');
    if (container) {
      (this.state.tenants || []).forEach((t, idx) => {
        const idInp = container.querySelector(`[data-t-field="id"][data-idx="${idx}"]`);
        if (idInp) {
          const val = (t.id || '').trim();
          setFieldError(idInp, Boolean(val && !isIdValid(val)), idMsg);
        }
        const phoneInp = container.querySelector(`[data-t-field="phone"][data-idx="${idx}"]`);
        if (phoneInp) {
          const val = (t.phone || '').trim();
          setFieldError(phoneInp, Boolean(val && !isPhoneValid(val)), phoneMsg);
        }
        const emailInp = container.querySelector(`[data-t-field="email"][data-idx="${idx}"]`);
        if (emailInp) {
          const val = (t.email || '').trim();
          setFieldError(emailInp, Boolean(val && !isEmailValid(val)), emailMsg);
        }
      });
    }

    // 6. Commercial Lessor & Lessee & Lease IBAN
    validatePath('commercial.lessor_id', this.state.commercial?.lessor_id, v => !isIdValid(v), idMsg);
    validatePath('commercial.lessor_phone', this.state.commercial?.lessor_phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('commercial.lessor_email', this.state.commercial?.lessor_email, v => !isEmailValid(v), emailMsg);
    validatePath('commercial.lessee_id', this.state.commercial?.lessee_id, v => !isIdValid(v), idMsg);
    validatePath('commercial.lessee_phone', this.state.commercial?.lessee_phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('commercial.lessee_email', this.state.commercial?.lessee_email, v => !isEmailValid(v), emailMsg);
    validatePath('rent.iban', this.state.rent?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);

    // 8. Commercial Guarantor Validation
    if (this.state.commercial?.guarantor_enabled) {
      validatePath('commercial.guarantor_id', this.state.commercial?.guarantor_id, v => !isIdValid(v), idMsg);
      validatePath('commercial.guarantor_phone', this.state.commercial?.guarantor_phone, v => !isPhoneValid(v), phoneMsg);
    } else {
      validatePath('commercial.guarantor_id', '', () => false, '');
      validatePath('commercial.guarantor_phone', '', () => false, '');
    }

    // 9. Vehicle Validations
    validatePath('vehicle.vin', this.state.vehicle?.vin, v => !(v.length === 17 && /^[A-HJ-NPR-Z0-9]{17}$/i.test(v)), dict['validation.vin_invalid']);
    const currentYear = new Date().getFullYear() + 1;
    validatePath('vehicle.year', this.state.vehicle?.year, v => {
      const yr = parseInt(v, 10);
      return isNaN(yr) || yr < 1900 || yr > currentYear;
    }, dict['validation.year_invalid']);
    validatePath('vehicle.mileage', this.state.vehicle?.mileage, v => {
      const m = parseInt(v, 10);
      return isNaN(m) || m < 0 || m > 999999;
    }, dict['validation.mileage_invalid']);
    validatePath('vehicle.iban', this.state.vehicle?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);

    const customsWarn = document.getElementById('customs-status-warning');
    if (customsWarn) {
      const cs = this.state.vehicle?.customs_status;
      customsWarn.style.display = (cs === 'განუბაჟებელი' || cs === 'uncleared') ? 'block' : 'none';
    }

    // 10–11. Seller & Buyer Validation (shared across Vehicle & Real Estate)
    validatePath('seller.id', this.state.seller?.id, v => !isIdValid(v), idMsg);
    validatePath('seller.phone', this.state.seller?.phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('seller.email', this.state.seller?.email, v => !isEmailValid(v), emailMsg);
    validatePath('buyer.id', this.state.buyer?.id, v => !isIdValid(v), idMsg);
    validatePath('buyer.phone', this.state.buyer?.phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('buyer.email', this.state.buyer?.email, v => !isEmailValid(v), emailMsg);

    // 12. Employment Contract Validations
    validatePath('employee.id', this.state.employee?.id, v => !isIdValid(v), idMsg);
    validatePath('employer.id', this.state.employer?.id, v => !isIdValid(v), idMsg);
    validatePath('employee.phone', this.state.employee?.phone, v => !isPhoneValid(v), phoneMsg);
    validatePath('employee.email', this.state.employee?.email, v => !isEmailValid(v), emailMsg);
    validatePath('employee.iban', this.state.employee?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);

    // 13. Real Estate Validations (Cadastral + IBAN)
    validatePath('property.cadastral_code', this.state.property?.cadastral_code, v => !(/^[0-9]{2}(\.[0-9]{2}){3,6}(\.[0-9]{2,3})?$/i.test(v) || v.length >= 6), dict['validation.cadastral_invalid']);
    validatePath('real_estate.cadastral_code', this.state.real_estate?.cadastral_code, v => !(/^[0-9]{2}(\.[0-9]{2}){3,6}(\.[0-9]{2,3})?$/i.test(v) || v.length >= 6), dict['validation.cadastral_invalid']);
    validatePath('real_estate.iban', this.state.real_estate?.iban || this.state.rent?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);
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
