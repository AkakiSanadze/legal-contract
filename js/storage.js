/**
 * LocalStorage, Drafts & Data Model Manager
 */

import { safeImageDataUrl } from './security.js';

export const STORAGE_KEY = 'legal_contract_generator_v3';
export const DRAFTS_KEY = 'legal_contract_drafts_v3';
export const ACTIVE_DRAFT_KEY = 'legal_contract_active_draft_id_v3';
const RE_SEEDED_FLAG_KEY = 'legal_contract_re_seeded_v1';

export const PRESETS_BY_DOCTYPE = {
  real_estate_sale: ['real_estate_apartment', 'real_estate_advance', 'real_estate_mortgage', 'real_estate_land', 'real_estate_commercial'],
  residential_lease: ['standard', 'short_term', 'pet_friendly', 'premium_residential'],
  commercial_lease: ['commercial_office', 'commercial_retail', 'commercial_premium'],
  vehicle_sale: ['vehicle_standard', 'vehicle_advance', 'vehicle_installment', 'vehicle_dealer', 'vehicle_imported'],
  employment_contract: ['employment_tech', 'employment_sales', 'employment_fixed']
};

export function addMonthsIsoDate(isoDateStr, months) {
  const m = String(isoDateStr || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const mNum = months === undefined || months === null || months === '' ? 0 : Number(months);
  if (!Number.isFinite(mNum)) return '';
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  const target = new Date(year, month + mNum, 1);
  const lastDayOfTargetMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(day, lastDayOfTargetMonth));
  const y = String(target.getFullYear()).padStart(4, '0');
  const mo = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${mo}-${d}`;
}

export const DEFAULT_RESIDENTIAL_DATA = {
  meta: {
    docType: 'residential_lease',
    contract_number: '№ RES-01/2026',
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
    payment_method: 'bank',
    guarantee_type: 'first_last',
    has_deposit: false,
    last_month_rent: '1800',
    amount: '1800',
    payment_day: '1',
    first_month_rent: '1800',
    deposit_amount: '1800',
    bank_name: 'საქართველოს ბანკი (Bank of Georgia)',
    iban: 'GE59BG0000000123456789',
    beneficiary: 'გიორგი მაისურაძე'
  },
  term: {
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    duration_months: '12',
    notice_period_days: '30',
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
    act_type: 'delivery',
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
    keys_count: '2',
    photos: []
  },
  inventory: [
    { description: 'მაცივარი Samsung (No Frost)', quantity: '1', serial: 'SN-994102', condition: 'ideal', note: 'ახალი' },
    { description: 'სარეცხი მანქანა Bosch 7kg', quantity: '1', serial: 'SN-332104', condition: 'normal', note: 'მუშა მდგომარეობაში' },
    { description: 'კონდიციონერი Gree Inverter', quantity: '1', serial: 'SN-110294', condition: 'ideal', note: 'დისტანციური პულტით' },
    { description: 'ტელევიზორი LG 55" 4K Smart TV', quantity: '1', serial: 'SN-884210', condition: 'ideal', note: 'პულტით და კედლის საკიდით' }
  ],
  commercial: {}
};

export const DEFAULT_COMMERCIAL_DATA = {
  meta: {
    docType: 'commercial_lease',
    contract_number: '№ COM-01/2026',
    uiLanguage: 'ka',
    previewLanguage: 'ka',
    theme: 'system',
    city: 'თბილისი',
    agreement_date: new Date().toISOString().split('T')[0]
  },
  landlord: {
    name: 'შპს „ვაკე პლაზა დეველოპმენტი“',
    id: '405128944',
    address: 'ქ. თბილისი, ვაკე, ი. ჭავჭავაძის გამზ. №37M',
    phone: '+995 32 2 40 50 60',
    email: 'leasing@vakeplaza.ge',
    signature: ''
  },
  tenants: [
    {
      name: 'შპს „ნექსთ ჯენერეიშენ თექნოლოჯის“',
      id: '406214556',
      address: 'ქ. თბილისი, საბურთალო, ალ. ყაზბეგის გამზ. №24',
      phone: '+995 599 44 77 88',
      email: 'contact@nextgen-tech.ge',
      signature: ''
    }
  ],
  commercial: {
    lessor_legal_form: 'შპს „ვაკე პლაზა დეველოპმენტი“',
    lessor_id: '405128944',
    lessor_vat_id: '405128944',
    lessor_has_vat: true,
    lessor_address: 'ქ. თბილისი, ვაკე, ი. ჭავჭავაძის გამზ. №37M, ბიზნეს ცენტრი',
    lessor_phone: '+995 32 2 40 50 60',
    lessor_email: 'leasing@vakeplaza.ge',
    lessor_rep_title: 'გენერალური დირექტორის',
    lessor_rep_name: 'ირაკლი კობიაშვილი',
    lessor_signature: '',

    lessee_legal_form: 'შპს „ნექსთ ჯენერეიშენ თექნოლოჯის“',
    lessee_id: '406214556',
    lessee_vat_id: '406214556',
    lessee_has_vat: true,
    lessee_address: 'ქ. თბილისი, საბურთალო, ალ. ყაზბეგის გამზ. №24',
    lessee_phone: '+995 599 44 77 88',
    lessee_email: 'contact@nextgen-tech.ge',
    lessee_rep_title: 'დირექტორის',
    lessee_rep_name: 'ნიკოლოზ გელოვანი',
    lessee_signature: '',

    cadastral_purpose: 'არასაცხოვრებელი / კომერციული საოფისე',
    additional_area: 'საპარკინგე ადგილი №12 და №13 (მიწისქვეშა პარკინგი, სართული -1)',
    common_areas: 'ცენტრალური ჰოლი, სამგზავრო და სატვირთო ლიფტები, სადარბაზო, მიმღები სივრცე',
    business_purpose: 'საინფორმაციო ტექნოლოგიების, პროგრამული უზრუნველყოფის და საკონსულტაციო საოფისე საქმიანობა',
    operating_hours: '08:00 — 22:00',
    has_signage_permission: true,
    sublease_allowed: false,

    tax_condition_type: 'includes_vat',
    tax_condition: 'შეიცავს კანონით დადგენილ დღგ-ს',
    first_month_rent: '2800',
    last_month_rent_prepaid: false,
    last_month_rent: '2800',

    fitout_enabled: true,
    fitout_days: '14',
    fitout_rent_condition: 'არ ირიცხება',

    indexation_enabled: true,
    indexation_period: '12',
    indexation_percent: '5',
    indexation_method: 'ყოველ 12 თვეში 5%-ით ინდექსაცია',

    cam_enabled: true,
    cam_rule: 'ფართის საერთო ფართობის პროპორციულად (1 კვ.მ = 3.5 GEL)',
    cam_payer: 'მოიჯარე',
    reimburse_days: '5',
    shortage_days: '5',
    deposit_return_days: '7',

    insurance_required: true,
    liability_insurance_amount: '50 000',
    insurance_proof_days: '10',

    guarantor_enabled: false,
    guarantor_name: 'გიორგი ასათიანი',
    guarantor_id: '01024099881',
    guarantor_phone: '+995 599 11 00 22',
    guarantor_address: 'ქ. თბილისი, ალ. ყაზბეგის გამზ. №14',
    guarantor_signature: '',

    return_condition: 'მიღებისას არსებული მდგომარეობით, ბუნებრივი ცვეთის გათვალისწინებით',
    cure_days: '7',
    nonpayment_days: '10',
    vacate_days: '10',

    early_exit_enabled: true,
    early_exit_notice: '60',
    early_exit_penalty: '1 (ერთი) თვის საიჯარო ქირის ოდენობით',

    meter_electricity_no: 'E-88912',
    meter_gas_no: 'G-33104',
    meter_water_no: 'W-99411',
    keys_count: '4',
    access_chips: '6',
    alarm_access: 'უსაფრთხოების დაშვების კოდები და ბარათები გადაცემულია სრულად',
    defects_list: 'არ აღენიშნება, ფართი შეესაბამება საექსპლუატაციო სტანდარტებს',
    photo_fix: 'ფოტოფიქსაცია დართულია ელექტრონულად (მიღება-ჩაბარების აქტი)'
  },
  property: {
    address: 'ქ. თბილისი, ვაკე, ი. ჭავჭავაძის გამზ. №37M, ბიზნეს ცენტრი „ვაკე პლაზა“, სართული 4, საოფისე ფართი №402',
    cadastral_code: '01.14.05.022.012.01.402',
    area: '150',
    rooms: '5',
    floor: '4 / 12',
    has_additional_space: true,
    additional_space: 'საპარკინგე ადგილი №12 და №13'
  },
  rent: {
    currency: 'USD',
    payment_method: 'bank',
    guarantee_type: 'deposit',
    has_deposit: true,
    last_month_rent: '2800',
    amount: '2800',
    payment_day: '5',
    first_month_rent: '2800',
    deposit_amount: '5600',
    bank_name: 'თიბისი ბანკი (TBC Bank)',
    iban: 'GE03TB7700000123456789',
    beneficiary: 'შპს „ვაკე პლაზა დეველოპმენტი“'
  },
  term: {
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    duration_months: '12',
    notice_period_days: '30',
    auto_renewal: true,
    include_registration_clause: true,
    registration_cost_bearer: 'both'
  },
  occupants: [],
  rules: {
    pets_allowed: false,
    smoking_allowed: false,
    sublease_allowed: false,
    quiet_hours: '22:00 — 08:00',
    keys_apartment: '3',
    keys_building: '4'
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
    include_annex_3: false
  },
  handover: {
    act_type: 'delivery',
    meters: {
      electricity: { number: 'E-99210', reading: '35400' },
      cold_water: { number: 'W-12055', reading: '840' },
      hot_water: { number: '', reading: '' },
      gas: { number: 'G-44102', reading: '3100' }
    },
    cleanliness: 'clean_yes',
    defects: [],
    keys_count: '3',
    photos: []
  },
  inventory: [
    { description: 'საოფისე სამუშაო მაგიდები (Workstation)', quantity: '12', serial: 'WS-2026', condition: 'ideal', note: 'ერგონომიული' },
    { description: 'საოფისე სავარძლები (Executive & Mesh)', quantity: '14', serial: 'CH-880', condition: 'ideal', note: 'შავი' },
    { description: 'საკონფერენციო მაგიდა და 8 სკამი', quantity: '1', serial: 'CONF-01', condition: 'ideal', note: 'მუხის ზედაპირით' },
    { description: 'კონდიცირების ცენტრალური სისტემა VRF', quantity: '2', serial: 'VRF-440', condition: 'ideal', note: 'სრულად გამართული' }
  ]
};


export const DEFAULT_EMPLOYMENT_DATA = {
  meta: {
    docType: 'employment_contract',
    contract_number: '№ EMP-01/2026',
    uiLanguage: 'ka',
    previewLanguage: 'ka',
    theme: 'system',
    city: 'თბილისი',
    agreement_date: new Date().toISOString().split('T')[0]
  },
  employer: {
    name: 'შპს „ინოვაციური ტექნოლოგიები“',
    legal_form: 'შეზღუდული პასუხისმგებლობის საზოგადოება',
    id: '405123456',
    address: 'ქ. თბილისი, ვაკე, ი. ჭავჭავაძის გამზ. №37მ, მე-4 სართული',
    phone: '+995 32 2 10 20 30',
    email: 'hr@innovativetech.ge',
    rep_name: 'გიორგი მაისურაძე',
    rep_title: 'დირექტორი',
    signature: ''
  },
  employee: {
    name: 'ნიკოლოზ ბერიძე',
    id: '01024098765',
    address: 'ქ. თბილისი, საბურთალო, ვაჟა-ფშაველას გამზ. №20, ბინა 45',
    phone: '+995 599 12 34 56',
    email: 'nikoloz.beridze@gmail.com',
    bank_name: 'საქართველოს ბანკი (Bank of Georgia)',
    iban: 'GE11BG0000000987654321',
    signature: ''
  },
  employment: {
    position: 'უფროსი პროგრამული ინჟინერი (Senior Software Engineer)',
    department: 'პროგრამული უზრუნველყოფის განვითარების დეპარტამენტი',
    supervisor_title: 'ტექნიკური დირექტორი (CTO)',
    supervisor_name: 'დავით კვარაცხელია',
    
    workplace_format: 'hybrid', // office, remote, hybrid
    workplace_address: 'ქ. თბილისი, ი. ჭავჭავაძის გამზ. №37მ და დისტანციურად შეთანხმებული გრაფიკით',
    
    start_date: new Date().toISOString().split('T')[0],
    term_type: 'indefinite', // indefinite, fixed_term
    is_fixed_term: false,
    end_date: '',
    fixed_term_reason: 'კონკრეტული პროექტის ხანგრძლივობა (შრომის კოდექსის მე-12 მუხლი)',
    
    probation_enabled: true,
    probation_months: '3',
    
    work_hours_per_week: '40',
    work_days_per_week: '5',
    work_hours_daily: '10:00 — 19:00',
    break_duration: '1 საათი',
    rest_days: 'შაბათი და კვირა',
    
    salary: '4500',
    currency: 'GEL',
    salary_type: 'gross', // gross, net
    salary_pay_day: '5',
    
    bonus_enabled: true,
    bonus_conditions: 'კვარტალური ბონუსი კომპანიის მიზნებისა და ინდივიდუალური KPI მაჩვენებლების შესრულების მიხედვით',
    
    paid_vacation_days: '24',
    unpaid_vacation_days: '15',
    confidentiality_duration: '3',
    
    job_duties: 'პროგრამული სისტემების არქიტექტურის შექმნა, კოდის წერა, ტესტირება და დეველოპერთა გუნდის მენტორობა'
  },
  employment_equipment: [
    { name: 'ლეპტოპი Apple MacBook Pro 16" M3 Pro', serial_no: 'C02G45XYZ890', condition: 'ახალი / იდეალური', note: 'დამტენითა და ჩანთით' },
    { name: 'მონიტორი Dell UltraSharp 27" 4K', serial_no: 'CN-0K987-12345', condition: 'ახალი / იდეალური', note: 'კაბელებით' },
    { name: 'ელექტრონული საშვი / საოფისე წვდომის ბარათი', serial_no: 'CARD-77889', condition: 'იდეალური', note: 'მთავარი ოფისი' }
  ],
  vehicle_equipment: [],
  equipment_list: [],
  annexes: {
    include_annex_1: true,
    include_annex_2: true,
    include_annex_3: true
  },
  landlord: {},
  tenants: [],
  occupants: [],
  property: {},
  rent: {},
  term: {},
  rules: {},
  utilities: {},
  inventory: [],
  handover: {},
  seller: {},
  buyer: {},
  vehicle: {},
  commercial: {}
};

export const DEFAULT_VEHICLE_DATA = {
  meta: {
    docType: 'vehicle_sale',
    contract_number: '№ AUTO-01/2026',
    uiLanguage: 'ka',
    previewLanguage: 'ka',
    theme: 'system',
    city: 'თბილისი',
    agreement_date: new Date().toISOString().split('T')[0]
  },
  seller: {
    name: 'ლევან კვარაცხელია',
    legal_form: 'individual',
    id: '01019054321',
    address: 'ქ. თბილისი, ვაჟა-ფშაველას გამზ. №45, ბინა 12',
    phone: '+995 599 88 77 66',
    email: 'levan.kvara@gmail.com',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    rep_basis: '',
    signature: ''
  },
  buyer: {
    name: 'გიორგი დათუაშვილი',
    legal_form: 'individual',
    id: '01024099887',
    address: 'ქ. თბილისი, ი. ჭავჭავაძის გამზ. №60, ბინა 33',
    phone: '+995 595 11 33 55',
    email: 'giorgi.datuashvili@gmail.com',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    rep_basis: '',
    signature: ''
  },
  vehicle: {
    make: 'Toyota',
    model: 'RAV4 Hybrid AWD',
    year: '2021',
    vin: 'JTMBFREV3MD123456',
    engine_no: 'M20A-FKS-984210',
    body_type: 'ქროსოვერი (SUV)',
    color: 'თეთრი მეტალიკი (White Pearl)',
    fuel: 'ბენზინი (ჰიბრიდი)',
    engine_volume: '2.5 ლ',
    power: '219 ცხ.ძ.',
    category: 'M1',
    seats: '5',
    mileage: '48500',
    plate_number: 'GA-777-AG',
    reg_cert: 'AB-1234567',
    origin: 'აშშ / საქართველო',
    customs_status: 'განბაჟებული',

    has_co_sellers: false,
    co_sellers: [],
    multiple_buyers: false,
    co_buyers: [],

    price: '68000',
    currency: 'GEL',
    tax_condition_type: 'exempt',
    tax_condition: 'თავისუფლდება დღგ-ისგან',
    payment_model: 'full',
    payment_method: 'bank',
    bank_name: 'თიბისი ბანკი (TBC Bank)',
    iban: 'GE29TB7000000123456789',
    account_holder: 'ლევან კვარაცხელია',

    advance_amount: '10000',
    remainder_amount: '58000',
    remainder_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    refund_days: '3',

    installment_grace_days: '10',

    condition_type: 'used',
    warranty_model: 'as_is',
    warranty_days: '30',
    warranty_km: '2000',
    warranty_units: 'ძრავი და გადაცემათა კოლოფი',
    factory_warranty: 'არ ვრცელდება',

    test_drive: 'passed',
    independent_inspection: 'ჩატარდა მყიდველის მიერ უფლებამოსილ ავტოსერვისში',
    accident_disclosure: 'საქართველოში ავარია არ დაფიქსირებულა',
    body_repair: 'მცირე კოსმეტიკური ღებვა წინა ბამპერზე',
    modifications: 'ქარხნული, გაზის აპარატურა არ აყენია',
    commercial_use: 'ტაქსად ან გაქირავებაში არ გამოყენებულა',
    warning_lights: 'მაჩვენებელთა დაფაზე გამაფრთხილებელი ნათურები არ ანთია',
    tech_until: '2027-05-15',
    insurance_info: 'მოქმედი სამოქალაქო პასუხისმგებლობის დაზღვევა',

    encumbrances: 'არ არსებობს (ყადაღის, გირავნობისა და ძებნის გარეშე)',
    handover_place: 'ქ. თბილისი, აღმაშენებლის ხეივანი მე-12 კმ (მომსახურების სააგენტოს მიმდებარედ)',
    handover_datetime: new Date().toISOString().split('T')[0] + ' 12:00',
    title_transfer: 'registration',
    tracker_disclosure: 'თვალთვალის მოწყობილობა არ აყენია',

    registration_days: '5',
    registration_fee_payer: 'buyer',
    plates_rule: 'რჩება ავტომობილზე',

    poa_enabled: false,
    attorney_name: 'გიორგი დათუაშვილი',
    attorney_id: '01024099887',
    poa_until: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],

    guarantor_enabled: false,
    guarantor_name: 'დავით კვარაცხელია',
    guarantor_id: '01019088771',
    guarantor_address: 'ქ. თბილისი, ალ. ყაზბეგის გამზ. №14',
    guarantor_phone: '+995 599 11 00 22',
    guarantor_signature: '',

    fuel_level: '1/2 ავზი',
    keys_count: '2',
    spare_keys: '1',
    alarm_access: 'ქარხნული იმობილაიზერი, ცენტრალური საკეტი',
    chk_lights: 'მუშაობს',
    chk_brakes: 'მუშაობს',
    chk_steering: 'მუშაობს',
    chk_ac: 'მუშაობს',
    chk_windows: 'მუშაობს',
    chk_audio: 'მუშაობს',
    chk_spare: 'ადგილზეა',
    defects_list: 'მცირე ნაკაწრი უკანა მარჯვენა ფრთაზე (2 სმ), სხვა დაზიანება არ აღენიშნება',
    photo_fix: 'ფოტოფიქსაცია დართულია (VIN ფირფიტა, ოდომეტრი, 4 მხარე, სალონი, ძრავის განყოფილება)'
  },
  landlord: {},
  tenants: [],
  occupants: [],
  inventory: [],
  property: {},
  rent: {},
  term: {},
  commercial: {},
  annexes: {
    include_annex_1: true,
    include_annex_2: true,
    include_annex_3: false,
    annex3_type: 'installment'
  },
  handover: {
    act_type: 'delivery',
    defects: [],
    photos: []
  },
  employment_equipment: [],
  vehicle_equipment: [
    { item: 'რეგისტრაციის მოწმობის დედანი (ტექპასპორტი)', name: 'რეგისტრაციის მოწმობის დედანი (ტექპასპორტი)', quantity: '1', status: 'არის', condition: 'good', note: 'ორიგინალი' },
    { item: 'სერვისის წიგნაკი / ისტორია', name: 'სერვისის წიგნაკი / ისტორია', quantity: '1', status: 'არის', condition: 'good', note: 'ოფიციალური დილერის ბეჭდებით' },
    { item: 'ძირითადი გასაღები / Smart Key პულტი', name: 'ძირითადი გასაღები / Smart Key პულტი', quantity: '1', status: 'არის', condition: 'good', note: 'ახალი ელემენტით' },
    { item: 'სათადარიგო გასაღები / პულტი', name: 'სათადარიგო გასაღები / პულტი', quantity: '1', status: 'არის', condition: 'good', note: 'ქარხნული' },
    { item: 'სათადარიგო ბორბალი (დოკატკა / სრული)', name: 'სათადარიგო ბორბალი (დოკატკა / სრული)', quantity: '1', status: 'არის', condition: 'good', note: 'ახალი' },
    { item: 'ამწე (დომკრატი) და ბალონის გასაღები', name: 'ამწე (დომკრატი) და ბალონის გასაღები', quantity: '1 კომპლ.', status: 'არის', condition: 'good', note: 'ჩანთაში' },
    { item: 'ავარიული სამკუთხედი და ამრეკლი ჟილეტი', name: 'ავარიული სამკუთხედი და ამრეკლი ჟილეტი', quantity: '1 კომპლ.', status: 'არის', condition: 'good', note: 'სტანდარტული' },
    { item: 'ცეცხლმაქრი და სამედიცინო აფთიაქი', name: 'ცეცხლმაქრი და სამედიცინო აფთიაქი', quantity: '1 კომპლ.', status: 'არის', condition: 'good', note: 'ვადა 2027 წლამდე' },
    { item: 'ორიგინალი იატაკის ხალიჩები', name: 'ორიგინალი იატაკის ხალიჩები', quantity: '4 ცალი', status: 'არის', condition: 'good', note: 'რეზინის (All-Weather)' }
  ],
  equipment_list: [],
  installments: [
    { num: '1', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '20000', principal: '20000', interest: '0', remaining: '48000', note: '1-ლი შენატანი' },
    { num: '2', date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '20000', principal: '20000', interest: '0', remaining: '28000', note: 'მე-2 შენატანი' },
    { num: '3', date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '28000', principal: '28000', interest: '0', remaining: '0', note: 'საბოლოო შენატანი (საკუთრების გადასვლა)' }
  ]
};

export const DEFAULT_REAL_ESTATE_DATA = {
  property_type: 'apartment',
  cadastral_code: '',
  address: '',
  city: 'თბილისი',
  total_area: '',
  living_area: '',
  balcony_area: '',
  land_area: '',
  land_category: 'non_agricultural',
  building_no: '',
  entrance: '',
  floor: '',
  total_floors: '',
  unit_no: '',
  rooms: '',
  bedrooms: '',
  condition_status: 'new_renovated',
  has_parking: false,
  parking_included: false,
  parking_cadastral: '',
  parking_spot_no: '',
  parking_details: '',
  has_storage: false,
  storage_included: false,
  storage_cadastral: '',
  storage_area: '',
  storage_details: '',
  ownership_basis: 'ნასყიდობის ხელშეკრულება №1820491, დამოწმებული სსიპ საჯარო რეესტრის ეროვნული სააგენტოს მიერ',
  extract_date: '',
  extract_number: '882026-091422',
  has_co_sellers: false,
  co_sellers_info: '',
  multiple_buyers: false,
  co_buyers_info: '',
  buyer_share_type: 'თანაბარი წილობრივი საკუთრება (1/2 - 1/2)',
  spousal_consent_required: false,
  spousal_consent_status: 'გამყიდველი ადასტურებს, რომ ქონება წარმოადგენს ინდივიდუალურ საკუთრებას (სსკ 1161-ე მუხლი)',
  spousal_consent_basis: 'ქონება წარმოადგენს გამყიდველის ინდივიდუალურ საკუთრებას საქართველოს სამოქალაქო კოდექსის 1161-ე მუხლის საფუძველზე (შეძენილია ქორწინებამდე / ჩუქებით ან მემკვიდრეობით), რის გამოც მეუღლის თანხმობა კანონით არ მოითხოვება',
  price: '',
  currency: 'USD',
  is_foreign_currency: true,
  price_per_sqm: '',
  tax_condition: 'individual_exempt',
  payment_method: 'bank',
  payment_model: 'advance_earnest',
  payment_plan: 'advance_earnest',
  bank_name: '',
  iban: '',
  account_holder: '',
  advance_type: 'ბე (სსკ 421–423 მუხლები)',
  advance_amount: '',
  earnest_money_amount: '',
  advance_is_earnest_money: true,
  advance_payment_date: '',
  remainder_amount: '',
  remainder_date: '',
  mortgage_bank_name: 'სს „თიბისი ბანკი“',
  mortgage_own_funds: '',
  mortgage_loan_amount: '',
  mortgage_disbursement_days: '5',
  installment_down_payment: '',
  installment_grace_days: '10',
  installment_security_type: 'განვადებით ნასყიდობა (სსკ 505–508-ე მუხლები) და გამყიდველის სასარგებლოდ რეგისტრირებული იპოთეკა',
  has_existing_mortgage: false,
  existing_mortgage_bank: '',
  existing_mortgage_payoff_amount: '',
  existing_mortgage_release_days: '5',
  existing_mortgage_details: '',
  encumbrances_note: 'უძრავი ქონება თავისუფალია ნებისმიერი იპოთეკის, ყადაღის, საგადასახადო გირავნობის, იჯარის, ქირავნობის, თხოვების, უზუფრუქტის, აღნაგობის, სერვიტუტის, მესამე პირთა ფაქტობრივი ფლობისა და სხვა სანივთო ან ვალდებულებითი უფლებრივი ტვირთისგან.',
  arrears_guarantee_date: '',
  is_occupied_by_tenants: false,
  occupied_by_tenants: false,
  tenant_vacate_date: '',
  tenant_vacate_terms: 'დამქირავებელი ათავისუფლებს ფართს ფლობის გადაცემის თარიღამდე',
  possession_transfer_date: '',
  vacate_deadline_days: '3',
  penalty_per_day_percent: '0.1%',
  vacate_penalty_per_day: '100',
  keys_main_count: '2',
  keys_entrance_count: '2',
  keys_mailbox_count: '1',
  keys_parking_count: '0',
  registered_persons_status: 'უძრავ ქონებაში რეგისტრირებულია მხოლოდ გამყიდველი (სხვა პირი რეგისტრირებული არ არის)',
  deregistration_penalty_per_day: '50',
  registration_place: 'თბილისის იუსტიციის სახლში (საჯარო რეესტრის ეროვნული სააგენტო)',
  registration_days: '10',
  registration_fee_payer: 'buyer',
  registration_term: 'standard',
  registration_service_tier: 'ჩვეულებრივი (4 სამუშაო დღე)',
  preliminary_registration: false,
  is_under_construction: false,
  under_construction: false,
  developer_company: '',
  construction_permit_no: '',
  construction_delay_penalty: '0.1%',
  construction_completion_date: '',
  commissioning_deadline: '',
  meter_electricity_sub: '',
  meter_electricity_reading: '',
  el_meter_no: '',
  el_meter_reading: '',
  meter_gas_sub: '',
  meter_gas_reading: '',
  gas_meter_no: '',
  gas_meter_reading: '',
  meter_water_sub: '',
  meter_water_reading: '',
  water_meter_no: '',
  water_meter_reading: '',
  hoa_debt_status: 'სრულად დაფარულია (დავალიანება 0 ლარი)',
  handover_defects_note: 'უძრავი ქონება და კომუნიკაციები გამართულ მდგომარეობაშია, ხილული დაზიანებები არ აღინიშნება'
};

export const EMPTY_FORM_DATA = {
  employer: {
    name: '',
    legal_form: 'შეზღუდული პასუხისმგებლობის საზოგადოება',
    id: '',
    address: '',
    phone: '',
    email: '',
    rep_name: '',
    rep_title: 'დირექტორი',
    signature: ''
  },
  employee: {
    name: '',
    id: '',
    address: '',
    phone: '',
    email: '',
    bank_name: '',
    iban: '',
    signature: ''
  },
  employment: {
    position: '',
    department: '',
    supervisor_title: 'დირექტორი',
    supervisor_name: '',
    workplace_format: 'office',
    workplace_address: '',
    start_date: new Date().toISOString().split('T')[0],
    term_type: 'indefinite',
    is_fixed_term: false,
    end_date: '',
    fixed_term_reason: '',
    probation_enabled: true,
    probation_months: '3',
    work_hours_per_week: '40',
    work_days_per_week: '5',
    work_hours_daily: '09:00 — 18:00',
    break_duration: '1 საათი',
    rest_days: 'შაბათი და კვირა',
    salary: '',
    currency: 'GEL',
    salary_type: 'gross',
    salary_pay_day: '5',
    bonus_enabled: false,
    bonus_conditions: '',
    paid_vacation_days: '24',
    unpaid_vacation_days: '15',
    confidentiality_duration: '3',
    job_duties: ''
  },
  employment_equipment: [],
  vehicle_equipment: [],
  meta: {
    docType: 'residential_lease',
    contract_number: '',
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
  commercial: {
    lessor_legal_form: '',
    lessor_id: '',
    lessor_vat_id: '',
    lessor_has_vat: false,
    lessor_address: '',
    lessor_phone: '',
    lessor_email: '',
    lessor_rep_title: '',
    lessor_rep_name: '',
    lessor_signature: '',

    lessee_legal_form: '',
    lessee_id: '',
    lessee_vat_id: '',
    lessee_has_vat: false,
    lessee_address: '',
    lessee_phone: '',
    lessee_email: '',
    lessee_rep_title: '',
    lessee_rep_name: '',
    lessee_signature: '',

    cadastral_purpose: 'არასაცხოვრებელი / კომერციული',
    additional_area: '',
    common_areas: '',
    business_purpose: '',
    operating_hours: '',
    has_signage_permission: true,
    sublease_allowed: false,

    tax_condition_type: 'includes_vat',
    tax_condition: '',
    first_month_rent: '',
    last_month_rent_prepaid: false,
    last_month_rent: '',

    fitout_enabled: false,
    fitout_days: '',
    fitout_rent_condition: '',

    indexation_enabled: false,
    indexation_period: '12',
    indexation_percent: '',
    indexation_method: '',

    cam_enabled: false,
    cam_rule: '',
    cam_payer: 'მოიჯარე',
    reimburse_days: '5',
    shortage_days: '5',
    deposit_return_days: '7',

    insurance_required: true,
    liability_insurance_amount: '',
    insurance_proof_days: '10',

    guarantor_enabled: false,
    guarantor_name: '',
    guarantor_id: '',
    guarantor_phone: '',
    guarantor_address: '',
    guarantor_signature: '',

    return_condition: 'მიღებისას არსებული მდგომარეობით, ბუნებრივი ცვეთის გათვალისწინებით',
    cure_days: '7',
    nonpayment_days: '10',
    vacate_days: '10',

    early_exit_enabled: false,
    early_exit_notice: '60',
    early_exit_penalty: '',

    meter_electricity_no: '',
    meter_gas_no: '',
    meter_water_no: '',
    keys_count: '2',
    access_chips: '',
    alarm_access: '',
    defects_list: '',
    photo_fix: ''
  },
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
    notice_period_days: '30',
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
    include_annex_3: true,
    annex3_type: 'occupants'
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
    keys_count: '2',
    photos: []
  },
  inventory: [],
  seller: {
    name: '',
    legal_form: 'individual',
    id: '',
    address: '',
    phone: '',
    email: '',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    rep_basis: '',
    signature: ''
  },
  buyer: {
    name: '',
    legal_form: 'individual',
    id: '',
    address: '',
    phone: '',
    email: '',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    rep_basis: '',
    signature: ''
  },
  vehicle: {
    make: '',
    model: '',
    year: '',
    vin: '',
    engine_no: '',
    body_type: '',
    color: '',
    fuel: '',
    engine_volume: '',
    power: '',
    category: 'M1',
    seats: '',
    mileage: '',
    plate_number: '',
    reg_cert: '',
    origin: '',
    customs_status: 'განბაჟებული',

    has_co_sellers: false,
    co_sellers: [],
    multiple_buyers: false,
    co_buyers: [],

    price: '',
    currency: 'GEL',
    tax_condition_type: 'exempt',
    tax_condition: 'თავისუფლდება დღგ-ისგან',
    payment_model: 'full',
    payment_method: 'bank',
    bank_name: '',
    iban: '',
    account_holder: '',

    advance_amount: '',
    remainder_amount: '',
    remainder_date: '',
    refund_days: '3',

    installment_grace_days: '10',

    condition_type: 'used',
    warranty_model: 'as_is',
    warranty_days: '30',
    warranty_km: '2000',
    warranty_units: 'ძრავი და გადაცემათა კოლოფი',
    factory_warranty: '',

    test_drive: 'passed',
    independent_inspection: '',
    accident_disclosure: '',
    body_repair: '',
    modifications: '',
    commercial_use: '',
    warning_lights: '',
    tech_until: '',
    insurance_info: '',

    encumbrances: '',
    handover_place: '',
    handover_datetime: '',
    title_transfer: 'registration',
    tracker_disclosure: '',

    registration_days: '5',
    registration_fee_payer: 'buyer',
    plates_rule: 'რჩება ავტომობილზე',

    poa_enabled: false,
    attorney_name: '',
    attorney_id: '',
    poa_until: '',

    guarantor_enabled: false,
    guarantor_name: '',
    guarantor_id: '',
    guarantor_address: '',
    guarantor_phone: '',
    guarantor_signature: '',

    fuel_level: '1/2 ავზი',
    keys_count: '2',
    spare_keys: '1',
    alarm_access: '',
    chk_lights: 'მუშაობს',
    chk_brakes: 'მუშაობს',
    chk_steering: 'მუშაობს',
    chk_ac: 'მუშაობს',
    chk_windows: 'მუშაობს',
    chk_audio: 'მუშაობს',
    chk_spare: 'ადგილზეა',
    defects_list: '',
    photo_fix: ''
  },
  equipment_list: [],
  installments: [],
  real_estate: structuredClone(DEFAULT_REAL_ESTATE_DATA)
};

export function getEmptyFormData(metaOverrides = {}) {
  const empty = structuredClone(EMPTY_FORM_DATA);
  const today = new Date().toISOString().split('T')[0];
  empty.meta.agreement_date = today;
  empty.term.start_date = today;
  empty.employment.start_date = today;
  if (metaOverrides && typeof metaOverrides === 'object') {
    empty.meta = Object.assign({}, empty.meta, metaOverrides);
  }
  return empty;
}

export function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  const result = Array.isArray(target) ? [...target] : Object.assign({}, target);

  Object.keys(source).forEach(key => {
    if (key === '__proto__' || key === 'prototype' || key === 'constructor') return;
    if (!target || !Object.hasOwn(target, key)) return;
    const sVal = source[key];
    const tVal = target ? target[key] : undefined;

    if (sVal !== undefined && sVal !== null) {
      if (typeof sVal === 'object' && !Array.isArray(sVal) && typeof tVal === 'object' && tVal !== null && !Array.isArray(tVal)) {
        result[key] = deepMerge(tVal, sVal);
      } else {
        result[key] = sVal;
      }
    }
  });
  return result;
}

export function getStarterModelForDocType(docType) {
  if (docType === 'employment_contract') return StorageManager.sanitizeData(DEFAULT_EMPLOYMENT_DATA);
  if (docType === 'vehicle_sale') return StorageManager.sanitizeData(DEFAULT_VEHICLE_DATA);
  if (docType === 'commercial_lease') return StorageManager.sanitizeData(DEFAULT_COMMERCIAL_DATA);
  if (docType === 'real_estate_sale') return PresetsManager.getPreset('real_estate_apartment');
  return StorageManager.sanitizeData(DEFAULT_RESIDENTIAL_DATA);
}

const LEGAL_FORM_MIGRATION = {
  'ფიზიკური პირი': 'individual',
  'ინდ. მეწარმე': 'sole_proprietor',
  'ინდივიდუალური მეწარმე': 'sole_proprietor',
  'იურიდიული პირი (შპს)': 'llc',
  'შპს': 'llc',
  'შეზღუდული პასუხისმგებლობის საზოგადოება': 'llc',
  'სააქციო საზოგადოება (სს)': 'jsc',
  'სს': 'jsc'
};

const RE_PROPERTY_TYPE_MIGRATION = {
  'ბინა': 'apartment',
  'საცხოვრებელი ბინა': 'apartment',
  'საცხოვრებელი სახლი': 'house',
  'ინდივიდუალური საცხოვრებელი სახლი': 'house',
  'კერძო სახლი ეზოთი': 'house',
  'მიწის ნაკვეთი': 'land',
  'კომერციული ფართი': 'commercial',
  'კომერციული / საოფისე ფართი': 'commercial',
  'მშენებარე': 'under_construction',
  'მშენებარე უძრავი ქონება': 'under_construction'
};

const RE_LAND_CATEGORY_MIGRATION = {
  'არასასოფლო-სამეურნეო': 'non_agricultural',
  'სასოფლო-სამეურნეო': 'agricultural'
};

const RE_CONDITION_MIGRATION = {
  'ახალი გარემონტებული (უცხოვრებელი)': 'new_renovated',
  'ახალი გარემონტებული': 'new_renovated',
  'ევრორემონტი': 'premium_renovated',
  'პრემიუმ ევრორემონტი': 'premium_renovated',
  'მწვანე კარკასი': 'green_frame',
  'თეთრი კარკასი': 'white_frame',
  'შავი კარკასი': 'black_frame',
  'ძველი გარემონტებული': 'renovated',
  'გარემონტებული (საცხოვრებლად ვარგისი)': 'renovated',
  'სარემონტო': 'needs_renovation',
  'სარემონტო მდგომარეობა': 'needs_renovation'
};

const RE_TAX_MIGRATION = {
  'მხარეთა სტატუსისა და გარიგების მიხედვით განსაზღვრული საგადასახადო რეჟიმი': 'individual_exempt',
  'საშემოსავლო/მოგების გადასახადის ჩათვლით (ასეთის არსებობისას)': 'individual_exempt',
  'შეიცავს მოქმედი წესებით გადასახდელ დღგ-ს, თუ გამოიყენება': 'includes_vat',
  'შეიცავს კანონით დადგენილ დღგ-ს': 'includes_vat',
  'არ შეიცავს დღგ-ს; მოქმედი წესებით გადასახდელი დღგ ემატება, თუ გამოიყენება': 'plus_vat',
  'გათავისუფლებულია დღგ-სგან': 'vat_exempt'
};

const RE_FEE_PAYER_MIGRATION = {
  'მყიდველი': 'buyer',
  'გამყიდველი': 'seller',
  'მხარეები თანაბრად (50%/50%)': 'both'
};

const RE_TERM_MIGRATION = {
  'სტანდარტული 4 სამუშაო დღე': 'standard',
  'ჩვეულებრივი (4 სამუშაო დღე)': 'standard',
  'დაჩქარებული 1 სამუშაო დღე': 'next_day',
  'იმავე დღეს (დაჩქარებული)': 'same_day'
};

function normalizeIsoDateString(val) {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  const dmy = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return trimmed;
}

export class StorageManager {
  static loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_FORM_DATA);
      const parsed = JSON.parse(raw);
      return StorageManager.sanitizeData(parsed);
    } catch (e) {
      console.error('Error loading data from localStorage', e);
      return structuredClone(DEFAULT_FORM_DATA);
    }
  }

  static saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      const activeId = DraftsManager.getActiveDraftId();
      if (activeId) {
        return DraftsManager.updateDraftData(activeId, data);
      }
      return true;
    } catch (e) {
      console.error('LocalStorage save error (quota exceeded or storage denied)', e);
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
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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
        if (key === '__proto__' || key === 'prototype' || key === 'constructor') continue;
        if (!Object.hasOwn(target, key)) continue;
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
          target[key] = typeof source[key] === 'boolean'
            ? source[key]
            : (source[key] === 'true' || source[key] === 1 || source[key] === '1');
        } else if (typeof target[key] === 'number') {
          const num = Number(source[key]);
          target[key] = isNaN(num) ? target[key] : num;
        } else {
          target[key] = typeof source[key] === 'string'
            ? source[key].trim()
            : (typeof source[key] === 'object' ? '' : String(source[key]).trim());
        }
      }
      return target;
    };

    const sanitized = mergeDeep(base, incoming);
    const isMissingStr = v => v === undefined || v === null || String(v).trim() === '';
    const sanitizeCoPartyList = (list) => {
      if (!Array.isArray(list)) return [];
      return list
        .filter(item => typeof item === 'string' || (item && typeof item === 'object' && !Array.isArray(item)))
        .map(item => {
          if (typeof item === 'string') return item.trim();
          const cleanObj = {};
          for (const key of Object.keys(item)) {
            if (key === '__proto__' || key === 'prototype' || key === 'constructor') continue;
            const val = item[key];
            if (typeof val === 'string') cleanObj[key] = val.trim();
            else if (typeof val === 'number' && Number.isFinite(val)) cleanObj[key] = val;
            else if (typeof val === 'boolean') cleanObj[key] = val;
          }
          return cleanObj;
        });
    };

    // Ensure valid string formats for key metadata
    if (typeof sanitized.meta !== 'object' || sanitized.meta === null) {
      sanitized.meta = structuredClone(EMPTY_FORM_DATA.meta);
    }
    sanitized.meta.docType = ['residential_lease', 'commercial_lease', 'vehicle_sale', 'employment_contract', 'real_estate_sale'].includes(sanitized.meta.docType) ? sanitized.meta.docType : 'residential_lease';
    sanitized.meta.contract_number = typeof sanitized.meta.contract_number === 'string' ? sanitized.meta.contract_number : '№ 01/2026';
    sanitized.meta.previewLanguage = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'].includes(sanitized.meta.previewLanguage) ? sanitized.meta.previewLanguage : 'ka';
    sanitized.meta.uiLanguage = ['ka', 'en', 'ru'].includes(sanitized.meta.uiLanguage) ? sanitized.meta.uiLanguage : 'ka';
    sanitized.meta.theme = ['system', 'light', 'dark'].includes(sanitized.meta.theme) ? sanitized.meta.theme : 'system';
    sanitized.meta.agreement_date = normalizeIsoDateString(sanitized.meta.agreement_date);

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
        signature: safeImageDataUrl(t?.signature)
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

    // Migrate legacy incoming.equipment_list -> employment_equipment / vehicle_equipment
    const legacyEquipment = Array.isArray(incoming.equipment_list) ? incoming.equipment_list : [];
    const rawEmpEq = Array.isArray(incoming.employment_equipment) && incoming.employment_equipment.length > 0
      ? incoming.employment_equipment
      : (legacyEquipment.filter(e => e && typeof e === 'object' && ('serial_no' in e || (!('item' in e) && !('status' in e) && 'name' in e))));
    sanitized.employment_equipment = (Array.isArray(rawEmpEq) ? rawEmpEq : []).map(e => ({
      name: typeof e?.name === 'string' ? e.name.trim() : '',
      serial_no: typeof e?.serial_no === 'string' ? e.serial_no.trim() : '',
      condition: typeof e?.condition === 'string' ? e.condition.trim() : 'ახალი / იდეალური',
      note: typeof e?.note === 'string' ? e.note.trim() : ''
    }));

    const rawVehEq = Array.isArray(incoming.vehicle_equipment) && incoming.vehicle_equipment.length > 0
      ? incoming.vehicle_equipment
      : (legacyEquipment.filter(e => e && typeof e === 'object' && ('item' in e || 'status' in e)));
    sanitized.vehicle_equipment = (Array.isArray(rawVehEq) ? rawVehEq : []).map(e => ({
      item: typeof e?.item === 'string' ? e.item.trim() : (typeof e?.name === 'string' ? e.name.trim() : ''),
      name: typeof e?.name === 'string' ? e.name.trim() : (typeof e?.item === 'string' ? e.item.trim() : ''),
      quantity: typeof e?.quantity === 'string' || typeof e?.quantity === 'number' ? String(e.quantity).trim() : '1',
      status: typeof e?.status === 'string' ? e.status.trim() : 'არის',
      condition: typeof e?.condition === 'string' ? e.condition.trim() : 'good',
      note: typeof e?.note === 'string' ? e.note.trim() : ''
    }));
    sanitized.equipment_list = [];

    if (!Array.isArray(sanitized.installments)) sanitized.installments = [];
    else sanitized.installments = sanitized.installments.map((inst, i) => ({
      num: typeof inst?.num === 'string' || typeof inst?.num === 'number' ? String(inst.num).trim() : String(i + 1),
      date: normalizeIsoDateString(inst?.date || ''),
      total: typeof inst?.total === 'string' || typeof inst?.total === 'number' ? String(inst.total).trim() : '',
      principal: typeof inst?.principal === 'string' || typeof inst?.principal === 'number' ? String(inst.principal).trim() : '',
      interest: typeof inst?.interest === 'string' || typeof inst?.interest === 'number' ? String(inst.interest).trim() : '',
      remaining: typeof inst?.remaining === 'string' || typeof inst?.remaining === 'number' ? String(inst.remaining).trim() : '',
      note: typeof inst?.note === 'string' ? inst.note.trim() : ''
    }));

    // Legacy commercial alias normalization
    if (incoming.commercial && typeof incoming.commercial === 'object') {
      if (isMissingStr(incoming.commercial.insurance_proof_days) && !isMissingStr(incoming.commercial.insurance_days)) {
        sanitized.commercial.insurance_proof_days = String(incoming.commercial.insurance_days).trim();
      }
      if (isMissingStr(incoming.commercial.liability_insurance_amount) && !isMissingStr(incoming.commercial.insurance_liability_limit)) {
        sanitized.commercial.liability_insurance_amount = String(incoming.commercial.insurance_liability_limit).trim();
      }
    }

    // Legacy party/vehicle enum normalization
    if (sanitized.seller?.legal_form && LEGAL_FORM_MIGRATION[sanitized.seller.legal_form]) {
      sanitized.seller.legal_form = LEGAL_FORM_MIGRATION[sanitized.seller.legal_form];
    }
    if (sanitized.buyer?.legal_form && LEGAL_FORM_MIGRATION[sanitized.buyer.legal_form]) {
      sanitized.buyer.legal_form = LEGAL_FORM_MIGRATION[sanitized.buyer.legal_form];
    }
    if (sanitized.vehicle) {
      if (sanitized.vehicle.test_drive === 'refused') {
        sanitized.vehicle.test_drive = 'waived';
      }
      sanitized.vehicle.co_sellers = sanitizeCoPartyList(sanitized.vehicle.co_sellers);
      sanitized.vehicle.co_buyers = sanitizeCoPartyList(sanitized.vehicle.co_buyers);
      sanitized.vehicle.remainder_date = normalizeIsoDateString(sanitized.vehicle.remainder_date);
      sanitized.vehicle.tech_until = normalizeIsoDateString(sanitized.vehicle.tech_until);
      sanitized.vehicle.poa_until = normalizeIsoDateString(sanitized.vehicle.poa_until);
    }

    if (sanitized.employment) {
      if (sanitized.employment.term_type === 'fixed') {
        sanitized.employment.term_type = 'fixed_term';
      }
      sanitized.employment.start_date = normalizeIsoDateString(sanitized.employment.start_date);
      sanitized.employment.end_date = normalizeIsoDateString(sanitized.employment.end_date);
    }

    // Real Estate legacy field aliases, enum migrations & ISO dates
    if (incoming.real_estate && typeof incoming.real_estate === 'object') {
      const incRe = incoming.real_estate;
      if (isMissingStr(incRe.keys_main_count) && !isMissingStr(incRe.keys_count)) sanitized.real_estate.keys_main_count = String(incRe.keys_count).trim();
      if (isMissingStr(incRe.remainder_date) && !isMissingStr(incRe.remainder_payment_date)) sanitized.real_estate.remainder_date = normalizeIsoDateString(String(incRe.remainder_payment_date));
      if (isMissingStr(incRe.mortgage_own_funds) && !isMissingStr(incRe.own_equity_amount)) sanitized.real_estate.mortgage_own_funds = String(incRe.own_equity_amount).trim();
      if (isMissingStr(incRe.mortgage_disbursement_days) && !isMissingStr(incRe.mortgage_approval_deadline_days)) sanitized.real_estate.mortgage_disbursement_days = String(incRe.mortgage_approval_deadline_days).trim();
      if (isMissingStr(incRe.co_sellers_info) && (!isMissingStr(incRe.co_sellers_details) || !isMissingStr(incRe.co_sellers_summary))) {
        sanitized.real_estate.co_sellers_info = String(!isMissingStr(incRe.co_sellers_details) ? incRe.co_sellers_details : incRe.co_sellers_summary).trim();
      }
      if (isMissingStr(incRe.co_buyers_info) && (!isMissingStr(incRe.co_buyers_details) || !isMissingStr(incRe.co_buyers_summary))) {
        sanitized.real_estate.co_buyers_info = String(!isMissingStr(incRe.co_buyers_details) ? incRe.co_buyers_details : incRe.co_buyers_summary).trim();
      }
    }
    const re = sanitized.real_estate;
    if (re) {
      if (RE_PROPERTY_TYPE_MIGRATION[re.property_type]) re.property_type = RE_PROPERTY_TYPE_MIGRATION[re.property_type];
      if (RE_LAND_CATEGORY_MIGRATION[re.land_category]) re.land_category = RE_LAND_CATEGORY_MIGRATION[re.land_category];
      if (RE_CONDITION_MIGRATION[re.condition_status]) re.condition_status = RE_CONDITION_MIGRATION[re.condition_status];
      if (RE_TAX_MIGRATION[re.tax_condition]) re.tax_condition = RE_TAX_MIGRATION[re.tax_condition];
      if (RE_FEE_PAYER_MIGRATION[re.registration_fee_payer]) re.registration_fee_payer = RE_FEE_PAYER_MIGRATION[re.registration_fee_payer];
      if (RE_TERM_MIGRATION[re.registration_term]) re.registration_term = RE_TERM_MIGRATION[re.registration_term];
      re.extract_date = normalizeIsoDateString(re.extract_date);
      re.construction_completion_date = normalizeIsoDateString(re.construction_completion_date);
      re.commissioning_deadline = normalizeIsoDateString(re.commissioning_deadline);
      re.remainder_date = normalizeIsoDateString(re.remainder_date);
      re.advance_payment_date = normalizeIsoDateString(re.advance_payment_date);
      re.possession_transfer_date = normalizeIsoDateString(re.possession_transfer_date);
      re.tenant_vacate_date = normalizeIsoDateString(re.tenant_vacate_date);
      re.arrears_guarantee_date = normalizeIsoDateString(re.arrears_guarantee_date);
    }
    if (sanitized.term) {
      sanitized.term.start_date = normalizeIsoDateString(sanitized.term.start_date);
      sanitized.term.end_date = normalizeIsoDateString(sanitized.term.end_date);
    }

    const signaturePaths = [
      ['landlord', 'signature'],
      ['commercial', 'lessor_signature'],
      ['commercial', 'lessee_signature'],
      ['commercial', 'guarantor_signature'],
      ['seller', 'signature'],
      ['buyer', 'signature'],
      ['vehicle', 'guarantor_signature'],
      ['employer', 'signature'],
      ['employee', 'signature']
    ];
    for (const [section, field] of signaturePaths) {
      if (sanitized[section] && typeof sanitized[section] === 'object') {
        sanitized[section][field] = safeImageDataUrl(sanitized[section][field]);
      }
    }

    if (!sanitized.handover || typeof sanitized.handover !== 'object') {
      sanitized.handover = structuredClone(EMPTY_FORM_DATA.handover);
    }
    if (!Array.isArray(sanitized.handover.defects)) sanitized.handover.defects = [];
    else sanitized.handover.defects = sanitized.handover.defects.map(d => ({
      description: typeof d === 'string' ? d.trim() : (typeof d?.description === 'string' ? d.description.trim() : '')
    }));

    if (!Array.isArray(sanitized.handover.photos)) sanitized.handover.photos = [];
    else {
      sanitized.handover.photos = sanitized.handover.photos.filter(p => safeImageDataUrl(p)).slice(0, 8);
    }

    return sanitized;
  }

  static importBackup(file, callback) {
    const reportError = (error) => callback?.(error, null);
    if (!file || typeof file.size !== 'number') {
      reportError(new Error('Invalid backup file'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reportError(new Error('Backup file exceeds the 10 MB limit'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const cleanData = StorageManager.sanitizeData(parsed);
        if (!StorageManager.saveData(cleanData)) throw new Error('Could not save imported data in browser storage');
        callback?.(null, cleanData);
      } catch (err) {
        reportError(err);
      }
    };
    reader.onerror = () => reportError(reader.error || new Error('Could not read backup file'));
    reader.onabort = () => reportError(new Error('Backup import was cancelled'));
    reader.readAsText(file);
  }
}

export const DEFAULT_FORM_DATA = StorageManager.sanitizeData(DEFAULT_RESIDENTIAL_DATA);

export class DraftsManager {
  static listDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      if (!raw) {
        const initList = [
          {
            id: 'draft_residential_default',
            name: 'ვაკის ბინა (სტანდარტული)',
            docType: 'residential_lease',
            updatedAt: new Date().toISOString(),
            data: getStarterModelForDocType('residential_lease')
          },
          {
            id: 'draft_commercial_default',
            name: 'ვაკის კომერციული ფართი',
            docType: 'commercial_lease',
            updatedAt: new Date().toISOString(),
            data: getStarterModelForDocType('commercial_lease')
          },
          {
            id: 'draft_vehicle_default',
            name: 'Toyota RAV4 (ავტონასყიდობა)',
            docType: 'vehicle_sale',
            updatedAt: new Date().toISOString(),
            data: getStarterModelForDocType('vehicle_sale')
          },
          {
            id: 'draft_employment_default',
            name: 'უფროსი დეველოპერი (შრომითი)',
            docType: 'employment_contract',
            updatedAt: new Date().toISOString(),
            data: getStarterModelForDocType('employment_contract')
          },
          {
            id: 'draft_real_estate_default',
            name: 'ვაკის ბინა (ნასყიდობა)',
            docType: 'real_estate_sale',
            updatedAt: new Date().toISOString(),
            data: PresetsManager.getPreset('real_estate_apartment')
          }
        ];
        localStorage.setItem(DRAFTS_KEY, JSON.stringify(initList));
        localStorage.setItem(RE_SEEDED_FLAG_KEY, '1');
        return initList;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validDocTypes = ['residential_lease', 'commercial_lease', 'vehicle_sale', 'employment_contract', 'real_estate_sale'];
        const usedIds = new Set();
        const safeDrafts = parsed.filter(d => d && typeof d === 'object' && !Array.isArray(d)).map((draft, index) => {
          const data = StorageManager.sanitizeData(draft.data);
          const docType = validDocTypes.includes(draft.docType) ? draft.docType : data.meta.docType;
          data.meta.docType = docType;
          let id = typeof draft.id === 'string' && draft.id.trim() ? draft.id.trim().slice(0, 120) : `draft_recovered_${index}`;
          if (usedIds.has(id)) id = `draft_recovered_${index}_${Date.now()}`;
          usedIds.add(id);
          return {
            id,
            name: typeof draft.name === 'string' && draft.name.trim() ? draft.name.trim().slice(0, 120) : `Recovered draft ${index + 1}`,
            docType,
            updatedAt: typeof draft.updatedAt === 'string' && !Number.isNaN(Date.parse(draft.updatedAt)) ? draft.updatedAt : new Date().toISOString(),
            data
          };
        });
        const hasRealEstate = safeDrafts.some(d => d.docType === 'real_estate_sale' || d.data.meta.docType === 'real_estate_sale');
        const reSeeded = localStorage.getItem(RE_SEEDED_FLAG_KEY) === '1';
        let dirty = safeDrafts.length !== parsed.length;
        if (!reSeeded) {
          if (!hasRealEstate) {
            safeDrafts.push({
              id: 'draft_real_estate_default',
              name: 'ვაკის ბინა (ნასყიდობა)',
              docType: 'real_estate_sale',
              updatedAt: new Date().toISOString(),
              data: PresetsManager.getPreset('real_estate_apartment')
            });
            dirty = true;
          }
          localStorage.setItem(RE_SEEDED_FLAG_KEY, '1');
        }
        if (dirty) {
          localStorage.setItem(DRAFTS_KEY, JSON.stringify(safeDrafts));
        }
        return safeDrafts;
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  static saveDraftsList(list) {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  static getActiveDraftId() {
    try {
      return localStorage.getItem(ACTIVE_DRAFT_KEY) || 'draft_residential_default';
    } catch {
      return 'draft_residential_default';
    }
  }

  static setActiveDraftId(id) {
    try {
      localStorage.setItem(ACTIVE_DRAFT_KEY, id);
      return true;
    } catch {
      return false;
    }
  }

  static createNewDraft(name = 'ახალი ხელშეკრულება', docType = 'residential_lease') {
    const drafts = this.listDrafts();
    const newId = 'draft_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const starterData = getStarterModelForDocType(docType);
    const newDraft = {
      id: newId,
      name: name,
      docType: docType,
      updatedAt: new Date().toISOString(),
      data: starterData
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
    const newId = 'draft_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const cloned = {
      id: newId,
      name: newName || `${target.name} (ასლი)`,
      docType: target.docType || (target.data && target.data.meta && target.data.meta.docType) || 'residential_lease',
      updatedAt: new Date().toISOString(),
      data: structuredClone(target.data)
    };
    drafts.push(cloned);
    this.saveDraftsList(drafts);
    return cloned;
  }

  static deleteDraft(id) {
    let drafts = this.listDrafts();
    if (drafts.length <= 1) return false;
    drafts = drafts.filter(d => d.id !== id);
    this.saveDraftsList(drafts);
    if (this.getActiveDraftId() === id) {
      this.setActiveDraftId(drafts[0].id);
    }
    return true;
  }

  static updateDraftData(id, data) {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      const drafts = Array.isArray(parsed) ? parsed : this.listDrafts();
      const idx = drafts.findIndex(d => d && d.id === id);
      if (idx === -1) return true;
      drafts[idx].data = data;
      drafts[idx].docType = data?.meta?.docType || 'residential_lease';
      drafts[idx].updatedAt = new Date().toISOString();
      return this.saveDraftsList(drafts);
    } catch (e) {
      console.error('Error updating draft data', e);
      return false;
    }
  }

  static renameDraft(id, newName) {
    const drafts = this.listDrafts();
    const idx = drafts.findIndex(d => d.id === id);
    if (idx !== -1) {
      drafts[idx].name = newName;
      drafts[idx].updatedAt = new Date().toISOString();
      return this.saveDraftsList(drafts);
    }
    return false;
  }
}

export const PRESET_ALIASES = {
  // Residential Lease
  'standard': 'standard',
  'residential_standard': 'standard',
  'short_term': 'short_term',
  'pet_friendly': 'pet_friendly',
  'premium_residential': 'premium_residential',
  'residential_premium': 'premium_residential',

  // Commercial Lease
  'commercial_office': 'commercial_office',
  'office_standard': 'commercial_office',
  'commercial_retail': 'commercial_retail',
  'retail_mall': 'commercial_retail',
  'commercial_premium': 'commercial_premium',
  'commercial': 'commercial_office',

  // Vehicle Sale
  'vehicle': 'vehicle_standard',
  'vehicle_standard': 'vehicle_standard',
  'car_standard_cash': 'vehicle_standard',
  'vehicle_advance': 'vehicle_advance',
  'vehicle_installment': 'vehicle_installment',
  'car_installment': 'vehicle_installment',
  'vehicle_dealer': 'vehicle_dealer',
  'car_dealer_warranty': 'vehicle_dealer',
  'vehicle_imported': 'vehicle_imported',
  'car_as_is': 'vehicle_imported',

  // Employment Contract
  'employment_tech': 'employment_tech',
  'it_developer_remote': 'employment_tech',
  'employment': 'employment_tech',
  'employment_sales': 'employment_sales',
  'sales_representative': 'employment_sales',
  'employment_fixed': 'employment_fixed',
  'office_manager_fulltime': 'employment_fixed',
  'trial_period_standard': 'employment_fixed',

  // Real Estate Sale
  'real_estate_apartment': 'real_estate_apartment',
  'tbilisi_apartment_bank': 'real_estate_apartment',
  'real_estate': 'real_estate_apartment',
  'real_estate_sale': 'real_estate_apartment',
  'real_estate_advance': 'real_estate_advance',
  'direct_cash_handover': 'real_estate_advance',
  'real_estate_mortgage': 'real_estate_mortgage',
  'real_estate_land': 'real_estate_land',
  'land_plot_cadastre': 'real_estate_land',
  'real_estate_commercial': 'real_estate_commercial',
  'commercial_property_vat': 'real_estate_commercial',
  'real_estate_house': 'real_estate_land',
  'real_estate_installment': 'real_estate_advance'
};

export function getPresetDocType(name) {
  if (!name) return null;
  const canonical = PRESET_ALIASES[name] || name;
  for (const [docType, presets] of Object.entries(PRESETS_BY_DOCTYPE)) {
    if (presets.includes(canonical)) {
      return docType;
    }
  }
  return null;
}

export class PresetsManager {
  static getPreset(name) {
    if (!name) return null;
    const type = PRESET_ALIASES[name] || name;
    let result = null;
    if (type === 'employment_tech') {
      const base = structuredClone(DEFAULT_EMPLOYMENT_DATA);
      base.meta.docType = 'employment_contract';
      base.employment.position = 'უფროსი პროგრამული ინჟინერი (Senior Software Engineer)';
      base.employment.department = 'პროგრამული უზრუნველყოფის დეპარტამენტი';
      base.employment.workplace_format = 'hybrid';
      base.employment.salary = '5500';
      base.employment.salary_type = 'gross';
      base.employment.bonus_enabled = true;
      result = base;
    } else if (type === 'employment_sales') {
      const base = structuredClone(DEFAULT_EMPLOYMENT_DATA);
      base.meta.docType = 'employment_contract';
      base.employment.position = 'გაყიდვების და ბიზნესის განვითარების მენეჯერი';
      base.employment.department = 'კომერციული დეპარტამენტი';
      base.employment.supervisor_title = 'კომერციული დირექტორი';
      base.employment.workplace_format = 'office';
      base.employment.salary = '2500';
      base.employment.salary_type = 'net';
      base.employment.bonus_enabled = true;
      base.employment.bonus_conditions = 'ყოველთვიური საკომისიო გაყიდვების მოცულობის 5%-ის ოდენობით';
      base.employment.job_duties = 'კლიენტების მოზიდვა, კომერციული მოლაპარაკებების წარმოება, გაყიდვების გეგმების შესრულება და ყოველთვიური ანგარიშგება';
      result = base;
    } else if (type === 'employment_fixed') {
      const base = structuredClone(DEFAULT_EMPLOYMENT_DATA);
      base.meta.docType = 'employment_contract';
      base.employment.supervisor_title = 'პროექტის ხელმძღვანელი';
      base.employment.term_type = 'fixed_term';
      base.employment.is_fixed_term = true;
      base.employment.end_date = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.employment.fixed_term_reason = 'კონკრეტული პროექტის განხორციელების ხანგრძლივობა (შრომის კოდექსის მე-12 მუხლი)';
      result = base;
    } else if (type === 'commercial_office') {
      const base = structuredClone(DEFAULT_COMMERCIAL_DATA);
      base.meta.docType = 'commercial_lease';
      base.rent.currency = 'USD';
      base.rent.amount = '3500';
      base.rent.first_month_rent = '3500';
      base.rent.last_month_rent = '3500';
      base.rent.deposit_amount = '3500';
      base.commercial.first_month_rent = '3500';
      base.commercial.last_month_rent = '3500';
      base.commercial.business_purpose = 'საოფისე და საკონსულტაციო საქმიანობა';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.cam_enabled = true;
      result = base;
    } else if (type === 'commercial_retail') {
      const base = structuredClone(DEFAULT_COMMERCIAL_DATA);
      base.meta.docType = 'commercial_lease';
      base.property.address = 'ქ. თბილისი, პეკინის გამზ. №18 (სავაჭრო ფართი, 1 სართული)';
      base.property.area = '120';
      base.rent.currency = 'USD';
      base.rent.amount = '4500';
      base.rent.first_month_rent = '4500';
      base.rent.last_month_rent = '4500';
      base.rent.deposit_amount = '9000';
      base.commercial.first_month_rent = '4500';
      base.commercial.last_month_rent = '4500';
      base.commercial.business_purpose = 'სავაჭრო ობიექტი / ბრენდული მაღაზია';
      base.commercial.operating_hours = '10:00 — 22:00';
      base.commercial.fitout_days = '30';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.indexation_percent = '7';
      base.commercial.cam_enabled = true;
      result = base;
    } else if (type === 'commercial_premium') {
      const base = structuredClone(DEFAULT_COMMERCIAL_DATA);
      base.meta.docType = 'commercial_lease';
      base.property.address = 'ქ. თბილისი, ჭავჭავაძის გამზ. №37 (Axis Towers Business Center, 15 სართული)';
      base.property.area = '320';
      base.rent.currency = 'USD';
      base.rent.amount = '7500';
      base.rent.first_month_rent = '7500';
      base.rent.last_month_rent = '7500';
      base.rent.deposit_amount = '15000';
      base.commercial.first_month_rent = '7500';
      base.commercial.last_month_rent = '7500';
      base.commercial.business_purpose = 'საერთაშორისო კომპანიის სათავო ოფისი';
      base.commercial.guarantor_enabled = true;
      base.commercial.guarantor_name = 'შპს „გლობალ ჰოლდინგი“';
      base.commercial.guarantor_id = '405001122';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.cam_enabled = true;
      result = base;
    } else if (type === 'short_term') {
      const base = structuredClone(DEFAULT_RESIDENTIAL_DATA);
      base.meta.docType = 'residential_lease';
      base.term.duration_months = '6';
      base.term.end_date = addMonthsIsoDate(base.term.start_date, 6);
      base.term.auto_renewal = false;
      base.rent.currency = 'GEL';
      base.rent.has_deposit = true;
      base.rent.guarantee_type = 'deposit';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 2);
      result = base;
    } else if (type === 'pet_friendly') {
      const base = structuredClone(DEFAULT_RESIDENTIAL_DATA);
      base.meta.docType = 'residential_lease';
      base.rules.pets_allowed = true;
      base.rules.smoking_allowed = true;
      base.rent.currency = 'USD';
      base.rent.has_deposit = true;
      base.rent.guarantee_type = 'first_last_deposit';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 1.5);
      result = base;
    } else if (type === 'premium_residential') {
      const base = structuredClone(DEFAULT_RESIDENTIAL_DATA);
      base.meta.docType = 'residential_lease';
      base.property.address = 'ქ. თბილისი, მთაწმინდა, რუსთაველის გამზ. №12, აპარტამენტი 5';
      base.property.area = '140';
      base.property.rooms = '4';
      base.rent.currency = 'USD';
      base.rent.amount = '2500';
      base.rent.first_month_rent = '2500';
      base.rent.last_month_rent = '2500';
      base.rent.has_deposit = true;
      base.rent.guarantee_type = 'first_last_deposit';
      base.rent.deposit_amount = '5000';
      result = base;
    } else if (type === 'vehicle_standard') {
      const base = structuredClone(DEFAULT_VEHICLE_DATA);
      base.meta.docType = 'vehicle_sale';
      base.vehicle.payment_model = 'full';
      base.vehicle.warranty_model = 'as_is';
      base.vehicle.currency = 'GEL';
      base.vehicle.price = '68000';
      result = base;
    } else if (type === 'vehicle_advance') {
      const base = structuredClone(DEFAULT_VEHICLE_DATA);
      base.meta.docType = 'vehicle_sale';
      base.vehicle.payment_model = 'advance_remainder';
      base.vehicle.currency = 'USD';
      base.vehicle.price = '25000';
      base.vehicle.advance_amount = '3000';
      base.vehicle.remainder_amount = '22000';
      base.vehicle.remainder_date = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.vehicle.refund_days = '3';
      result = base;
    } else if (type === 'vehicle_installment') {
      const base = structuredClone(DEFAULT_VEHICLE_DATA);
      base.meta.docType = 'vehicle_sale';
      base.vehicle.payment_model = 'installment';
      base.vehicle.currency = 'USD';
      base.vehicle.price = '24000';
      base.vehicle.installment_grace_days = '5';
      base.vehicle.guarantor_enabled = true;
      base.vehicle.guarantor_name = 'დავით კვარაცხელია';
      base.vehicle.guarantor_id = '01019088771';
      base.vehicle.guarantor_address = 'ქ. თბილისი, ალ. ყაზბეგის გამზ. №14';
      base.vehicle.guarantor_phone = '+995 599 11 00 22';
      base.annexes.include_annex_3 = true;
      base.annexes.annex3_type = 'installment';
      base.installments = [
        { num: '1', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '20000' },
        { num: '2', date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '16000' },
        { num: '3', date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '12000' },
        { num: '4', date: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '8000' },
        { num: '5', date: new Date(Date.now() + 150 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '4000' },
        { num: '6', date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '4000', principal: '3800', interest: '200', remaining: '0' }
      ];
      result = base;
    } else if (type === 'vehicle_dealer') {
      const base = structuredClone(DEFAULT_VEHICLE_DATA);
      base.meta.docType = 'vehicle_sale';
      base.seller.name = 'შპს „ავტო მოტორს ჯორჯია“';
      base.seller.legal_form = 'llc';
      base.seller.id = '405998877';
      base.seller.has_vat = true;
      base.seller.vat_id = '405998877';
      base.seller.rep_title = 'დირექტორი';
      base.seller.rep_name = 'კახა შენგელია';
      base.vehicle.condition_type = 'certified_used';
      base.vehicle.warranty_model = 'limited';
      base.vehicle.warranty_days = '60';
      base.vehicle.warranty_km = '3000';
      base.vehicle.warranty_units = 'ძრავი, ავტომატური გადაცემათა კოლოფი, ჰიბრიდული ბატარეა';
      base.vehicle.price = '32000';
      base.vehicle.currency = 'USD';
      base.vehicle.tax_condition_type = 'includes_vat';
      base.vehicle.tax_condition = 'შეიცავს მოქმედი წესებით გადასახდელ დღგ-ს, თუ გამოიყენება';
      result = base;
    } else if (type === 'vehicle_imported') {
      const base = structuredClone(DEFAULT_VEHICLE_DATA);
      base.meta.docType = 'vehicle_sale';
      base.vehicle.origin = 'აშშ (Copart / Manheim)';
      base.vehicle.customs_status = 'განბაჟებული';
      base.vehicle.price = '18500';
      base.vehicle.currency = 'USD';
      base.vehicle.poa_enabled = true;
      base.vehicle.attorney_name = 'გიორგი დათუაშვილი';
      base.vehicle.attorney_id = '01024099887';
      base.vehicle.poa_until = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.annexes.include_annex_3 = true;
      base.annexes.annex3_type = 'poa';
      result = base;
    } else if (type === 'real_estate_apartment' || type === 'real_estate_advance') {
      const isAdvance = type === 'real_estate_advance';
      const base = getEmptyFormData();
      base.meta.docType = 'real_estate_sale';
      base.meta.contract_number = isAdvance ? '№ RE-01A/2026' : '№ RE-01/2026';
      base.meta.city = 'თბილისი';
      base.seller = {
        name: 'გიორგი ბერიძე',
        legal_form: 'individual',
        id: '01019012345',
        address: 'ქ. თბილისი, ი. ჭავჭავაძის გამზ. №49, ბინა 12',
        phone: '+995 599 12 34 56',
        email: 'g.beridze@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.buyer = {
        name: 'დავით კვარაცხელია',
        legal_form: 'individual',
        id: '01024098765',
        address: 'ქ. თბილისი, ალ. ყაზბეგის გამზ. №14',
        phone: '+995 599 98 76 54',
        email: 'd.kvara@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.rent.bank_name = 'სს „თიბისი ბანკი“';
      base.rent.iban = 'GE31TB7000000012345678';
      base.rent.beneficiary = 'გიორგი ბერიძე';
      const todayIso = new Date().toISOString().split('T')[0];
      const tenDaysIso = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.real_estate = deepMerge(DEFAULT_REAL_ESTATE_DATA, {
        bank_name: base.rent.bank_name,
        iban: base.rent.iban,
        account_holder: 'გიორგი ბერიძე',
        property_type: 'apartment',
        cadastral_code: '01.14.04.015.002.01.501',
        address: 'ქ. თბილისი, ვაკე, ი. ჭავჭავაძის გამზ. №49, კორპ. 2, სართ. 5, ბინა 18',
        city: 'თბილისი',
        total_area: '85.4',
        living_area: '72.0',
        balcony_area: '13.4',
        building_no: '2',
        entrance: '1',
        floor: '5',
        total_floors: '12',
        unit_no: '18',
        rooms: '3',
        bedrooms: '2',
        condition_status: 'new_renovated',
        has_parking: true,
        parking_included: true,
        parking_cadastral: '01.14.04.015.002.01.501.P1',
        parking_spot_no: 'P-12 (მიწისქვეშა სართული -1)',
        has_storage: false,
        storage_included: false,
        ownership_basis: 'საჯარო რეესტრის ეროვნული სააგენტოს ამონაწერი (განცხადების რეგისტრაციის №882024123456, თარიღი: 15.01.2024)',
        extract_date: '2024-01-15',
        extract_number: '882024123456',
        price: '145000',
        currency: 'USD',
        is_foreign_currency: true,
        price_per_sqm: '1698',
        tax_condition: 'individual_exempt',
        payment_model: isAdvance ? 'advance_earnest' : 'full',
        payment_plan: isAdvance ? 'advance_earnest' : 'full',
        advance_type: 'ბე (სსკ 421–423 მუხლები)',
        advance_amount: isAdvance ? '15000' : '',
        advance_payment_date: isAdvance ? todayIso : '',
        remainder_amount: isAdvance ? '130000' : '',
        remainder_date: isAdvance ? tenDaysIso : '',
        encumbrances_note: 'უძრავი ქონება თავისუფალია ნებისმიერი იპოთეკის, ყადაღის, საგადასახადო გირავნობის, იჯარის, ქირავნობის, თხოვების, უზუფრუქტის, აღნაგობის, სერვიტუტის, მესამე პირთა ფაქტობრივი ფლობისა და სხვა სანივთო ან ვალდებულებითი უფლებრივი ტვირთისგან.',
        possession_transfer_date: tenDaysIso,
        vacate_deadline_days: '3',
        vacate_penalty_per_day: '100',
        keys_main_count: '2',
        keys_entrance_count: '2',
        keys_parking_count: '2',
        registration_place: 'თბილისის იუსტიციის სახლში (საჯარო რეესტრის ეროვნული სააგენტო)',
        registration_days: '10',
        registration_fee_payer: 'buyer',
        registration_term: 'standard',
        registration_service_tier: 'ჩვეულებრივი (4 სამუშაო დღე)',
        meter_electricity_sub: '10294857',
        meter_electricity_reading: '04218',
        meter_gas_sub: '4491028',
        meter_gas_reading: '01840',
        meter_water_sub: 'W-55019',
        meter_water_reading: '00312',
        hoa_debt_status: 'სრულად დაფარულია (დავალიანება 0 ლარი)'
      });
      base.annexes = { include_annex_1: true, include_annex_2: true, include_annex_3: true };
      base.inventory = [
        { description: 'ჩაშენებული სამზარეულოს ავეჯი და ზედაპირი (MDF)', quantity: '1 კომპლ.', condition: 'good', note: 'იტალიური მექანიზმებით' },
        { description: 'ჩაშენებული ელექტრო ღუმელი და გამწოვი (Bosch)', quantity: '2 ცალი', condition: 'good', note: 'მუშა მდგომარეობაში' },
        { description: 'მაცივარი (Samsung No Frost)', quantity: '1', condition: 'good', note: 'გარანტიით' },
        { description: 'ცენტრალური გათბობის ქვაბი და რადიატორები (Baxi)', quantity: '1 კომპლ.', condition: 'good', note: '24 კვტ' },
        { description: 'კონდიციონერი (Inverter Midea 18BTU)', quantity: '2 ცალი', condition: 'good', note: 'საძინებელსა და მისაღებში' }
      ];
      result = base;
    } else if (type === 'real_estate_mortgage') {
      const base = getEmptyFormData();
      base.meta.docType = 'real_estate_sale';
      base.meta.contract_number = '№ RE-02/2026';
      base.meta.city = 'თბილისი';
      base.seller = {
        name: 'ნინო ლომიძე',
        legal_form: 'individual',
        id: '01008023456',
        address: 'ქ. თბილისი, საბურთალო, მიცკევიჩის ქ. №22, ბინა 35',
        phone: '+995 577 33 44 55',
        email: 'nino.lomidze@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.buyer = {
        name: 'ლევან მაისურაძე',
        legal_form: 'individual',
        id: '01017056789',
        address: 'ქ. თბილისი, ვარკეთილი 3, მე-2 მ/რ, კორპ. 15',
        phone: '+995 599 77 88 99',
        email: 'levan.m@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.rent.bank_name = 'სს „საქართველოს ბანკი“';
      base.rent.iban = 'GE11BG0000000987654321';
      base.rent.beneficiary = 'ნინო ლომიძე';
      base.real_estate = deepMerge(DEFAULT_REAL_ESTATE_DATA, {
        bank_name: base.rent.bank_name,
        iban: base.rent.iban,
        account_holder: 'ნინო ლომიძე',
        property_type: 'apartment',
        cadastral_code: '01.10.12.008.014.01.035',
        address: 'ქ. თბილისი, საბურთალო, მიცკევიჩის ქ. №22, სართ. 7, ბინა 35',
        city: 'თბილისი',
        total_area: '110.0',
        living_area: '95.0',
        balcony_area: '15.0',
        floor: '7',
        total_floors: '10',
        unit_no: '35',
        rooms: '4',
        bedrooms: '3',
        condition_status: 'renovated',
        ownership_basis: 'საჯარო რეესტრის ეროვნული სააგენტოს ამონაწერი (განცხადების რეგისტრაციის №882025441122, თარიღი: 12.11.2025)',
        extract_date: '2025-11-12',
        extract_number: '882025441122',
        price: '180000',
        currency: 'USD',
        is_foreign_currency: true,
        price_per_sqm: '1636',
        payment_model: 'mortgage',
        payment_plan: 'mortgage',
        mortgage_bank_name: 'სს „საქართველოს ბანკი“',
        mortgage_own_funds: '36000',
        mortgage_loan_amount: '144000',
        mortgage_disbursement_days: '5',
        has_existing_mortgage: true,
        existing_mortgage_bank: 'სს „თიბისი ბანკი“',
        existing_mortgage_payoff_amount: '28000 USD',
        existing_mortgage_release_days: '5',
        encumbrances_note: 'უძრავი ქონება დატვირთულია იპოთეკით სს „თიბისი ბანკის“ სასარგებლოდ, რომელიც სრულად დაიფარება და მოიხსნება ნასყიდობის ფასის პირველი ნაწილით',
        possession_transfer_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        registration_place: 'იუსტიციის სახლი / სს „საქართველოს ბანკის“ ავტორიზებული ფილიალი',
        registration_days: '3',
        registration_fee_payer: 'buyer',
        registration_term: 'standard',
        keys_main_count: '2',
        keys_entrance_count: '2'
      });
      base.annexes = { include_annex_1: true, include_annex_2: false, include_annex_3: true };
      result = base;
    } else if (type === 'real_estate_land') {
      const base = getEmptyFormData();
      base.meta.docType = 'real_estate_sale';
      base.meta.contract_number = '№ RE-03/2026';
      base.meta.city = 'მცხეთა';
      base.seller = {
        name: 'ზურაბ ჩხეიძე',
        legal_form: 'individual',
        id: '31001011223',
        address: 'მცხეთის მუნიციპალიტეტი, სოფ. წოდორეთი',
        phone: '+995 599 50 60 70',
        email: 'zurab.chkheidze@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.buyer = {
        name: 'თეონა ჯაფარიძე',
        legal_form: 'individual',
        id: '01027044556',
        address: 'ქ. თბილისი, ბახტრიონის ქ. №10, ბინა 44',
        phone: '+995 595 22 33 44',
        email: 'teona.japaridze@example.com',
        vat_id: '',
        has_vat: false,
        rep_title: '',
        rep_name: '',
        rep_basis: '',
        signature: ''
      };
      base.rent.bank_name = 'სს „საქართველოს ბანკი“';
      base.rent.iban = 'GE15BG0000000334455667';
      base.rent.beneficiary = 'ზურაბ ჩხეიძე';
      base.real_estate = deepMerge(DEFAULT_REAL_ESTATE_DATA, {
        bank_name: base.rent.bank_name,
        iban: base.rent.iban,
        account_holder: 'ზურაბ ჩხეიძე',
        property_type: 'house',
        cadastral_code: '72.16.14.890',
        address: 'მცხეთის მუნიციპალიტეტი, სოფ. წოდორეთი, მუხრანის ქ. №12',
        city: 'მცხეთა',
        total_area: '240.0',
        land_area: '1200.0',
        land_category: 'non_agricultural',
        rooms: '6',
        bedrooms: '4',
        condition_status: 'renovated',
        ownership_basis: 'საჯარო რეესტრის ეროვნული სააგენტოს ამონაწერი (საკუთრების მოწმობა №882023778899, თარიღი: 20.06.2023)',
        extract_date: '2023-06-20',
        extract_number: '882023778899',
        price: '260000',
        currency: 'USD',
        is_foreign_currency: true,
        price_per_sqm: '1083',
        payment_model: 'full',
        payment_plan: 'full',
        encumbrances_note: 'მიწის ნაკვეთი და საცხოვრებელი სახლი თავისუფალია ყოველგვარი ყადაღის, იპოთეკისა და სერვიტუტისგან; საკადასტრო საზღვრები ზუსტად არის დაცული',
        possession_transfer_date: new Date().toISOString().split('T')[0],
        keys_main_count: '3',
        keys_entrance_count: '2',
        registration_place: 'მცხეთის იუსტიციის სახლი',
        registration_days: '2',
        registration_fee_payer: 'both',
        registration_term: 'standard'
      });
      base.annexes = { include_annex_1: true, include_annex_2: false, include_annex_3: false };
      result = base;
    } else if (type === 'real_estate_commercial') {
      const base = getEmptyFormData();
      base.meta.docType = 'real_estate_sale';
      base.meta.contract_number = '№ RE-04/2026';
      base.meta.city = 'ბათუმი';
      base.seller = {
        name: 'შპს „ბათუმი დეველოპმენტ გრუპი“',
        legal_form: 'llc',
        id: '445566778',
        address: 'ქ. ბათუმი, რუსთაველის ქ. №40',
        phone: '+995 422 27 00 11',
        email: 'sales@batumigroup.ge',
        vat_id: '445566778',
        has_vat: true,
        rep_title: 'დირექტორი',
        rep_name: 'ირაკლი გორგოძე',
        rep_basis: '',
        signature: ''
      };
      base.buyer = {
        name: 'შპს „პრაიმ ინვესტმენტსი“',
        legal_form: 'llc',
        id: '405123987',
        address: 'ქ. თბილისი, ჭავჭავაძის გამზ. №34',
        phone: '+995 599 00 11 22',
        email: 'info@primeinvest.ge',
        vat_id: '405123987',
        has_vat: true,
        rep_title: 'დირექტორი',
        rep_name: 'გიორგი ქავთარაძე',
        rep_basis: '',
        signature: ''
      };
      base.rent.bank_name = 'სს „თიბისი ბანკი“';
      base.rent.iban = 'GE97TB7000000099887766';
      base.rent.beneficiary = 'შპს „ბათუმი დეველოპმენტ გრუპი“';
      base.real_estate = deepMerge(DEFAULT_REAL_ESTATE_DATA, {
        bank_name: base.rent.bank_name,
        iban: base.rent.iban,
        account_holder: 'შპს „ბათუმი დეველოპმენტ გრუპი“',
        property_type: 'commercial',
        cadastral_code: '05.24.08.112.01.502',
        address: 'ქ. ბათუმი, ხიმშიაშვილის გამზ. №15 (ახალი ბულვარი), სართ. 1',
        city: 'ბათუმი',
        total_area: '150.0',
        floor: '1',
        total_floors: '28',
        unit_no: 'C-01',
        condition_status: 'white_frame',
        ownership_basis: 'მშენებარე უძრავი ქონების საკუთრების/უფლების წინასწარი რეგისტრაცია №882025991100, დამოწმებული საჯარო რეესტრის მიერ',
        extract_date: '2025-09-05',
        extract_number: '882025991100',
        is_under_construction: true,
        under_construction: true,
        developer_company: 'შპს „ბათუმი დეველოპმენტ გრუპი“',
        construction_completion_date: '2026-12-30',
        commissioning_deadline: '2027-03-31',
        possession_transfer_date: '2027-03-31',
        price: '225000',
        currency: 'USD',
        is_foreign_currency: true,
        price_per_sqm: '1500',
        tax_condition: 'includes_vat',
        payment_model: 'installments',
        payment_plan: 'installments',
        installment_down_payment: '75000',
        installment_grace_days: '10',
        installment_security_type: 'განვადებით ნასყიდობა (სსკ 505–508-ე მუხლები) და მშენებარე უძრავი ნივთის სამომავლო საკუთრების უფლების წინასწარი რეგისტრაცია საჯარო რეესტრში',
        registration_place: 'ბათუმის იუსტიციის სახლი',
        registration_days: '3',
        registration_fee_payer: 'buyer',
        registration_term: 'standard',
        preliminary_registration: true
      });
      base.annexes = { include_annex_1: true, include_annex_2: false, include_annex_3: true };
      base.installments = [
        { num: '1', date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '37500', principal: '37500', interest: '0', remaining: '112500', note: 'მე-2 შენატანი (კონსტრუქციის დასრულება)' },
        { num: '2', date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '37500', principal: '37500', interest: '0', remaining: '75000', note: 'მე-3 შენატანი (ფასადის დასრულება)' },
        { num: '3', date: new Date(Date.now() + 270 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '37500', principal: '37500', interest: '0', remaining: '37500', note: 'მე-4 შენატანი (შიდა ქსელების მოწყობა)' },
        { num: '4', date: new Date(Date.now() + 360 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '37500', principal: '37500', interest: '0', remaining: '0', note: 'საბოლოო შენატანი (ექსპლუატაციაში მიღება)' }
      ];
      result = base;
    } else if (type === 'standard') {
      // standard residential
      const base = structuredClone(DEFAULT_RESIDENTIAL_DATA);
      base.meta.docType = 'residential_lease';
      base.term.duration_months = '12';
      base.term.auto_renewal = true;
      base.rent.currency = 'GEL';
      base.rules.pets_allowed = false;
      base.rules.smoking_allowed = false;
      base.rules.sublease_allowed = false;
      result = base;
    } else {
      console.warn(`[PresetsManager] Unknown preset: "${name}" (canonical: "${type}")`);
      return null;
    }
    return StorageManager.sanitizeData(result);
  }
}

export class LinkShare {
  static generateShareLink(data) {
    try {
      const cleanData = structuredClone(data || {});
      // Remove heavy photo attachments and signatures from share URL to keep link compact
      if (cleanData.handover && typeof cleanData.handover === 'object') {
        cleanData.handover.photos = [];
      }
      if (cleanData.landlord && typeof cleanData.landlord === 'object') cleanData.landlord.signature = '';
      if (Array.isArray(cleanData.tenants)) {
        cleanData.tenants.forEach(t => {
          if (t && typeof t === 'object') t.signature = '';
        });
      }
      if (cleanData.commercial && typeof cleanData.commercial === 'object') {
        cleanData.commercial.lessor_signature = '';
        cleanData.commercial.lessee_signature = '';
        cleanData.commercial.guarantor_signature = '';
      }
      if (cleanData.seller && typeof cleanData.seller === 'object') cleanData.seller.signature = '';
      if (cleanData.buyer && typeof cleanData.buyer === 'object') cleanData.buyer.signature = '';
      if (cleanData.vehicle && typeof cleanData.vehicle === 'object') cleanData.vehicle.guarantor_signature = '';
      if (cleanData.employer && typeof cleanData.employer === 'object') cleanData.employer.signature = '';
      if (cleanData.employee && typeof cleanData.employee === 'object') cleanData.employee.signature = '';

      const jsonStr = JSON.stringify(cleanData);
      const bytes = new TextEncoder().encode(jsonStr);
      let binary = '';
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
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
      if (!hash) return null;
      const params = hash.replace(/^#/, '').split('&');
      const sharePart = params.find(p => p.startsWith('share=') || p.startsWith('data='));
      const encoded = sharePart ? sharePart.slice(sharePart.indexOf('=') + 1) : '';
      if (!encoded) return null;
      let b64 = encoded.trim().replace(/-/g, '+').replace(/_/g, '/').replace(/ /g, '+');
      while (b64.length % 4) b64 += '=';
      const binary = atob(b64);
      const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
      try {
        const utf8 = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        return StorageManager.sanitizeData(JSON.parse(utf8));
      } catch {
        const jsonStr = decodeURIComponent(binary);
        return StorageManager.sanitizeData(JSON.parse(jsonStr));
      }
    } catch (e) {
      console.error('Error decoding share link', e);
      return null;
    }
  }
}
