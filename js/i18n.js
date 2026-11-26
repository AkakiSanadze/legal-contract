/**
 * Multi-language Legal Contract Generator - I18N Engine
 * Supports Georgian (ka), English (en), Russian (ru) + Currencies (GEL, USD, EUR)
 */

export const UI_TRANSLATIONS = {
  ka: {
    // Header & Meta
    "app.title": "LegalTech",
    "app.subtitle": "საცხოვრებელი ბინის ქირავნობის ხელშეკრულება და დანართები",
    "nav.form_tab": "ფორმა",
    "nav.preview_tab": "დოკუმენტი",
    "nav.language": "ინტერფეისის ენა",
    "nav.preview_lang": "დოკუმენტის ენა",
    "nav.help": "დახმარება",
    "nav.back_to_app": "← გენერატორი",
    "nav.clear_data": "გასუფთავება",
    "nav.load_sample": "სანიმუშო მონაცემები",
    "nav.export_backup": "JSON ექსპორტი",
    "nav.import_backup": "JSON იმპორტი",
    "nav.share_link": "ბმულის გაზიარება",
    "nav.export_word": "Word (.doc)",
    "nav.drafts": "დრაფტები",
    "theme.system": "💻 სისტემური",
    "theme.light": "☀️ ღია",
    "theme.dark": "🌙 მუქი",

    // Dual language preview options
    "lang.ka": "🇬🇪 ქართული",
    "lang.en": "🇬🇧 English",
    "lang.ru": "🇷🇺 Русский",
    "lang.ka_en": "🇬🇪+🇬🇧 ქართულ-ინგლისური (ორენოვანი)",
    "lang.ka_ru": "🇬🇪+🇷🇺 ქართულ-რუსული (ორენოვანი)",

    // Presets
    "preset.title": "სწრაფი შაბლონები:",
    "preset.standard": "🏙️ სტანდარტული 1-წლიანი",
    "preset.short_term": "⏳ 6-თვიანი მოკლე ვადა",
    "preset.pet_friendly": "🐾 Pet-Friendly (ცხოველებით)",
    "preset.commercial": "🏢 პრემიუმ აპარტამენტი",

    // Drafts
    "drafts.title": "შენახული ხელშეკრულებები",
    "drafts.new": "+ ახალი ხელშეკრულება",
    "drafts.duplicate": "დუბლირება",
    "drafts.delete": "წაშლა",
    "drafts.current": "აქტიური",

    // Currencies
    "currency.gel": "₾ ლარი (GEL)",
    "currency.usd": "$ აშშ დოლარი (USD) სებ-ის კურსით",
    "currency.eur": "€ ევრო (EUR) სებ-ის კურსით",
    "currency.label": "ქირის ვალუტა",

    // Accordion Sections
    "section.parties": "1. ხელშეკრულების მხარეები",
    "section.property": "2. ბინის მონაცემები",
    "section.rent": "3. ქირა, დეპოზიტი და რეკვიზიტები",
    "section.term": "4. ხელშეკრულების ვადა",
    "section.occupants": "5. მცხოვრები პირები",
    "section.rules": "6. წესები, პირობები და აკრძალვები",
    "section.utilities": "7. კომუნალური გადასახადები",
    "section.annexes": "8. დანართების კონფიგურაცია",
    "section.annex1": "დანართი №1: მიღება-ჩაბარების აქტი",
    "section.annex2": "დანართი №2: ავეჯისა და ტექნიკის ნუსხა",
    "section.signatures": "9. ელექტრონული ხელმოწერა",

    // Form Fields
    "field.city": "ქალაქი / დასახლება",
    "field.agreement_date": "ხელშეკრულების თარიღი",
    "field.landlord_info": "მესაკუთრის რეკვიზიტები",
    "field.tenant_info": "დამქირავებლის მონაცემები",
    "field.full_name": "სრული სახელი და გვარი",
    "field.personal_id": "პირადი ნომერი / პასპორტის №",
    "field.legal_address": "რეგისტრაციის მისამართი",
    "field.phone": "ტელეფონი",
    "field.email": "ელფოსტა",
    "field.add_tenant": "დამატებითი დამქირავებელი (სოლიდარული)",
    "field.remove_tenant": "წაშლა",

    "field.address": "ბინის ზუსტი მისამართი",
    "field.cadastral_code": "საკადასტრო კოდი",
    "field.area": "ფართობი (კვ.მ)",
    "field.rooms": "ოთახების რაოდენობა",
    "field.floor": "სართული / სართულიანობა",
    "field.additional_space": "დამატებითი სარგებლობა",

    "field.rent_amount": "თვიური ქირის ოდენობა",
    "field.rent_amount_words": "ქირა სიტყვიერად",
    "field.payment_day": "გადახდის დღე (თარიღი)",
    "field.first_month_rent": "პირველი თვის ქირა",
    "field.deposit_amount": "საგარანტიო დეპოზიტის ოდენობა",
    "field.deposit_amount_words": "დეპოზიტი სიტყვიერად",
    "field.bank_name": "ბანკის დასახელება",
    "field.iban": "ანგარიში / IBAN",
    "field.beneficiary": "მიმღები",

    "field.start_date": "დაწყების თარიღი",
    "field.contract_number": "ხელშეკრულების №",
    "field.notice_period_days": "გაფრთხილების ვადა (დღე)",
    "field.end_date": "დასრულების თარიღი",
    "field.duration_months": "ვადის ხანგრძლივობა (თვე)",
    "field.duration_months_words": "ხანგრძლივობა სიტყვიერად",
    "field.auto_renewal": "ავტომატური გახანგრძლივება (თვე-თვეზე)",
    "field.auto_renewal_hint": "თუ არცერთი მხარე არ გააფრთხილებს მეორეს",
    "field.include_reg_clause": "საჯარო რეესტრში რეგისტრაციის პუნქტი",
    "field.registration_cost_bearer": "რეესტრის ხარჯის გადამხდელი",
    "field.bearer_landlord": "გამქირავებელი",
    "field.bearer_tenant": "დამქირავებელი",
    "field.bearer_both": "მხარეები თანაბრად (50/50)",

    "field.occupant_name": "სახელი, გვარი",
    "field.occupant_id": "პირადი ნომერი",
    "field.occupant_rel": "ნათესაური / სხვა კავშირი",
    "field.add_occupant": "მცხოვრები პირის დამატება",

    "field.pets_allowed": "ცხოველების ყოლა",
    "field.pets_allowed_yes": "დაშვებულია (წერილობითი თანხმობით)",
    "field.pets_allowed_no": "აკრძალულია",
    "field.smoking_allowed": "მოწევა",
    "field.smoking_allowed_yes": "დაშვებულია (მხოლოდ აივანზე/ტერასაზე)",
    "field.smoking_allowed_no": "სრულად აკრძალულია ბინაში და აივანზე",
    "field.sublease_allowed": "ქვეიჯარა / Airbnb",
    "field.sublease_allowed_yes": "დაშვებულია წერილობითი თანხმობით",
    "field.sublease_allowed_no": "კატეგორიულად აკრძალულია",
    "field.quiet_hours": "ხმაურის შეზღუდვის საათები",
    "field.keys_apartment": "ბინის გასაღებები (ცალი)",
    "field.keys_building": "სადარბაზოს ჩიპები (ცალი)",

    "field.util_electricity": "ელექტროენერგია",
    "field.util_water": "წყალი & კანალიზაცია",
    "field.util_gas": "ბუნებრივი აირი",
    "field.util_cleaning": "დასუფთავება",
    "field.util_maintenance": "სადარბაზოს მომსახურება",
    "field.util_internet": "ინტერნეტი & TV",
    "field.util_elevator": "ლიფტის მომსახურება",

    "field.include_annex_1": "ჩაირთოს დანართი №1 (მიღება-ჩაბარების აქტი)",
    "field.include_annex_2": "ჩაირთოს დანართი №2 (ავეჯის ნუსხა)",
    "field.include_annex_3": "ჩაირთოს დანართი №3 (მცხოვრებთა ნუსხა)",

    // Annex 1
    "annex1.act_type": "აქტის ტიპი",
    "annex1.act_type_delivery": "გადაცემა (ქირავნობის დაწყებისას)",
    "annex1.act_type_return": "დაბრუნება (ქირავნობის დასრულებისას)",
    "annex1.meters_title": "მრიცხველების საწყისი ჩვენებები",
    "annex1.meter_num": "მრიცხველის №",
    "annex1.meter_reading": "ჩვენება",
    "annex1.cleanliness": "სისუფთავის მდგომარეობა",
    "annex1.clean_yes": "სუფთა და დალაგებული",
    "annex1.clean_no": "საჭიროებს დასუფთავებას",
    "annex1.defects_title": "არსებული ნაკლი და დაზიანებები",
    "annex1.defect_placeholder": "აღწერეთ დაზიანება (მაგ. ნაკაწრი იატაკზე)",
    "annex1.add_defect": "დაზიანების ჩანაწერის დამატება",
    "annex1.photos_title": "📷 ფოტომასალის მიბმა აქტზე",
    "annex1.upload_photo": "ფოტოს ატვირთვა",

    // Annex 2
    "annex2.inventory_title": "ავეჯის, ტექნიკისა და ინვენტარის ცხრილი",
    "annex2.col_item": "ნივთი",
    "annex2.col_qty": "რაოდ.",
    "annex2.col_serial": "სერია/მოდელი",
    "annex2.col_condition": "მდგომარეობა",
    "annex2.col_note": "შენიშვნა",
    "annex2.cond_ideal": "იდეალური",
    "annex2.cond_good": "ახალი / უნაკლო",
    "annex2.cond_normal": "კარგი / გამართული",
    "annex2.cond_used": "ნახმარი (ცვეთით)",
    "annex2.add_item": "ნივთის დამატება",
    "annexes.toggle_1": "დანართი №1-ის ჩართვა (მიღება-ჩაბარების აქტი)",
    "annexes.toggle_2": "დანართი №2-ის ჩართვა (ინვენტარის/ტექნიკის სია)",
    "annexes.toggle_3": "დანართი №3-ის ჩართვა",
    "hint.include_reg": "თუ გამორთავთ, პუნქტი 12.6 ამოიშლება ხელშეკრულებიდან",

    // Signatures
    "sig.landlord_sign": "გამქირავებლის ხელმოწერა",
    "sig.tenant_sign": "დამქირავებლის ხელმოწერა",
    "sig.open_pad": "ხელის მოწერა Canvas-ზე",
    "sig.clear": "გასუფთავება",
    "sig.save": "დამაგრება",
    "sig.close": "დახურვა",
    "sig.has_signature": "ხელმოწერა დაფიქსირებულია ✓",

    // Buttons
    "btn.save": "შენახვა",
    "btn.export_pdf": "PDF",
    "btn.print": "ბეჭდვა",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "მორგება",
    "btn.fullscreen": "სრული ეკრანი",
    "btn.exit_fullscreen": "ჩაკეცვა",
    "btn.fullscreen_tip": "Esc — გამოსვლა",
    "btn.expand_all": "ყველას გახსნა",
    "btn.collapse_all": "ყველას ჩაკეცვა",
    "preview.missing_field": "ცარიელი ველი: ",
    "preview.click_to_fill": "დააკლიკეთ შესავსებად",

    // Alerts
    "msg.saved_ok": "მონაცემები შენახულია!",
    "msg.cleared_ok": "ყველა ველი გასუფთავდა!",
    "msg.confirm_clear": "ნამდვილად გსურთ ყველა შეყვანილი მონაცემის წაშლა?",
    "msg.backup_exported": "სარეზერვო JSON ფაილი ჩამოიტვირთა!",
    "msg.backup_imported": "მონაცემები წარმატებით აღდგა!",
    "msg.link_copied": "ბმული დაკოპირდა. მონაცემები კოდირებულია, მაგრამ დაშიფრული არ არის.",
    "msg.share_warning": "გაზიარების ბმული შეიცავს ხელშეკრულების მონაცემებს შექცევადად კოდირებული სახით და არ არის დაშიფრული. ნებისმიერს, ვისაც ბმული ექნება, შეუძლია მონაცემების წაკითხვა. გააგრძელოთ?",
    "msg.copy_link_prompt": "დააკოპირეთ გაზიარების ბმული:",
    "msg.preset_applied": "შაბლონი წარმატებით გააქტიურდა!",
    "msg.sample_loaded": "სანიმუშო მონაცემები წარმატებით ჩაიტვირთა!",
    "msg.draft_saved": "დრაფტი შენახულია!",
    "msg.long_term_warning": "ყურადღება: ხელშეკრულების ვადა 1 წელზე მეტია. რეკომენდებულია საჯარო რეესტრში რეგისტრაცია.",
    "msg.solidary_notice": "მრავალრიცხოვანი დამქირავებლის გამო ჩართულია სოლიდარული პასუხისმგებლობის მუხლი (4.3).",
    "privacy.banner": "ინახება ამ ბრაუზერში (დაშიფვრის გარეშე)",

    // About & FAQ
    "nav.about_faq": "პროექტის შესახებ & FAQ",
    "footer.desc": "საცხოვრებელი და კომერციული იჯარის, უძრავი ქონებისა და ავტომობილის ნასყიდობის, ასევე შრომითი ხელშეკრულებების ფორმების გენერატორი.",
    "about.modal_title": "LegalTech — პროექტის შესახებ და FAQ",
    "about.tab_about": "📖 პროექტის შესახებ",
    "about.tab_faq": "❓ ხშირად დასმული კითხვები",
    "about.hero_title": "ხელშეკრულებებისა და დოკუმენტების პროექტების გენერატორი",
    "about.hero_subtitle": "LegalTech ქმნის საცხოვრებელი და კომერციული იჯარის, უძრავი ქონებისა და ავტომობილის ნასყიდობის, ასევე შრომითი ხელშეკრულებების პროექტებს. შაბლონი გამოყენებამდე გადაამოწმეთ თქვენს გარემოებებთან და მოქმედ კანონმდებლობასთან.",
    "about.badge_offline": "ლოკალური შენახვა & Offline რეჟიმი",
    "about.badge_law": "⚖️ საქართველოს სამოქალაქო კოდექსი",
    "about.badge_bilingual": "🌐 ორენოვანი (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / ბეჭდვა",

    "about.features_title": "პროდუქტის ძირითადი შესაძლებლობები",
    "about.feat1_title": "დოკუმენტის შაბლონები",
    "about.feat1_desc": "გენერირდება რამდენიმე ტიპის ხელშეკრულების პროექტი. გამოყენებამდე გადაამოწმეთ, რომ ტექსტი შეესაბამება თქვენს გარემოებებსა და მოქმედ კანონმდებლობას.",
    "about.feat2_title": "ორენოვანი (Bilingual) დოკუმენტები",
    "about.feat2_desc": "ქართულ-ინგლისური და ქართულ-რუსული პარალელური სვეტები უცხოელ დამქირავებლებთან ურთიერთობისთვის (ქართული ტექსტის იურიდიული უპირატესობით).",
    "about.feat3_title": "3 ინტეგრირებული დანართი & ფოტოფიქსაცია",
    "about.feat3_desc": "დანართი №1 (მიღება-ჩაბარება & მრიცხველები), დანართი №2 (ავეჯისა და აღჭურვილობის ნუსხა) და დანართი №3 (მცხოვრებლები / სოლიდარული თავდებობა) ფოტოფიქსაციით.",
    "about.feat4_title": "მონაცემთა შენახვა",
    "about.feat4_desc": "ხელშეკრულების მონაცემები ბრაუზერის LocalStorage-ში დაშიფვრის გარეშე ინახება. Google Fonts იტვირთება გარე სერვისიდან.",

    "about.principle_title": "როგორ მუშაობს LegalTech? (მუშაობის პრინციპი)",
    "about.step1_title": "1. მონაცემთა შეყვანა & პრესეტები",
    "about.step1_desc": "შევსება ხდება ეტაპობრივი ჭკვიანი ფორმით ან 1 კლიკით მზა პრესეტების გამოყენებით თითოეული ტიპის ხელშეკრულებისთვის.",
    "about.step2_title": "2. Live Real-Time Preview",
    "about.step2_desc": "თითოეული სიმბოლო და არჩევანი რეალურ დროში აისახება A4 სტანდარტის ოფიციალურ დოკუმენტზე მარჯვენა პანელში.",
    "about.step3_title": "3. ენისა და ვალუტის მორგება",
    "about.step3_desc": "აირჩიეთ სასურველი ენა (ქართული, ინგლისური, რუსული ან ორენოვანი) და ვალუტა (GEL, USD, EUR სებ-ის კურსის ოფიციალური დათქმით).",
    "about.step4_title": "4. 3 დანართი & ფოტოფიქსაცია",
    "about.step4_desc": "საჭიროების მიხედვით ჩართეთ დანართი №1 (მიღება-ჩაბარება), დანართი №2 (ინვენტარის ნუსხა) და დანართი №3 (მცხოვრებლები ან თავდებობა).",
    "about.step5_title": "5. ხელმოწერა, დრაფტები & ექსპორტი",
    "about.step5_desc": "დააფიქსირეთ ელექტრონული ხელმოწერა სენსორით ან მაუსით, შეინახეთ მრავალი დრაფტი, დაბეჭდეთ, ჩამოტვირთეთ PDF ან Word-თან თავსებადი (.doc) ფაილი. გაზიარების ბმული მონაცემებს დაშიფვრის გარეშე შეიცავს.",

    "about.privacy_title": "მონაცემთა კონფიდენციალურობა",
    "about.privacy_text": "ხელშეკრულების მონაცემები ჩვეულებრივ მუშაობისას მუშავდება ბრაუზერში და ინახება LocalStorage-ში დაშიფვრის გარეშე. Google Fonts იტვირთება გარე სერვისიდან. გაზიარების ბმული ხელშეკრულების მონაცემებს შექცევადად კოდირებულ URL-ში ათავსებს და მისი გამგზავრება მესამე პირს მონაცემებს უმჟღავნებს.",
    "about.faq_subtitle": "ყველა მნიშვნელოვანი კითხვა და იურიდიული განმარტება სხვადასხვა ტიპის ხელშეკრულებების შესახებ",
    "about.footer_text": "LegalTech — იურიდიული ხელშეკრულებების გენერატორი & დოკუმენტების ავტომატიზაცია",
    "about.footer_cta": "ხელშეკრულების შექმნის დაწყება",

    "faq.search_placeholder": "მოძებნეთ კითხვა ან საკვანძო სიტყვა...",
    "faq.all_filter": "ყველა კითხვა",
    "faq.legal_filter": "იურიდიული ძალა",
    "faq.finance_filter": "ფინანსები & ვალუტა",
    "faq.security_filter": "უსაფრთხოება & ექსპორტი",

    "faq.q1_title": "აქვს თუ არა ამ ხელშეკრულებას იურიდიული ძალა?",
    "faq.q1_ans": "ეს ინსტრუმენტი ქმნის ხელშეკრულების პროექტს და არ იძლევა გარანტიას მის შესაბამისობაზე თქვენს კონკრეტულ შემთხვევასთან ან იურიდიულ ძალაზე. ხელმოწერამდე გადაამოწმეთ პირობები იურისტთან; ელექტრონული ხელმოწერის სამართლებრივი შედეგი დამოკიდებულია გამოყენებულ ფორმასა და გარემოებებზე.",

    "faq.q2_title": "საჭიროა თუ არა ნოტარიუსი ან საჯარო რეესტრში რეგისტრაცია?",
    "faq.q2_ans": "ნოტარიული დამოწმებისა და საჯარო რეესტრში რეგისტრაციის მოთხოვნები დამოკიდებულია გარიგების პირობებსა და მოქმედ კანონმდებლობაზე. ხელმოწერამდე გადაამოწმეთ თქვენი შემთხვევა იურისტთან ან საჯარო რეესტრთან; ეს გენერატორი მოთხოვნებს არ ადგენს.",

    "faq.q3_title": "როგორ მუშაობს ხელშეკრულება უცხოელ მოქალაქეებთან და რა ენობრივი ვარიანტებია ხელმისაწვდომი?",
    "faq.q3_ans": "ხელმისაწვდომია ქართული, ინგლისური, რუსული, ქართულ-ინგლისური და ქართულ-რუსული დოკუმენტის განლაგებები. ველები შეიძლება შეიცავდეს პასპორტის მონაცემებს, თუმცა გენერატორი არ ამოწმებს უცხო ქვეყნის მოქალაქის დოკუმენტის ან ხელმოწერის სამართლებრივ საკმარისობას. ორენოვან ხელშეკრულებაში უპირატესი ტექსტი მხარეებმა იურისტთან უნდა განსაზღვრონ.",

    "faq.q4_title": "როგორ რეგულირდება უცხოურ ვალუტაში (USD/EUR) ქირის გადახდა?",
    "faq.q4_ans": "საქართველოს სავალუტო რეგულაციებით ქვეყნის შიგნით ანგარიშსწორება ხდება ეროვნულ ვალუტაში (ლარში). ხელშეკრულების 2.1 მუხლში ავტომატურად ერთვება ოფიციალური დათქმა: USD ან EUR არჩევისას ანგარიშსწორება წარმოებს გადახდის დღეს საქართველოს ეროვნული ბანკის (სებ) ოფიციალური გაცვლითი კურსით ლარში, რაც სრულად შეესაბამება კანონმდებლობას.",

    "faq.q5_title": "რა დანიშნულება აქვს 3 ინტეგრირებულ დანართს (მიღება-ჩაბარება, ინვენტარი, მცხოვრებლები / თავდებობა)?",
    "faq.q5_ans": "დანართები წარმოადგენს ხელშეკრულების განუყოფელ ნაწილს: დანართი №1 (მიღება-ჩაბარების აქტი) აფიქსირებს მრიცხველების ჩვენებებს (დენი, გაზი, წყალი), გასაღებებს, დაშვების ბარათებს, დეფექტებსა და ფოტოებს; დანართი №2 (ავეჯისა და აღჭურვილობის ნუსხა) დეტალურად აღწერს გადაცემულ ნივთებს, მოდელებსა და მდგომარეობას; დანართი №3 კი საცხოვრებლისას განსაზღვრავს მცხოვრებ პირთა ნუსხას, ხოლო კომერციულისას — მესამე პირის სოლიდარული თავდებობის ხელშეკრულებას.",

    "faq.q6_title": "რას ნიშნავს სოლიდარული პასუხისმგებლობა რამდენიმე დამქირავებლისას?",
    "faq.q6_ans": "თუ ბინას ერთდროულად რამდენიმე პირი (მაგ. მეგობრები, თანამცხოვრებლები) ქირაობს, ფორმაში შეგიძლიათ დაამატოთ რამდენიმე დამქირავებელი. სისტემა ავტომატურად ააქტიურებს სოლიდარული პასუხისმგებლობის მუხლს (4.3) — გამქირავებელს უფლება აქვს ქირისა და ზიანის სრული ანაზღაურება მოსთხოვოს ნებისმიერ მათგანს ცალ-ცალკე ან ყველას ერთად.",

    "faq.q7_title": "რით განსხვავდება „ბოლო თვის ქირა“ „საგარანტიო დეპოზიტისგან“ და რა მოდელებია მხარდაჭერილი?",
    "faq.q7_ans": "გენერატორი მხარს უჭერს 4 ფინანსურ მოდელს: 1) პირველი და ბოლო თვე; 2) საგარანტიო დეპოზიტი; 3) პირველი + ბოლო + დეპოზიტი; 4) მხოლოდ პირველი თვე. საგარანტიო დეპოზიტი არ არის ბოლო თვის ქირა — იგი უზრუნველყოფს ქონების დაცვას და კომუნალურების დაფარვას. ხელშეკრულების თანახმად, ბინის დაბრუნებიდან 7 სამუშაო დღეში გამქირავებელი უბრუნებს დეპოზიტს დამქირავებელს ან წარუდგენს ხარჯების წერილობით გაანგარიშებას. გადახდის ვადაგადაცილებისთვის დაწესებულია პირგასამტეხლო (0.1% დღეში, მაქსიმუმ 20%).",

    "faq.q8_title": "როგორ მუშაობს ელექტრონული ხელმოწერა სენსორულ ეკრანზე?",
    "faq.q8_ans": "აპლიკაციაში ჩაშენებულია ელექტრონული ხელმოწერის მოდული (Signature Pad). გამქირავებელსა და დამქირავებელ(ებ)ს შეუძლიათ ხელი მოაწერონ უშუალოდ მობილურის/ტაბლეტის სენსორულ ეკრანზე ან კომპიუტერის მაუსით. ხელმოწერა მომენტალურად და სუფთად თავსდება როგორც ხელშეკრულების ბოლოს, ასევე სამივე დანართის ხელმოწერის ველებში.",

    "faq.q9_title": "როგორ მუშაობს დრაფტების (მრავალი ხელშეკრულების) და მზა პრესეტების სისტემა?",
    "faq.q9_ans": "ზედა პანელიდან შეგიძლიათ შექმნათ შეუზღუდავი რაოდენობის დრაფტი (მაგ. სხვადასხვა გასაქირავებელი ბინისთვის), შეინახოთ, შეცვალოთ სახელი ან გააკეთოთ ასლი (დუბლირება). ასევე ხელმისაწვდომია მზა პრესეტები (სტანდარტული, მოკლევადიანი, კომერციული ოფისი, ავტო, შრომითი, უძრავი ქონება), რაც 1 კლიკით ავსებს ყველა იურიდიულ და ფინანსურ ველს.",

    "faq.q10_title": "სად ინახება ჩემი მონაცემები და როგორ ხდება ექსპორტი (PDF, Word, Share Link)?",
    "faq.q10_ans": "ხელშეკრულების მონაცემები ჩვეულებრივ მუშაობისას ბრაუზერში მუშავდება და LocalStorage-ში დაშიფვრის გარეშე ინახება. Google Fonts იტვირთება გარე სერვისიდან. PDF ინახება ბრაუზერის ბეჭდვის ფანჯრიდან, Word-თან თავსებადი ექსპორტი არის .doc ფაილი, ხოლო სარეზერვო ასლი — JSON. გაზიარების ბმული ხელშეკრულების მონაცემებს შექცევადად კოდირებულ URL-ში ათავსებს და დაშიფრული არ არის; გაუგზავნეთ მხოლოდ სანდო მიმღებს.",

    "faq.q11_title": "როგორ მუშაობს დანართ №1-ზე (მიღება-ჩაბარების აქტი) ფოტოების მიბმა და სად ინახება ისინი?",
    "faq.q11_ans": "მიღება-ჩაბარების აქტზე შეგიძლიათ ატვირთოთ 8-მდე ფოტო (მრიცხველების ჩვენებები, ბინის საწყისი მდგომარეობა, დეფექტები). სისტემა კლიენტის მხარეს (Client-Side) ავტომატურად ახდენს ფოტოების ოპტიმიზაციას და შეკუმშვას (~30-40KB-მდე), რაც უზრუნველყოფს სწრაფ შენახვას ბრაუზერის ლოკალურ მეხსიერებაში და სუფთა ექსპორტს PDF-სა და ბეჭდვისას, ინტერნეტისა და გარე სერვერების გარეშე.",

    "faq.q12_title": "როგორ არის დაცული დამქირავებელი და მესაკუთრე საბანკო რეკვიზიტების ცვლილებისას?",
    "faq.q12_ans": "ხელშეკრულების 2.3 პუნქტის თანახმად, გამქირავებელი ვალდებულია საბანკო რეკვიზიტების ნებისმიერი ცვლილების შესახებ მინიმუმ 10 კალენდარული დღით ადრე წერილობით აცნობოს დამქირავებელს. წინააღმდეგ შემთხვევაში, ძველ ანგარიშზე თანხის გადარიცხვა ჩაითვლება ვალდებულების ჯეროვნად შესრულებად, რაც დამქირავებელს იცავს გაუგებრობებისა და ჯარიმებისგან.",

    "faq.q13_title": "როგორ გავასუფთაოთ ფორმა ან დავაბრუნოთ საწყისი სანიმუშო მონაცემები?",
    "faq.q13_ans": "ყველა შეყვანილი ველის სრულად დასაცარიელებლად დააჭირეთ ღილაკს „მონაცემების გასუფთავება“ (წითელი ურნის ხატულა ზედა პანელზე ან მობილურის მენიუში). ხოლო თუ გსურთ საწყისი სრული სანიმუშო მონაცემების დაბრუნება/ჩატვირთვა, შეგიძლიათ დააჭიროთ სწრაფი შაბლონების ზოლში „🏙️ 1-წლიანი“ (ან ნებისმიერ სხვა მზა პრესეტს), ან მობილურის მენიუში (Drawer) აირჩიოთ „📋 სანიმუშო მონაცემები“. სისტემა მომენტალურად შეავსებს ყველა ველს, ინვენტარსა და დანართებს მზა სანიმუშო ხელშეკრულებით.",

    "faq.q14_title": "რა პირობებით არის შესაძლებელი ხელშეკრულების ვადაზე ადრე შეწყვეტა?",
    "faq.q14_ans": "სტანდარტულად, ხელშეკრულება ითვალისწინებს ვადაზე ადრე შეწყვეტის უფლებას, თუ ერთ-ერთი მხარე მეორეს წერილობით (მათ შორის ელექტრონულად) გააფრთხილებს მინიმუმ 30 კალენდარული დღით ადრე. თუ დამქირავებელი დატოვებს ბინას გაფრთხილების ვადის დაუცველად, გამქირავებელს უფლება აქვს დაიტოვოს საგარანტიო დეპოზიტი მიყენებული ზიანის კომპენსაციის მიზნით.",

    "faq.q15_title": "როგორ შევამოწმო ბინის გაქირავებიდან მიღებული შემოსავლის დაბეგვრა?",
    "faq.q15_ans": "გადასახადის განაკვეთი, დეკლარირების წესი და გადამხდელის ვალდებულებები დამოკიდებულია პირის სტატუსსა და გაქირავების გარემოებებზე და შეიძლება შეიცვალოს. გადაამოწმეთ მიმდინარე ინფორმაცია შემოსავლების სამსახურთან ან ბუღალტერთან. გენერატორი საგადასახადო ვალდებულებებს არ ითვლის და საგადასახადო კონსულტაციას არ ანაცვლებს.",

    "faq.q16_title": "რა თავისებურებები აქვს კომერციული ფართის იჯარის ხელშეკრულებას (დღგ, ინდექსაცია, CAM)?",
    "faq.q16_ans": "კომერციული იჯარა მოიცავს ბიზნეს-სპეციფიკურ პირობებს: 1) დღგ-ის რეგულირება (შეიცავს თუ ემატება დღგ); 2) წლიური ინდექსაცია (ქირის გადახედვა ყოველ 12 თვეში); 3) CAM (საერთო სარგებლობის ფართების საექსპლუატაციო ხარჯების) პროპორციული განაწილება; 4) სარემონტო/Fit-out საშეღავათო პერიოდი; 5) მესამე პირის სოლიდარული თავდებობა (დანართი №3); 6) სამოქალაქო პასუხისმგებლობის დაზღვევა.",

    "faq.q17_title": "როგორ ხდება ხელშეკრულების ტიპებს შორის გადართვა (ქირავნობა, იჯარა, ავტო, შრომითი, უძრავი ქონება)?",
    "faq.q17_ans": "ზედა პანელზე განთავსებული დოკუმენტის ტიპის დროპდაუნიდან („🏠 საცხოვრებელი“, „🏢 კომერციული“, „🚗 ავტომობილი“, „👔 შრომითი“, „🏡 უძრავი ქონება“) შეგიძლიათ 1 კლიკით გადართოთ რეჟიმი. სისტემა ავტომატურად ცვლის ფორმის ველებს, სანიმუშო მონაცემებს, პრესეტებს, დანართებს და A4 დოკუმენტის შაბლონს.",

    "faq.q18_title": "რა გადასახადები მოქმედებს კომერციული ფართის იჯარისას (დღგ, საშემოსავლო)?",
    "faq.q18_ans": "საგადასახადო ვალდებულებები დამოკიდებულია მხარეთა სტატუსზე, ქონების გამოყენებასა და მოქმედ კანონმდებლობაზე. გენერატორი გადასახადებს არ ითვლის და საგადასახადო კონსულტაციას არ ცვლის. გადაამოწმეთ თქვენი შემთხვევა ბუღალტერთან ან საგადასახადო იურისტთან; ხელშეკრულებაში დღგ-ის პირობის ჩაწერა გადასახადის ვალდებულებას თავისთავად არ ადგენს.",
    "faq.q19_title": "როგორ იცავს ავტონასყიდობის ხელშეკრულება მყიდველსა და გამყიდველს?",
    "faq.q19_ans": "ხელშეკრულების პროექტი შეიცავს ავტომობილის მონაცემების, ანგარიშსწორების, გადაცემისა და დანართების ველებს. შაბლონი არ ამოწმებს საკუთრების უფლებას, ჯარიმებს ან მომსახურების სააგენტოს მოთხოვნებს; გადაამოწმეთ მონაცემები და პირობები იურისტთან და შესაბამის უწყებასთან.",
    "faq.q20_title": "რა პირობებს მოიცავს შრომითი ხელშეკრულება და NDA დანართები?",
    "faq.q20_ans": "შრომითი ხელშეკრულება მოიცავს პოზიციას, გამოსაცდელ ვადას, ანაზღაურებას (Gross/Net), სამუშაო გრაფიკს, შვებულებას და 3 დანართს: №1 (თანამდებობრივი ინსტრუქცია), №2 (გადაცემული ტექნიკა) და №3 (კონფიდენციალურობა/NDA).",
    "faq.q21_title": "როგორ მუშაობს უძრავი ქონების ნასყიდობის ხელშეკრულება (ავანსი, ბე, იპოთეკა, განვადება)?",
    "faq.q21_ans": "უძრავი ქონების მოდული ფარავს საკადასტრო მონაცემებს, სრული/ავანსი+ბე/იპოთეკა/განვადების მოდელებს, მოქმედი იპოთეკის გათავისუფლებას, წინასწარ რეგისტრაციას საჯარო რეესტრში და 3 დანართს (მიღება-ჩაბარება, ინვენტარი, გადახდის გრაფიკი).",

    "faq.empty_state": "🔍 კითხვა მითითებული პარამეტრით ვერ მოიძებნა.",
    "progress.label": "შევსების პროგრესი:",
    "progress.filled": "შევსებულია",
    "field.doc_language": "დოკუმენტის ენა (5 ვარიანტი)",
    "photo.counter": "ფოტოები (მაქს. 8)",
    "msg.photo_limit_reached": "მაქსიმუმ 8 ფოტოს ატვირთვაა შესაძლებელი.",
    "msg.photo_invalid": "აირჩიეთ JPEG, PNG ან WebP ფოტო (მაქსიმუმ 20 მბ).",
    "msg.storage_quota_warning": "მეხსიერების ლიმიტი: შენახვა ვერ მოხერხდა, გაათავისუფლეთ ადგილი ან შეამცირეთ ფოტოები.",
    "msg.share_loaded": "გაზიარებული ხელშეკრულება ჩაიტვირთა!",
    "msg.backup_error": "სარეზერვო ფაილის იმპორტი ვერ მოხერხდა.",
    "validation.id_invalid": "პირადი ნომერი / პასპორტის № უნდა შეიცავდეს მინიმუმ 4 სიმბოლოს",
    "validation.id_11_digits": "პირადი ნომერი / პასპორტის № უნდა შეიცავდეს მინიმუმ 4 სიმბოლოს",
    "validation.iban_invalid": "არასწორი IBAN ფორმატი ან საკონტროლო ჯამი (Mod-97)",
    "validation.vin_invalid": "VIN კოდი უნდა შედგებოდეს ზუსტად 17 სიმბოლოსგან (I, O, Q გარეშე)",
    "validation.year_invalid": "მიუთითეთ ვალიდური გამოშვების წელი (1950–2030)",
    "validation.mileage_invalid": "გარბენი უნდა იყოს 0-დან 999,999-მდე",
    "validation.cadastral_invalid": "მიუთითეთ ვალიდური საკადასტრო კოდი (მაგ. 01.14.03.012.045.01.010)",
    "placeholder.tenant_name": "მაგ. გიორგი ბერიძე",
    "placeholder.tenant_address": "რეგისტრაციის მისამართი",
    "placeholder.item_name": "ნივთის სახელი",
    "placeholder.item_serial": "მოდელი/სერია",
    "placeholder.note": "შენიშვნა",
    "table.col_name": "დასახელება",
    "table.col_serial_no": "სერიული №",
    "table.col_status": "სტატუსი",
    "table.col_date": "თარიღი",
    "table.col_installment": "შენატანი",
    "table.col_principal": "ძირი",
    "table.col_interest": "პროცენტი",
    "table.col_remaining": "ნაშთი",
    "placeholder.emp_eq_name": "მაგ. MacBook Pro, iPhone, მონიტორი",
    "placeholder.emp_eq_serial": "სერიული ნომერი",
    "placeholder.condition": "მდგომარეობა",
    "placeholder.condition_new": "ახალი / იდეალური",
    "placeholder.emp_eq_note": "დამტენი, ჩანთა და ა.შ.",
    "placeholder.veh_eq_item": "დოკუმენტი / ნივთი",
    "placeholder.veh_eq_status": "ადგილზეა / გამართული",
    "field.id_placeholder": "11-ნიშნა პ/ნ ან პასპორტის №",
    "validation.dates_invalid": "დასრულების თარიღი უნდა იყოს დაწყების თარიღზე გვიან",
    "validation.email_invalid": "არასწორი ელფოსტის ფორმატი (მაგ. user@example.com)",
    "validation.phone_invalid": "არასწორი ტელეფონის ფორმატი (მაგ. +995 599 00 00 00)",

    "quicknav.parties": "👥 მხარეები",
    "quicknav.property": "🏠 ქონება",
    "quicknav.finance": "💰 ქირა & დღგ",
    "quicknav.term": "📅 ვადა",
    "quicknav.rules": "📋 პირობები",
    "quicknav.utilities": "💡 კომუნალურები",
    "quicknav.annexes": "📎 დანართები",
    "quicknav.signatures": "✍️ ხელმოწერა",
    "btn.view_document": "დოკუმენტის ნახვა",
    "btn.share": "გაზიარება",
    "drawer.title": "⚙️ პარამეტრები და მოქმედებები",
    "drawer.theme": "🎨 აპლიკაციის თემა",
    "drawer.ui_lang": "🌐 ინტერფეისის ენა",
    "drawer.drafts": "📁 სამუშაო დრაფტები",
    "drawer.actions": "⚡ დამატებითი ოპერაციები",
    "draft.new_btn": "+ ახალი დრაფტი",
    "draft.duplicate_btn": "📄 დუბლირება",
    "draft.rename_btn": "✏️ გადარქმევა",
    "draft.delete_btn": "🗑️ დრაფტის წაშლა",
    "drafts.rename": "გადარქმევა",
    "drafts.confirm_delete": "დარწმუნებული ხართ, რომ გსურთ ამ დრაფტის წაშლა?",
    "drafts.prompt_new": "შეიყვანეთ ახალი დრაფტის სახელი:",
    "drafts.prompt_rename": "შეიყვანეთ დრაფტის ახალი სახელი:",
    "drafts.min_one_error": "ბოლო დარჩენილი დრაფტის წაშლა შეუძლებელია.",
    "draft.copy_suffix": "ასლი",

    "sig.canvas_hint": "დახატეთ ხელმოწერა თითით ან მაუსით",
    "sig.employer_sign": "დამსაქმებლის ხელმოწერა",
    "sig.employee_sign": "თანამშრომლის ხელმოწერა",
    "sig.seller_sign": "გამყიდველის ხელმოწერა",
    "sig.buyer_sign": "მყიდველის ხელმოწერა",
    "sig.lessor_sign": "მეიჯარის (უფლებამოსილი პირის) ხელმოწერა",
    "sig.lessee_sign": "მოიჯარის (უფლებამოსილი პირის) ხელმოწერა",
    "sig.guarantor_sign": "თავდების ხელმოწერა (დანართი №3)",

    "doctype.residential": "🏠 საცხოვრებელი ბინის ქირავნობა",
    "doctype.commercial": "🏢 კომერციული ფართის იჯარა",
    "doctype.vehicle": "🚗 ავტომობილის ნასყიდობა",
    "doctype.employment": "👔 შრომითი ხელშეკრულება",
    "doctype.real_estate": "🏡 უძრავი ქონების ნასყიდობა",

    "section.parties.residential": "1. მხარეთა რეკვიზიტები",
    "section.parties.commercial": "1. მხარეები (მეიჯარე & მოიჯარე)",
    "section.parties.vehicle": "1. მხარეები (გამყიდველი & მყიდველი)",
    "section.parties.employment": "1. დამსაქმებელი და თანამშრომელი",
    "section.parties.real_estate": "1. მხარეები (გამყიდველი & მყიდველი)",
    "section.property.residential": "2. ქირავნობის საგანი",
    "section.property.commercial": "2. კომერციული ფართი",
    "section.property.vehicle": "2. ავტომობილის მახასიათებლები",
    "section.property.employment": "2. პოზიცია და სამუშაო ადგილი",
    "section.property.real_estate": "2. უძრავი ქონების მონაცემები",
    "section.finance.residential": "3. ქირა, გარანტია და ბანკი",
    "section.finance.commercial": "3. იჯარა, დღგ, ინდექსაცია & CAM",
    "section.finance.vehicle": "3. ფასი, გადახდა და გარანტია",
    "section.finance.employment": "3. ხელფასი და ბონუსი",
    "section.finance.real_estate": "3. ფასი, ბე, იპოთეკა და ბანკი",
    "section.term.residential": "4. ხელშეკრულების ვადა",
    "section.term.commercial": "4. ვადა, Fit-out და დაზღვევა",
    "section.term.vehicle": "4. ტექნიკური მდგომარეობა და გარანტია",
    "section.term.employment": "4. ვადა, გამოსაცდელი და შვებულება",
    "section.term.real_estate": "4. გარანტიები, გადაცემა და რეესტრი",
    "section.rules.residential": "6. წესები, პირობები და აკრძალვები",
    "section.rules.commercial": "6. გამოყენების წესები და შეწყვეტა",
    "section.rules.vehicle": "6. გადაცემა, რეგისტრაცია და თავდებობა",
    "section.rules.employment": "6. სამუშაო გრაფიკი და დასვენება",

    "preset.label": "⚡ სწრაფი შაბლონები:",
    "preset.emp_tech": "💻 IT / ტექნოლოგიები (დისტანციური/ჰიბრიდი)",
    "preset.emp_sales": "📈 გაყიდვები / კომერცია (+ბონუსი)",
    "preset.emp_fixed": "📅 ვადიანი (პროექტული 1 წელი)",
    "preset.re_apartment": "🏢 ბინა (ავანსი + ბე)",
    "preset.re_advance": "💰 ავანსი + ბე (წინასწარი რეგისტრაციით)",
    "preset.re_mortgage": "🏦 საბანკო იპოთეკით",
    "preset.re_land": "🏡 სახლი / მიწის ნაკვეთი",
    "preset.re_commercial": "🏗️ მშენებარე / განვადებით",
    "preset.veh_standard": "🚗 სტანდარტული (სრული გადახდა)",
    "preset.veh_advance": "⏳ ბე / ავანსი + ნაშთი",
    "preset.veh_installment": "📑 განვადება + თავდებობა",
    "preset.veh_dealer": "🏢 ავტოდილერი (დღგ + გარანტია)",
    "preset.veh_imported": "🛳️ იმპორტირებული (მინდობილობით)",
    "preset.comm_office": "💼 საოფისე (USD + CAM)",
    "preset.comm_retail": "🏪 სავაჭრო (Fit-out 30 დღე)",
    "preset.comm_premium": "🏢 A-კლასის ცენტრი (+თავდებობა)",
    "preset.res_standard": "🏙️ 1-წლიანი სტანდარტული",
    "preset.res_short": "📅 6-თვიანი მოკლევადიანი",
    "preset.res_pet": "🐾 ცხოველებით დაშვებული",
    "preset.res_premium": "✨ პრემიუმ აპარტამენტი"
  },

  en: {
    "app.title": "LegalTech",
    "app.subtitle": "Residential Apartment Lease Agreement & Annexes",
    "nav.form_tab": "Form",
    "nav.preview_tab": "Document",
    "nav.language": "Language",
    "nav.preview_lang": "Document Language",
    "nav.help": "Help",
    "nav.back_to_app": "← Contract generator",
    "nav.clear_data": "Clear",
    "nav.load_sample": "Sample Data",
    "nav.export_backup": "Export JSON",
    "nav.import_backup": "Import JSON",
    "nav.share_link": "Share Link",
    "nav.export_word": "Word (.doc)",
    "nav.drafts": "Drafts",
    "theme.system": "💻 System",
    "theme.light": "☀️ Light",
    "theme.dark": "🌙 Dark",

    "lang.ka": "🇬🇪 Georgian",
    "lang.en": "🇬🇧 English",
    "lang.ru": "🇷🇺 Russian",
    "lang.ka_en": "🇬🇪+🇬🇧 Georgian-English (Bilingual)",
    "lang.ka_ru": "🇬🇪+🇷🇺 Georgian-Russian (Bilingual)",

    "preset.title": "Quick Presets:",
    "preset.standard": "🏙️ Standard 1-Year",
    "preset.short_term": "⏳ 6-Month Term",
    "preset.pet_friendly": "🐾 Pet-Friendly",
    "preset.commercial": "🏢 Premium Apartment",

    "drafts.title": "Saved Agreements",
    "drafts.new": "+ New Agreement",
    "drafts.duplicate": "Duplicate",
    "drafts.delete": "Delete",
    "drafts.current": "Active",

    "currency.gel": "₾ Georgian Lari (GEL)",
    "currency.usd": "$ US Dollar (USD) at NBG rate",
    "currency.eur": "€ Euro (EUR) at NBG rate",
    "currency.label": "Rent Currency",

    "section.parties": "1. Parties to the Agreement",
    "section.property": "2. Property Specifications",
    "section.rent": "3. Rent, Deposit & Banking",
    "section.term": "4. Term & Duration",
    "section.occupants": "5. Permitted Occupants",
    "section.rules": "6. Rules & Covenants",
    "section.utilities": "7. Utilities & Expenses",
    "section.annexes": "8. Annexes Configuration",
    "section.annex1": "Annex No. 1: Handover & Acceptance Act",
    "section.annex2": "Annex No. 2: Furniture & Inventory",
    "section.signatures": "9. Digital Signatures",

    "field.city": "City / Location",
    "field.agreement_date": "Agreement Date",
    "field.landlord_info": "Landlord Information",
    "field.tenant_info": "Tenant Information",
    "field.full_name": "Full Name",
    "field.personal_id": "Personal ID / Passport No.",
    "field.legal_address": "Registered Address",
    "field.phone": "Phone",
    "field.email": "Email",
    "field.add_tenant": "Additional Tenant (Joint Liability)",
    "field.remove_tenant": "Remove",

    "field.address": "Exact Apartment Address",
    "field.cadastral_code": "Cadastral Code",
    "field.area": "Area (sq.m)",
    "field.rooms": "Number of Rooms",
    "field.floor": "Floor / Total",
    "field.additional_space": "Additional Space (Parking etc.)",

    "field.rent_amount": "Monthly Rent",
    "field.rent_amount_words": "Rent in Words",
    "field.payment_day": "Payment Day (Due Date)",
    "field.first_month_rent": "First Month Advance Rent",
    "field.deposit_amount": "Security Deposit",
    "field.deposit_amount_words": "Deposit in Words",
    "field.bank_name": "Bank Name",
    "field.iban": "Account / IBAN",
    "field.beneficiary": "Beneficiary",

    "field.start_date": "Start Date",
    "field.contract_number": "Contract No.",
    "field.notice_period_days": "Notice period (days)",
    "field.end_date": "End Date",
    "field.duration_months": "Duration (Months)",
    "field.duration_months_words": "Duration in Words",
    "field.auto_renewal": "Auto-Renewal (Month-to-month)",
    "field.auto_renewal_hint": "If neither party gives notice to the other",
    "field.include_reg_clause": "Public Registry registration clause",
    "field.registration_cost_bearer": "Public Registry Fee Bearer",
    "field.bearer_landlord": "Landlord",
    "field.bearer_tenant": "Tenant",
    "field.bearer_both": "Parties equally (50/50)",

    "field.occupant_name": "Full Name",
    "field.occupant_id": "Personal ID / Passport",
    "field.occupant_rel": "Relationship",
    "field.add_occupant": "Add Occupant",

    "field.pets_allowed": "Keeping Pets",
    "field.pets_allowed_yes": "Permitted (with written consent)",
    "field.pets_allowed_no": "Prohibited",
    "field.smoking_allowed": "Smoking",
    "field.smoking_allowed_yes": "Permitted (balcony only)",
    "field.smoking_allowed_no": "Strictly prohibited",
    "field.sublease_allowed": "Sublease / Airbnb",
    "field.sublease_allowed_yes": "Permitted (with written consent)",
    "field.sublease_allowed_no": "Strictly prohibited",
    "field.quiet_hours": "Quiet Hours",
    "field.keys_apartment": "Apartment Keys (Qty)",
    "field.keys_building": "Building Keys/Chips (Qty)",

    "field.util_electricity": "Electricity",
    "field.util_water": "Water & Sewage",
    "field.util_gas": "Natural Gas",
    "field.util_cleaning": "Cleaning / Waste",
    "field.util_maintenance": "Building Maintenance",
    "field.util_internet": "Internet & TV",
    "field.util_elevator": "Elevator Service",

    "field.include_annex_1": "Include Annex No. 1 (Handover Act)",
    "field.include_annex_2": "Include Annex No. 2 (Inventory)",
    "field.include_annex_3": "Include Annex No. 3 (Occupants)",

    "annex1.act_type": "Act Type",
    "annex1.act_type_delivery": "Delivery (Commencement)",
    "annex1.act_type_return": "Return (Termination)",
    "annex1.meters_title": "Initial Meter Readings",
    "annex1.meter_num": "Meter No.",
    "annex1.meter_reading": "Reading",
    "annex1.cleanliness": "Cleanliness",
    "annex1.clean_yes": "Clean and orderly",
    "annex1.clean_no": "Requires cleaning",
    "annex1.defects_title": "Pre-existing Defects",
    "annex1.defect_placeholder": "Describe defect",
    "annex1.add_defect": "Add Defect Record",
    "annex1.photos_title": "📷 Photo Attachments",
    "annex1.upload_photo": "Upload Photo",

    "annex2.inventory_title": "Furniture, Fixtures & Appliances Table",
    "annex2.col_item": "Item Description",
    "annex2.col_qty": "Qty",
    "annex2.col_serial": "Serial / Model",
    "annex2.col_condition": "Condition",
    "annex2.col_note": "Notes",
    "annex2.cond_ideal": "Ideal / Mint",
    "annex2.cond_good": "New / Flawless",
    "annex2.cond_normal": "Good / Functional",
    "annex2.cond_used": "Used (Normal wear)",
    "annex2.add_item": "Add Item",
    "annexes.toggle_1": "Include Annex No. 1 (Handover Act)",
    "annexes.toggle_2": "Include Annex No. 2 (Inventory / Equipment)",
    "annexes.toggle_3": "Include Annex No. 3",
    "hint.include_reg": "If disabled, Clause 12.6 is excluded from the contract",

    "sig.landlord_sign": "Landlord's Signature",
    "sig.tenant_sign": "Tenant's Signature",
    "sig.open_pad": "Sign on Canvas",
    "sig.clear": "Clear",
    "sig.save": "Attach",
    "sig.close": "Close",
    "sig.has_signature": "Signature Recorded ✓",

    "btn.save": "Save",
    "btn.export_pdf": "PDF",
    "btn.print": "Print",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "Fit",
    "btn.fullscreen": "Fullscreen",
    "btn.exit_fullscreen": "Exit Fullscreen",
    "btn.fullscreen_tip": "Esc — Exit",
    "btn.expand_all": "Expand All",
    "btn.collapse_all": "Collapse All",
    "preview.missing_field": "Empty: ",
    "preview.click_to_fill": "Click to fill",

    "msg.saved_ok": "Data saved successfully!",
    "msg.cleared_ok": "All fields cleared!",
    "msg.confirm_clear": "Are you sure you want to clear all contract data?",
    "msg.backup_exported": "Backup JSON exported!",
    "msg.backup_imported": "Data restored from JSON backup!",
    "msg.link_copied": "Share link copied. Its data is encoded, not encrypted.",
    "msg.share_warning": "This share link contains contract data in reversibly encoded form; it is not encrypted. Anyone with the link can read the data. Continue?",
    "msg.copy_link_prompt": "Copy the share link:",
    "msg.preset_applied": "Preset template applied!",
    "msg.sample_loaded": "Sample template data loaded successfully!",
    "msg.draft_saved": "Draft saved!",
    "msg.long_term_warning": "Notice: Lease duration exceeds 1 year. Public Registry registration is recommended.",
    "msg.solidary_notice": "Joint and Several liability clause (4.3) active due to multiple tenants.",
    "privacy.banner": "Stored in this browser (not encrypted)",

    // About & FAQ
    "nav.about_faq": "About & FAQ",
    "footer.desc": "Templates for residential and commercial leases, real estate and vehicle sales, and employment agreements.",
    "about.modal_title": "LegalTech — About Project & FAQ",
    "about.tab_about": "📖 About Project",
    "about.tab_faq": "❓ Frequently Asked Questions",
    "about.hero_title": "Contract and document drafting tool",
    "about.hero_subtitle": "LegalTech creates drafts for residential and commercial leases, real-estate and vehicle sales, and employment agreements. Review each template for your circumstances and current law before use.",
    "about.badge_offline": "Local storage & offline mode",
    "about.badge_law": "⚖️ Civil Code of Georgia",
    "about.badge_bilingual": "🌐 Bilingual (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / Print",

    "about.features_title": "Key Platform Capabilities",
    "about.feat1_title": "Document templates",
    "about.feat1_desc": "Generate drafts for several types of agreements. Before use, check that the text fits your circumstances and current law.",
    "about.feat2_title": "Bilingual Side-by-Side Documents",
    "about.feat2_desc": "Georgian-English and Georgian-Russian side-by-side columns designed for international tenants, with Georgian text holding legal precedence.",
    "about.feat3_title": "3 Integral Annexes & Photo Attachments",
    "about.feat3_desc": "Annex #1 (Handover Act & utility meters), Annex #2 (Inventory List of furniture/equipment), and Annex #3 (Occupants List or Third-Party Guarantee Agreement) with photo verification.",
    "about.feat4_title": "Data storage",
    "about.feat4_desc": "Contract data is stored in browser LocalStorage without encryption. Google Fonts loads from an external service.",

    "about.principle_title": "How Does LegalTech Work? (Working Principle)",
    "about.step1_title": "1. Input Data & Presets",
    "about.step1_desc": "Input details in the intuitive smart form or apply pre-configured presets for every contract type with 1 click.",
    "about.step2_title": "2. Real-Time Live Preview",
    "about.step2_desc": "Every keystroke immediately renders onto an A4 document layout with accurate typography and formatting.",
    "about.step3_title": "3. Language & Currency Options",
    "about.step3_desc": "Choose your language (Georgian, English, Russian, or Bilingual) and currency (GEL, USD, EUR with official NBG rate clause).",
    "about.step4_title": "4. 3 Annexes & Photo Attachments",
    "about.step4_desc": "Toggle Annex #1 (Handover Act), Annex #2 (Inventory list), and Annex #3 (Occupants list or Guarantee Agreement) as needed.",
    "about.step5_title": "5. Sign, Manage Drafts & Export",
    "about.step5_desc": "Add electronic signatures with touchscreen or mouse, save multiple drafts, print, or export PDF and Word-compatible (.doc) files. Share links contain reversibly encoded, unencrypted data.",

    "about.privacy_title": "Privacy and data storage",
    "about.privacy_text": "Contract data is processed in your browser and stored in LocalStorage without encryption. Google Fonts loads from an external service. Share links place reversibly encoded contract data in the URL and disclose it to anyone you send the link to.",
    "about.faq_subtitle": "Key answers and legal explanations covering all supported contract types",
    "about.footer_text": "LegalTech — Legal Contract Generator & Document Automation",
    "about.footer_cta": "Start Creating a Contract",

    "faq.search_placeholder": "Search questions or keywords...",
    "faq.all_filter": "All Questions",
    "faq.legal_filter": "Legal Validity",
    "faq.finance_filter": "Finances & Currency",
    "faq.security_filter": "Security & Export",

    "faq.q1_title": "Does this lease agreement have full legal force?",
    "faq.q1_ans": "This tool creates a draft and does not guarantee that it fits your circumstances or is legally enforceable. Have a lawyer review the terms before signing. The legal effect of an electronic signature depends on its form and circumstances.",

    "faq.q2_title": "Is notarization or Public Registry registration mandatory?",
    "faq.q2_ans": "Notarization and Public Registry requirements depend on the transaction and current law. Have a Georgian lawyer or the Public Registry check your specific case before signing. This generator does not determine those requirements.",

    "faq.q3_title": "How does the agreement work for foreign citizens and what language options are available?",
    "faq.q3_ans": "The app offers Georgian, English, Russian, Georgian-English, and Georgian-Russian layouts. It accepts passport details but does not verify whether a foreign party's identity documents or signature meet legal requirements. The parties should have a lawyer specify which language version governs.",

    "faq.q4_title": "How is foreign currency (USD/EUR) handled under Georgian law?",
    "faq.q4_ans": "Georgian financial regulations require internal settlements in Georgian Lari (GEL). When USD or EUR is selected, clause 2.1 automatically embeds a mandatory stipulation that payment shall be executed in GEL at the official National Bank of Georgia (NBG) exchange rate on the payment day.",

    "faq.q5_title": "What is the purpose of the 3 integral Annexes (Handover, Inventory, Occupants / Guarantee)?",
    "faq.q5_ans": "The annexes form an integral part of the Agreement: Annex No. 1 (Handover Act) records utility meter readings (electricity, gas, water), key counts, access cards, defects, and photos; Annex No. 2 (Inventory List) details furniture and equipment with condition; Annex No. 3 provides permitted occupants (for residential) or solidary third-party guarantee agreement (for commercial).",

    "faq.q6_title": "What does solidary (joint and several) liability mean for multiple tenants?",
    "faq.q6_ans": "When multiple individuals rent an apartment together, you can add multiple tenants. The system automatically activates the solidary liability clause (4.3), enabling the landlord to demand full performance of rental and damage obligations from any individual tenant or all of them collectively.",

    "faq.q7_title": "How do security deposits, last month rent, and penalties differ?",
    "faq.q7_ans": "The generator supports 4 financial guarantee models: 1) First & Last Month; 2) Security Deposit; 3) First + Last + Deposit; 4) First Month only. A security deposit is not rent — it protects against property damage and unpaid utilities, refundable within 7 business days. Overdue payments incur a 0.1% daily penalty (capped at 20%).",

    "faq.q8_title": "How does the touchscreen electronic signature work?",
    "faq.q8_ans": "The application includes an in-browser digital Signature Pad. Landlords and tenants can sign directly on mobile/tablet touchscreens or using a desktop mouse. Signatures are automatically and cleanly embedded into the contract and all three annex signature blocks.",

    "faq.q9_title": "How does the multi-contract Drafts and Presets system work?",
    "faq.q9_ans": "From the top navigation bar, you can create unlimited drafts (e.g. for different apartments or deals), save them, rename, duplicate, or delete them. Pre-configured presets across all 5 contract types allow you to pre-fill legal and financial parameters in a single click.",

    "faq.q10_title": "Where is my data stored and how does export (PDF, Word, Share Link) work?",
    "faq.q10_ans": "Contract data is processed in your browser and stored in LocalStorage without encryption. Google Fonts loads from an external service. Save a PDF from the browser print dialog, export a Word-compatible .doc file, or create a JSON backup. A share link contains reversibly encoded contract data and is not encrypted; send it only to a trusted recipient.",

    "faq.q11_title": "How does photo attachment to Annex No. 1 (Handover Act) work and where are photos stored?",
    "faq.q11_ans": "You can attach up to 8 photos to the Handover Act (utility meter readings, initial property condition, defects). The system automatically compresses images on the client side (~30-40KB each), ensuring instantaneous offline storage in the browser and clean export to PDF and print without external servers.",

    "faq.q12_title": "How are landlord and tenant protected if bank payment details change?",
    "faq.q12_ans": "Under Clause 2.3 of the Agreement, the Landlord is obligated to provide at least 10 calendar days prior written notice before changing bank account details. Otherwise, payment to the previously designated account is deemed valid fulfillment of rental obligations.",

    "faq.q13_title": "How to clear form data or restore/load initial sample template?",
    "faq.q13_ans": "To completely empty all form fields, click the 'Clear Data' button (trash icon in header or mobile menu). If you want to restore or load the complete demonstration dataset, click any preset in the Quick Presets banner, or select '📋 Sample Data' in the mobile drawer.",

    "faq.q14_title": "Under what conditions can the lease agreement be terminated early?",
    "faq.q14_ans": "By default, the agreement allows early termination if either party provides at least 30 calendar days' prior written notice (including electronic communication). If the tenant vacates without adhering to the 30-day notice period, the landlord is entitled to retain the security deposit as compensation for damages and vacancy.",

    "faq.q15_title": "How can I check the tax treatment of rental income?",
    "faq.q15_ans": "Tax rates, filing rules, and responsibilities depend on the taxpayer's status and circumstances and may change. Check current guidance with the Revenue Service or an accountant. The generator does not calculate tax obligations or provide tax advice.",

    "faq.q16_title": "What specific clauses exist in Commercial Lease Agreements (VAT, Indexation, CAM)?",
    "faq.q16_ans": "Commercial leases feature business-critical terms: 1) VAT treatment (included vs. plus VAT); 2) Annual indexation (rent review every 12 months); 3) Proportional CAM (common area maintenance) fees; 4) Fit-out / rent-free improvement grace period; 5) Third-party solidary guarantee agreement (Annex No. 3); 6) Commercial general liability insurance.",

    "faq.q17_title": "How do I switch between contract types (Lease, Commercial, Vehicle, Employment, Real Estate)?",
    "faq.q17_ans": "Use the Document Type dropdown in the top navigation bar ('🏠 Residential', '🏢 Commercial', '🚗 Vehicle', '👔 Employment', '🏡 Real Estate') to switch with 1 click. The app dynamically adapts input fields, sample drafts, presets, annexes, and the A4 document template.",

    "faq.q18_title": "What taxes apply to Commercial Leases in Georgia (VAT, Income Tax)?",
    "faq.q18_ans": "Tax obligations depend on the parties' status, property use, and current law. The generator does not calculate taxes or provide tax advice. Check your case with an accountant or tax lawyer; adding a VAT term to the contract does not determine tax liability by itself.",
    "faq.q19_title": "How does the vehicle sale agreement address buyer and seller needs?",
    "faq.q19_ans": "The draft includes fields for vehicle details, payment, handover, and annexes. The template does not verify ownership, fines, or Service Agency requirements; check the information and terms with a lawyer and the relevant authority.",
    "faq.q20_title": "What terms and annexes are included in the Employment Contract & NDA?",
    "faq.q20_ans": "The employment module covers role, probation period, Gross/Net compensation, work schedule, vacation, and 3 annexes: No. 1 (Job Description), No. 2 (Equipment Handover), and No. 3 (Confidentiality / NDA).",
    "faq.q21_title": "How does the Real Estate Sale Agreement handle advance/earnest money, mortgages, and installments?",
    "faq.q21_ans": "The real estate module supports cadastral attributes, full/advance+earnest/mortgage/installment payment models, existing mortgage payoff releases, Public Registry preliminary registration, and 3 annexes (Handover, Inventory, Installment Schedule).",

    "faq.empty_state": "🔍 No questions found matching your search.",
    "progress.label": "Form Completion:",
    "progress.filled": "Completed",
    "field.doc_language": "Document Language (5 Options)",
    "photo.counter": "Photos (Max 8)",
    "msg.photo_limit_reached": "Maximum 8 photos allowed.",
    "msg.photo_invalid": "Choose a JPEG, PNG, or WebP image no larger than 20 MB.",
    "msg.storage_quota_warning": "Storage limit: could not save changes, free space or reduce photo attachments.",
    "msg.share_loaded": "Shared contract loaded!",
    "msg.backup_error": "Failed to import backup file.",
    "validation.id_invalid": "Personal ID / Passport number must contain at least 4 characters",
    "validation.id_11_digits": "Personal ID / Passport number must contain at least 4 characters",
    "validation.iban_invalid": "Invalid IBAN format or Mod-97 checksum",
    "validation.vin_invalid": "VIN must be exactly 17 characters (excluding I, O, Q)",
    "validation.year_invalid": "Enter a valid manufacturing year (1950–2030)",
    "validation.mileage_invalid": "Mileage must be between 0 and 999,999",
    "validation.cadastral_invalid": "Enter a valid cadastral code (e.g. 01.14.03.012.045.01.010)",
    "placeholder.tenant_name": "e.g. Giorgi Beridze",
    "placeholder.tenant_address": "Registration address",
    "placeholder.item_name": "Item name",
    "placeholder.item_serial": "Model / Serial",
    "placeholder.note": "Note",
    "table.col_name": "Name",
    "table.col_serial_no": "Serial No.",
    "table.col_status": "Status",
    "table.col_date": "Date",
    "table.col_installment": "Installment",
    "table.col_principal": "Principal",
    "table.col_interest": "Interest",
    "table.col_remaining": "Remaining",
    "placeholder.emp_eq_name": "e.g. MacBook Pro, iPhone, Monitor",
    "placeholder.emp_eq_serial": "Serial number",
    "placeholder.condition": "Condition",
    "placeholder.condition_new": "New / Ideal",
    "placeholder.emp_eq_note": "Charger, bag, etc.",
    "placeholder.veh_eq_item": "Document / Item",
    "placeholder.veh_eq_status": "Present / Operational",
    "field.id_placeholder": "11-digit Personal No. or Passport No.",
    "validation.dates_invalid": "End date must be later than start date",
    "validation.email_invalid": "Invalid email address format (e.g. user@example.com)",
    "validation.phone_invalid": "Invalid phone format (e.g. +995 599 00 00 00)",

    "quicknav.parties": "👥 Parties",
    "quicknav.property": "🏠 Property",
    "quicknav.finance": "💰 Rent & VAT",
    "quicknav.term": "📅 Term",
    "quicknav.rules": "📋 Rules",
    "quicknav.utilities": "💡 Utilities",
    "quicknav.annexes": "📎 Annexes",
    "quicknav.signatures": "✍️ Signatures",
    "btn.view_document": "View Document",
    "btn.share": "Share",
    "drawer.title": "⚙️ Settings & Actions",
    "drawer.theme": "🎨 App Theme",
    "drawer.ui_lang": "🌐 Interface Language",
    "drawer.drafts": "📁 Working Drafts",
    "drawer.actions": "⚡ Additional Actions",
    "draft.new_btn": "+ New Draft",
    "draft.duplicate_btn": "📄 Duplicate",
    "draft.rename_btn": "✏️ Rename",
    "draft.delete_btn": "🗑️ Delete Draft",
    "drafts.rename": "Rename",
    "drafts.confirm_delete": "Are you sure you want to delete this draft?",
    "drafts.prompt_new": "Enter name for the new draft:",
    "drafts.prompt_rename": "Enter new name for the draft:",
    "drafts.min_one_error": "Cannot delete the last remaining draft.",
    "draft.copy_suffix": "Copy",

    "sig.canvas_hint": "Draw your signature with finger or mouse",
    "sig.employer_sign": "Employer Signature",
    "sig.employee_sign": "Employee Signature",
    "sig.seller_sign": "Seller Signature",
    "sig.buyer_sign": "Buyer Signature",
    "sig.lessor_sign": "Lessor (Authorized Signatory) Signature",
    "sig.lessee_sign": "Lessee (Authorized Signatory) Signature",
    "sig.guarantor_sign": "Guarantor Signature (Annex No. 3)",

    "doctype.residential": "🏠 Residential Lease Agreement",
    "doctype.commercial": "🏢 Commercial Property Lease",
    "doctype.vehicle": "🚗 Vehicle Sale Agreement",
    "doctype.employment": "👔 Employment Contract",
    "doctype.real_estate": "🏡 Real Estate Sale Agreement",

    "section.parties.residential": "1. Party Details",
    "section.parties.commercial": "1. Parties (Lessor & Lessee)",
    "section.parties.vehicle": "1. Parties (Seller & Buyer)",
    "section.parties.employment": "1. Employer & Employee",
    "section.parties.real_estate": "1. Parties (Seller & Buyer)",
    "section.property.residential": "2. Leased Premises",
    "section.property.commercial": "2. Commercial Premises",
    "section.property.vehicle": "2. Vehicle Specifications",
    "section.property.employment": "2. Position & Workplace",
    "section.property.real_estate": "2. Real Estate Details",
    "section.finance.residential": "3. Rent, Guarantee & Bank",
    "section.finance.commercial": "3. Rent, VAT, Indexation & CAM",
    "section.finance.vehicle": "3. Price, Payment & Warranty",
    "section.finance.employment": "3. Salary & Bonus",
    "section.finance.real_estate": "3. Price, Earnest Money, Mortgage & Bank",
    "section.term.residential": "4. Lease Term",
    "section.term.commercial": "4. Term, Fit-out & Insurance",
    "section.term.vehicle": "4. Technical Condition & Warranty",
    "section.term.employment": "4. Term, Probation & Leave",
    "section.term.real_estate": "4. Warranties, Handover & Registry",
    "section.rules.residential": "6. Rules, Conditions & Restrictions",
    "section.rules.commercial": "6. Operating Rules & Termination",
    "section.rules.vehicle": "6. Handover, Registration & Guarantee",
    "section.rules.employment": "6. Work Schedule & Rest",

    "preset.label": "⚡ Quick Presets:",
    "preset.emp_tech": "💻 IT / Tech (Remote / Hybrid)",
    "preset.emp_sales": "📈 Sales / Commercial (+Bonus)",
    "preset.emp_fixed": "📅 Fixed-Term (1-Year Project)",
    "preset.re_apartment": "🏢 Apartment (Advance + Earnest)",
    "preset.re_advance": "💰 Advance + Earnest (Pre-Registration)",
    "preset.re_mortgage": "🏦 Bank Mortgage Financing",
    "preset.re_land": "🏡 House / Land Plot",
    "preset.re_commercial": "🏗️ Under Construction / Installments",
    "preset.veh_standard": "🚗 Standard (Full Payment)",
    "preset.veh_advance": "⏳ Advance / Earnest + Remainder",
    "preset.veh_installment": "📑 Installments + Guarantor",
    "preset.veh_dealer": "🏢 Auto Dealer (VAT + Warranty)",
    "preset.veh_imported": "🛳️ Imported Vehicle (with POA)",
    "preset.comm_office": "💼 Office Lease (USD + CAM)",
    "preset.comm_retail": "🏪 Retail Store (Fit-out 30 days)",
    "preset.comm_premium": "🏢 Class-A Business Center (+Guarantor)",
    "preset.res_standard": "🏙️ 1-Year Standard",
    "preset.res_short": "📅 6-Month Short Term",
    "preset.res_pet": "🐾 Pet-Friendly Lease",
    "preset.res_premium": "✨ Premium Apartment"
  },

  ru: {
    "app.title": "LegalTech",
    "app.subtitle": "Договор аренды жилой квартиры и приложения",
    "nav.form_tab": "Форма",
    "nav.preview_tab": "Документ",
    "nav.language": "Язык",
    "nav.preview_lang": "Язык документа",
    "nav.help": "Помощь",
    "nav.back_to_app": "← Генератор договоров",
    "nav.clear_data": "Очистить",
    "nav.load_sample": "Образец данных",
    "nav.export_backup": "Экспорт JSON",
    "nav.import_backup": "Импорт JSON",
    "nav.share_link": "Поделиться",
    "nav.export_word": "Word (.doc)",
    "nav.drafts": "Договоры",
    "theme.system": "💻 Системная",
    "theme.light": "☀️ Светлая",
    "theme.dark": "🌙 Тёмная",

    "lang.ka": "🇬🇪 Грузинский",
    "lang.en": "🇬🇧 Английский",
    "lang.ru": "🇷🇺 Русский",
    "lang.ka_en": "🇬🇪+🇬🇧 Грузинско-Английский (Двуязычный)",
    "lang.ka_ru": "🇬🇪+🇷🇺 Грузинско-Русский (Двуязычный)",

    "preset.title": "Быстрые шаблоны:",
    "preset.standard": "🏙️ Стандартный 1 год",
    "preset.short_term": "⏳ 6 месяцев",
    "preset.pet_friendly": "🐾 С животными (Pet-Friendly)",
    "preset.commercial": "🏢 Премиум квартира",

    "drafts.title": "Сохраненные договоры",
    "drafts.new": "+ Новый договор",
    "drafts.duplicate": "Дублировать",
    "drafts.delete": "Удалить",
    "drafts.current": "Активный",

    "currency.gel": "₾ Грузинский лари (GEL)",
    "currency.usd": "$ Доллар США (USD) по курсу НБГ",
    "currency.eur": "€ Евро (EUR) по курсу НБГ",
    "currency.label": "Валюта аренды",

    "section.parties": "1. Стороны договора",
    "section.property": "2. Характеристики квартиры",
    "section.rent": "3. Аренда, депозит и реквизиты",
    "section.term": "4. Срок аренды",
    "section.occupants": "5. Проживающие лица",
    "section.rules": "6. Правила проживания",
    "section.utilities": "7. Коммунальные услуги",
    "section.annexes": "8. Настройка приложений",
    "section.annex1": "Приложение № 1: Акт приёма-передачи",
    "section.annex2": "Приложение № 2: Опись имущества",
    "section.signatures": "9. Электронная подпись",

    "field.city": "Город",
    "field.agreement_date": "Дата договора",
    "field.landlord_info": "Данные Арендодателя",
    "field.tenant_info": "Данные Арендатора",
    "field.full_name": "ФИО (полностью)",
    "field.personal_id": "Личный номер / Паспорт",
    "field.legal_address": "Адрес регистрации",
    "field.phone": "Телефон",
    "field.email": "Email",
    "field.add_tenant": "Дополнительный арендатор (солидарно)",
    "field.remove_tenant": "Удалить",

    "field.address": "Точный адрес квартиры",
    "field.cadastral_code": "Кадастровый код",
    "field.area": "Площадь (кв. м)",
    "field.rooms": "Комнат",
    "field.floor": "Этаж / Этажность",
    "field.additional_space": "Дополнительное пользование (паркинг и т.д.)",

    "field.rent_amount": "Размер аренды",
    "field.rent_amount_words": "Аренда прописью",
    "field.payment_day": "День оплаты",
    "field.first_month_rent": "Аренда за 1-й месяц",
    "field.deposit_amount": "Гарантийный депозит",
    "field.deposit_amount_words": "Депозит прописью",
    "field.bank_name": "Банк",
    "field.iban": "Счет / IBAN",
    "field.beneficiary": "Получатель",

    "field.start_date": "Дата начала",
    "field.contract_number": "№ договора",
    "field.notice_period_days": "Срок уведомления (дней)",
    "field.end_date": "Дата окончания",
    "field.duration_months": "Срок (месяцев)",
    "field.duration_months_words": "Срок прописью",
    "field.auto_renewal": "Автопродление (помесячно)",
    "field.auto_renewal_hint": "Если ни одна из сторон не уведомит другую",
    "field.include_reg_clause": "Пункт о регистрации в Публичном реестре",
    "field.registration_cost_bearer": "Плательщик сбора за регистрацию",
    "field.bearer_landlord": "Арендодатель",
    "field.bearer_tenant": "Арендатор",
    "field.bearer_both": "Стороны поровну (50/50)",

    "field.occupant_name": "ФИО проживающего",
    "field.occupant_id": "Личный номер",
    "field.occupant_rel": "Родство",
    "field.add_occupant": "Добавить проживающего",

    "field.pets_allowed": "Домашние животные",
    "field.pets_allowed_yes": "Разрешено (по письменному согласию)",
    "field.pets_allowed_no": "Запрещено",
    "field.smoking_allowed": "Курение",
    "field.smoking_allowed_yes": "Разрешено (только балкон)",
    "field.smoking_allowed_no": "Категорически запрещено",
    "field.sublease_allowed": "Субаренда / Airbnb",
    "field.sublease_allowed_yes": "Разрешено (по письменному согласию)",
    "field.sublease_allowed_no": "Категорически запрещено",
    "field.quiet_hours": "Часы тишины",
    "field.keys_apartment": "Ключи от квартиры (шт.)",
    "field.keys_building": "Ключи/чипы от подъезда (шт.)",

    "field.util_electricity": "Электроэнергия",
    "field.util_water": "Водоснабжение",
    "field.util_gas": "Газ",
    "field.util_cleaning": "Мусор и уборка",
    "field.util_maintenance": "Обслуживание дома",
    "field.util_internet": "Интернет & TV",
    "field.util_elevator": "Лифт",

    "field.include_annex_1": "Включить Приложение № 1 (Акт)",
    "field.include_annex_2": "Включить Приложение № 2 (Опись)",
    "field.include_annex_3": "Включить Приложение № 3 (Проживающие)",

    "annex1.act_type": "Тип акта",
    "annex1.act_type_delivery": "Передача (в начале аренды)",
    "annex1.act_type_return": "Возврат (в конце аренды)",
    "annex1.meters_title": "Показания счетчиков",
    "annex1.meter_num": "№ счетчика",
    "annex1.meter_reading": "Показание",
    "annex1.cleanliness": "Чистота",
    "annex1.clean_yes": "Чистое и убранное",
    "annex1.clean_no": "Требуется уборка",
    "annex1.defects_title": "Имеющиеся дефекты",
    "annex1.defect_placeholder": "Опишите дефект",
    "annex1.add_defect": "Добавить дефект",
    "annex1.photos_title": "📷 Фотоматериалы к акту",
    "annex1.upload_photo": "Загрузить фото",

    "annex2.inventory_title": "Опись мебели и техники",
    "annex2.col_item": "Предмет",
    "annex2.col_qty": "Кол-во",
    "annex2.col_serial": "Серия/Модель",
    "annex2.col_condition": "Состояние",
    "annex2.col_note": "Примечание",
    "annex2.cond_ideal": "Идеальное",
    "annex2.cond_good": "Новое / Отличное",
    "annex2.cond_normal": "Хорошее / Исправное",
    "annex2.cond_used": "Бывшее в употреблении",
    "annex2.add_item": "Добавить предмет",
    "annexes.toggle_1": "Включить Приложение №1 (Акт передачи)",
    "annexes.toggle_2": "Включить Приложение №2 (Опись / Оборудование)",
    "annexes.toggle_3": "Включить Приложение №3",
    "hint.include_reg": "Если отключено, пункт 12.6 исключается из договора",

    "sig.landlord_sign": "Подпись Арендодателя",
    "sig.tenant_sign": "Подпись Арендатора",
    "sig.open_pad": "Распишитесь на Canvas",
    "sig.clear": "Очистить",
    "sig.save": "Прикрепить",
    "sig.close": "Закрыть",
    "sig.has_signature": "Подпись зафиксирована ✓",

    "btn.save": "Сохранить",
    "btn.export_pdf": "PDF",
    "btn.print": "Печать",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "По ширине",
    "btn.fullscreen": "Во весь экран",
    "btn.exit_fullscreen": "Выйти",
    "btn.fullscreen_tip": "Esc — Выход",
    "btn.expand_all": "Развернуть все",
    "btn.collapse_all": "Свернуть все",
    "preview.missing_field": "Не заполнено: ",
    "preview.click_to_fill": "Нажмите для заполнения",

    "msg.saved_ok": "Данные сохранены!",
    "msg.cleared_ok": "Все поля очищены!",
    "msg.confirm_clear": "Вы уверены, что хотите удалить все данные?",
    "msg.backup_exported": "Файл JSON экспортирован!",
    "msg.backup_imported": "Данные восстановлены из JSON!",
    "msg.link_copied": "Ссылка скопирована. Данные закодированы, но не зашифрованы.",
    "msg.share_warning": "Ссылка содержит данные договора в обратимо закодированном виде и не зашифрована. Любой, у кого есть ссылка, сможет прочитать данные. Продолжить?",
    "msg.copy_link_prompt": "Скопируйте ссылку для общего доступа:",
    "msg.preset_applied": "Шаблон успешно применен!",
    "msg.sample_loaded": "Образец данных успешно загружен!",
    "msg.draft_saved": "Договор сохранен!",
    "msg.long_term_warning": "Внимание: Срок аренды превышает 1 год. Рекомендуется регистрация в Публичном реестре.",
    "msg.solidary_notice": "Включен пункт о солидарной ответственности (4.3) из-за нескольких арендаторов.",
    "privacy.banner": "Хранится в этом браузере (без шифрования)",

    // About & FAQ
    "nav.about_faq": "О проекте и FAQ",
    "footer.desc": "Шаблоны жилой и коммерческой аренды, сделок с недвижимостью и автомобилями, а также трудовых договоров.",
    "about.modal_title": "LegalTech — О проекте и FAQ",
    "about.tab_about": "📖 О проекте",
    "about.tab_faq": "❓ Часто задаваемые вопросы",
    "about.hero_title": "Инструмент для подготовки проектов договоров",
    "about.hero_subtitle": "LegalTech создает проекты договоров жилой и коммерческой аренды, купли-продажи недвижимости и автомобилей, а также трудовых договоров. Перед использованием проверьте шаблон с учетом ваших обстоятельств и действующего законодательства.",
    "about.badge_offline": "Локальное хранение и офлайн-режим",
    "about.badge_law": "⚖️ Гражданский кодекс Грузии",
    "about.badge_bilingual": "🌐 Двуязычные (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / Печать",

    "about.features_title": "Ключевые возможности продукта",
    "about.feat1_title": "Шаблоны документов",
    "about.feat1_desc": "Создавайте проекты нескольких типов договоров. Перед использованием проверьте соответствие текста вашим обстоятельствам и действующему законодательству.",
    "about.feat2_title": "Двуязычные параллельные колонки",
    "about.feat2_desc": "Грузинско-английские и грузинско-русские документы для иностранных арендаторов (с юридическим приоритетом грузинского текста).",
    "about.feat3_title": "3 встроенных приложения и фотофиксация",
    "about.feat3_desc": "Приложение №1 (Акт приема-передачи), Приложение №2 (Опись мебели/оборудования) и Приложение №3 (Список проживающих или Договор поручительства) с фотоконтролем.",
    "about.feat4_title": "Хранение данных",
    "about.feat4_desc": "Данные договора хранятся в LocalStorage браузера без шифрования. Google Fonts загружается с внешнего сервиса.",

    "about.principle_title": "Как работает LegalTech? (Принцип работы)",
    "about.step1_title": "1. Заполнение данных & Пресеты",
    "about.step1_desc": "Интерактивная умная форма или быстрая загрузка готовых шаблонов для каждого типа договора в 1 клик.",
    "about.step2_title": "2. Real-Time Live Preview",
    "about.step2_desc": "Любое изменение мгновенно отображается на макете официального документа формата A4 в правой панели.",
    "about.step3_title": "3. Выбор языка и валюты",
    "about.step3_desc": "Выбирайте язык (грузинский, английский, русский или двуязычный) и валюту (GEL, USD, EUR с официальной оговоркой по курсу НБГ).",
    "about.step4_title": "4. 3 приложения и фотофиксация",
    "about.step4_desc": "Подключайте Приложение №1 (Акт приема-передачи), Приложение №2 (Опись имущества) и Приложение №3 (Проживающие или Поручительство).",
    "about.step5_title": "5. Подпись, драфты и экспорт",
    "about.step5_desc": "Добавляйте электронную подпись на экране или мышью, управляйте черновиками, печатайте или экспортируйте PDF и совместимый с Word файл (.doc). Ссылка содержит данные в обратимо закодированном, незашифрованном виде.",

    "about.privacy_title": "Конфиденциальность и хранение данных",
    "about.privacy_text": "Данные договора обрабатываются в браузере и хранятся в LocalStorage без шифрования. Google Fonts загружается с внешнего сервиса. Ссылка помещает обратимо закодированные данные договора в URL и раскрывает их тому, кому вы ее отправите.",
    "about.faq_subtitle": "Важные ответы и юридические пояснения по всем поддерживаемым типам договоров",
    "about.footer_text": "LegalTech — Генератор юридических договоров и автоматизация документов",
    "about.footer_cta": "Начать создание договора",

    "faq.search_placeholder": "Поиск вопросов или ключевых слов...",
    "faq.all_filter": "Все вопросы",
    "faq.legal_filter": "Юридическая сила",
    "faq.finance_filter": "Оплата и валюта",
    "faq.security_filter": "Безопасность и экспорт",

    "faq.q1_title": "Имеет ли данный договор юридическую силу?",
    "faq.q1_ans": "Инструмент создает проект договора и не гарантирует его соответствие вашей ситуации или юридическую силу. До подписания попросите юриста проверить условия. Правовой эффект электронной подписи зависит от ее формы и обстоятельств.",

    "faq.q2_title": "Нужно ли заверять у нотариуса или регистрировать в Реестре?",
    "faq.q2_ans": "Требования к нотариальному заверению и регистрации в Публичном реестре зависят от сделки и действующего законодательства. До подписания уточните конкретный случай у грузинского юриста или в Публичном реестре. Генератор не определяет эти требования.",

    "faq.q3_title": "Как работает двуязычный договор для иностранцев?",
    "faq.q3_ans": "Доступны грузинский, английский, русский, грузинско-английский и грузинско-русский макеты. Генератор принимает паспортные данные, но не проверяет юридическую достаточность документов иностранного участника или его подписи. Укажите преимущественную языковую версию после консультации с юристом.",

    "faq.q4_title": "Как регулируется аренда в иностранной валюте (USD/EUR)?",
    "faq.q4_ans": "В Грузии расчеты внутри страны производятся в лари (GEL). При выборе USD или EUR в пункт 2.1 автоматически включается оговорка об оплате в GEL по официальному курсу Национального банка Грузии на день платежа.",

    "faq.q5_title": "Для чего нужны 3 приложения (Акт приема-передачи, Опись, Список проживающих / Поручительство)?",
    "faq.q5_ans": "Приложения являются неотъемлемой частью договора: Приложение №1 (Акт приема-передачи) фиксирует счетчики (свет, газ, вода), ключи, дефекты и фото; Приложение №2 (Опись) подробно описывает технику и мебель; Приложение №3 для жилья фиксирует список проживающих, а для коммерческой аренды — договор солидарного поручительства.",

    "faq.q6_title": "Что означает солидарная ответственность нескольких арендаторов?",
    "faq.q6_ans": "Если квартиру арендуют несколько человек, система автоматически включает пункт 4.3 о солидарной ответственности — арендодатель вправе требовать полную оплату и возмещение ущерба с любого из них или со всех вместе.",

    "faq.q7_title": "Чем отличается «последний месяц» от «гарантийного депозита»?",
    "faq.q7_ans": "Генератор поддерживает 4 финансовые модели: 1) Первый и последний месяц; 2) Гарантийный депозит; 3) Первый + последний + депозит; 4) Только первый месяц. Депозит не является арендой — он обеспечивает сохранность имущества и коммунальные, подлежит возврату за 7 рабочих дней. За просрочку установлена неустойка 0.1% в день.",

    "faq.q8_title": "Как работает электронная подпись на сенсорном экране?",
    "faq.q8_ans": "В приложение встроен модуль цифровой подписи (Signature Pad). Стороны могут расписаться прямо на экране смартфона/планшета или мышью. Подписи автоматически и аккуратно вставляются в договор и во все три приложения.",

    "faq.q9_title": "Как работает система черновиков (драфтов) и готовых пресетов?",
    "faq.q9_ans": "В верхней панели можно создавать неограниченное количество черновиков (для разных объектов и сделок), переключаться между ними, переименовывать, дублировать и удалять их. Также доступны готовые пресеты для всех 5 типов договоров, заполняющие параметры в 1 клик.",

    "faq.q10_title": "Где сохраняются данные и как экспортировать документ (PDF, Word, Share Link)?",
    "faq.q10_ans": "Данные договора обрабатываются в браузере и хранятся в LocalStorage без шифрования. Google Fonts загружается с внешнего сервиса. PDF можно сохранить через окно печати, экспорт Word создает совместимый файл .doc, резервная копия создается в формате JSON. Ссылка содержит данные договора в обратимо закодированном, незашифрованном виде; отправляйте ее только доверенному получателю.",

    "faq.q11_title": "Как работает прикрепление фотографий к Акту приема-передачи (Приложение №1)?",
    "faq.q11_ans": "К Акту приема-передачи можно прикрепить до 8 фотографий (показания счетчиков, состояние квартиры, дефекты). Система сжимает фото на стороне клиента (~30-40 КБ), обеспечивая надежное сохранение в браузере и экспорт в PDF без отправки на сервер.",

    "faq.q12_title": "Как защищены стороны при изменении банковских реквизитов для оплаты?",
    "faq.q12_ans": "Согласно пункту 2.3 Договора, Арендодатель обязан письменно уведомить Арендатора об изменении банковских реквизитов не менее чем за 10 календарных дней. В противном случае оплата по прежним реквизитам считается надлежащим исполнением обязательств.",

    "faq.q13_title": "Как очистить форму или вернуть/загрузить исходный образец данных?",
    "faq.q13_ans": "Чтобы полностью очистить все поля формы, нажмите кнопку «Очистить» (иконка корзины в верхней панели или мобильном меню). Если вы хотите вернуть или загрузить исходный заполненный образец данных, нажмите любой пресет в панели быстрых шаблонов либо выберите «📋 Образец данных» в мобильном меню.",

    "faq.q14_title": "На каких условиях возможно досрочное расторжение договора?",
    "faq.q14_ans": "По умолчанию договор предусматривает право досрочного расторжения при условии письменного (в т.ч. электронного) уведомления другой стороны минимум за 30 календарных дней. Если арендатор съезжает без соблюдения срока предупреждения, арендодатель имеет право удержать гарантийный депозит в качестве компенсации ущерба.",

    "faq.q15_title": "Как проверить налогообложение дохода от аренды?",
    "faq.q15_ans": "Ставки, правила декларирования и обязанности зависят от статуса лица и обстоятельств аренды и могут меняться. Уточните актуальную информацию в Службе доходов или у бухгалтера. Генератор не рассчитывает налоги и не заменяет налоговую консультацию.",

    "faq.q16_title": "Какие особенности у договора аренды коммерческой недвижимости (НДС, Индексация, CAM)?",
    "faq.q16_ans": "Коммерческая аренда включает деловые условия: 1) Учет НДС (включает или без НДС); 2) Ежегодная индексация (пересмотр ставки каждые 12 месяцев); 3) Распределение эксплуатационных расходов CAM; 4) Арендные каникулы (Fit-out период на ремонт); 5) Договор поручительства третьего лица (Приложение №3); 6) Страхование гражданской ответственности.",

    "faq.q17_title": "Как переключаться между типами договоров (Жилье, Коммерция, Авто, Трудовой, Недвижимость)?",
    "faq.q17_ans": "С помощью выпадающего списка «Тип документа» в верхней панели («🏠 Жилье», «🏢 Коммерция», «🚗 Авто», «👔 Трудовой», «🏡 Недвижимость») переключение происходит в 1 клик. Система автоматически адаптирует поля формы, образцы данных, пресеты, приложения и шаблон A4.",

    "faq.q18_title": "Какие налоги действуют при аренде коммерческой недвижимости (НДС, подоходный)?",
    "faq.q18_ans": "Налоговые обязательства зависят от статуса сторон, использования недвижимости и действующего законодательства. Генератор не рассчитывает налоги и не заменяет налоговую консультацию. Уточните свой случай у бухгалтера или налогового юриста; условие о НДС в договоре само по себе не устанавливает налоговую обязанность.",
    "faq.q19_title": "Как договор купли-продажи автомобиля учитывает интересы сторон?",
    "faq.q19_ans": "Проект содержит поля для данных автомобиля, оплаты, передачи и приложений. Шаблон не проверяет право собственности, штрафы или требования Сервисного агентства; проверьте сведения и условия с юристом и соответствующим ведомством.",
    "faq.q20_title": "Какие условия и приложения включены в трудовой договор и NDA?",
    "faq.q20_ans": "Трудовой модуль охватывает должность, испытательный срок, зарплату (Gross/Net), график работы, отпуск и 3 приложения: №1 (Должностные обязанности), №2 (Переданная техника) и №3 (Конфиденциальность / NDA).",
    "faq.q21_title": "Как устроен договор купли-продажи недвижимости (аванс, задаток, ипотека, рассрочка)?",
    "faq.q21_ans": "Модуль недвижимости охватывает кадастровые параметры, модели оплаты (полная, аванс+задаток, ипотека, рассрочка), снятие действующей ипотеки, предварительную регистрацию в Публичном реестре и 3 приложения (Акт передачи, Опись, График платежей).",

    "faq.empty_state": "🔍 Вопрос по вашему запросу не найден.",
    "progress.label": "Прогресс заполнения:",
    "progress.filled": "Заполнено",
    "field.doc_language": "Язык документа (5 вариантов)",
    "photo.counter": "Фотографии (макс. 8)",
    "msg.photo_limit_reached": "Максимально разрешено 8 фотографий.",
    "msg.photo_invalid": "Выберите JPEG, PNG или WebP размером не более 20 МБ.",
    "msg.storage_quota_warning": "Лимит памяти: не удалось сохранить изменения, освободите место или уменьшите фото.",
    "msg.share_loaded": "Договор по ссылке загружен!",
    "msg.backup_error": "Не удалось импортировать файл резервной копии.",
    "validation.id_invalid": "Личный номер / номер паспорта должен содержать не менее 4 символов",
    "validation.id_11_digits": "Личный номер / номер паспорта должен содержать не менее 4 символов",
    "validation.iban_invalid": "Неверный формат IBAN или контрольная сумма (Mod-97)",
    "validation.vin_invalid": "VIN-код должен состоять ровно из 17 символов (без I, O, Q)",
    "validation.year_invalid": "Укажите корректный год выпуска (1950–2030)",
    "validation.mileage_invalid": "Пробег должен быть от 0 до 999 999",
    "validation.cadastral_invalid": "Укажите корректный кадастровый код (напр., 01.14.03.012.045.01.010)",
    "placeholder.tenant_name": "напр., Георгий Беридзе",
    "placeholder.tenant_address": "Адрес регистрации",
    "placeholder.item_name": "Название предмета",
    "placeholder.item_serial": "Модель / Серия",
    "placeholder.note": "Примечание",
    "table.col_name": "Наименование",
    "table.col_serial_no": "Серийный №",
    "table.col_status": "Статус",
    "table.col_date": "Дата",
    "table.col_installment": "Взнос",
    "table.col_principal": "Основной долг",
    "table.col_interest": "Проценты",
    "table.col_remaining": "Остаток",
    "placeholder.emp_eq_name": "напр., MacBook Pro, iPhone, монитор",
    "placeholder.emp_eq_serial": "Серийный номер",
    "placeholder.condition": "Состояние",
    "placeholder.condition_new": "Новое / Идеальное",
    "placeholder.emp_eq_note": "Зарядное устройство, сумка и т.д.",
    "placeholder.veh_eq_item": "Документ / Предмет",
    "placeholder.veh_eq_status": "В наличии / Исправно",
    "field.id_placeholder": "11-значный личный номер или номер паспорта",
    "validation.dates_invalid": "Дата окончания должна быть позже даты начала",
    "validation.email_invalid": "Неверный формат эл. почты (например, user@example.com)",
    "validation.phone_invalid": "Неверный формат телефона (например, +995 599 00 00 00)",

    "quicknav.parties": "👥 Стороны",
    "quicknav.property": "🏠 Объект",
    "quicknav.finance": "💰 Оплата & НДС",
    "quicknav.term": "📅 Срок",
    "quicknav.rules": "📋 Условия",
    "quicknav.utilities": "💡 Коммунальные",
    "quicknav.annexes": "📎 Приложения",
    "quicknav.signatures": "✍️ Подписи",
    "btn.view_document": "Смотреть документ",
    "btn.share": "Поделиться",
    "drawer.title": "⚙️ Настройки и действия",
    "drawer.theme": "🎨 Тема оформления",
    "drawer.ui_lang": "🌐 Язык интерфейса",
    "drawer.drafts": "📁 Рабочие черновики",
    "drawer.actions": "⚡ Дополнительные действия",
    "draft.new_btn": "+ Новый черновик",
    "draft.duplicate_btn": "📄 Дублировать",
    "draft.rename_btn": "✏️ Переименовать",
    "draft.delete_btn": "🗑️ Удалить черновик",
    "drafts.rename": "Переименовать",
    "drafts.confirm_delete": "Вы уверены, что хотите удалить этот черновик?",
    "drafts.prompt_new": "Введите название нового черновика:",
    "drafts.prompt_rename": "Введите новое название черновика:",
    "drafts.min_one_error": "Нельзя удалить последний оставшийся черновик.",
    "draft.copy_suffix": "Копия",

    "sig.canvas_hint": "Нарисуйте подпись пальцем или мышью",
    "sig.employer_sign": "Подпись работодателя",
    "sig.employee_sign": "Подпись работника",
    "sig.seller_sign": "Подпись продавца",
    "sig.buyer_sign": "Подпись покупателя",
    "sig.lessor_sign": "Подпись арендодателя (уполном. лица)",
    "sig.lessee_sign": "Подпись арендатора (уполном. лица)",
    "sig.guarantor_sign": "Подпись поручителя (Приложение №3)",

    "doctype.residential": "🏠 Договор аренды жилья",
    "doctype.commercial": "🏢 Аренда коммерческого помещения",
    "doctype.vehicle": "🚗 Купля-продажа автомобиля",
    "doctype.employment": "👔 Трудовой договор",
    "doctype.real_estate": "🏡 Купля-продажа недвижимости",

    "section.parties.residential": "1. Реквизиты сторон",
    "section.parties.commercial": "1. Стороны (Арендодатель и Арендатор)",
    "section.parties.vehicle": "1. Стороны (Продавец и Покупатель)",
    "section.parties.employment": "1. Работодатель и Работник",
    "section.parties.real_estate": "1. Стороны (Продавец и Покупатель)",
    "section.property.residential": "2. Предмет найма",
    "section.property.commercial": "2. Коммерческое помещение",
    "section.property.vehicle": "2. Данные автомобиля",
    "section.property.employment": "2. Должность и место работы",
    "section.property.real_estate": "2. Данные недвижимости",
    "section.finance.residential": "3. Аренда, гарантия и банк",
    "section.finance.commercial": "3. Аренда, НДС, индексация и CAM",
    "section.finance.vehicle": "3. Цена, оплата и гарантия",
    "section.finance.employment": "3. Зарплата и бонус",
    "section.finance.real_estate": "3. Цена, задаток, ипотека и банк",
    "section.term.residential": "4. Срок договора",
    "section.term.commercial": "4. Срок, Fit-out и страхование",
    "section.term.vehicle": "4. Техническое состояние и гарантия",
    "section.term.employment": "4. Срок, испытание и отпуск",
    "section.term.real_estate": "4. Гарантии, передача и реестр",
    "section.rules.residential": "6. Правила, условия и ограничения",
    "section.rules.commercial": "6. Правила эксплуатации и расторжение",
    "section.rules.vehicle": "6. Передача, регистрация и поручительство",
    "section.rules.employment": "6. График работы и отдых",

    "preset.label": "⚡ Быстрые шаблоны:",
    "preset.emp_tech": "💻 IT / Технологии (удаленка/гибрид)",
    "preset.emp_sales": "📈 Продажи / Коммерция (+бонус)",
    "preset.emp_fixed": "📅 Срочный (проектный 1 год)",
    "preset.re_apartment": "🏢 Квартира (Аванс + Задаток)",
    "preset.re_advance": "💰 Аванс + Задаток (Предв. регистрация)",
    "preset.re_mortgage": "🏦 Банковская ипотека",
    "preset.re_land": "🏡 Дом / Земельный участок",
    "preset.re_commercial": "🏗️ Строящийся / В рассрочку",
    "preset.veh_standard": "🚗 Стандартный (Полная оплата)",
    "preset.veh_advance": "⏳ Задаток / Аванс + Остаток",
    "preset.veh_installment": "📑 Рассрочка + Поручитель",
    "preset.veh_dealer": "🏢 Автодилер (НДС + Гарантия)",
    "preset.veh_imported": "🛳️ Импортированный (с доверенностью)",
    "preset.comm_office": "💼 Офис (USD + CAM)",
    "preset.comm_retail": "🏪 Магазин (Fit-out 30 дней)",
    "preset.comm_premium": "🏢 Бизнес-центр A-класса (+Поручитель)",
    "preset.res_standard": "🏙️ 1 год (Стандартный)",
    "preset.res_short": "📅 6 месяцев (Краткосрочный)",
    "preset.res_pet": "🐾 Можно с животными",
    "preset.res_premium": "✨ Премиум апартаменты"
  }
};

/**
 * Georgian Number to Words
 */
export function numberToWordsKa(num) {
  if (num === null || num === undefined || isNaN(num) || num === '') return '';
  num = Math.floor(Math.abs(Number(num)));
  if (num === 0) return 'ნული';

  const ones = [
    '', 'ერთი', 'ორი', 'სამი', 'ოთხი', 'ხუთი', 'ექვსი', 'შვიდი', 'რვა', 'ცხრა',
    'ათი', 'თერთმეტი', 'თორმეტი', 'ცამეტი', 'თოთხმეტი', 'თხუთმეტი', 'თექვსმეტი',
    'ჩვიდმეტი', 'თვრამეტი', 'ცხრამეტი'
  ];

  const tensPrefix = {
    20: 'ოც',
    40: 'ორმოც',
    60: 'სამოც',
    80: 'ოთხმოც'
  };

  function convertUpTo99(n) {
    if (n < 20) return ones[n];
    let base = Math.floor(n / 20) * 20;
    let rem = n % 20;
    let prefix = tensPrefix[base];
    if (rem === 0) {
      return prefix + 'ი';
    } else {
      return prefix + 'და' + ones[rem];
    }
  }

  function convertUpTo999(n) {
    let hundredDigit = Math.floor(n / 100);
    let rem = n % 100;
    let hundredStr = '';

    if (hundredDigit === 1) hundredStr = (rem > 0) ? 'ას' : 'ასი';
    else if (hundredDigit === 2) hundredStr = (rem > 0) ? 'ორას' : 'ორასი';
    else if (hundredDigit === 3) hundredStr = (rem > 0) ? 'სამას' : 'სამასი';
    else if (hundredDigit === 4) hundredStr = (rem > 0) ? 'ოთხას' : 'ოთხასი';
    else if (hundredDigit === 5) hundredStr = (rem > 0) ? 'ხუთას' : 'ხუთასი';
    else if (hundredDigit === 6) hundredStr = (rem > 0) ? 'ექვსას' : 'ექვსასი';
    else if (hundredDigit === 7) hundredStr = (rem > 0) ? 'შვიდას' : 'შვიდასი';
    else if (hundredDigit === 8) hundredStr = (rem > 0) ? 'რვაას' : 'რვაასი';
    else if (hundredDigit === 9) hundredStr = (rem > 0) ? 'ცხრაას' : 'ცხრაასი';

    if (hundredDigit > 0 && rem > 0) {
      return hundredStr + ' ' + convertUpTo99(rem);
    } else if (hundredDigit > 0) {
      return hundredStr;
    } else {
      return convertUpTo99(rem);
    }
  }

  let billions = Math.floor(num / 1000000000);
  let millions = Math.floor((num % 1000000000) / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let result = '';

  if (billions > 0) {
    let bStr = billions <= 999 ? convertUpTo999(billions) : numberToWordsKa(billions);
    if (bStr.endsWith('ი') && billions > 1) {
      bStr = bStr.slice(0, -1);
    }
    result += (billions === 1 ? 'ერთი მილიარდ' : bStr + ' მილიარდ');
    result += (millions > 0 || thousands > 0 || remainder > 0) ? ' ' : 'ი';
  }

  if (millions > 0) {
    let mStr = convertUpTo999(millions);
    if (mStr.endsWith('ი') && millions > 1) {
      mStr = mStr.slice(0, -1);
    }
    result += (millions === 1 ? 'ერთი მილიონ' : mStr + ' მილიონ');
    result += (thousands > 0 || remainder > 0) ? ' ' : 'ი';
  }

  if (thousands > 0) {
    if (thousands === 1) {
      result += (remainder > 0 ? 'ათას ' : 'ათასი');
    } else {
      let tStr = convertUpTo999(thousands);
      if (tStr.endsWith('ი')) {
        tStr = tStr.slice(0, -1);
      }
      result += tStr + (remainder > 0 ? ' ათას ' : ' ათასი');
    }
  }

  if (remainder > 0) {
    result += convertUpTo999(remainder);
  }

  return result.trim();
}

/**
 * English Number to Words
 */
export function numberToWordsEn(num) {
  if (num === null || num === undefined || isNaN(num) || num === '') return '';
  num = Math.floor(Math.abs(Number(num)));
  if (num === 0) return 'zero';

  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function convertChunk(n) {
    let str = '';
    if (n >= 100) {
      str += ones[Math.floor(n / 100)] + ' hundred ';
      n %= 100;
    }
    if (n >= 20) {
      str += tens[Math.floor(n / 10)] + (n % 10 !== 0 ? '-' + ones[n % 10] : '');
    } else if (n > 0) {
      str += ones[n];
    }
    return str.trim();
  }

  let billions = Math.floor(num / 1000000000);
  let millions = Math.floor((num % 1000000000) / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let parts = [];
  if (billions > 0) parts.push((billions <= 999 ? convertChunk(billions) : numberToWordsEn(billions)) + ' billion');
  if (millions > 0) parts.push(convertChunk(millions) + ' million');
  if (thousands > 0) parts.push(convertChunk(thousands) + ' thousand');
  if (remainder > 0) parts.push(convertChunk(remainder));

  return parts.join(' ');
}

/**
 * Russian Number to Words
 */
export function numberToWordsRu(num) {
  if (num === null || num === undefined || isNaN(num) || num === '') return '';
  num = Math.floor(Math.abs(Number(num)));
  if (num === 0) return 'ноль';

  const onesM = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять',
    'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const onesF = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять',
    'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
  const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

  function convertChunk(n, isFeminine = false) {
    let str = '';
    let h = Math.floor(n / 100);
    let rem = n % 100;
    if (h > 0) str += hundreds[h] + ' ';

    let onesArr = isFeminine ? onesF : onesM;
    if (rem >= 20) {
      str += tens[Math.floor(rem / 10)] + ' ' + onesArr[rem % 10];
    } else if (rem > 0) {
      str += onesArr[rem];
    }
    return str.trim();
  }

  let billions = Math.floor(num / 1000000000);
  let millions = Math.floor((num % 1000000000) / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let parts = [];
  if (billions > 0) {
    let bStr = billions <= 999 ? convertChunk(billions, false) : numberToWordsRu(billions);
    let lastDigit = billions % 10;
    let lastTwo = billions % 100;
    let suffix = 'миллиардов';
    if (lastTwo < 10 || lastTwo > 20) {
      if (lastDigit === 1) suffix = 'миллиард';
      else if (lastDigit >= 2 && lastDigit <= 4) suffix = 'миллиарда';
    }
    parts.push(bStr + ' ' + suffix);
  }
  if (millions > 0) {
    let mStr = convertChunk(millions, false);
    let lastDigit = millions % 10;
    let lastTwo = millions % 100;
    let suffix = 'миллионов';
    if (lastTwo < 10 || lastTwo > 20) {
      if (lastDigit === 1) suffix = 'миллион';
      else if (lastDigit >= 2 && lastDigit <= 4) suffix = 'миллиона';
    }
    parts.push(mStr + ' ' + suffix);
  }

  if (thousands > 0) {
    let tStr = convertChunk(thousands, true);
    let lastDigit = thousands % 10;
    let lastTwo = thousands % 100;
    let suffix = 'тысяч';
    if (lastTwo < 10 || lastTwo > 20) {
      if (lastDigit === 1) suffix = 'тысяча';
      else if (lastDigit >= 2 && lastDigit <= 4) suffix = 'тысячи';
    }
    parts.push(tStr + ' ' + suffix);
  }

  if (remainder > 0) {
    parts.push(convertChunk(remainder, false));
  }

  return parts.join(' ');
}

export function numberToWords(num, lang = 'ka', currency = '') {
  let words = '';
  if (lang === 'ka') words = numberToWordsKa(num);
  else if (lang === 'en') words = numberToWordsEn(num);
  else if (lang === 'ru') words = numberToWordsRu(num);
  else words = String(num);

  if (!currency || !words) return words;

  if (lang === 'ka') {
    if (currency === 'USD') return `${words} აშშ დოლარი`;
    if (currency === 'EUR') return `${words} ევრო`;
    return `${words} ლარი`;
  }
  if (lang === 'en') {
    if (currency === 'USD') return `${words} US Dollars`;
    if (currency === 'EUR') return `${words} Euros`;
    return `${words} GEL`;
  }
  if (lang === 'ru') {
    if (currency === 'USD') return `${words} долл. США`;
    if (currency === 'EUR') return `${words} евро`;
    return `${words} лари`;
  }
  return words;
}

export function formatDate(dateStr, lang = 'ka') {
  if (!dateStr) return '';
  const trimmed = String(dateStr).trim();
  let d;
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:$|T|\s)/);
  const dmyMatch = !isoMatch ? trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/) : null;
  if (isoMatch) {
    const y = Number(isoMatch[1]);
    const m = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    d = new Date(y, m - 1, day);
    if (d.getFullYear() !== y || d.getMonth() !== m - 1 || d.getDate() !== day) return '';
  } else if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const m = Number(dmyMatch[2]);
    const y = Number(dmyMatch[3]);
    d = new Date(y, m - 1, day);
    if (d.getFullYear() !== y || d.getMonth() !== m - 1 || d.getDate() !== day) return '';
  } else {
    d = new Date(trimmed);
  }
  // Invalid values can come from imported backups or share links. Do not
  // echo them into the document HTML as raw user-controlled text.
  if (isNaN(d.getTime())) return '';

  const months = {
    ka: ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  };

  const day = d.getDate();
  const month = (months[lang] || months.ka)[d.getMonth()];
  const year = d.getFullYear();

  if (lang === 'ka') return `${day} ${month}, ${year} წ.`;
  if (lang === 'en') return `${month} ${day}, ${year}`;
  if (lang === 'ru') return `${day} ${month} ${year} г.`;
  return `${year}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/**
 * Georgian to Latin Transliteration (Official Georgian National Standard)
 */
export function transliterateKaToEn(text) {
  if (!text || typeof text !== 'string') return text || '';
  const KA_TO_EN = {
    'ა': 'a', 'ბ': 'b', 'გ': 'g', 'დ': 'd', 'ე': 'e', 'ვ': 'v', 'ზ': 'z', 'თ': 't',
    'ი': 'i', 'კ': 'k', 'ლ': 'l', 'მ': 'm', 'ნ': 'n', 'ო': 'o', 'პ': 'p', 'ჟ': 'zh',
    'რ': 'r', 'ს': 's', 'ტ': 't', 'უ': 'u', 'ფ': 'p', 'ქ': 'k', 'ღ': 'gh', 'ყ': 'q',
    'შ': 'sh', 'ჩ': 'ch', 'ც': 'ts', 'ძ': 'dz', 'წ': 'ts', 'ჭ': 'ch', 'ხ': 'kh', 'ჯ': 'j', 'ჰ': 'h'
  };

  return text.split(/(\s+|[.,;:\-—"'/()№#]+)/).map(segment => {
    let converted = '';
    for (let i = 0; i < segment.length; i++) {
      const char = segment[i];
      if (KA_TO_EN[char] !== undefined) {
        let replacement = KA_TO_EN[char];
        if (i === 0 && replacement.length > 0) {
          replacement = replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        converted += replacement;
      } else {
        converted += char;
      }
    }
    return converted;
  }).join('');
}

/**
 * Georgian to Cyrillic Transliteration (Phonetic Russian Standard)
 */
export function transliterateKaToRu(text) {
  if (!text || typeof text !== 'string') return text || '';
  const KA_TO_RU = {
    'ა': 'а', 'ბ': 'б', 'გ': 'г', 'დ': 'д', 'ე': 'е', 'ვ': 'в', 'ზ': 'з', 'თ': 'т',
    'ი': 'и', 'კ': 'к', 'ლ': 'л', 'მ': 'м', 'ნ': 'н', 'ო': 'о', 'პ': 'п', 'ჟ': 'ж',
    'რ': 'р', 'ს': 'с', 'ტ': 'т', 'უ': 'у', 'ფ': 'п', 'ქ': 'к', 'ღ': 'г', 'ყ': 'к',
    'შ': 'ш', 'ჩ': 'ч', 'ც': 'ц', 'ძ': 'дз', 'წ': 'ц', 'ჭ': 'ч', 'ხ': 'х', 'ჯ': 'дж', 'ჰ': 'г'
  };

  return text.split(/(\s+|[.,;:\-—"'/()№#]+)/).map(segment => {
    let converted = '';
    for (let i = 0; i < segment.length; i++) {
      const char = segment[i];
      if (KA_TO_RU[char] !== undefined) {
        let replacement = KA_TO_RU[char];
        if (i === 0 && replacement.length > 0) {
          replacement = replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        converted += replacement;
      } else {
        converted += char;
      }
    }
    return converted;
  }).join('');
}

/**
 * Comprehensive Smart Translation Dictionary for Real Estate & Legal Data
 */
export const SMART_TRANSLATION_DICTIONARY = {
  // Cities & Regions
  "თბილისი": { en: "Tbilisi", ru: "Тбилиси" },
  "ბათუმი": { en: "Batumi", ru: "Батуми" },
  "ქუთაისი": { en: "Kutaisi", ru: "Кутаиси" },
  "რუსთავი": { en: "Rustavi", ru: "Рустави" },
  "თელავი": { en: "Telavi", ru: "Телави" },
  "გორი": { en: "Gori", ru: "Гори" },
  "ზუგდიდი": { en: "Zugdidi", ru: "Зугдиди" },
  "ფოთი": { en: "Poti", ru: "Поти" },
  "მცხეთა": { en: "Mtskheta", ru: "Мцхета" },
  "ქობულეთი": { en: "Kobuleti", ru: "Кобулети" },
  "ბაკურიანი": { en: "Bakuriani", ru: "Бакуриани" },
  "გუდაური": { en: "Gudauri", ru: "Гудаури" },
  "ბორჯომი": { en: "Borjomi", ru: "Боржоми" },
  "სიღნაღი": { en: "Sighnaghi", ru: "Сигнахи" },

  // Districts
  "ვაკე": { en: "Vake", ru: "Ваке" },
  "საბურთალო": { en: "Saburtalo", ru: "Сабуртало" },
  "ვერა": { en: "Vera", ru: "Вера" },
  "მთაწმინდა": { en: "Mtatsminda", ru: "Мтацминда" },
  "ისანი": { en: "Isani", ru: "Исани" },
  "სამგორი": { en: "Samgori", ru: "Самгори" },
  "დიდუბე": { en: "Didube", ru: "Дидубе" },
  "ჩუღურეთი": { en: "Chugureti", ru: "Чугурети" },
  "გლდანი": { en: "Gldani", ru: "Глдани" },
  "ნაძალადევი": { en: "Nadzaladevi", ru: "Надзаладеви" },
  "დიღომი": { en: "Dighomi", ru: "Дигоми" },
  "ორთაჭალა": { en: "Ortachala", ru: "Ортачала" },
  "ავლაბარი": { en: "Avlabari", ru: "Авлабари" },

  // Street & Address Elements
  "ქ. თბილისი": { en: "Tbilisi", ru: "г. Тбилиси" },
  "ქ. ბათუმი": { en: "Batumi", ru: "г. Батуми" },
  "ქ. ქუთაისი": { en: "Kutaisi", ru: "г. Кутаиси" },
  "ქ. რუსთავი": { en: "Rustavi", ru: "г. Рустави" },
  "გამზ.": { en: "Ave.", ru: "пр." },
  "გამზირი": { en: "Avenue", ru: "проспект" },
  "ქ.": { en: "St.", ru: "ул." },
  "ქუჩა": { en: "Street", ru: "улица" },
  "შესახვევი": { en: "Lane", ru: "переулок" },
  "ჩიხი": { en: "Cul-de-sac", ru: "тупик" },
  "ბინა": { en: "Apt.", ru: "кв." },
  "სართული": { en: "Floor", ru: "этаж" },
  "სადარბაზო": { en: "Entrance", ru: "подъезд" },
  "კორპუსი": { en: "Building", ru: "корпус" },

  // Additional Spaces
  "საპარკინგე ადგილი №10": { en: "Parking space #10", ru: "Парковочное место №10" },
  "საპარკინგე ადგილი": { en: "Parking space", ru: "Парковочное место" },
  "ავტოსადგომი": { en: "Parking space", ru: "Парковка" },
  "სარდაფი": { en: "Basement / Storage room", ru: "Подвал / Кладовая" },
  "სხვენი": { en: "Attic", ru: "Чердак" },
  "ავტოფარეხი": { en: "Garage", ru: "Гараж" },
  "აივანი": { en: "Balcony", ru: "Балкон" },
  "ტერასა": { en: "Terrace", ru: "Терраса" },
  "ეზო": { en: "Yard", ru: "Двор" },
  "საკუჭნაო": { en: "Storage room", ru: "Кладовая" },

  // Relationships (Occupants)
  "მეუღლე": { en: "Spouse", ru: "Супруг(а)" },
  "ცოლი": { en: "Wife", ru: "Жена" },
  "ქმარი": { en: "Husband", ru: "Муж" },
  "შვილი": { en: "Child", ru: "Сын/Дочь" },
  "ვაჟი": { en: "Son", ru: "Сын" },
  "ქალიშვილი": { en: "Daughter", ru: "Дочь" },
  "მშობელი": { en: "Parent", ru: "Родитель" },
  "დედა": { en: "Mother", ru: "Мать" },
  "მამა": { en: "Father", ru: "Отец" },
  "და": { en: "Sister", ru: "Сестра" },
  "ძმა": { en: "Brother", ru: "Брат" },
  "მეგობარი": { en: "Friend", ru: "Друг" },
  "თანამცხოვრები": { en: "Partner / Cohabitant", ru: "Сожитель / Партнер" },
  "პარტნიორი": { en: "Partner", ru: "Партнер" },
  "ნათესავი": { en: "Relative", ru: "Родственник" },
  "კოლეგა": { en: "Colleague", ru: "Коллега" },

  // Inventory Items (Appliances & Furniture)
  "მაცივარი": { en: "Refrigerator", ru: "Холодильник" },
  "მაცივარი (Samsung No-Frost)": { en: "Refrigerator (Samsung No-Frost)", ru: "Холодильник (Samsung No-Frost)" },
  "სარეცხი მანქანა": { en: "Washing machine", ru: "Стиральная машина" },
  "სარეცხი მანქანა (LG 7kg)": { en: "Washing machine (LG 7kg)", ru: "Стиральная машина (LG 7kg)" },
  "ჭურჭლის სარეცხი მანქანა": { en: "Dishwasher", ru: "Посудомоечная машина" },
  "გაზქურა / ღუმელი (Bosch)": { en: "Gas stove / Oven (Bosch)", ru: "Газовая плита / Духовка (Bosch)" },
  "გაზქურა / ღუმელი": { en: "Gas stove / Oven", ru: "Газовая плита / Духовка" },
  "გაზქურა": { en: "Gas stove", ru: "Газовая плита" },
  "ღუმელი": { en: "Oven", ru: "Духовка" },
  "მიკროტალღური ღუმელი": { en: "Microwave oven", ru: "Микроволновая печь" },
  "მიკროტალღური": { en: "Microwave", ru: "Микроволновка" },
  "კონდიციონერი": { en: "Air Conditioner", ru: "Кондиционер" },
  "კონდიციონერი (Midea Inverter 12k)": { en: "Air conditioner (Midea Inverter 12k)", ru: "Кондиционер (Midea Inverter 12k)" },
  "ტელევიზორი": { en: "Television (TV)", ru: "Телевизор" },
  "ტელევიზორი (Sony 55\" 4K Smart)": { en: "Television (Sony 55\" 4K Smart)", ru: "Телевизор (Sony 55\" 4K Smart)" },
  "ცენტრალური გათბობის ქვაბი": { en: "Central heating boiler", ru: "Котел центрального отопления" },
  "ცენტრალური გათბობის ქვაბი (Ariston)": { en: "Central heating boiler (Ariston)", ru: "Котел центрального отопления (Ariston)" },
  "გათბობის ქვაბი": { en: "Heating boiler", ru: "Отопительный котел" },
  "გამათბობელი": { en: "Water heater / Boiler", ru: "Обогреватель / Бойлер" },
  "დივანი": { en: "Sofa", ru: "Диван" },
  "დივანი გასაშლელი": { en: "Folding sofa / Sofa bed", ru: "Раскладной диван" },
  "დივანი გასაშლელი (რუხი ნაჭერი)": { en: "Folding sofa bed (Grey fabric)", ru: "Раскладной диван (Серая ткань)" },
  "საწოლი": { en: "Bed", ru: "Кровать" },
  "ორსაწოლიანი საწოლი": { en: "Double bed", ru: "Двуспальная кровать" },
  "ორსაწოლიანი საწოლი მატრასით (160x200)": { en: "Double bed with mattress (160x200)", ru: "Двуспальная кровать с матрасом (160x200)" },
  "ერთსაწოლიანი საწოლი": { en: "Single bed", ru: "Односпальная кровать" },
  "მატრასი": { en: "Mattress", ru: "Матрас" },
  "გარდერობი": { en: "Wardrobe", ru: "Шкаф / Гардероб" },
  "გარდერობი (3-კარიანი სარკით)": { en: "Wardrobe (3-door with mirror)", ru: "Шкаф (3-дверный с зеркалом)" },
  "კარადა": { en: "Cupboard / Closet", ru: "Шкаф" },
  "სასადილო მაგიდა და 4 სკამი": { en: "Dining table and 4 chairs", ru: "Обеденный стол и 4 стула" },
  "სასადილო მაგიდა": { en: "Dining table", ru: "Обеденный стол" },
  "სამუშაო მაგიდა": { en: "Desk", ru: "Письменный стол" },
  "ჟურნალის მაგიდა": { en: "Coffee table", ru: "Журнальный столик" },
  "მაგიდა": { en: "Table", ru: "Стол" },
  "სკამი": { en: "Chair", ru: "Стул" },
  "სკამები": { en: "Chairs", ru: "Стулья" },
  "სავარძელი": { en: "Armchair", ru: "Кресло" },
  "ტუმბო": { en: "Nightstand", ru: "Тумбочка" },
  "კომოდი": { en: "Dresser / Chest of drawers", ru: "Комод" },
  "Wi-Fi როუტერი": { en: "Wi-Fi router", ru: "Wi-Fi роутер" },
  "Wi-Fi როუტერი (TP-Link)": { en: "Wi-Fi router (TP-Link)", ru: "Wi-Fi роутер (TP-Link)" },
  "მტვერსასრუტი": { en: "Vacuum cleaner", ru: "Пылесос" },
  "უთო": { en: "Iron", ru: "Утюг" },
  "ელექტრო ჩაიდანი": { en: "Electric kettle", ru: "Электрочайник" },
  "გამწოვი": { en: "Range hood", ru: "Вытяжка" },

  // Inventory Notes & Remarks
  "მუშა მდგომარეობაში": { en: "In working condition", ru: "В рабочем состоянии" },
  "გამართული": { en: "Fully operational", ru: "Исправный" },
  "უნაკლო": { en: "Flawless", ru: "Без дефектов" },
  "სუფთა": { en: "Clean", ru: "Чистый" },
  "ახალი": { en: "New", ru: "Новое" },
  "პულტით": { en: "With remote control", ru: "С пультом" },
  "პულტით და სადგამით": { en: "With remote and stand", ru: "С пультом и подставкой" },
  "ორთოპედიული": { en: "Orthopedic", ru: "Ортопедический" },
  "ხის": { en: "Wood / Wooden", ru: "Деревянный" },
  "საძინებელში": { en: "In bedroom", ru: "В спальне" },
  "მისაღებში": { en: "In living room", ru: "В гостиной" },
  "სამზარეულოში": { en: "In kitchen", ru: "На кухне" },
  "კვების ბლოკით": { en: "With power adapter", ru: "С блоком питания" },
  "2 ბალიშით": { en: "With 2 pillows", ru: "С 2 подушками" },

  // Handover & Defects
  "მცირე ნაკაწრი მისაღები ოთახის იატაკზე კუთხეში": { en: "Minor scratch on living room floor in the corner", ru: "Небольшая царапина на полу гостиной в углу" },
  "ნაკაწრი იატაკზე": { en: "Scratch on the floor", ru: "Царапина на полу" },
  "ნაკაწრი": { en: "Scratch", ru: "Царапина" },
  "ლაქა": { en: "Stain", ru: "Пятно" },
  "ბზარი": { en: "Crack", ru: "Трещина" },
  "დაზიანება": { en: "Damage", ru: "Повреждение" },

  // Banks
  "საქართველოს ბანკი (Bank of Georgia)": { en: "Bank of Georgia", ru: "Банк Грузии (Bank of Georgia)" },
  "საქართველოს ბანკი": { en: "Bank of Georgia", ru: "Банк Грузии" },
  "თიბისი ბანკი": { en: "TBC Bank", ru: "TBC Банк" },
  "თიბისი": { en: "TBC Bank", ru: "ТБС Банк" },
  "ლიბერთი ბანკი": { en: "Liberty Bank", ru: "Либерти Банк" },
  "ბაზისბანკი": { en: "Basisbank", ru: "Базисбанк" },
  "კრედო ბანკი": { en: "Credo Bank", ru: "Кредо Банк" },
  "პროკრედიტ ბანკი": { en: "ProCredit Bank", ru: "ПроКредит Банк" },
  "ტერაბანკი": { en: "TeraBank", ru: "ТераБанк" },
  "ხალიკ ბანკი": { en: "Halyk Bank", ru: "Халык Банк" },
  "იშბანკი": { en: "Isbank Georgia", ru: "Ишбанк" },
  "სილქ ბანკი": { en: "Silk Bank", ru: "Силк Банк" }
};

/**
 * Universal Multi-Language Text Resolver
 * Handles slash-separated segments (ka/en/ru), smart dictionary lookup, and auto-transliteration
 */

export function resolveTextForLang(rawText, targetLang = 'ka') {
  if (rawText === undefined || rawText === null) return '';
  let str = String(rawText).trim();
  if (str === '' || str === '-') return str;

  // 1. Check for slash-separated multilingual input ONLY when parts actually use distinct scripts
  if (str.includes('/') && !str.includes('</') && !/<[^>]+>/.test(str)) {
    const parts = str.split('/').map(p => p.trim());
    const hasGeo = (s) => /[\u10A0-\u10FF]/.test(s);
    const hasCyr = (s) => /[\u0400-\u04FF]/.test(s);
    const hasLat = (s) => /[A-Za-z]/.test(s);

    if (parts.length === 3 && hasGeo(parts[0]) && !hasGeo(parts[1]) && hasLat(parts[1]) && !hasGeo(parts[2]) && hasCyr(parts[2])) {
      if (targetLang === 'ka') return parts[0];
      if (targetLang === 'en') return parts[1];
      if (targetLang === 'ru') return parts[2];
      return parts[0];
    } else if (parts.length === 2 && hasGeo(parts[0]) && !hasGeo(parts[1]) && (hasLat(parts[1]) || hasCyr(parts[1]))) {
      if (targetLang === 'ka') return parts[0];
      if (targetLang === 'en' && hasLat(parts[1])) return parts[1];
      if (targetLang === 'ru' && hasCyr(parts[1])) return parts[1];
      str = parts[0];
    }
  }

  // 2. If target is Georgian, return as is
  if (targetLang === 'ka') {
    return str;
  }

  // 3. Exact match in smart dictionary
  if (SMART_TRANSLATION_DICTIONARY[str] && SMART_TRANSLATION_DICTIONARY[str][targetLang]) {
    return SMART_TRANSLATION_DICTIONARY[str][targetLang];
  }

  // 4. Case-insensitive dictionary match
  const lowerStr = str.toLowerCase();
  for (const [key, trans] of Object.entries(SMART_TRANSLATION_DICTIONARY)) {
    if (key.toLowerCase() === lowerStr && trans[targetLang]) {
      return trans[targetLang];
    }
  }

  // 5. Partial phrase replacement for common entities (e.g. addresses, compound inventory items)
  let transformed = str;

  // Replace leading city prefixes first
  const cityPrefixes = [
    { ka: /^ქ\.\s*თბილისი[,\s]*/i, en: "Tbilisi, ", ru: "г. Тбилиси, " },
    { ka: /^ქ\.\s*ბათუმი[,\s]*/i, en: "Batumi, ", ru: "г. Батуми, " },
    { ka: /^ქ\.\s*ქუთაისი[,\s]*/i, en: "Kutaisi, ", ru: "г. Кутаისი, " },
    { ka: /^ქ\.\s*რუსთავი[,\s]*/i, en: "Rustavi, ", ru: "г. Рустави, " },
    { ka: /^ქ\.\s*/i, en: "City of ", ru: "г. " }
  ];

  for (const rep of cityPrefixes) {
    const replaced = transformed.replace(rep.ka, rep[targetLang]);
    if (replaced !== transformed) {
      transformed = replaced;
      break;
    }
  }

  // Replace other address components
  const addressComponents = [
    { ka: /(?:^|[\s,])გამზ\.\s*/gi, en: " Ave. ", ru: " пр. " },
    { ka: /(?:^|[\s,])გამზირი(?:$|[\s,])/gi, en: " Avenue ", ru: " проспект " },
    { ka: /(?:^|[\s,])ქ\.\s*/gi, en: " St. ", ru: " ул. " },
    { ka: /(?:^|[\s,])ქუჩა(?:$|[\s,])/gi, en: " Street ", ru: " улица " },
    { ka: /(?:^|[\s,])შესახვევი(?:$|[\s,])/gi, en: " Lane ", ru: " переулок " },
    { ka: /(?:^|[\s,])ჩიხი(?:$|[\s,])/gi, en: " Cul-de-sac ", ru: " тупик " },
    { ka: /(?:^|[\s,])ბინა\s*/gi, en: " Apt. ", ru: " кв. " },
    { ka: /(?:^|[\s,])სართული\s*/gi, en: " Floor ", ru: " этаж " },
    { ka: /(?:^|[\s,])სადარბაზო\s*/gi, en: " Entrance ", ru: " подъезд " }
  ];

  for (const rep of addressComponents) {
    transformed = transformed.replace(rep.ka, (match) => {
      const hasComma = match.trim().startsWith(',');
      return (hasComma ? ', ' : ' ') + rep[targetLang].trim() + ' ';
    });
  }

  transformed = transformed.replace(/\s+/g, ' ').replace(/\s+,/g, ',').replace(/^,\s*/, '').trim();

  // 6. If contains Georgian characters, apply smart transliteration
  const containsGeorgian = /[\u10A0-\u10FF]/.test(transformed);
  if (containsGeorgian) {
    if (targetLang === 'en') {
      return transliterateKaToEn(transformed);
    } else if (targetLang === 'ru') {
      return transliterateKaToRu(transformed);
    }
  }

  return transformed;
}
