/**
 * LocalStorage, Drafts & Data Model Manager
 */

export const STORAGE_KEY = 'legal_contract_generator_v3';
export const DRAFTS_KEY = 'legal_contract_drafts_v3';
export const ACTIVE_DRAFT_KEY = 'legal_contract_active_draft_id_v3';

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

    liability_insurance_amount: '50 000',
    insurance_proof_days: '10',

    guarantor_enabled: false,
    guarantor_name: 'გიორგი ასათიანი',
    guarantor_id: '01024099881',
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
    iban: 'GE78TB7700000123456789',
    beneficiary: 'შპს „ვაკე პლაზა დეველოპმენტი“'
  },
  term: {
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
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
    iban: 'GE89BG0000000987654321',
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
  equipment_list: [
    { name: 'ლეპტოპი Apple MacBook Pro 16" M3 Pro', serial_no: 'C02G45XYZ890', condition: 'ახალი / იდეალური', note: 'დამტენითა და ჩანთით' },
    { name: 'მონიტორი Dell UltraSharp 27" 4K', serial_no: 'CN-0K987-12345', condition: 'ახალი / იდეალური', note: 'კაბელებით' },
    { name: 'ელექტრონული საშვი / საოფისე წვდომის ბარათი', serial_no: 'CARD-77889', condition: 'იდეალური', note: 'მთავარი ოფისი' }
  ],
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
    legal_form: 'ფიზიკური პირი',
    id: '01019054321',
    address: 'ქ. თბილისი, ვაჟა-ფშაველას გამზ. №45, ბინა 12',
    phone: '+995 599 88 77 66',
    email: 'levan.kvara@gmail.com',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    signature: ''
  },
  buyer: {
    name: 'გიორგი დათუაშვილი',
    legal_form: 'ფიზიკური პირი',
    id: '01024099887',
    address: 'ქ. თბილისი, ი. ჭავჭავაძის გამზ. №60, ბინა 33',
    phone: '+995 595 11 33 55',
    email: 'giorgi.datuashvili@gmail.com',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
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
    iban: 'GE78TB7000000123456789',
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
  equipment_list: [
    { name: 'რეგისტრაციის მოწმობის დედანი (ტექპასპორტი)', quantity: '1', status: 'არის', condition: 'იდეალური', note: 'ორიგინალი' },
    { name: 'სერვისის წიგნაკი / ისტორია', quantity: '1', status: 'არის', condition: 'იდეალური', note: 'ოფიციალური დილერის ბეჭდებით' },
    { name: 'ძირითადი გასაღები / Smart Key პულტი', quantity: '1', status: 'არის', condition: 'იდეალური', note: 'ახალი ელემენტით' },
    { name: 'სათადარიგო გასაღები / პულტი', quantity: '1', status: 'არის', condition: 'იდეალური', note: 'ქარხნული' },
    { name: 'სათადარიგო ბორბალი (დოკატკა / სრული)', quantity: '1', status: 'არის', condition: 'იდეალური', note: 'ახალი' },
    { name: 'ამწე (დომკრატი) და ბალონის გასაღები', quantity: '1 კომპლ.', status: 'არის', condition: 'იდეალური', note: 'ჩანთაში' },
    { name: 'ავარიული სამკუთხედი და ამრეკლი ჟილეტი', quantity: '1 კომპლ.', status: 'არის', condition: 'იდეალური', note: 'სტანდარტული' },
    { name: 'ცეცხლმაქრი და სამედიცინო აფთიაქი', quantity: '1 კომპლ.', status: 'არის', condition: 'იდეალური', note: 'ვადა 2027 წლამდე' },
    { name: 'ორიგინალი იატაკის ხალიჩები', quantity: '4 ცალი', status: 'არის', condition: 'იდეალური', note: 'რეზინის (All-Weather)' }
  ],
  installments: [
    { num: 1, date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], amount: '20000', remainder: '48000', note: '1-ლი შენატანი' },
    { num: 2, date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], amount: '20000', remainder: '28000', note: 'მე-2 შენატანი' },
    { num: 3, date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], amount: '28000', remainder: '0', note: 'საბოლოო შენატანი (საკუთრების გადასვლა)' }
  ]
};

export const DEFAULT_FORM_DATA = DEFAULT_RESIDENTIAL_DATA;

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

    lessee_legal_form: '',
    lessee_id: '',
    lessee_vat_id: '',
    lessee_has_vat: false,
    lessee_address: '',
    lessee_phone: '',
    lessee_email: '',
    lessee_rep_title: '',
    lessee_rep_name: '',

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

    liability_insurance_amount: '',
    insurance_proof_days: '10',

    guarantor_enabled: false,
    guarantor_name: '',
    guarantor_id: '',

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
  inventory: [],
  seller: {
    name: '',
    legal_form: 'ფიზიკური პირი',
    id: '',
    address: '',
    phone: '',
    email: '',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
    signature: ''
  },
  buyer: {
    name: '',
    legal_form: 'ფიზიკური პირი',
    id: '',
    address: '',
    phone: '',
    email: '',
    vat_id: '',
    has_vat: false,
    rep_title: '',
    rep_name: '',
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
  installments: []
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
    sanitized.meta.docType = ['residential_lease', 'commercial_lease', 'vehicle_sale', 'employment_contract'].includes(sanitized.meta.docType) ? sanitized.meta.docType : 'residential_lease';
    sanitized.meta.contract_number = typeof sanitized.meta.contract_number === 'string' ? sanitized.meta.contract_number : '№ 01/2026';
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
        const initList = [
          {
            id: 'draft_residential_default',
            name: 'ვაკის ბინა (სტანდარტული)',
            docType: 'residential_lease',
            updatedAt: new Date().toISOString(),
            data: JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA))
          },
          {
            id: 'draft_commercial_default',
            name: 'ვაკის კომერციული ფართი',
            docType: 'commercial_lease',
            updatedAt: new Date().toISOString(),
            data: JSON.parse(JSON.stringify(DEFAULT_COMMERCIAL_DATA))
          },
          {
            id: 'draft_vehicle_default',
            name: 'Toyota RAV4 (ავტონასყიდობა)',
            docType: 'vehicle_sale',
            updatedAt: new Date().toISOString(),
            data: JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA))
          },
          {
            id: 'draft_employment_default',
            name: 'უფროსი დეველოპერი (შრომითი)',
            docType: 'employment_contract',
            updatedAt: new Date().toISOString(),
            data: JSON.parse(JSON.stringify(DEFAULT_EMPLOYMENT_DATA))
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
    return localStorage.getItem(ACTIVE_DRAFT_KEY) || 'draft_residential_default';
  }

  static setActiveDraftId(id) {
    localStorage.setItem(ACTIVE_DRAFT_KEY, id);
  }

  static createNewDraft(name = 'ახალი ხელშეკრულება', docType = 'residential_lease') {
    const drafts = this.listDrafts();
    const newId = 'draft_' + Date.now();
    let starterData;
    if (docType === 'employment_contract') {
      starterData = JSON.parse(JSON.stringify(DEFAULT_EMPLOYMENT_DATA));
    } else if (docType === 'vehicle_sale') {
      starterData = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
    } else if (docType === 'commercial_lease') {
      starterData = JSON.parse(JSON.stringify(DEFAULT_COMMERCIAL_DATA));
    } else {
      starterData = JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA));
    }
      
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
    const newId = 'draft_' + Date.now();
    const cloned = {
      id: newId,
      name: newName || `${target.name} (ასლი)`,
      docType: target.docType || (target.data && target.data.meta && target.data.meta.docType) || 'residential_lease',
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(target.data))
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
    const drafts = this.listDrafts();
    const idx = drafts.findIndex(d => d.id === id);
    if (idx !== -1) {
      drafts[idx].data = JSON.parse(JSON.stringify(data));
      drafts[idx].docType = data?.meta?.docType || 'residential_lease';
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
    if (type === 'employment_tech' || type === 'employment') {
      const base = JSON.parse(JSON.stringify(DEFAULT_EMPLOYMENT_DATA));
      base.meta.docType = 'employment_contract';
      base.employment.position = 'უფროსი პროგრამული ინჟინერი (Senior Software Engineer)';
      base.employment.department = 'პროგრამული უზრუნველყოფის დეპარტამენტი';
      base.employment.workplace_format = 'hybrid';
      base.employment.salary = '5500';
      base.employment.salary_type = 'gross';
      base.employment.bonus_enabled = true;
      return base;
    } else if (type === 'employment_sales') {
      const base = JSON.parse(JSON.stringify(DEFAULT_EMPLOYMENT_DATA));
      base.meta.docType = 'employment_contract';
      base.employment.position = 'გაყიდვების და ბიზნესის განვითარების მენეჯერი';
      base.employment.department = 'კომერციული დეპარტამენტი';
      base.employment.workplace_format = 'office';
      base.employment.salary = '2500';
      base.employment.salary_type = 'net';
      base.employment.bonus_enabled = true;
      base.employment.bonus_conditions = 'ყოველთვიური საკომისიო გაყიდვების მოცულობის 5%-ის ოდენობით';
      return base;
    } else if (type === 'employment_fixed') {
      const base = JSON.parse(JSON.stringify(DEFAULT_EMPLOYMENT_DATA));
      base.meta.docType = 'employment_contract';
      base.employment.term_type = 'fixed_term';
      base.employment.is_fixed_term = true;
      base.employment.end_date = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.employment.fixed_term_reason = 'კონკრეტული პროექტის განხორციელების ხანგრძლივობა (შრომის კოდექსის მე-12 მუხლი)';
      return base;
    } else     if (type === 'commercial_office' || type === 'commercial') {
      const base = JSON.parse(JSON.stringify(DEFAULT_COMMERCIAL_DATA));
      base.meta.docType = 'commercial_lease';
      base.rent.currency = 'USD';
      base.rent.amount = '3500';
      base.rent.deposit_amount = '3500';
      base.commercial.business_purpose = 'საოფისე და საკონსულტაციო საქმიანობა';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.cam_enabled = true;
      return base;
    } else if (type === 'commercial_retail') {
      const base = JSON.parse(JSON.stringify(DEFAULT_COMMERCIAL_DATA));
      base.meta.docType = 'commercial_lease';
      base.property.address = 'ქ. თბილისი, პეკინის გამზ. №18 (სავაჭრო ფართი, 1 სართული)';
      base.property.area = '120';
      base.rent.currency = 'USD';
      base.rent.amount = '4500';
      base.rent.deposit_amount = '9000';
      base.commercial.business_purpose = 'სავაჭრო ობიექტი / ბრენდული მაღაზია';
      base.commercial.operating_hours = '10:00 — 22:00';
      base.commercial.fitout_days = '30';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.indexation_percent = '7';
      base.commercial.cam_enabled = true;
      return base;
    } else if (type === 'commercial_premium') {
      const base = JSON.parse(JSON.stringify(DEFAULT_COMMERCIAL_DATA));
      base.meta.docType = 'commercial_lease';
      base.property.address = 'ქ. თბილისი, ჭავჭავაძის გამზ. №37 (Axis Towers Business Center, 15 სართული)';
      base.property.area = '320';
      base.rent.currency = 'USD';
      base.rent.amount = '7500';
      base.rent.deposit_amount = '15000';
      base.commercial.business_purpose = 'საერთაშორისო კომპანიის სათავო ოფისი';
      base.commercial.guarantor_enabled = true;
      base.commercial.guarantor_name = 'შპს „გლობალ ჰოლდინგი“';
      base.commercial.guarantor_id = '405001122';
      base.commercial.fitout_enabled = true;
      base.commercial.indexation_enabled = true;
      base.commercial.cam_enabled = true;
      return base;
    } else if (type === 'short_term') {
      const base = JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA));
      base.meta.docType = 'residential_lease';
      base.term.duration_months = '6';
      base.term.auto_renewal = false;
      base.rent.currency = 'GEL';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 2);
      return base;
    } else if (type === 'pet_friendly') {
      const base = JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA));
      base.meta.docType = 'residential_lease';
      base.rules.pets_allowed = true;
      base.rules.smoking_allowed = true;
      base.rent.currency = 'USD';
      base.rent.deposit_amount = String(Number(base.rent.amount) * 1.5);
      return base;
    } else if (type === 'premium_residential') {
      const base = JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA));
      base.meta.docType = 'residential_lease';
      base.property.address = 'ქ. თბილისი, მთაწმინდა, რუსთაველის გამზ. №12, აპარტამენტი 5';
      base.property.area = '140';
      base.property.rooms = '4';
      base.rent.currency = 'USD';
      base.rent.amount = '2500';
      base.rent.deposit_amount = '5000';
      return base;
    } else if (type === 'vehicle_standard' || type === 'vehicle') {
      const base = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
      base.meta.docType = 'vehicle_sale';
      base.vehicle.payment_model = 'full';
      base.vehicle.warranty_model = 'as_is';
      base.vehicle.currency = 'GEL';
      base.vehicle.price = '68000';
      return base;
    } else if (type === 'vehicle_advance') {
      const base = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
      base.meta.docType = 'vehicle_sale';
      base.vehicle.payment_model = 'advance_remainder';
      base.vehicle.currency = 'USD';
      base.vehicle.price = '25000';
      base.vehicle.advance_amount = '3000';
      base.vehicle.remainder_amount = '22000';
      base.vehicle.remainder_date = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      base.vehicle.refund_days = '3';
      return base;
    } else if (type === 'vehicle_installment') {
      const base = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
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
      return base;
    } else if (type === 'vehicle_dealer') {
      const base = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
      base.meta.docType = 'vehicle_sale';
      base.seller.name = 'შპს „ავტო მოტორს ჯორჯია“';
      base.seller.legal_form = 'იურიდიული პირი (შპს)';
      base.seller.id = '405998877';
      base.seller.has_vat = true;
      base.seller.vat_id = '405998877';
      base.seller.rep_title = 'დირექტორი';
      base.seller.rep_name = 'კახა შენგელია';
      base.vehicle.condition_type = 'ახალი / სერტიფიცირებული მეორადი';
      base.vehicle.warranty_model = 'limited';
      base.vehicle.warranty_days = '60';
      base.vehicle.warranty_km = '3000';
      base.vehicle.warranty_units = 'ძრავი, ავტომატური გადაცემათა კოლოფი, ჰიბრიდული ბატარეა';
      base.vehicle.price = '32000';
      base.vehicle.currency = 'USD';
      base.vehicle.tax_condition = 'შეიცავს კანონით დადგენილ დღგ-ს';
      return base;
    } else if (type === 'vehicle_imported') {
      const base = JSON.parse(JSON.stringify(DEFAULT_VEHICLE_DATA));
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
      return base;
    } else {
      // standard residential
      const base = JSON.parse(JSON.stringify(DEFAULT_RESIDENTIAL_DATA));
      base.meta.docType = 'residential_lease';
      base.term.duration_months = '12';
      base.term.auto_renewal = true;
      base.rent.currency = 'GEL';
      base.rules.pets_allowed = false;
      base.rules.smoking_allowed = false;
      base.rules.sublease_allowed = false;
      return base;
    }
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
