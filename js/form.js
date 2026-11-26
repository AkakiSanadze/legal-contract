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

const VISIBILITY_PATHS = new Set([
  'meta.docType',
  'rent.guarantee_type',
  'rent.payment_method',
  'employment.term_type',
  'employment.probation_enabled',
  'employment.bonus_enabled',
  'commercial.insurance_required',
  'commercial.rent_free_enabled',
  'commercial.indexation_enabled',
  'commercial.guarantor_enabled',
  'vehicle.payment_model',
  'vehicle.warranty_model',
  'vehicle.poa_enabled',
  'vehicle.guarantor_enabled',
  'real_estate.payment_model',
  'real_estate.payment_plan',
  'real_estate.property_type',
  'real_estate.has_existing_mortgage',
  'real_estate.is_under_construction',
  'real_estate.under_construction',
  'real_estate.is_occupied_by_tenants',
  'real_estate.occupied_by_tenants',
  'real_estate.has_parking',
  'real_estate.parking_included',
  'real_estate.has_storage',
  'real_estate.storage_included',
  'real_estate.parking_or_storage',
  'real_estate.has_co_sellers',
  'real_estate.multiple_sellers',
  'real_estate.has_co_buyers',
  'real_estate.multiple_buyers',
  'real_estate.spousal_consent_required',
  'seller.type',
  'buyer.type'
]);

function isVisibilityControllingPath(path) {
  return VISIBILITY_PATHS.has(path) || (path.startsWith('commercial.') && path.endsWith('_enabled'));
}

export class FormController {
  constructor(appState, onChangeCallback) {
    this.state = appState;
    this.onChange = onChangeCallback;
    this.saveTimeout = null;
    this._validationTimer = null;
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
    document.querySelectorAll('.not-real-estate').forEach(el => el.classList.toggle('hidden', isRealEstate));
    document.querySelectorAll('.lease-only').forEach(el => el.classList.toggle('hidden', !isLease));
    this.updateGuaranteeVisibility();

    const vehAnn3 = document.getElementById('vehicle-annex3-accordion');
    const vehInstBlock = document.getElementById('vehicle-installments-block');

    if (isEmployment) {
      const termType = this.state.employment?.term_type || 'indefinite';
      const fixedBlock = document.getElementById('employment-fixed-term-block');
      if (fixedBlock) fixedBlock.classList.toggle('hidden', termType !== 'fixed_term');

      const isProbation = Boolean(this.state.employment?.probation_enabled !== false);
      const probBlock = document.getElementById('employment-probation-months-block');
      if (probBlock) probBlock.classList.toggle('hidden', !isProbation);

      const isBonus = Boolean(this.state.employment?.bonus_enabled);
      const bonusBlock = document.getElementById('employment-bonus-block');
      if (bonusBlock) bonusBlock.classList.toggle('hidden', !isBonus);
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

      if (advGrp) advGrp.classList.toggle('hidden', !isAdv);
      if (remGrp) remGrp.classList.toggle('hidden', !isAdv);
      if (remDateGrp) remDateGrp.classList.toggle('hidden', !isAdv);
      if (refDaysGrp) refDaysGrp.classList.toggle('hidden', !isAdv);
      if (graceGrp) graceGrp.classList.toggle('hidden', !isInst);

      const wModel = this.state.vehicle?.warranty_model || 'as_is';
      const isLimited = wModel === 'limited';
      const wDays = document.getElementById('vehicle-warranty-days-group');
      const wKm = document.getElementById('vehicle-warranty-km-group');
      const wUnits = document.getElementById('vehicle-warranty-units-group');
      if (wDays) wDays.classList.toggle('hidden', !isLimited);
      if (wKm) wKm.classList.toggle('hidden', !isLimited);
      if (wUnits) wUnits.classList.toggle('hidden', !isLimited);

      const isPoa = Boolean(this.state.vehicle?.poa_enabled);
      const poaName = document.getElementById('vehicle-poa-name-group');
      const poaId = document.getElementById('vehicle-poa-id-group');
      const poaDate = document.getElementById('vehicle-poa-date-group');
      if (poaName) poaName.classList.toggle('hidden', !isPoa);
      if (poaId) poaId.classList.toggle('hidden', !isPoa);
      if (poaDate) poaDate.classList.toggle('hidden', !isPoa);

      const isGuar = Boolean(this.state.vehicle?.guarantor_enabled);
      const gName = document.getElementById('vehicle-guarantor-name-group');
      const gId = document.getElementById('vehicle-guarantor-id-group');
      const gPhone = document.getElementById('vehicle-guarantor-phone-group');
      const gAddr = document.getElementById('vehicle-guarantor-addr-group');
      if (gName) gName.classList.toggle('hidden', !isGuar);
      if (gId) gId.classList.toggle('hidden', !isGuar);
      if (gPhone) gPhone.classList.toggle('hidden', !isGuar);
      if (gAddr) gAddr.classList.toggle('hidden', !isGuar);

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
  }

  updateRealEstateVisibility() {
    const re = this.state.real_estate || {};

    // Land category (only when property_type is 'land')
    const landCatGrp = document.getElementById('re-land-category-group');
    if (landCatGrp) landCatGrp.classList.toggle('hidden', re.property_type !== 'land');

    // Co-sellers
    const coSellersGrp = document.getElementById('re-co-sellers-group');
    if (coSellersGrp) coSellersGrp.classList.toggle('hidden', !(re.has_co_sellers || re.multiple_sellers));

    // Co-buyers
    const coBuyersGrp = document.getElementById('re-co-buyers-group');
    if (coBuyersGrp) coBuyersGrp.classList.toggle('hidden', !(re.multiple_buyers || re.has_co_buyers));

    // Parking & Storage
    const parkGrp = document.getElementById('re-parking-details-group');
    if (parkGrp) parkGrp.classList.toggle('hidden', !(re.has_parking || re.parking_included));
    const storeGrp = document.getElementById('re-storage-details-group');
    if (storeGrp) storeGrp.classList.toggle('hidden', !(re.has_storage || re.storage_included));

    // Construction
    const isConstruction = Boolean(re.is_under_construction || re.under_construction || re.property_type === 'მშენებარე' || re.property_type === 'under_construction');
    const constDateGrp = document.getElementById('re-construction-date-group');
    const constPermitGrp = document.getElementById('re-construction-permit-group');
    if (constDateGrp) constDateGrp.classList.toggle('hidden', !isConstruction);
    if (constPermitGrp) constPermitGrp.classList.toggle('hidden', !isConstruction);

    // Existing mortgage & Tenants
    const mortGrp = document.getElementById('re-existing-mortgage-group');
    if (mortGrp) mortGrp.classList.toggle('hidden', !re.has_existing_mortgage);
    const tenGrp = document.getElementById('re-tenants-vacate-group');
    if (tenGrp) tenGrp.classList.toggle('hidden', !(re.is_occupied_by_tenants || re.occupied_by_tenants));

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
    if (advGrp) advGrp.classList.toggle('hidden', !isAdv);
    if (earnGrp) earnGrp.classList.toggle('hidden', !isAdv);
    if (advDateGrp) advDateGrp.classList.toggle('hidden', !isAdv);
    if (remGrp) remGrp.classList.toggle('hidden', !isAdv);
    if (remDateGrp) remDateGrp.classList.toggle('hidden', !isAdv);

    const mortBlock = document.getElementById('re-mortgage-group');
    if (mortBlock) mortBlock.classList.toggle('hidden', !isMort);

    const vehAnn3 = document.getElementById('vehicle-annex3-accordion');
    const vehInstBlock = document.getElementById('vehicle-installments-block');
    if (vehAnn3 && (this.state.meta?.docType === 'real_estate_sale')) {
      vehAnn3.classList.toggle('hidden', !isInst);
      if (vehInstBlock) vehInstBlock.classList.toggle('hidden', !isInst);
    }
  }

  initAccordions() {
    const syncAccordionAria = (item) => {
      if (!item) return;
      const isOpen = item.classList.contains('open');
      const header = item.querySelector('.accordion-header');
      if (header) header.setAttribute('aria-expanded', String(isOpen));
    };

    document.querySelectorAll('.accordion-header').forEach(header => {
      const toggleItem = () => {
        const item = header.closest('.accordion-item') || header.parentElement;
        if (!item) return;
        item.classList.toggle('open');
        syncAccordionAria(item);
        if (item.classList.contains('open') && window.innerWidth <= 768) {
          setTimeout(() => {
            header.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 120);
        }
      };

      header.addEventListener('click', toggleItem);
      if (header.tagName !== 'BUTTON') {
        header.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleItem();
          }
        });
      }
      syncAccordionAria(header.closest('.accordion-item') || header.parentElement);
    });

    // Quick Nav Pills
    const allAccItems = document.querySelectorAll('.accordion-item');
    document.querySelectorAll('.quick-nav-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const targetAttr = pill.getAttribute('data-target-acc');
        const targetItem = document.getElementById(targetAttr) || allAccItems[parseInt(targetAttr, 10)];
        if (targetItem) {
          targetItem.classList.add('open');
          syncAccordionAria(targetItem);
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
        const visibleItems = document.querySelectorAll('.accordion-item:not(.hidden)');
        const openItems = document.querySelectorAll('.accordion-item:not(.hidden).open');
        const shouldCloseAll = openItems.length > 0;
        visibleItems.forEach(item => {
          item.classList.toggle('open', !shouldCloseAll);
          syncAccordionAria(item);
        });
        if (toggleAllLabel) {
          const lang = this.state.meta?.uiLanguage || 'ka';
          const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
          toggleAllLabel.textContent = shouldCloseAll
            ? (dict['btn.expand_all'] || 'ყველას გახსნა')
            : (dict['btn.collapse_all'] || 'ყველას ჩაკეცვა');
        }
      });
    }

    // Open first accordion by default
    const firstAcc = document.querySelector('.accordion-item');
    if (firstAcc) {
      firstAcc.classList.add('open');
      syncAccordionAria(firstAcc);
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
        } else if (isVisibilityControllingPath(path)) {
          if (path.startsWith('real_estate.')) {
            this.updateRealEstateVisibility();
          } else {
            this.updateDocTypeVisibility();
          }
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
        if (!Array.isArray(this.state.tenants)) this.state.tenants = [];
        this.state.tenants.push({ name: '', id: '', address: '', phone: '', email: '', signature: '' });
        this.renderDynamicTenants();
        this.triggerChange();
      });
    }

    // Add Occupant button
    const addOccupantBtn = document.getElementById('add-occupant-btn');
    if (addOccupantBtn) {
      addOccupantBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.occupants)) this.state.occupants = [];
        this.state.occupants.push({ name: '', id: '', rel: '' });
        this.renderDynamicOccupants();
        this.triggerChange();
      });
    }

    // Add Inventory item button
    const addInvBtn = document.getElementById('add-inventory-btn');
    if (addInvBtn) {
      addInvBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.inventory)) this.state.inventory = [];
        this.state.inventory.push({ description: '', quantity: '1', serial: '', condition: 'normal', note: '' });
        this.renderDynamicInventory();
        this.triggerChange();
      });
    }

    // Add Defect button
    const addDefectBtn = document.getElementById('add-defect-btn');
    if (addDefectBtn) {
      addDefectBtn.addEventListener('click', () => {
        if (!this.state.handover) this.state.handover = {};
        if (!Array.isArray(this.state.handover.defects)) this.state.handover.defects = [];
        this.state.handover.defects.push({ description: '' });
        this.renderDynamicDefects();
        this.triggerChange();
      });
    }

    // Add Employment Equipment button
    const addEmpEquipBtn = document.getElementById('btn-add-employment-equipment');
    if (addEmpEquipBtn) {
      addEmpEquipBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.employment_equipment)) {
          this.state.employment_equipment = [];
        }
        const lang = this.state.meta?.uiLanguage || 'ka';
        const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
        this.state.employment_equipment.push({
          name: '',
          serial_no: '',
          condition: dict['placeholder.condition_new'] || 'ახალი / იდეალური',
          note: ''
        });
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
        const lang = this.state.meta?.uiLanguage || 'ka';
        const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
        this.state.vehicle_equipment.push({
          item: '',
          quantity: '1',
          status: dict['placeholder.veh_eq_status'] || 'ადგილზეა / გამართული',
          note: ''
        });
        this.renderDynamicEquipment();
        this.triggerChange();
      });
    }

    // Add Installment payment button (Vehicle Annex 3 & Real Estate Annex 3)
    const addInstBtn = document.getElementById('add-installment-btn');
    if (addInstBtn) {
      addInstBtn.addEventListener('click', () => {
        if (!Array.isArray(this.state.installments)) this.state.installments = [];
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
      document.querySelectorAll('[data-path="rent.first_month_rent"]').forEach(el => {
        el.value = rentAmount;
      });
    }
    if (!this.state.rent.deposit_amount || this.state.rent.deposit_amount === '0') {
      this.state.rent.deposit_amount = rentAmount;
      document.querySelectorAll('[data-path="rent.deposit_amount"]').forEach(el => {
        el.value = rentAmount;
      });
    }
  }

  parseLocalIsoDate(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return null;
    const m = isoStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    const y = Number(m[1]);
    const mon = Number(m[2]);
    const day = Number(m[3]);
    const d = new Date(y, mon - 1, day);
    if (d.getFullYear() !== y || d.getMonth() !== mon - 1 || d.getDate() !== day) return null;
    return d;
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
      noticeEl.classList.toggle('hidden', !(finalMonths > 12));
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
          <h4>${escapeHTML(dict['field.tenant_info'])} #${idx + 1}</h4>
          ${idx > 0 ? `<button type="button" class="btn-remove" data-tenant-idx="${idx}" aria-label="${escapeHTML(removeLabel)}">✕ ${escapeHTML(removeLabel)}</button>` : ''}
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="required" for="tenant-${idx}-name">${escapeHTML(dict['field.full_name'])}</label>
            <input type="text" id="tenant-${idx}-name" value="${escapeHTML(tenant.name || '')}" placeholder="${escapeHTML(dict['placeholder.tenant_name'])}" data-t-field="name" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label class="required" for="tenant-${idx}-id">${escapeHTML(dict['field.personal_id'])}</label>
            <input type="text" id="tenant-${idx}-id" value="${escapeHTML(tenant.id || '')}" placeholder="${escapeHTML(dict['field.id_placeholder'] || '11-ნიშნა პ/ნ ან პასპორტის №')}" data-t-field="id" data-idx="${idx}" />
          </div>
          <div class="form-group full-width">
            <label class="required" for="tenant-${idx}-address">${escapeHTML(dict['field.legal_address'])}</label>
            <input type="text" id="tenant-${idx}-address" value="${escapeHTML(tenant.address || '')}" placeholder="${escapeHTML(dict['placeholder.tenant_address'])}" data-t-field="address" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label for="tenant-${idx}-phone">${escapeHTML(dict['field.phone'])}</label>
            <input type="tel" id="tenant-${idx}-phone" value="${escapeHTML(tenant.phone || '')}" placeholder="+995 599 00 00 00" data-t-field="phone" data-idx="${idx}" />
          </div>
          <div class="form-group">
            <label for="tenant-${idx}-email">${escapeHTML(dict['field.email'])}</label>
            <input type="email" id="tenant-${idx}-email" value="${escapeHTML(tenant.email || '')}" placeholder="tenant@example.com" data-t-field="email" data-idx="${idx}" />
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
      solidaryNotice.classList.toggle('hidden', !(this.state.tenants && this.state.tenants.length > 1));
    }
  }

  renderDynamicOccupants() {
    const container = document.getElementById('occupants-container');
    if (!container) return;
    container.replaceChildren();

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const removeLabel = dict['field.remove_tenant'] || 'Remove';
    const occupants = this.state.occupants || [];

    occupants.forEach((occ, idx) => {
      const row = document.createElement('div');
      row.className = 'dynamic-row';
      row.innerHTML = `
        <input type="text" placeholder="${escapeHTML(dict['field.occupant_name'])}" value="${escapeHTML(occ.name || '')}" data-occ-field="name" />
        <input type="text" placeholder="${escapeHTML(dict['field.occupant_id'])}" value="${escapeHTML(occ.id || '')}" data-occ-field="id" />
        <input type="text" placeholder="${escapeHTML(dict['field.occupant_rel'])}" value="${escapeHTML(occ.rel || '')}" data-occ-field="rel" />
        <button type="button" class="btn-icon btn-remove" title="${escapeHTML(removeLabel)}" aria-label="${escapeHTML(removeLabel)}">✕</button>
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
        <td data-label="${escapeHTML(dict['annex2.col_item'] || 'ნივთი')}"><input type="text" value="${escapeHTML(item.description || '')}" data-inv-field="description" placeholder="${escapeHTML(dict['placeholder.item_name'])}" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_qty'] || 'რაოდ.')}"><input type="number" inputmode="numeric" value="${escapeHTML(item.quantity || '1')}" class="table-input-qty" data-inv-field="quantity" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_serial'] || 'სერია')}"><input type="text" value="${escapeHTML(item.serial || '')}" placeholder="${escapeHTML(dict['placeholder.item_serial'])}" data-inv-field="serial" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_condition'] || 'მდგომარეობა')}">
          <select data-inv-field="condition">
            <option value="ideal" ${item.condition === 'ideal' ? 'selected' : ''}>${escapeHTML(idealLabel)}</option>
            <option value="good" ${item.condition === 'good' ? 'selected' : ''}>${escapeHTML(dict['annex2.cond_good'])}</option>
            <option value="normal" ${item.condition === 'normal' ? 'selected' : ''}>${escapeHTML(dict['annex2.cond_normal'])}</option>
            <option value="used" ${item.condition === 'used' ? 'selected' : ''}>${escapeHTML(dict['annex2.cond_used'])}</option>
          </select>
        </td>
        <td data-label="${escapeHTML(dict['annex2.col_note'] || 'შენიშვნა')}"><input type="text" value="${escapeHTML(item.note || '')}" placeholder="${escapeHTML(dict['placeholder.note'])}" data-inv-field="note" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${escapeHTML(dict['field.remove_tenant'])}" aria-label="${escapeHTML(dict['field.remove_tenant'] || 'Remove')}">✕</button></td>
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
      this.state.employment_equipment = structuredClone(this.state.equipment_list);
    }
    if (!Array.isArray(this.state.employment_equipment)) {
      this.state.employment_equipment = [];
    }
    const list = this.state.employment_equipment;

    list.forEach((eq, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="${escapeHTML(dict['table.col_name'])}"><input type="text" value="${escapeHTML(eq.name || '')}" data-emp-eq="name" placeholder="${escapeHTML(dict['placeholder.emp_eq_name'])}" /></td>
        <td data-label="${escapeHTML(dict['table.col_serial_no'])}"><input type="text" value="${escapeHTML(eq.serial_no || '')}" data-emp-eq="serial_no" placeholder="${escapeHTML(dict['placeholder.emp_eq_serial'])}" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_condition'])}"><input type="text" value="${escapeHTML(eq.condition || dict['placeholder.condition_new'])}" data-emp-eq="condition" placeholder="${escapeHTML(dict['placeholder.condition'])}" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_note'])}"><input type="text" value="${escapeHTML(eq.note || '')}" data-emp-eq="note" placeholder="${escapeHTML(dict['placeholder.emp_eq_note'])}" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${escapeHTML(removeLabel)}" aria-label="${escapeHTML(removeLabel)}">✕</button></td>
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
      this.state.vehicle_equipment = structuredClone(this.state.equipment_list);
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
        <td data-label="${escapeHTML(dict['table.col_name'])}"><input type="text" value="${escapeHTML(eq.item || '')}" data-eq-field="item" placeholder="${escapeHTML(dict['placeholder.veh_eq_item'])}" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_qty'])}"><input type="text" value="${escapeHTML(eq.quantity || '1')}" class="table-input-qty-sm" data-eq-field="quantity" /></td>
        <td data-label="${escapeHTML(dict['table.col_status'])}"><input type="text" value="${escapeHTML(eq.status || '')}" data-eq-field="status" placeholder="${escapeHTML(dict['placeholder.condition'])}" /></td>
        <td data-label="${escapeHTML(dict['annex2.col_note'])}"><input type="text" value="${escapeHTML(eq.note || '')}" data-eq-field="note" placeholder="${escapeHTML(dict['placeholder.note'])}" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${escapeHTML(removeLabel)}" aria-label="${escapeHTML(removeLabel)}">✕</button></td>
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
        <td data-label="№" class="table-cell-num">${idx + 1}</td>
        <td data-label="${escapeHTML(dict['table.col_date'])}"><input type="date" value="${escapeHTML(inst.date || '')}" data-inst-field="date" /></td>
        <td data-label="${escapeHTML(dict['table.col_installment'])}"><input type="number" value="${escapeHTML(inst.total || '')}" data-inst-field="total" placeholder="1000" /></td>
        <td data-label="${escapeHTML(dict['table.col_principal'])}"><input type="number" value="${escapeHTML(inst.principal || '')}" data-inst-field="principal" placeholder="900" /></td>
        <td data-label="${escapeHTML(dict['table.col_interest'])}"><input type="number" value="${escapeHTML(inst.interest || '0')}" data-inst-field="interest" placeholder="100" /></td>
        <td data-label="${escapeHTML(dict['table.col_remaining'])}"><input type="number" value="${escapeHTML(inst.remaining || '')}" data-inst-field="remaining" placeholder="5000" /></td>
        <td data-label=""><button type="button" class="btn-icon btn-remove" title="${escapeHTML(removeLabel)}" aria-label="${escapeHTML(removeLabel)}">✕</button></td>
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
    const isResidential = !this.state.meta?.docType || this.state.meta.docType === 'residential_lease';
    const firstFld = document.getElementById('first-month-field');
    const lastFld = document.getElementById('last-month-field');
    const depFld = document.getElementById('deposit-field');

    if (firstFld) firstFld.classList.remove('hidden');
    if (lastFld) lastFld.classList.toggle('hidden', !isResidential || !(type === 'first_last' || type === 'first_last_deposit'));
    if (depFld) depFld.classList.toggle('hidden', !(type === 'deposit' || type === 'first_last_deposit'));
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
    const docType = this.state.meta?.docType || 'residential_lease';
    const isResidential = docType === 'residential_lease';
    const isCommercial = docType === 'commercial_lease';
    const isVehicle = docType === 'vehicle_sale';
    const isEmployment = docType === 'employment_contract';
    const isRealEstate = docType === 'real_estate_sale';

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
    const isCadastralValid = (val) => /^[0-9]{2}(\.[0-9]{2,4}){3,6}(\.[A-Z0-9]{1,4})?$/i.test(val);
    const idMsg = dict['validation.id_invalid'] || dict['validation.id_11_digits'];
    const phoneMsg = dict['validation.phone_invalid'];
    const emailMsg = dict['validation.email_invalid'];
    const ibanMsg = dict['validation.iban_invalid'];

    if (isResidential || isCommercial) {
      // Lease Dates
      if (this.state.term?.start_date && this.state.term?.end_date) {
        const start = this.parseLocalIsoDate(this.state.term.start_date);
        const end = this.parseLocalIsoDate(this.state.term.end_date);
        const datesBad = !start || !end || end <= start;
        document.querySelectorAll('[data-path="term.end_date"]').forEach(endInput => {
          setFieldError(endInput, datesBad, dict['validation.dates_invalid']);
        });
      } else {
        document.querySelectorAll('[data-path="term.end_date"]').forEach(endInput => setFieldError(endInput, false));
      }

      validatePath('rent.iban', this.state.rent?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);
      validatePath('property.cadastral_code', this.state.property?.cadastral_code, v => !isCadastralValid(v), dict['validation.cadastral_invalid']);
    }

    if (isResidential) {
      // Landlord
      validatePath('landlord.id', this.state.landlord?.id, v => !isIdValid(v), idMsg);
      validatePath('landlord.phone', this.state.landlord?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('landlord.email', this.state.landlord?.email, v => !isEmailValid(v), emailMsg);

      // Tenant IDs, Phones and Emails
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
    } else if (isCommercial) {
      // Commercial Lessor, Lessee & Guarantor
      validatePath('commercial.lessor_id', this.state.commercial?.lessor_id, v => !isIdValid(v), idMsg);
      validatePath('commercial.lessor_phone', this.state.commercial?.lessor_phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('commercial.lessor_email', this.state.commercial?.lessor_email, v => !isEmailValid(v), emailMsg);
      validatePath('commercial.lessee_id', this.state.commercial?.lessee_id, v => !isIdValid(v), idMsg);
      validatePath('commercial.lessee_phone', this.state.commercial?.lessee_phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('commercial.lessee_email', this.state.commercial?.lessee_email, v => !isEmailValid(v), emailMsg);

      if (this.state.commercial?.guarantor_enabled) {
        validatePath('commercial.guarantor_id', this.state.commercial?.guarantor_id, v => !isIdValid(v), idMsg);
        validatePath('commercial.guarantor_phone', this.state.commercial?.guarantor_phone, v => !isPhoneValid(v), phoneMsg);
      } else {
        validatePath('commercial.guarantor_id', '', () => false, '');
        validatePath('commercial.guarantor_phone', '', () => false, '');
      }
    } else if (isVehicle) {
      // Seller & Buyer
      validatePath('seller.id', this.state.seller?.id, v => !isIdValid(v), idMsg);
      validatePath('seller.phone', this.state.seller?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('seller.email', this.state.seller?.email, v => !isEmailValid(v), emailMsg);
      validatePath('buyer.id', this.state.buyer?.id, v => !isIdValid(v), idMsg);
      validatePath('buyer.phone', this.state.buyer?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('buyer.email', this.state.buyer?.email, v => !isEmailValid(v), emailMsg);

      // Vehicle Validations
      validatePath('vehicle.vin', this.state.vehicle?.vin, v => !(v.length === 17 && /^[A-HJ-NPR-Z0-9]{17}$/i.test(v)), dict['validation.vin_invalid']);
      const maxYear = Math.max(2030, new Date().getFullYear() + 1);
      validatePath('vehicle.year', this.state.vehicle?.year, v => {
        if (!/^\d+$/.test(v)) return true;
        const yr = parseInt(v, 10);
        return isNaN(yr) || yr < 1950 || yr > maxYear;
      }, dict['validation.year_invalid']);
      validatePath('vehicle.mileage', this.state.vehicle?.mileage, v => {
        if (!/^\d+$/.test(v)) return true;
        const m = parseInt(v, 10);
        return isNaN(m) || m < 0 || m > 999999;
      }, dict['validation.mileage_invalid']);
      validatePath('vehicle.iban', this.state.vehicle?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);

      const customsWarn = document.getElementById('customs-status-warning');
      if (customsWarn) {
        const cs = this.state.vehicle?.customs_status;
        customsWarn.classList.toggle('hidden', !(cs === 'განუბაჟებელი' || cs === 'uncleared'));
      }
    } else if (isEmployment) {
      // Employment Contract Validations
      validatePath('employee.id', this.state.employee?.id, v => !isIdValid(v), idMsg);
      validatePath('employer.id', this.state.employer?.id, v => !isIdValid(v), idMsg);
      validatePath('employee.phone', this.state.employee?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('employee.email', this.state.employee?.email, v => !isEmailValid(v), emailMsg);
      validatePath('employee.iban', this.state.employee?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);
    } else if (isRealEstate) {
      // Seller & Buyer
      validatePath('seller.id', this.state.seller?.id, v => !isIdValid(v), idMsg);
      validatePath('seller.phone', this.state.seller?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('seller.email', this.state.seller?.email, v => !isEmailValid(v), emailMsg);
      validatePath('buyer.id', this.state.buyer?.id, v => !isIdValid(v), idMsg);
      validatePath('buyer.phone', this.state.buyer?.phone, v => !isPhoneValid(v), phoneMsg);
      validatePath('buyer.email', this.state.buyer?.email, v => !isEmailValid(v), emailMsg);

      // Real Estate Validations (Cadastral + IBAN)
      validatePath('real_estate.cadastral_code', this.state.real_estate?.cadastral_code, v => !isCadastralValid(v), dict['validation.cadastral_invalid']);
      validatePath('real_estate.iban', this.state.real_estate?.iban, v => !isValidGeorgianIBAN(v), ibanMsg);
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
    if (this._validationTimer) clearTimeout(this._validationTimer);
    this._validationTimer = setTimeout(() => {
      this._validationTimer = null;
      this.validateForm();
      this.updateFormProgress();
    }, 80);

    if (this.saveTimeout) clearTimeout(this.saveTimeout);
    this.saveTimeout = setTimeout(() => {
      StorageManager.saveData(this.state);
    }, 400);

    if (this.onChange) {
      this.onChange(this.state);
    }
  }
}
