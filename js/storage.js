/**
 * LocalStorage, Drafts & Data Model Manager
 */

export const STORAGE_KEY = 'legal_contract_generator_v2';
export const DRAFTS_KEY = 'legal_contract_drafts_v2';
export const ACTIVE_DRAFT_KEY = 'legal_contract_active_draft_id';

export const DEFAULT_FORM_DATA = {
  meta: {
    uiLanguage: 'ka',
    previewLanguage: 'ka',
    theme: 'system',
    city: 'თბილისი',
    agreement_date: new Date().toISOString().split('T')[0]
  },
  landlord: {
    name: 'გიორგი მაისურაძე',
    id: '01024056789',
    address: 'ქ. თბილისი, ი. ჭავჭავაძის გამზ. №15, ბინა 4',
    phone: '+995 599 11 22 33',
    email: 'giorgi.landlord@gmail.com',
    signature: ''
  },
  tenants: [
    {
      name: 'დავით ბერიძე',
      id: '01019087654',
      address: 'ქ. თბილისი, ალ. ყაზბეგის გამზ. №24, ბინა 18',
      phone: '+995 595 44 55 66',
      email: 'davit.tenant@gmail.com',
      signature: ''
    }
  ],
  property: {
    address: 'ქ. თბილისი, ვაკე, ი. აბაშიძის ქ. №42, ბინა 10',
    cadastral_code: '01.14.03.012.045.01.010',
    area: '85',
    rooms: '3',
    floor: '4 / 8',
    has_additional_space: true,
    additional_space: 'საპარკინგე ადგილი №10'
  },
  rent: {
    currency: 'GEL',
    payment_method: 'bank', // 'bank' or 'cash'
    guarantee_type: 'first_last', // 'first_last', 'deposit', 'first_last_deposit', 'first_only'
    has_deposit: false,
    last_month_rent: '1800', // 'GEL', 'USD', 'EUR'
    amount: '1800',
    payment_day: '1',
    first_month_rent: '1800',
    deposit_amount: '1800',
    bank_name: 'საქართველოს ბანკი (Bank of Georgia)',
    iban: 'GE00BG0000000123456789',
    beneficiary: 'გიორგი მაისურაძე'
  },
  term: {
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    duration_months: '12',
    auto_renewal: true,
    include_registration_clause: true,
    registration_cost_bearer: 'both'
  },
  occupants: [
    { name: 'ანა ბერიძე', id: '01027098123', rel: 'მეუღლე' }
  ],
  rules: {
    pets_allowed: false,
    smoking_allowed: false,
    sublease_allowed: false,
    quiet_hours: '23:00 — 08:00',
    keys_apartment: '2',
    keys_building: '2'
  },
  utilities: {
    electricity: true,
    water: true,
    gas: true,
    cleaning: true,
    maintenance: true,
    internet: true,
    elevator: true
  },
  annexes: {
    include_annex_1: true,
    include_annex_2: true,
    include_annex_3: true
  },
  handover: {
    act_type: 'delivery', // 'delivery' or 'return'
    meters: {
      electricity: { number: 'E-984210', reading: '14520' },
      cold_water: { number: 'W-33120', reading: '342' },
      hot_water: { number: '', reading: '' },
      gas: { number: 'G-77412', reading: '1890' }
    },
    cleanliness: 'clean_yes',
    defects: [
      { description: 'მცირე ნაკაწრი მისაღები ოთახის იატაკზე კუთხეში' }
    ],
    photos: [] // Base64 image data strings
  },
  inventory: [
    { description: 'მაცივარი (Samsung No-Frost)', quantity: '1', serial: 'RB34T602FSA', condition: 'good', note: 'მუშა მდგომარეობაში' },
    { description: 'სარეცხი მანქანა (LG 7kg)', quantity: '1', serial: 'F2J3HS2W', condition: 'good', note: 'უნაკლო' },
    { description: 'გაზქურა / ღუმელი (Bosch)', quantity: '1', serial: 'HGA128D20', condition: 'good', note: 'სუფთა' },
    { description: 'კონდიციონერი (Midea Inverter 12k)', quantity: '1', serial: 'MSAFB-12HRN1', condition: 'good', note: 'პულტით' },
    { description: 'ცენტრალური გათბობის ქვაბი (Ariston)', quantity: '1', serial: 'CLAS X 24', condition: 'good', note: 'გამართული' },
    { description: 'ტელევიზორი (Sony 55" 4K Smart)', quantity: '1', serial: 'KD-55X80J', condition: 'good', note: 'პულტით და სადგამით' },
    { description: 'დივანი გასაშლელი (რუხი ნაჭერი)', quantity: '1', serial: '', condition: 'good', note: '2 ბალიშით' },
    { description: 'ორსაწოლიანი საწოლი მატრასით (160x200)', quantity: '1', serial: '', condition: 'good', note: 'ორთოპედიული' },
    { description: 'გარდერობი (3-კარიანი სარკით)', quantity: '1', serial: '', condition: 'good', note: 'საძინებელში' },
    { description: 'სასადილო მაგიდა და 4 სკამი', quantity: '1', serial: '', condition: 'good', note: 'ხის' },
    { description: 'Wi-Fi როუტერი (TP-Link)', quantity: '1', serial: 'Archer C6', condition: 'good', note: 'კვების ბლოკით' }
  ]
};

export const EMPTY_FORM_DATA = {
  meta: {
    uiLanguage: 'ka',
    previewLanguage: 'ka',
    theme: 'system',
    city: 'თბილისი',
    agreement_date: new Date().toISOString().split('T')[0]
  },
  landlord: {
    name: '',
    id: '',
    address: '',
    phone: '',
    email: '',
    signature: ''
  },
  tenants: [
    {
      name: '',
      id: '',
      address: '',
      phone: '',
      email: '',
      signature: ''
    }
  ],
  property: {
    address: '',
    cadastral_code: '',
    area: '',
    rooms: '',
    floor: '',
    has_additional_space: false,
    additional_space: ''
  },
  rent: {
    currency: 'GEL',
    payment_method: 'bank',
    guarantee_type: 'first_last',
    has_deposit: false,
    last_month_rent: '',
    amount: '',
    payment_day: '1',
    first_month_rent: '',
    deposit_amount: '',
    bank_name: '',
    iban: '',
    beneficiary: ''
  },
  term: {
    start_date: new Date().toISOString().split('T')[0],
    end_date: '',
    duration_months: '12',
    auto_renewal: true,
    include_registration_clause: true,
    registration_cost_bearer: 'both'
  },
  occupants: [],
  rules: {
    pets_allowed: false,
    smoking_allowed: false,
    sublease_allowed: false,
    quiet_hours: '23:00 — 08:00',
    keys_apartment: '2',
    keys_building: '2'
  },
  utilities: {
    electricity: true,
    water: true,
    gas: true,
    cleaning: true,
    maintenance: true,
    internet: true,
    elevator: true
  },
  annexes: {
    include_annex_1: true,
    include_annex_2: true,
    include_annex_3: true
  },
  handover: {
    act_type: 'delivery',
    meters: {
      electricity: { number: '', reading: '' },
      cold_water: { number: '', reading: '' },
      hot_water: { number: '', reading: '' },
      gas: { number: '', reading: '' }
    },
    cleanliness: 'clean_yes',
    defects: [],
    photos: []
  },
  inventory: []
};

export function getEmptyFormData(metaOverrides = {}) {
  const empty = JSON.parse(JSON.stringify(EMPTY_FORM_DATA));
  const today = new Date().toISOString().split('T')[0];
  empty.meta.agreement_date = today;
  empty.term.start_date = today;
  if (metaOverrides && typeof metaOverrides === 'object') {
    empty.meta = Object.assign({}, empty.meta, metaOverrides);
  }
  return empty;
}

export function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  const result = Array.isArray(target) ? [...target] : Object.assign({}, target);

  Object.keys(source).forEach(key => {
    const sVal = source[key];
    const tVal = target ? target[key] : undefined;

    if (sVal !== undefined && sVal !== null) {
      if (typeof sVal === 'object' && !Array.isArray(sVal) && typeof tVal === 'object' && !Array.isArray(tVal)) {
        result[key] = deepMerge(tVal, sVal);
      } else {
        result[key] = sVal;
      }
    }
  });
  return result;
}

export class StorageManager {
  static loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_FORM_DATA));
      const parsed = JSON.parse(raw);
      return deepMerge(EMPTY_FORM_DATA, parsed);
    } catch (e) {
      console.error('Error loading data from localStorage', e);
      return JSON.parse(JSON.stringify(DEFAULT_FORM_DATA));
    }
  }

  static saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      // Also update active draft if exists
      const activeId = DraftsManager.getActiveDraftId();
      if (activeId) {
        DraftsManager.updateDraftData(activeId, data);
      }
      return true;
    } catch (e) {
      console.warn('Error saving data to localStorage, attempting quota recovery', e);
      try {
        const fallbackData = JSON.parse(JSON.stringify(data));
        if (fallbackData.handover && Array.isArray(fallbackData.handover.photos) && fallbackData.handover.photos.length > 0) {
          fallbackData.handover.photos = fallbackData.handover.photos.slice(0, 4);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackData));
          return true;
        }
      } catch (innerErr) {
        console.error('LocalStorage critical save error', innerErr);
      }
      return false;
    }
  }

  static clearData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (e) {
      console.error('Error clearing localStorage', e);
      return false;
    }
  }

  static exportBackup(data) {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toISOString().split('T')[0];
    a.href = url;
    a.download = `contract_backup_${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  static sanitizeData(incoming) {
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
      return getEmptyFormData();
    }
    const base = getEmptyFormData();

    // Deep merge helper with strict type-safety
    const mergeDeep = (target, source) => {
      if (!source || typeof source !== 'object') return target;
      for (const key of Object.keys(source)) {
        if (source[key] === null || source[key] === undefined) continue;
        if (typeof target[key] === 'object' && target[key] !== null && !Array.isArray(target[key])) {
          if (typeof source[key] === 'object' && !Array.isArray(source[key])) {
            mergeDeep(target[key], source[key]);
          }
        } else if (Array.isArray(target[key])) {
          if (Array.isArray(source[key])) {
            target[key] = source[key].filter(item => item !== null && item !== undefined);
          }
        } else if (typeof target[key] === 'boolean') {
          target[key] = Boolean(source[key]);
        } else if (typeof target[key] === 'number') {
          const num = Number(source[key]);
          target[key] = isNaN(num) ? target[key] : num;
        } else {
          target[key] = typeof source[key] === 'string' ? source[key].trim() : String(source[key] || '');
        }
      }
      return target;
    };

    const sanitized = mergeDeep(base, incoming);

    // Ensure valid string formats for key metadata
    if (typeof sanitized.meta !== 'object' || sanitized.meta === null) {
      sanitized.meta = JSON.parse(JSON.stringify(EMPTY_FORM_DATA.meta));
    }
    sanitized.meta.previewLanguage = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'].includes(sanitized.meta.previewLanguage) ? sanitized.meta.previewLanguage : 'ka';
    sanitized.meta.uiLanguage = ['ka', 'en', 'ru'].includes(sanitized.meta.uiLanguage) ? sanitized.meta.uiLanguage : 'ka';

    // Ensure array structures
    if (!Array.isArray(sanitized.tenants) || sanitized.tenants.length === 0) {
      sanitized.tenants = [{ name: '', id: '', address: '', phone: '', email: '', signature: '' }];
    } else {
      sanitized.tenants = sanitized.tenants.map(t => ({
        name: typeof t?.name === 'string' ? t.name : '',
        id: typeof t?.id === 'string' ? t.id : '',
        address: typeof t?.address === 'string' ? t.address : '',
        phone: typeof t?.phone === 'string' ? t.phone : '',
        email: typeof t?.email === 'string' ? t.email : '',
        signature: typeof t?.signature === 'string' ? t.signature : ''
      }));
    }

    if (!Array.isArray(sanitized.occupants)) sanitized.occupants = [];
    else sanitized.occupants = sanitized.occupants.map(o => ({
      name: typeof o?.name === 'string' ? o.name : '',
      id: typeof o?.id === 'string' ? o.id : '',
      rel: typeof o?.rel === 'string' ? o.rel : ''
    }));

    if (!Array.isArray(sanitized.inventory)) sanitized.inventory = [];
    else sanitized.inventory = sanitized.inventory.map(i => ({
      description: typeof i?.description === 'string' ? i.description : '',
      quantity: typeof i?.quantity === 'string' || typeof i?.quantity === 'number' ? String(i.quantity) : '1',
      serial: typeof i?.serial === 'string' ? i.serial : '',
      condition: typeof i?.condition === 'string' ? i.condition : 'good',
      note: typeof i?.note === 'string' ? i.note : ''
    }));

    if (!sanitized.handover || typeof sanitized.handover !== 'object') {
      sanitized.handover = JSON.parse(JSON.stringify(EMPTY_FORM_DATA.handover));
    }
    if (!Array.isArray(sanitized.handover.defects)) sanitized.handover.defects = [];
    else sanitized.handover.defects = sanitized.handover.defects.map(d => ({
      description: typeof d?.description === 'string' ? d.description : ''
    }));

    if (!Array.isArray(sanitized.handover.photos)) sanitized.handover.photos = [];
    else {
      sanitized.handover.photos = sanitized.handover.photos.filter(p => typeof p === 'string' && p.startsWith('data:image/')).slice(0, 8);
    }

    return sanitized;
  }

  static importBackup(file, callback) {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const cleanData = StorageManager.sanitizeData(parsed);
        StorageManager.saveData(cleanData);
        callback(null, cleanData);
      } catch (err) {
        callback(err, null);
      }
    };
    reader.readAsText(file);
  }
}

export class DraftsManager {
  static listDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      if (!raw) {
        // Initialize with default draft
        const initList = [
          {
            id: 'draft_default',
            name: 'ვაკის ბინა (სტანდარტული)',
            updatedAt: new Date().toISOString(),
            data: JSON.parse(JSON.stringify(DEFAULT_FORM_DATA))
          }
        ];
        localStorage.setItem(DRAFTS_KEY, JSON.stringify(initList));
        return initList;
      }
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  static saveDraftsList(list) {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(list));
  }

  static getActiveDraftId() {
    return localStorage.getItem(ACTIVE_DRAFT_KEY) || 'draft_default';
  }

  static setActiveDraftId(id) {
    localStorage.setItem(ACTIVE_DRAFT_KEY, id);
  }

  static createNewDraft(name = 'ახალი ხელშეკრულება') {
    const drafts = this.listDrafts();
    const newId = 'draft_' + Date.now();
    const newDraft = {
      id: newId,
      name: name,
      updatedAt: new Date().toISOString(),
      data: getEmptyFormData()
    };
    drafts.push(newDraft);
    this.saveDraftsList(drafts);
    this.setActiveDraftId(newId);
    return newDraft;
  }

  static duplicateDraft(id, newName) {
    const drafts = this.listDrafts();
    const target = drafts.find(d => d.id === id);
    if (!target) return null;
    const newId = 'draft_' + Date.now();
    const cloned = {
      id: newId,
      name: newName || `${target.name} (ასლი)`,
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(target.data))
    };
    drafts.push(cloned);
    this.saveDraftsList(drafts);
    return cloned;
  }

  static deleteDraft(id) {
    let drafts = this.listDrafts();
    if (drafts.length <= 1) return false; // Prevent deleting last draft
    drafts = drafts.filter(d => d.id !== id);
    this.saveDraftsList(drafts);
    if (this.getActiveDraftId() === id) {
      this.setActiveDraftId(drafts[0].id);
    }
    return true;
  }

  static updateDraftData(id, data) {
    const drafts = this.listDrafts();
    const idx = drafts.findIndex(d => d.id === id);
    if (idx !== -1) {
      drafts[idx].data = JSON.parse(JSON.stringify(data));
      drafts[idx].updatedAt = new Date().toISOString();
      this.saveDraftsList(drafts);
    }
  }

  static renameDraft(id, newName) {
    const drafts = this.listDrafts();
    const idx = drafts.findIndex(d => d.id === id);
    if (idx !== -1) {
      drafts[idx].name = newName;
      drafts[idx].updatedAt = new Date().toISOString();
      this.saveDraftsList(drafts);
    }
  }
}

export class PresetsManager {
  static getPreset(type) {
    const base = JSON.parse(JSON.stringify(DEFAULT_FORM_DATA));
    if (type === 'standard') {
      base.term.duration_months = '12';
      base.term.auto_renewal = true;
      base.rent.currency = 'GEL';
      base.rules.pets_allowed = false;
      base.rules.smoking_allowed = false;
      base.rules.sublease_allowed = false;
    } else if (type === 'short_term') {
      base.term.duration_months = '6';
      base.term.auto_renewal = false;
      base.rent.currency = 'GEL';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 2);
    } else if (type === 'pet_friendly') {
      base.rules.pets_allowed = true;
      base.rules.smoking_allowed = true;
      base.rent.currency = 'USD';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 1.5);
    } else if (type === 'commercial' || type === 'premium') {
      base.rent.currency = 'USD';
      base.rent.amount = '2500';
      base.rent.deposit_amount = '2500';
      base.rules.pets_allowed = true;
      base.rules.smoking_allowed = true;
      base.rules.sublease_allowed = true;
    }
    return base;
  }
}

export class LinkShare {
  static generateShareLink(data) {
    try {
      const cleanData = JSON.parse(JSON.stringify(data));
      // Remove heavy photo attachments from share URL to keep link compact
      if (cleanData.handover && cleanData.handover.photos) {
        cleanData.handover.photos = [];
      }
      const jsonStr = JSON.stringify(cleanData);
      const encoded = btoa(encodeURIComponent(jsonStr));
      const url = new URL(window.location.href);
      url.hash = 'share=' + encoded;
      return url.toString();
    } catch (e) {
      console.error('Error creating share link', e);
      return window.location.href;
    }
  }

  static loadFromShareLink() {
    try {
      const hash = window.location.hash;
      if (!hash || !hash.includes('share=')) return null;
      const encoded = hash.split('share=')[1];
      if (!encoded) return null;
      const jsonStr = decodeURIComponent(atob(encoded));
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error('Error decoding share link', e);
      return null;
    }
  }
}
