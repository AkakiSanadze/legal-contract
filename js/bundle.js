/**
 * Standalone Bundled Application - Full 12 Sections + First/Last Month Model & Dynamic Toggles
 * Multi-language Smart Translation & Transliteration Engine (KA, EN, RU)
 * Generated Bundle v6.3
 */
(function() {
  "use strict";

  // --- TEMPLATES ---
/**
 * Embedded Templates Module - Works seamlessly with file:// and http://
 */

const TEMPLATES = {
  ka: {
  "meta": {
    "title": "საცხოვრებელი ბინის ქირავნობის ხელშეკრულება",
    "language": "ka",
    "jurisdiction": "საქართველო",
    "annex1_title": "დანართი №1 — ბინის მიღება-ჩაბარების აქტი",
    "annex2_title": "დანართი №2 — ავეჯისა და ტექნიკის ნუსხა",
    "annex3_title": "დანართი №3 — მცხოვრებ პირთა ნუსხა"
  },
  "sections": [
    {
      "id": "header",
      "type": "header"
    },
    {
      "id": "parties",
      "type": "parties"
    },
    {
      "id": "section_1",
      "type": "section",
      "title": "1. ხელშეკრულების საგანი და ქონების აღწერა",
      "clauses": [
        {
          "id": "1.1",
          "text": "გამქირავებელი გადასცემს დამქირავებელს დროებით სასყიდლიან სარგებლობაში საცხოვრებელ ფართს (ბინას), მდებარეს მისამართზე: {{address}}, საკადასტრო კოდი: {{cadastral_code}} (შემდგომში „ბინა“)."
        },
        {
          "id": "1.2",
          "text": "ბინის საერთო ფართობი შეადგენს {{area}} კვადრატულ მეტრს, იგი შედგება {{rooms}} ოთახისგან და მდებარეობს {{floor}} სართულზე."
        },
        {
          "id": "1.3",
          "text": "ბინასთან ერთად სარგებლობაში გადაეცემა: {{additional_space}}."
        },
        {
          "id": "1.4",
          "text": "ბინა გამოიყენება მხოლოდ საცხოვრებელი მიზნით. სხვა მიზნით გამოყენება, მათ შორის სამეწარმეო ან ადმინისტრაციული საქმიანობისთვის, დაუშვებელია გამქირავებლის წინასწარი წერილობითი თანხმობის გარეშე."
        },
        {
          "id": "1.5",
          "text": "გამქირავებელი ადასტურებს, რომ არის ბინის მესაკუთრე ან მისი გაქირავების კანონიერად უფლებამოსილი პირი და რომ ხელშეკრულების დადების მომენტისთვის არ არსებობს ისეთი სამართლებრივი დაბრკოლება, რომელიც დამქირავებელს შეუძლებელს გაუხდიდა ბინით სარგებლობას."
        },
        {
          "id": "1.6",
          "text": "ბინაში მუდმივად ცხოვრების უფლება აქვთ მხოლოდ შემდეგ პირებს: {{occupants_summary}}. სხვა პირის მუდმივად ან 7 (შვიდ) ზედიზედ კალენდარულ დღეზე მეტი ვადით განთავსება დასაშვებია მხოლოდ გამქირავებლის წინასწარი წერილობითი თანხმობით."
        }
      ]
    },
    {
      "id": "section_2",
      "type": "section",
      "title": "2. ქირის ოდენობა, ანგარიშსწორება და დეპოზიტი",
      "clauses": [
        {
          "id": "2.1",
          "text": "ქირის ყოველთვიური ოდენობა შეადგენს {{rent_amount}} {{currency}} (სიტყვიერად: {{rent_amount_words}}){{nbg_clause}}. ქირა იხდება ყოველი საანგარიშო თვის {{payment_day}} რიცხვამდე გამქირავებლის საბანკო ანგარიშზე უნაღდო გადარიცხვით."
        },
        {
          "id": "2.2",
          "text": "ქირის თანხა ჩაირიცხება შემდეგ ანგარიშზე: ბანკი — {{bank_name}}; ანგარიშის ნომერი / IBAN — {{iban}}; მიმღები — {{beneficiary}}."
        },
        {
          "id": "2.3",
          "text": "ვალდებულება შესრულებულად ითვლება თანხის გამქირავებლის ანგარიშზე ჩარიცხვის მომენტიდან. გადარიცხვის საკომისიო, თუ იგი წარმოიშობა, ეკისრება დამქირავებელს."
        },
        {
          "id": "2.4",
          "text": "ხელშეკრულების ხელმოწერისას დამქირავებელი იხდის: ა) პირველი საანგარიშო თვის ქირას — {{first_month_rent}} {{currency}} (სიტყვიერად: {{first_month_rent_words}}); ბ) საგარანტიო დეპოზიტს — {{deposit_amount}} {{currency}} (სიტყვიერად: {{deposit_amount_words}})."
        },
        {
          "id": "2.5",
          "text": "საგარანტიო დეპოზიტი წარმოადგენს დამქირავებლის ვალდებულებათა უზრუნველყოფის საშუალებას. იგი არ არის ბოლო საანგარიშო თვის ქირა და მისი ქირაში ჩათვლა დასაშვებია მხოლოდ მხარეთა წერილობითი შეთანხმებით. დეპოზიტზე პროცენტი არ ერიცხება."
        },
        {
          "id": "2.6",
          "text": "დეპოზიტიდან შეიძლება დაიფაროს: ბინისთვის, ავეჯისთვის ან ტექნიკისთვის მიყენებული ზიანი, რომელიც აღემატება ბუნებრივ ცვეთას; გადაუხდელი ქირა; გადაუხდელი კომუნალური და სხვა ამ ხელშეკრულებით გათვალისწინებული გადასახდელები; აგრეთვე ამ ხელშეკრულებით დარიცხული პირგასამტეხლო."
        },
        {
          "id": "2.7",
          "text": "ბინის გამქირავებლისთვის დაბრუნებიდან და მიღება-ჩაბარების აქტის ხელმოწერიდან 7 (შვიდი) სამუშაო დღის ვადაში გამქირავებელი უბრუნებს დამქირავებელს დეპოზიტს, ან წერილობით წარუდგენს დასაბუთებულ გაანგარიშებას დაკავებული თანხის შესახებ. კომუნალური გადასახადების საბოლოო ქვითრების მოლოდინში გამქირავებელი უფლებამოსილია დროებით დააკავოს გონივრული თანხა, მაგრამ არაუმეტეს 30 (ოცდაათი) კალენდარული დღისა ბინის დაბრუნებიდან; ნაშთი უბრუნდება დაუყოვნებლივ."
        },
        {
          "id": "2.8",
          "text": "თუ დასაკავებელი თანხა აღემატება დეპოზიტს, დამქირავებელი ვალდებულია სხვაობა აუნაზღაუროს გამქირავებელს წერილობითი გაანგარიშების წარდგენიდან 5 (ხუთი) სამუშაო დღის ვადაში."
        },
        {
          "id": "2.9",
          "text": "ქირის ან სხვა ფულადი ვალდებულების ვადაში გადაუხდელობის შემთხვევაში დამქირავებელი იხდის პირგასამტეხლოს ყოველ ვადაგადაცილებულ კალენდარულ დღეზე დავალიანებული თანხის 0,1 (ნული მთელი ერთი) პროცენტის ოდენობით. პირგასამტეხლოს ჯამური ოდენობა არ უნდა აღემატებოდეს შესაბამისი დავალიანების 20 (ოცი) პროცენტს. პირგასამტეხლოს დარიცხვა არ ათავისუფლებს დამქირავებელს ძირითადი ვალდებულების შესრულებისაგან."
        }
      ]
    },
    {
      "id": "section_3",
      "type": "section",
      "title": "3. კომუნალური და სხვა ხარჯები",
      "clauses": [
        {
          "id": "3.1",
          "text": "დამქირავებელი საკუთარი სახსრებით, დადგენილ ვადებში იხდის ბინის სარგებლობასთან დაკავშირებულ კომუნალურ და მიმდინარე გადასახადებს, მათ შორის: {{utilities_list}}."
        },
        {
          "id": "3.2",
          "text": "უძრავი ქონების გადასახადი, კაპიტალური რემონტის შენატანი და თანამესაკუთრეთა კრების მიერ დადგენილი ის ხარჯი, რომელიც არ წარმოადგენს მიმდინარე კომუნალურ მომსახურებას, ეკისრება გამქირავებელს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდებიან."
        },
        {
          "id": "3.3",
          "text": "მრიცხველების ჩვენებები ფიქსირდება მიღება-ჩაბარების აქტში როგორც გადაცემის, ისე დაბრუნებისას."
        },
        {
          "id": "3.4",
          "text": "გამქირავებელი თავად აგებს პასუხს ქირიდან მიღებული შემოსავლის დაბეგვრაზე."
        }
      ]
    },
    {
      "id": "section_4",
      "type": "section",
      "title": "4. მხარეთა უფლება-მოვალეობები",
      "clauses": [
        {
          "id": "4.1",
          "text": "გამქირავებელი ვალდებულია: ა) გადასცეს დამქირავებელს გამოსაყენებლად ვარგისი ბინა მიღება-ჩაბარების აქტით დაფიქსირებული მდგომარეობით; ბ) უზრუნველყოს დამქირავებლის მშვიდი და შეუფერხებელი სარგებლობა; გ) საკუთარი ხარჯით შეასრულოს კაპიტალური რემონტი და აღმოფხვრას იმ სისტემების არსებითი გაუმართაობა, რომლებიც არ არის გამოწვეული დამქირავებლის ბრალით; დ) ბინაში შევიდეს მხოლოდ დამქირავებლისათვის არანაკლებ 24 (ოცდაოთხი) საათით ადრე გაგზავნილი შეტყობინების საფუძველზე, გონივრულ დროს, გარდა ავარიის, ხანძრის, წყალდიდობის, გაზის ჟონვისა და სხვა გადაუდებელი აუცილებლობისა, რა შემთხვევაშიც შესვლა დასაშვებია დაუყოვნებლივ, ხოლო შეტყობინება უნდა მოხდეს რაც შეიძლება მალე."
        },
        {
          "id": "4.2",
          "text": "დამქირავებელი ვალდებულია: ა) გამოიყენოს ბინა მხოლოდ საცხოვრებელი მიზნით; ბ) დაიცვას სანიტარულ-ჰიგიენური, უსაფრთხოებისა და ხანძარსაწინააღმდეგო ნორმები, აგრეთვე კორპუსის შინაგანაწესი; გ) გაუფრთხილდეს ბინას, ავეჯსა და ტექნიკას და არ დაუშვას მათი გაუარესება ბუნებრივი ცვეთის გათვალისწინებით; დ) დროულად გადაიხადოს ქირა და ამ ხელშეკრულებით მასზე დაკისრებული სხვა გადასახდელები; ე) დაუყოვნებლივ შეატყობინოს გამქირავებელს ავარიის, არსებითი გაუმართაობის ან მესამე პირის მიერ უფლების წაყენების შესახებ; ვ) არ დაარღვიოს მეზობლების მშვიდობა, მათ შორის {{quiet_hours}} არ გამოსცეს ისეთი ხმაური, რომელიც არღვევს საცხოვრებელი გარემოს ჩვეულ პირობებს; ზ) ხელშეკრულების ვადის გასვლის ან შეწყვეტისას დააბრუნოს ბინა სუფთა, გამოსაყენებლად ვარგის მდგომარეობაში, გასაღებების სრული რაოდენობით, ბუნებრივი ცვეთის გათვალისწინებით."
        },
        {
          "id": "4.3",
          "condition": "multiple_tenants",
          "text": "თუ დამქირავებელი ერთზე მეტი პირისაგან შედგება, ისინი გამქირავებლის წინაშე სოლიდარულად აგებენ პასუხს ამ ხელშეკრულებით გათვალისწინებული ყველა ვალდებულების შესრულებაზე. გამქირავებელი უფლებამოსილია სრული შესრულება მოსთხოვოს ნებისმიერ მათგანს."
        },
        {
          "id": "4.4",
          "text": "დამქირავებელი სრულად აგებს პასუხს საკუთარი ბრალით გამოწვეულ ზიანზე, მათ შორის წყალდიდობაზე, გაჟონვაზე და მეზობელი ფართებისთვის მიყენებულ ზიანზე."
        }
      ]
    },
    {
      "id": "section_5",
      "type": "section",
      "title": "5. ბინით სარგებლობის წესები",
      "clauses": [
        {
          "id": "5.1",
          "text": "ბინის ან მისი ნაწილის ქვექირავნობით (ქვეიჯარით) გადაცემა, მესამე პირისათვის უსასყიდლოდ დათმობა, აგრეთვე მოკლევადიანი გაქირავების პლატფორმებზე, მათ შორის Airbnb-სა და Booking-ზე, განთავსება {{clause_5_3_text}} გამქირავებლის წინასწარი წერილობითი თანხმობის გარეშე."
        },
        {
          "id": "5.2",
          "text": "შინაური ცხოველის ყოლა {{clause_5_1_text}} გამქირავებლის წინასწარი წერილობითი თანხმობის გარეშე."
        },
        {
          "id": "5.3",
          "text": "თამბაქოს, ელექტრონული სიგარეტისა და სხვა მოსაწევი საშუალების მოხმარება {{clause_5_2_text}} ბინის მთელ ფართზე, მათ შორის აივანზე და ტერასაზე."
        },
        {
          "id": "5.4",
          "text": "დამქირავებელი ვალდებულია სათანადო მზრუნველობა გამოიჩინოს წყალმომარაგების, გათბობის, ბუნებრივი აირისა და ელექტრომომარაგების სისტემების მიმართ. ბინიდან 3 (სამ) კალენდარულ დღეზე მეტი ვადით არყოფნისას იგი ვალდებულია გადაკეტოს წყლის ცენტრალური შემომყვანი ონკანი, ხოლო ბუნებრივი აირის არსებობის შემთხვევაში — აგრეთვე გაზის შემომყვანი ვენტილი."
        },
        {
          "id": "5.5",
          "text": "ბინის გადაკეთება, სარემონტო სამუშაოები, კედლების შეღებვა, საკეტის გამოცვლა ან საინჟინრო სისტემებში ჩარევა დასაშვებია მხოლოდ გამქირავებლის წინასწარი წერილობითი თანხმობით. დამქირავებლის მიერ განხორციელებული გაუმჯობესება, თუ წერილობით სხვა რამე არ არის შეთანხმებული, რჩება ბინაზე და კომპენსაციას არ ექვემდებარება."
        },
        {
          "id": "5.6",
          "text": "გამქირავებელი გადასცემს დამქირავებელს ბინის {{keys_apartment}} ცალ გასაღებს და სადარბაზოს / ლიფტის {{keys_building}} ცალ გასაღებს / ჩიპს. დამატებითი ასლის დამზადება აკრძალულია გამქირავებლის წინასწარი წერილობითი თანხმობის გარეშე. საკეტის ნებადართული გამოცვლის შემთხვევაში ახალი გასაღების ასლი გადაეცემა გამქირავებელსაც."
        }
      ]
    },
    {
      "id": "section_6",
      "type": "section",
      "title": "6. მიღება-ჩაბარება",
      "clauses": [
        {
          "id": "6.1",
          "text": "ბინის, ავეჯის, ტექნიკის, გასაღებებისა და მრიცხველების ჩვენებების ფაქტობრივი გადაცემა და დაბრუნება ხორციელდება მიღება-ჩაბარების აქტით, რომელიც წარმოადგენს ამ ხელშეკრულების განუყოფელ ნაწილს."
        },
        {
          "id": "6.2",
          "text": "აქტში მიეთითება: ბინის მდგომარეობა, არსებული ნაკლი, ავეჯისა და ტექნიკის ნუსხა, გასაღებების რაოდენობა და მრიცხველების ჩვენებები. მხარეები უფლებამოსილნი არიან აქტს დაურთონ ფოტო- ან ვიდეოფიქსაცია."
        },
        {
          "id": "6.3",
          "text": "ბინით სარგებლობა იწყება მიღება-ჩაბარების აქტის ხელმოწერის მომენტიდან, თუ აქტში სხვა თარიღი არ არის მითითებული."
        },
        {
          "id": "6.4",
          "text": "დაბრუნებისას ბუნებრივ ცვეთად არ ითვლება, სხვასთან ერთად: კედლების, იატაკის, ავეჯისა და ტექნიკის დაზიანება, ხვრელები, დამწვარი ან გატეხილი ზედაპირები, გამოუცვლელი დაკარგული ნივთი და გაუწმენდავი ფართი."
        }
      ]
    },
    {
      "id": "section_7",
      "type": "section",
      "title": "7. ხელშეკრულების ვადა",
      "clauses": [
        {
          "id": "7.1",
          "text": "ხელშეკრულება ძალაში შედის მხარეთა ხელმოწერის მომენტიდან და მოქმედებს {{start_date}}-დან {{end_date}}-მდე, ანუ {{duration_months}} (სიტყვიერად: {{duration_months_words}}) თვის ვადით."
        },
        {
          "id": "7.2",
          "text": "ვადის განმავლობაში მხარეებს არ აქვთ უფლება ხელშეკრულება ცალმხრივად, უსაფუძვლოდ, ვადამდე შეწყვიტონ, გარდა ამ ხელშეკრულებით ან კანონით პირდაპირ გათვალისწინებული შემთხვევებისა. ვადამდე შეწყვეტა დასაშვებია მხარეთა წერილობითი შეთანხმებით."
        },
        {
          "id": "7.3",
          "text": "თუ არცერთი მხარე ვადის ამოწურვამდე არანაკლებ 30 (ოცდაათი) კალენდარული დღით ადრე არ აცნობებს მეორე მხარეს ხელშეკრულების არგაგრძელების შესახებ, ხელშეკრულება გრძელდება განუსაზღვრელი ვადით, თვე-თვეზე, იმავე პირობებით. ასეთ შემთხვევაში ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს მეორე მხარისათვის 30 (ოცდაათი) კალენდარული დღით ადრე გაგზავნილი წერილობითი შეტყობინებით."
        }
      ]
    },
    {
      "id": "section_8",
      "type": "section",
      "title": "8. ხელშეკრულების შეწყვეტა",
      "clauses": [
        {
          "id": "8.1",
          "text": "გამქირავებელი უფლებამოსილია ხელშეკრულება დაუყოვნებლივ, წერილობითი შეტყობინებით შეწყვიტოს, თუ დამქირავებელი: ა) ქირას ან ამ ხელშეკრულებით გათვალისწინებულ სხვა არსებით გადასახდელს არ იხდის 10 (ათი) კალენდარულ დღეზე მეტი ვადით; ბ) ბინას იყენებს არასაცხოვრებელი მიზნით; გ) არღვევს 5.1 პუნქტს (ქვექირავნობა / მოკლევადიანი გაქირავება); დ) ბინაში დააბინავებს პირს 1.6 პუნქტის დარღვევით; ე) ბინაში ახორციელებს უკანონო საქმიანობას."
        },
        {
          "id": "8.2",
          "text": "გამქირავებელი უფლებამოსილია ხელშეკრულება შეწყვიტოს წერილობითი გაფრთხილებისა და გამოსასწორებლად მიცემული 5 (ხუთი) კალენდარული დღის უშედეგოდ გასვლის შემდეგ, თუ დამქირავებელი: ა) აყენებს ბინას ან კორპუსს მატერიალურ ზიანს; ბ) განმეორებით არღვევს მეზობლების მშვიდობას; გ) არღვევს 5.2 ან 5.3 პუნქტს."
        },
        {
          "id": "8.3",
          "text": "დამქირავებელი უფლებამოსილია ხელშეკრულება წერილობითი შეტყობინებით შეწყვიტოს, თუ: ა) ბინა საცხოვრებლად უვარგისი გახდა გამქირავებლის ბრალით ან ისეთი მიზეზით, რომელიც დამქირავებელს არ ეკისრება; ბ) გამქირავებელი არსებითად ზღუდავს ბინით სარგებლობას; გ) გამქირავებელი, წერილობითი შეტყობინების შემდეგ, გონივრულ ვადაში არ აღმოფხვრის ისეთ ავარიას ან ნაკლს, რომელიც შეუძლებელს ხდის ნორმალურ საცხოვრებელ სარგებლობას."
        },
        {
          "id": "8.4",
          "text": "8.1 და 8.2 პუნქტებით შეწყვეტისას დამქირავებელი ვალდებულია ბინა გაათავისუფლოს შეტყობინებიდან 5 (ხუთი) კალენდარული დღის ვადაში, გადაიხადოს სარგებლობის ფაქტობრივი პერიოდის ქირა და კომუნალური გადასახადები და დააბრუნოს გასაღებები."
        },
        {
          "id": "8.5",
          "text": "თუ დამქირავებელი ბინას გაათავისუფლებს ამ ხელშეკრულებით გათვალისწინებული საფუძვლის ან მხარეთა წერილობითი შეთანხმების გარეშე, ან დატოვებს მას შეტყობინების ვადის დაუცველად, გამქირავებელი უფლებამოსილია დეპოზიტი სრულად დაიტოვოს პირგასამტეხლოს სახით. ეს არ გამორიცხავს სხვა ზიანის ანაზღაურების მოთხოვნას."
        },
        {
          "id": "8.6",
          "text": "თუ დამქირავებელი ხელშეკრულების ვადის გასვლის ან შეწყვეტის შემდეგ ბინას არ გაათავისუფლებს, იგი იხდის ყოველი ასეთი დღისთვის ქირის ორმაგ დღიურ ოდენობას, რომელიც გამოიანგარიშება თვიური ქირის ოცდაათზე გაყოფით და ორზე გამრავლებით, აგრეთვე კომუნალურ გადასახადებს. ეს არ ნიშნავს ხელშეკრულების გაგრძელებას."
        },
        {
          "id": "8.7",
          "text": "ხელშეკრულების შეწყვეტა არ ათავისუფლებს მხარეებს შეწყვეტამდე წარმოშობილი ვალდებულებებისაგან, მათ შორის გადაუხდელი ქირის, კომუნალური დავალიანებისა და დარიცხული პირგასამტეხლოსაგან."
        }
      ]
    },
    {
      "id": "section_9",
      "type": "section",
      "title": "9. შეტყობინებები",
      "clauses": [
        {
          "id": "9.1",
          "text": "ამ ხელშეკრულებით გათვალისწინებული შეტყობინება წერილობითია, თუ იგი გადაცემულია ხელმოწერით დადასტურებით ან გაგზავნილია მხარის ამ ხელშეკრულებაში მითითებულ ელექტრონულ ფოსტაზე."
        },
        {
          "id": "9.2",
          "text": "ელექტრონულ ფოსტაზე გაგზავნილი შეტყობინება ჩაბარებულად ითვლება გაგზავნის მომდევნო სამუშაო დღეს, თუ არ მოსულა მიწოდების შეუძლებლობის ავტომატური შეტყობინება. ხელმოწერით გადაცემული შეტყობინება ჩაბარებულად ითვლება გადაცემის დღეს."
        },
        {
          "id": "9.3",
          "text": "მხარე ვალდებულია საკონტაქტო მონაცემების ცვლილება მეორე მხარეს 3 (სამი) სამუშაო დღის ვადაში წერილობით აცნობოს. არცნობის შედეგად გამოწვეულ რისკს აგებს ის მხარე, რომელმაც მონაცემი არ განაახლა."
        }
      ]
    },
    {
      "id": "section_10",
      "type": "section",
      "title": "10. დაუძლეველი ძალა (ფორს-მაჟორი)",
      "clauses": [
        {
          "id": "10.1",
          "text": "მხარე თავისუფლდება პასუხისმგებლობისაგან ვალდებულების შეუსრულებლობის ან არაჯეროვანი შესრულებისთვის, თუ იგი გამოწვეულია დაუძლეველი ძალის გარემოებით — ისეთი არაჩვეულებრივი და გარდაუვალი მოვლენით, რომელიც არ ექვემდებარებოდა მხარის კონტროლს და რომლის გონივრულად განჭვრეტა ან თავიდან აცილება შეუძლებელი იყო."
        },
        {
          "id": "10.2",
          "text": "დაუძლეველი ძალის წარმოშობის შესახებ მხარე მეორე მხარეს აცნობებს 5 (ხუთი) კალენდარული დღის ვადაში და, მოთხოვნის შემთხვევაში, წარადგენს შესაბამის მტკიცებულებას."
        },
        {
          "id": "10.3",
          "text": "თუ დაუძლეველი ძალის გარემოება გრძელდება 60 (სამოცი) კალენდარულ დღეზე მეტ ხანს, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობითი შეტყობინებით. ასეთ შემთხვევაში ხდება ფაქტობრივი სარგებლობის პერიოდის ანგარიშსწორება, ხოლო დეპოზიტი უბრუნდება ამ ხელშეკრულების 2.6–2.8 პუნქტების შესაბამისად."
        }
      ]
    },
    {
      "id": "section_11",
      "type": "section",
      "title": "11. დავების გადაწყვეტა",
      "clauses": [
        {
          "id": "11.1",
          "text": "ხელშეკრულება რეგულირდება საქართველოს კანონმდებლობით."
        },
        {
          "id": "11.2",
          "text": "დავა წყდება მოლაპარაკებით. შეთანხმების მიუღწევლობის შემთხვევაში დავას განიხილავს საქართველოს საერთო სასამართლო ბინის ადგილმდებარეობის მიხედვით."
        }
      ]
    },
    {
      "id": "section_12",
      "type": "section",
      "title": "12. დასკვნითი დებულებები",
      "clauses": [
        {
          "id": "12.1",
          "text": "მხარეები ადასტურებენ, რომ არიან ქმედუნარიანი, ხელშეკრულების პირობები გაცნობილი აქვთ და მას აფორმებენ თავისუფალი ნებით."
        },
        {
          "id": "12.2",
          "text": "ხელშეკრულება წარმოადგენს მხარეთა სრულ შეთანხმებას მის საგანზე და ცვლის მასზე ადრე არსებულ ნებისმიერ ზეპირ ან წერილობით შეთანხმებას."
        },
        {
          "id": "12.3",
          "text": "ხელშეკრულებაში ცვლილება ან დამატება ძალაშია მხოლოდ იმ შემთხვევაში, თუ იგი შედგენილია წერილობით და ხელმოწერილია მხარეების მიერ."
        },
        {
          "id": "12.4",
          "text": "თუ ხელშეკრულების რომელიმე დებულება ბათილად იქნა ცნობილი, ეს არ იწვევს დანარჩენი დებულებების ბათილობას."
        },
        {
          "id": "12.5",
          "text": "გამქირავებლის მიერ ბინის გასხვისების შემთხვევაში ხელშეკრულება ძალაში რჩება ახალი მესაკუთრის მიმართ კანონმდებლობით დადგენილი წესით."
        },
        {
          "id": "12.6",
          "text": "თუ ხელშეკრულების ვადა აღემატება ერთ წელს, მხარეები უფლებამოსილნი არიან იგი დაარეგისტრირონ საჯარო რეესტრში. რეგისტრაციის ხარჯი იფარება {{clause_12_6_cost_bearer}}. რეგისტრაციის გარეშეც ხელშეკრულება ძალაშია მხარეებს შორის."
        },
        {
          "id": "12.7",
          "text": "ხელშეკრულების განუყოფელი ნაწილია: {{included_annexes_summary}}."
        },
        {
          "id": "12.8",
          "text": "ხელშეკრულება შედგენილია ქართულ ენაზე, თანაბარი იურიდიული ძალის მქონე 2 (ორ) ასლად, თითო ასლი — თითოეული მხარისათვის."
        }
      ]
    },
    {
      "id": "signatures",
      "type": "signatures"
    }
  ]
},
  en: {
  "meta": {
    "title": "Residential Apartment Lease Agreement",
    "language": "en",
    "jurisdiction": "Georgia",
    "annex1_title": "Annex No. 1 — Apartment Handover and Acceptance Act",
    "annex2_title": "Annex No. 2 — Inventory of Furniture and Appliances",
    "annex3_title": "Annex No. 3 — List of Permitted Occupants"
  },
  "sections": [
    {
      "id": "header",
      "type": "header"
    },
    {
      "id": "parties",
      "type": "parties"
    },
    {
      "id": "section_1",
      "type": "section",
      "title": "1. Subject Matter of Agreement & Property Description",
      "clauses": [
        {
          "id": "1.1",
          "text": "The Landlord hereby grants to the Tenant the temporary paid use and occupancy of the residential premises (the \"Apartment\"), located at: {{address}}, Cadastral Code: {{cadastral_code}}."
        },
        {
          "id": "1.2",
          "text": "The total area of the Apartment is {{area}} sq. meters, comprising {{rooms}} room(s), located on the {{floor}} floor."
        },
        {
          "id": "1.3",
          "text": "Along with the Apartment, the following additional spaces/amenities are provided for use: {{additional_space}}."
        },
        {
          "id": "1.4",
          "text": "The Apartment shall be used exclusively for residential purposes. Any other use, including commercial, business, or administrative activities, is strictly prohibited without the prior written consent of the Landlord."
        },
        {
          "id": "1.5",
          "text": "The Landlord confirms being the lawful owner or authorized lessor of the Apartment and that as of the date of execution, no legal encumbrances exist that would impede the Tenant's peaceful possession."
        },
        {
          "id": "1.6",
          "text": "Only the following persons are entitled to reside permanently in the Apartment: {{occupants_summary}}. Housing any other person on a permanent basis or for more than 7 (seven) consecutive calendar days is permitted only with the Landlord's prior written consent."
        }
      ]
    },
    {
      "id": "section_2",
      "type": "section",
      "title": "2. Rent Amount, Payment Terms & Security Deposit",
      "clauses": [
        {
          "id": "2.1",
          "text": "The monthly rent is set at {{currency}} {{rent_amount}} (in words: {{rent_amount_words}}){{nbg_clause}}. Rent shall be paid on or before the {{payment_day}} day of each billing month via non-cash wire transfer to the Landlord's designated bank account."
        },
        {
          "id": "2.2",
          "text": "Payment shall be transferred to: Bank — {{bank_name}}; Account / IBAN — {{iban}}; Beneficiary — {{beneficiary}}."
        },
        {
          "id": "2.3",
          "text": "The payment obligation is deemed satisfied upon crediting the funds to the Landlord's bank account. Any bank transfer fees shall be borne by the Tenant."
        },
        {
          "id": "2.4",
          "text": "Upon signing this Agreement, the Tenant shall pay: a) First month's advance rent — {{currency}} {{first_month_rent}} (in words: {{first_month_rent_words}}); b) Security deposit — {{currency}} {{deposit_amount}} (in words: {{deposit_amount_words}})."
        },
        {
          "id": "2.5",
          "text": "The security deposit serves as a guarantee for the Tenant's obligations. It does not constitute the last month's rent and cannot be applied toward rent without the Landlord's written consent. The deposit earns no interest."
        },
        {
          "id": "2.6",
          "text": "The deposit may be applied to cover: damages to the Apartment, furniture, or equipment beyond normal wear and tear; unpaid rent; outstanding utilities or building maintenance fees; and contractual penalties."
        },
        {
          "id": "2.7",
          "text": "Within 7 (seven) business days following the return of the Apartment and execution of the Handover Act, the Landlord shall refund the deposit or provide a written itemized accounting of any withheld deductions. Pending final utility bills, the Landlord may hold a reasonable sum for up to 30 (thirty) calendar days, refunding the remainder immediately."
        },
        {
          "id": "2.8",
          "text": "If deductible damages or liabilities exceed the deposit, the Tenant shall pay the difference within 5 (five) business days of receiving the itemized claim."
        },
        {
          "id": "2.9",
          "text": "In case of late payment of rent or other monetary dues, the Tenant shall pay a late penalty of 0.1% (zero point one percent) of the overdue sum per day of delay. The aggregate penalty shall not exceed 20% (twenty percent) of the debt. Penalties do not relieve the Tenant of primary obligations."
        }
      ]
    },
    {
      "id": "section_3",
      "type": "section",
      "title": "3. Utilities & Operational Costs",
      "clauses": [
        {
          "id": "3.1",
          "text": "The Tenant shall timely pay all utility and maintenance expenses associated with the use of the Apartment, including: {{utilities_list}}."
        },
        {
          "id": "3.2",
          "text": "Real estate property taxes, structural capital repair contributions, and homeowners association capital assessments shall be borne by the Landlord unless agreed otherwise in writing."
        },
        {
          "id": "3.3",
          "text": "Utility meter readings shall be recorded in the Handover Act at both handover and return of the premises."
        },
        {
          "id": "3.4",
          "text": "The Landlord is solely responsible for applicable income taxation arising from rental income under Georgian law."
        }
      ]
    },
    {
      "id": "section_4",
      "type": "section",
      "title": "4. Rights & Obligations of the Parties",
      "clauses": [
        {
          "id": "4.1",
          "text": "The Landlord shall: a) Hand over the Apartment in habitable and fit condition as documented in the Handover Act; b) Ensure the Tenant's quiet and undisturbed enjoyment; c) At Landlord's expense, perform structural repairs and remediate essential system breakdowns not caused by Tenant's fault; d) Enter the premises only upon at least 24 (twenty-four) hours advance notice at a reasonable time, except in urgent emergencies (fire, flooding, gas leak, burst pipes) where entry is immediate with notice given as soon as practicable."
        },
        {
          "id": "4.2",
          "text": "The Tenant shall: a) Use the Apartment exclusively as a residence; b) Comply with sanitation, safety, fire prevention regulations and building rules; c) Exercise due care with property and appliances, preventing damage beyond normal wear and tear; d) Timely pay rent and utility fees; e) Promptly notify Landlord of any breakdowns, accidents, or third-party claims; f) Maintain neighborhood peace and avoid disruptive noise during {{quiet_hours}}; g) Upon expiration or termination, return the Apartment clean and in good working order with all keys."
        },
        {
          "id": "4.3",
          "condition": "multiple_tenants",
          "text": "If the Tenant comprises more than one individual, they shall be jointly and severally liable (solidary liability) for all obligations arising under this Agreement. The Landlord may demand full performance from any one or all of them."
        },
        {
          "id": "4.4",
          "text": "The Tenant is fully liable for any damages caused by Tenant's fault or negligence, including water leakages, flooding, and damage to adjacent third-party properties."
        }
      ]
    },
    {
      "id": "section_5",
      "type": "section",
      "title": "5. Rules of Occupancy & Covenants",
      "clauses": [
        {
          "id": "5.1",
          "text": "Subleasing, assigning the Apartment or any part thereof to third parties, or listing on short-term rental platforms (Airbnb, Booking) is {{clause_5_3_text}} without the Landlord's prior written consent."
        },
        {
          "id": "5.2",
          "text": "Keeping pets is {{clause_5_1_text}} without the Landlord's prior written consent."
        },
        {
          "id": "5.3",
          "text": "Smoking tobacco, electronic cigarettes, or other substances is {{clause_5_2_text}} across the entire Apartment (including balconies and terraces)."
        },
        {
          "id": "5.4",
          "text": "The Tenant shall exercise due diligence regarding plumbing, heating, gas, and electrical systems. In case of absence from the Apartment for more than 3 (three) consecutive calendar days, the Tenant shall shut off the main water valve and the gas supply valve."
        },
        {
          "id": "5.5",
          "text": "Alterations, remodeling, painting, changing door locks, or modifying electrical/hydraulic systems are permitted only with prior written consent of the Landlord. Any authorized improvements become the property of the Landlord without compensation, unless agreed otherwise."
        },
        {
          "id": "5.6",
          "text": "The Landlord provides {{keys_apartment}} set(s) of apartment keys and {{keys_building}} set(s) of entrance / elevator keys / RFID chips. Duplicating keys is prohibited without Landlord's consent. If locks are changed with permission, a copy of the new key shall be immediately delivered to Landlord."
        }
      ]
    },
    {
      "id": "section_6",
      "type": "section",
      "title": "6. Handover & Return Protocol",
      "clauses": [
        {
          "id": "6.1",
          "text": "Actual delivery and return of the Apartment, furniture, appliances, keys, and initial utility meter readings shall be documented in the Handover and Acceptance Act, which constitutes an integral part of this Agreement."
        },
        {
          "id": "6.2",
          "text": "The Handover Act details the baseline condition of premises, existing defects, itemized inventory, key counts, and meter readings. Photographic or video records may be appended."
        },
        {
          "id": "6.3",
          "text": "The lease term commences upon mutual signing of the Handover Act unless stated otherwise in the Act."
        },
        {
          "id": "6.4",
          "text": "Normal wear and tear does not include: gouges, holes in walls/doors, damaged fixtures, burnt or cracked surfaces, stained furniture, unreplaced lost items, or uncleaned premises."
        }
      ]
    },
    {
      "id": "section_7",
      "type": "section",
      "title": "7. Term & Renewal",
      "clauses": [
        {
          "id": "7.1",
          "text": "This Agreement enters into force upon execution and shall remain in effect from {{start_date}} to {{end_date}}, spanning a term of {{duration_months}} (in words: {{duration_months_words}}) months."
        },
        {
          "id": "7.2",
          "text": "During this term, neither party may terminate the Agreement unilaterally without cause, except as expressly provided herein or under statutory law. Early termination is permissible by mutual written agreement."
        },
        {
          "id": "7.3",
          "text": "If neither party notifies the other of non-renewal at least 30 (thirty) calendar days before expiration, the Agreement automatically rolls over to a month-to-month basis on the same terms. In such case, either party may terminate with a 30 (thirty) calendar days prior written notice."
        }
      ]
    },
    {
      "id": "section_8",
      "type": "section",
      "title": "8. Termination & Default",
      "clauses": [
        {
          "id": "8.1",
          "text": "The Landlord may terminate this Agreement immediately with written notice if the Tenant: a) Fails to pay rent or essential charges for more than 10 (ten) calendar days; b) Uses the Apartment for non-residential purposes; c) Violates clause 5.1 (unauthorized sublease/Airbnb); d) Accommodates unauthorized persons in breach of clause 1.6; e) Conducts unlawful or illicit activities."
        },
        {
          "id": "8.2",
          "text": "The Landlord may terminate upon written warning and failure to cure within 5 (five) calendar days if the Tenant: a) Causes physical damage to the property or building; b) Repeatedly disturbs neighbors' peace; c) Breaches clause 5.2 (pets) or 5.3 (smoking)."
        },
        {
          "id": "8.3",
          "text": "The Tenant may terminate with written notice if: a) The Apartment becomes uninhabitable due to Landlord's fault or external force; b) Landlord materially obstructs use; c) Landlord fails within reasonable time to remediate severe defects preventing normal living."
        },
        {
          "id": "8.4",
          "text": "Upon termination under clauses 8.1 or 8.2, the Tenant shall vacate the Apartment within 5 (five) calendar days, pay rent for actual occupancy and all utilities, and return keys."
        },
        {
          "id": "8.5",
          "text": "If the Tenant abandons the Apartment prematurely without legal grounds or without giving required contractual notice, the Landlord may forfeit the entire security deposit as liquidated damages without prejudice to claiming actual excess damages."
        },
        {
          "id": "8.6",
          "text": "If the Tenant fails to vacate upon lease expiration or termination, Tenant shall pay a holdover penalty equal to double the daily rent (monthly rent / 30 * 2) for each day of unauthorized stay plus utility costs. This does not constitute an extension."
        },
        {
          "id": "8.7",
          "text": "Termination does not discharge parties from pre-existing accrued liabilities, unpaid rents, utility balances, or contractual penalties."
        }
      ]
    },
    {
      "id": "section_9",
      "type": "section",
      "title": "9. Notices & Communications",
      "clauses": [
        {
          "id": "9.1",
          "text": "All notices under this Agreement must be in writing, delivered against signed receipt or transmitted to the respective email addresses specified herein."
        },
        {
          "id": "9.2",
          "text": "Email notices are deemed delivered on the next business day following transmission, unless an automated non-delivery error is received. Hand-delivered notices are effective upon receipt."
        },
        {
          "id": "9.3",
          "text": "Each party shall notify the other of any change in contact details within 3 (three) business days. The defaulting party bears all associated risks of non-notification."
        }
      ]
    },
    {
      "id": "section_10",
      "type": "section",
      "title": "10. Force Majeure",
      "clauses": [
        {
          "id": "10.1",
          "text": "A party shall be excused from liability for non-performance or improper performance caused by Force Majeure — extraordinary and unavoidable events beyond reasonable control that could not have been foreseen or prevented."
        },
        {
          "id": "10.2",
          "text": "The affected party shall notify the other within 5 (five) calendar days and, upon request, provide official documentation."
        },
        {
          "id": "10.3",
          "text": "If Force Majeure persists for more than 60 (sixty) calendar days, either party may terminate upon written notice. Accounts for actual occupancy will be settled and the deposit refunded pursuant to clauses 2.6–2.8."
        }
      ]
    },
    {
      "id": "section_11",
      "type": "section",
      "title": "11. Governing Law & Dispute Resolution",
      "clauses": [
        {
          "id": "11.1",
          "text": "This Agreement shall be governed by and construed in accordance with the laws of Georgia."
        },
        {
          "id": "11.2",
          "text": "Disputes shall be resolved through good-faith negotiation. If unsettled, disputes shall be submitted to the courts of general jurisdiction of Georgia according to the location of the Apartment."
        }
      ]
    },
    {
      "id": "section_12",
      "type": "section",
      "title": "12. Final Provisions",
      "clauses": [
        {
          "id": "12.1",
          "text": "The parties confirm full legal capacity, have read and understood all terms, and enter into this Agreement freely and voluntarily."
        },
        {
          "id": "12.2",
          "text": "This Agreement constitutes the entire understanding between the parties regarding the subject matter and supersedes all prior oral or written agreements."
        },
        {
          "id": "12.3",
          "text": "Any amendment or modification is valid only if made in writing and signed by both parties."
        },
        {
          "id": "12.4",
          "text": "If any provision is held invalid or unenforceable, the validity of the remaining provisions shall not be impaired."
        },
        {
          "id": "12.5",
          "text": "In the event of sale or transfer of ownership of the Apartment by the Landlord, this Agreement remains in full effect with respect to the new owner pursuant to Georgian law."
        },
        {
          "id": "12.6",
          "text": "If the term exceeds one year, the Parties may register it with the Public Registry. Registration costs are borne by {{clause_12_6_cost_bearer}}. The Agreement is valid between the Parties even without registration."
        },
        {
          "id": "12.7",
          "text": "Integral annexes to this Agreement comprise: {{included_annexes_summary}}."
        },
        {
          "id": "12.8",
          "text": "This Agreement is executed in 2 (two) counterparts in the English language, each having equal legal force, one copy for each party."
        }
      ]
    },
    {
      "id": "signatures",
      "type": "signatures"
    }
  ]
},
  ru: {
  "meta": {
    "title": "Договор аренды жилой квартиры",
    "language": "ru",
    "jurisdiction": "Грузия",
    "annex1_title": "Приложение № 1 — Акт приёма-передачи квартиры",
    "annex2_title": "Приложение № 2 — Перечень мебели и техники",
    "annex3_title": "Приложение № 3 — Перечень проживающих лиц"
  },
  "sections": [
    {
      "id": "header",
      "type": "header"
    },
    {
      "id": "parties",
      "type": "parties"
    },
    {
      "id": "section_1",
      "type": "section",
      "title": "1. Предмет договора и описание имущества",
      "clauses": [
        {
          "id": "1.1",
          "text": "Арендодатель передает Арендатору во временное возмездное пользование жилое помещение (квартиру), расположенную по адресу: {{address}}, кадастровый код: {{cadastral_code}} (далее — «Квартира»)."
        },
        {
          "id": "1.2",
          "text": "Общая площадь Квартиры составляет {{area}} кв. м, она состоит из {{rooms}} комнат(ы) и находится на {{floor}} этаже."
        },
        {
          "id": "1.3",
          "text": "Вместе с Квартирой в пользование передается: {{additional_space}}."
        },
        {
          "id": "1.4",
          "text": "Квартира используется исключительно для проживания. Использование в иных целях, в том числе для предпринимательской или административной деятельности, запрещено без предварительного письменного согласия Арендодателя."
        },
        {
          "id": "1.5",
          "text": "Арендодатель подтверждает, что является собственником или законным распорядителем Квартиры и на момент заключения договора отсутствуют юридические препятствия для пользования ею."
        },
        {
          "id": "1.6",
          "text": "Право постоянного проживания в Квартире имеют только следующие лица: {{occupants_summary}}. Проживание иных лиц на постоянной основе или на срок свыше 7 (семи) календарных дней подряд допускается только с предварительного письменного согласия Арендодателя."
        }
      ]
    },
    {
      "id": "section_2",
      "type": "section",
      "title": "2. Размер арендной платы, порядок расчетов и депозит",
      "clauses": [
        {
          "id": "2.1",
          "text": "Ежемесячная арендная плата составляет {{rent_amount}} {{currency}} (прописью: {{rent_amount_words}}){{nbg_clause}}. Оплата производится до {{payment_day}} числа каждого расчетного месяца безналичным перечислением на банковский счет Арендодателя."
        },
        {
          "id": "2.2",
          "text": "Реквизиты для оплаты: Банк — {{bank_name}}; Номер счета / IBAN — {{iban}}; Получатель — {{beneficiary}}."
        },
        {
          "id": "2.3",
          "text": "Обязательство по оплате считается исполненным с момента поступления средств на счет Арендодателя. Банковская комиссия за перевод возлагается на Арендатора."
        },
        {
          "id": "2.4",
          "text": "При подписании договора Арендатор оплачивает: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}} (прописью: {{first_month_rent_words}}); б) гарантийный депозит — {{deposit_amount}} {{currency}} (прописью: {{deposit_amount_words}})."
        },
        {
          "id": "2.5",
          "text": "Гарантийный депозит обеспечивает исполнение обязательств Арендатора. Он не является оплатой за последний месяц аренды и может быть зачтен в счет аренды только по письменному согласию Арендодателя. Проценты на депозит не начисляются."
        },
        {
          "id": "2.6",
          "text": "Из депозита могут быть удержаны: ущерб, причиненный Квартире, мебели или технике сверх естественного износа; неоплаченная арендная плата; задолженность по коммунальным платежам; начисленная неустойка."
        },
        {
          "id": "2.7",
          "text": "В течение 7 (семи) рабочих дней после возврата Квартиры и подписания Акта приёма-передачи Арендодатель возвращает депозит либо предоставляет письменный обоснованный расчет удержаний. В ожидании итоговых коммунальных счетов Арендодатель вправе временно удержать разумную сумму сроком не более 30 дней; остаток возвращается незамедлительно."
        },
        {
          "id": "2.8",
          "text": "Если сумма удержаний превышает размер депозита, Арендатор обязан возместить разницу в течение 5 (пяти) рабочих дней со дня предъявления расчета."
        },
        {
          "id": "2.9",
          "text": "В случае просрочки оплаты аренды или иных платежей Арендатор выплачивает неустойку (пеню) в размере 0,1% (ноль целых одна десятая процента) от суммы задолженности за каждый день просрочки. Общий размер неустойки не может превышать 20% от суммы долга."
        }
      ]
    },
    {
      "id": "section_3",
      "type": "section",
      "title": "3. Коммунальные и эксплуатационные расходы",
      "clauses": [
        {
          "id": "3.1",
          "text": "Арендатор за свой счет своевременно оплачивает коммунальные и текущие эксплуатационные расходы: {{utilities_list}}."
        },
        {
          "id": "3.2",
          "text": "Налог на имущество, взносы на капитальный ремонт и расходы товарищества собственников, не являющиеся текущими коммунальными услугами, возлагаются на Арендодателя."
        },
        {
          "id": "3.3",
          "text": "Показания счетчиков фиксируются в Акте приёма-передачи при передаче и возврате Квартиры."
        },
        {
          "id": "3.4",
          "text": "Арендодатель самостоятельно несет ответственность за налогообложение доходов от аренды."
        }
      ]
    },
    {
      "id": "section_4",
      "type": "section",
      "title": "4. Права и обязанности сторон",
      "clauses": [
        {
          "id": "4.1",
          "text": "Арендодатель обязан: а) передать Квартиру в состоянии, пригодном для проживания; б) обеспечить спокойное пользование имуществом; в) за свой счет устранять существенные аварии и неисправности систем, возникшие не по вине Арендатора; г) посещать Квартиру только с предварительным уведомлением минимум за 24 часа в разумное время, кроме экстренных аварийных ситуаций."
        },
        {
          "id": "4.2",
          "text": "Арендатор обязан: а) использовать Квартиру только для проживания; б) соблюдать санитарные, пожарные нормы и правила дома; в) бережно относиться к имуществу и технике; г) вовремя вносить аренду и коммунальные платежи; д) незамедлительно сообщать об авариях; е) соблюдать тишину с {{quiet_hours}}; ж) по окончании срока вернуть Квартиру в чистом и исправном состоянии со всеми ключами."
        },
        {
          "id": "4.3",
          "condition": "multiple_tenants",
          "text": "Если на стороне Арендатора выступают несколько лиц, они несут солидарную ответственность перед Арендодателем по всем обязательствам договора. Арендодатель вправе требовать полного исполнения от любого из них."
        },
        {
          "id": "4.4",
          "text": "Арендатор несет полную ответственность за ущерб, причиненный по его вине, включая затопления и ущерб третьим лицам."
        }
      ]
    },
    {
      "id": "section_5",
      "type": "section",
      "title": "5. Правила пользования квартирой",
      "clauses": [
        {
          "id": "5.1",
          "text": "Субаренда, безвозмездная передача третьим лицам или размещение на платформах краткосрочной аренды (Airbnb, Booking) {{clause_5_3_text}} без предварительного письменного согласия Арендодателя."
        },
        {
          "id": "5.2",
          "text": "Содержание домашних животных {{clause_5_1_text}} без предварительного письменного согласия Арендодателя."
        },
        {
          "id": "5.3",
          "text": "Курение табака, электронных сигарет и иных курительных смесей {{clause_5_2_text}} на всей площади Квартиры (включая балкон и террасу)."
        },
        {
          "id": "5.4",
          "text": "Арендатор обязан проявлять должную заботу о водопроводе, отоплении, газе и электросетях. При отсутствии более 3 (трех) календарных дней необходимо перекрывать центральный кран подачи воды и газ."
        },
        {
          "id": "5.5",
          "text": "Перепланировка, покраска стен, замена замков или вмешательство в инженерные сети разрешены только с предварительного письменного согласия Арендодателя."
        },
        {
          "id": "5.6",
          "text": "Арендодатель передает Арендатору {{keys_apartment}} шт. ключей от квартиры и {{keys_building}} шт. ключей/чипов от подъезда/лифта. Изготовление дубликатов без согласия запрещено."
        }
      ]
    },
    {
      "id": "section_6",
      "type": "section",
      "title": "6. Приём-передача имущества",
      "clauses": [
        {
          "id": "6.1",
          "text": "Фактическая передача и возврат Квартиры, мебели, техники, ключей и показаний счетчиков оформляются Актом приёма-передачи, являющимся неотъемлемой частью договора."
        },
        {
          "id": "6.2",
          "text": "В Акте фиксируются исходное состояние, имеющиеся дефекты, опись имущества, количество ключей и счетчики. Могут быть приложены фото/видеоматериалы."
        },
        {
          "id": "6.3",
          "text": "Срок аренды начинается с момента подписания Акта приёма-передачи."
        },
        {
          "id": "6.4",
          "text": "Естественным износом не признаются повреждения стен, пола, сломанная техника, прожоги, несмываемые пятна, утраченные предметы и неубранное помещение."
        }
      ]
    },
    {
      "id": "section_7",
      "type": "section",
      "title": "7. Срок действия договора",
      "clauses": [
        {
          "id": "7.1",
          "text": "Договор вступает в силу с момента подписания и действует с {{start_date}} по {{end_date}}, сроком на {{duration_months}} (прописью: {{duration_months_words}}) месяцев."
        },
        {
          "id": "7.2",
          "text": "В течение срока действия стороны не вправе в одностороннем порядке без оснований расторгать договор, кроме случаев, предусмотренных законом или данным договором."
        },
        {
          "id": "7.3",
          "text": "Если ни одна из сторон не уведомит о непродлении не менее чем за 30 (тридцать) дней до окончания срока, договор автоматически продлевается на неопределенный срок помесячно на тех же условиях. В этом случае расторжение допускается с письменным уведомлением за 30 (тридцать) дней."
        }
      ]
    },
    {
      "id": "section_8",
      "type": "section",
      "title": "8. Расторжение договора и санкции",
      "clauses": [
        {
          "id": "8.1",
          "text": "Арендодатель вправе расторгнуть договор немедленно с письменным уведомлением, если Арендатор: а) задерживает оплату аренды более чем на 10 календарных дней; б) использует Квартиру не по назначению; в) нарушает п. 5.1 (субаренда); г) вселяет посторонних лиц в нарушение п. 1.6; д) ведет незаконную деятельность."
        },
        {
          "id": "8.2",
          "text": "Арендодатель вправе расторгнуть договор после предупреждения и 5 дней на исправление, если Арендатор: а) причиняет ущерб имуществу; б) регулярно нарушает покой соседей; в) нарушает правила о животных или курении."
        },
        {
          "id": "8.3",
          "text": "Арендатор вправе расторгнуть договор, если: а) Квартира стала непригодной для проживания не по его вине; б) Арендодатель существенно препятствует пользованию; в) Арендодатель не устраняет критические аварии."
        },
        {
          "id": "8.4",
          "text": "При расторжении по п. 8.1 или 8.2 Арендатор обязан освободить помещение в течение 5 дней, погасить все долги и вернуть ключи."
        },
        {
          "id": "8.5",
          "text": "При досрочном самовольном выезде Арендатора без установленных оснований и без соблюдения сроков уведомления Арендодатель вправе удержать депозит в качестве штрафа."
        },
        {
          "id": "8.6",
          "text": "При не освобождении Квартиры в срок Арендатор выплачивает двойную суточную арендную плату за каждый день просрочки плюс коммунальные расходы."
        },
        {
          "id": "8.7",
          "text": "Расторжение договора не освобождает от обязательств по погашению накопившихся долгов и пени."
        }
      ]
    },
    {
      "id": "section_9",
      "type": "section",
      "title": "9. Уведомления и связь",
      "clauses": [
        {
          "id": "9.1",
          "text": "Уведомления направляются в письменной форме под расписку либо по электронной почте, указанной в реквизитах."
        },
        {
          "id": "9.2",
          "text": "Электронное письмо считается доставленным на следующий рабочий день после отправки."
        },
        {
          "id": "9.3",
          "text": "Об изменении контактов стороны уведомляют друг друга в течение 3 рабочих дней."
        }
      ]
    },
    {
      "id": "section_10",
      "type": "section",
      "title": "10. Форс-мажор",
      "clauses": [
        {
          "id": "10.1",
          "text": "Стороны освобождаются от ответственности за неисполнение обязательств при наступлении обстоятельств непреодолимой силы."
        },
        {
          "id": "10.2",
          "text": "О форс-мажоре сторона уведомляет в течение 5 календарных дней с предоставлением подтверждающих документов."
        },
        {
          "id": "10.3",
          "text": "При длительности форс-мажора свыше 60 дней любая сторона вправе расторгнуть договор с возвратом депозита по п. 2.6–2.8."
        }
      ]
    },
    {
      "id": "section_11",
      "type": "section",
      "title": "11. Применимое право и разрешение споров",
      "clauses": [
        {
          "id": "11.1",
          "text": "Договор регулируется законодательством Грузии."
        },
        {
          "id": "11.2",
          "text": "Споры разрешаются путем переговоров, а при недостижении согласия — общими судами Грузии по месту нахождения Квартиры."
        }
      ]
    },
    {
      "id": "section_12",
      "type": "section",
      "title": "12. Заключительные положения",
      "clauses": [
        {
          "id": "12.1",
          "text": "Стороны подтверждают свою дееспособность и добровольность заключения договора."
        },
        {
          "id": "12.2",
          "text": "Договор составляет полное соглашение сторон и отменяет все предыдущие договоренности."
        },
        {
          "id": "12.3",
          "text": "Любые изменения и дополнения действительны только в письменной форме за подписью обеих сторон."
        },
        {
          "id": "12.4",
          "text": "Недействительность отдельного пункта не влечет недействительности договора в целом."
        },
        {
          "id": "12.5",
          "text": "При смене собственника Квартиры договор сохраняет силу для нового владельца в соответствии с законом."
        },
        {
          "id": "12.6",
          "text": "Если срок аренды превышает один год, Стороны вправе зарегистрировать договор в Публичном реестре. Расходы на регистрацию несет {{clause_12_6_cost_bearer}}. Договор действителен между сторонами и без регистрации."
        },
        {
          "id": "12.7",
          "text": "Неотъемлемой частью договора являются: {{included_annexes_summary}}."
        },
        {
          "id": "12.8",
          "text": "Договор составлен на русском языке в 2 (двух) экземплярах, имеющих равную юридическую силу, по одному для каждой из сторон."
        }
      ]
    },
    {
      "id": "signatures",
      "type": "signatures"
    }
  ]
}
};


  // --- I18N & SMART TRANSLATION ---
/**
 * Multi-language Legal Contract Generator - I18N Engine
 * Supports Georgian (ka), English (en), Russian (ru) + Currencies (GEL, USD, EUR)
 */

const UI_TRANSLATIONS = {
  ka: {
    // Header & Meta
    "app.title": "LegalTech",
    "app.subtitle": "საცხოვრებელი ბინის ქირავნობის ხელშეკრულება და დანართები",
    "nav.form_tab": "ფორმა",
    "nav.preview_tab": "დოკუმენტი",
    "nav.language": "ინტერფეისის ენა",
    "nav.preview_lang": "დოკუმენტის ენა",
    "nav.help": "დახმარება",
    "nav.clear_data": "გასუფთავება",
    "nav.load_sample": "სანიმუშო მონაცემები",
    "nav.export_backup": "JSON ექსპორტი",
    "nav.import_backup": "JSON იმპორტი",
    "nav.share_link": "ბმულის გაზიარება",
    "nav.export_word": "Word (DOCX)",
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
    "field.add_tenant": "+ დამატებითი დამქირავებელი (სოლიდარული)",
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
    "field.end_date": "დასრულების თარიღი",
    "field.duration_months": "ვადის ხანგრძლივობა (თვე)",
    "field.duration_months_words": "ხანგრძლივობა სიტყვიერად",
    "field.auto_renewal": "ავტომატური გახანგრძლივება (თვე-თვეზე)",
    "field.registration_cost_bearer": "რეესტრის ხარჯის გადამხდელი",
    "field.bearer_landlord": "გამქირავებელი",
    "field.bearer_tenant": "დამქირავებელი",
    "field.bearer_both": "მხარეები თანაბრად (50/50)",

    "field.occupant_name": "სახელი, გვარი",
    "field.occupant_id": "პირადი ნომერი",
    "field.occupant_rel": "ნათესაური / სხვა კავშირი",
    "field.add_occupant": "+ მცხოვრები პირის დამატება",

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
    "annex1.add_defect": "+ დაზიანების ჩანაწერის დამატება",
    "annex1.photos_title": "📷 ფოტომასალის მიბმა აქტზე",
    "annex1.upload_photo": "+ ფოტოს ატვირთვა",

    // Annex 2
    "annex2.inventory_title": "ავეჯის, ტექნიკისა და ინვენტარის ცხრილი",
    "annex2.col_item": "ნივთი",
    "annex2.col_qty": "რაოდ.",
    "annex2.col_serial": "სერია/მოდელი",
    "annex2.col_condition": "მდგომარეობა",
    "annex2.col_note": "შენიშვნა",
    "annex2.cond_good": "ახალი / უნაკლო",
    "annex2.cond_normal": "კარგი / გამართული",
    "annex2.cond_used": "ნახმარი (ცვეთით)",
    "annex2.add_item": "+ ნივთის დამატება",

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
    "btn.export_pdf": "PDF ექსპორტი",
    "btn.print": "ბეჭდვა",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "⛶ მორგება",
    "preview.missing_field": "ცარიელი ველი: ",
    "preview.click_to_fill": "დააკლიკეთ შესავსებად",

    // Alerts
    "msg.saved_ok": "მონაცემები შენახულია!",
    "msg.cleared_ok": "ყველა ველი გასუფთავდა!",
    "msg.confirm_clear": "ნამდვილად გსურთ ყველა შეყვანილი მონაცემის წაშლა?",
    "msg.backup_exported": "სარეზერვო JSON ფაილი ჩამოიტვირთა!",
    "msg.backup_imported": "მონაცემები წარმატებით აღდგა!",
    "msg.link_copied": "დაშიფრული ბმული დაკოპირდა ბუფერში!",
    "msg.preset_applied": "შაბლონი წარმატებით გააქტიურდა!",
    "msg.sample_loaded": "სანიმუშო მონაცემები წარმატებით ჩაიტვირთა!",
    "msg.draft_saved": "დრაფტი შენახულია!",
    "msg.long_term_warning": "ყურადღება: ხელშეკრულების ვადა 1 წელზე მეტია. რეკომენდებულია საჯარო რეესტრში რეგისტრაცია.",
    "msg.solidary_notice": "მრავალრიცხოვანი დამქირავებლის გამო ჩართულია სოლიდარული პასუხისმგებლობის მუხლი (4.3).",
    "privacy.banner": "100% ლოკალური & კონფიდენციალური (localStorage)",

    // About & FAQ
    "nav.about_faq": "პროექტის შესახებ & FAQ",
    "footer.desc": "საქართველოს სამოქალაქო კოდექსთან (მუხლები 531–575) სრულად შესაბამისი საცხოვრებელი ბინის ქირავნობის ხელშეკრულებების გენერატორი და იურიდიული ხელსაწყო.",
    "about.modal_title": "LegalTech — პროექტის შესახებ და FAQ",
    "about.tab_about": "📖 პროექტის შესახებ",
    "about.tab_faq": "❓ ხშირად დასმული კითხვები",
    "about.hero_title": "საცხოვრებელი ბინის ქირავნობის იურიდიული ხელსაწყო",
    "about.hero_subtitle": "LegalTech არის დამოუკიდებელი, პროფესიონალური იურიდიული პლატფორმა, რომელიც უზრუნველყოფს საქართველოს სამოქალაქო კოდექსთან (მუხლები 531–575) სრულად შესაბამისი 12-მუხლიანი ქირავნობის ხელშეკრულებების, 3 ინტეგრირებული დანართის, სენსორული ხელმოწერებისა და მრავალდრაფტიანი მართვის მომენტალურ გენერაციას.",
    "about.badge_offline": "🔒 100% ლოკალური & Offline",
    "about.badge_law": "⚖️ საქართველოს სამოქალაქო კოდექსი",
    "about.badge_bilingual": "🌐 ორენოვანი (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / ბეჭდვა",

    "about.features_title": "პროდუქტის ძირითადი შესაძლებლობები",
    "about.feat1_title": "იურიდიული სიზუსტე & დაცულობა",
    "about.feat1_desc": "12-მუხლიანი სრულფასოვანი ხელშეკრულება, შემუშავებული ქართული სამართლებრივი პრაქტიკისა და სამოქალაქო კოდექსის (531–575 მუხლები) საფუძველზე.",
    "about.feat2_title": "ორენოვანი (Bilingual) დოკუმენტები",
    "about.feat2_desc": "ქართულ-ინგლისური და ქართულ-რუსული პარალელური სვეტები უცხოელ დამქირავებლებთან ურთიერთობისთვის (ქართული ტექსტის იურიდიული უპირატესობით).",
    "about.feat3_title": "3 ინტეგრირებული დანართი & ფოტოფიქსაცია",
    "about.feat3_desc": "დანართი №1 (მიღება-ჩაბარება & მრიცხველები), დანართი №2 (ავეჯისა და ტექნიკის ნუსხა) და დანართი №3 (მცხოვრებ პირთა ნუსხა) ფოტოფიქსაციით.",
    "about.feat4_title": "სრული პრივატულობა (Client-Side)",
    "about.feat4_desc": "არცერთი პერსონალური მონაცემი, პირადი ნომერი თუ ხელმოწერა არ იგზავნება სერვერზე. ყველაფერი მუშავდება მხოლოდ თქვენს ბრაუზერში.",

    "about.principle_title": "როგორ მუშაობს LegalTech? (მუშაობის პრინციპი)",
    "about.step1_title": "1. მონაცემთა შეყვანა & პრესეტები",
    "about.step1_desc": "შევსება ხდება ეტაპობრივი ჭკვიანი ფორმით ან 1 კლიკით მზა პრესეტების (ვაკე/პრემიუმი, სტანდარტული, სტუდენტური) გამოყენებით.",
    "about.step2_title": "2. Live Real-Time Preview",
    "about.step2_desc": "თითოეული სიმბოლო და არჩევანი რეალურ დროში აისახება A4 სტანდარტის ოფიციალურ დოკუმენტზე მარჯვენა პანელში.",
    "about.step3_title": "3. ენისა და ვალუტის მორგება",
    "about.step3_desc": "აირჩიეთ სასურველი ენა (ქართული, ინგლისური, რუსული ან ორენოვანი) და ვალუტა (GEL, USD, EUR სებ-ის კურსის ოფიციალური დათქმით).",
    "about.step4_title": "4. 3 დანართი & ფოტოფიქსაცია",
    "about.step4_desc": "საჭიროების მიხედვით ჩართეთ დანართი №1 (მიღება-ჩაბარება), დანართი №2 (ინვენტარის ნუსხა) და დანართი №3 (მცხოვრებ პირთა სია).",
    "about.step5_title": "5. ხელმოწერა, დრაფტები & ექსპორტი",
    "about.step5_desc": "დააფიქსირეთ ელექტრონული ხელმოწერა სენსორით ან მაუსით, შეინახეთ მრავალი დრაფტი, დაბეჭდეთ, ჩამოტვირთეთ PDF ან Word (.docx) და გააზიარეთ დაშიფრული ბმულით.",

    "about.privacy_title": "კონფიდენციალურობის გარანტია",
    "about.privacy_text": "LegalTech შექმნილია პრინციპით „Privacy-First“. აპლიკაცია არის სრულად Offline-First (PWA). მონაცემები ინახება მხოლოდ თქვენს მოწყობილობაზე (Local Storage) და არ გადაეცემა მესამე პირებს.",

    "faq.search_placeholder": "მოძებნეთ კითხვა ან საკვანძო სიტყვა...",
    "faq.all_filter": "ყველა კითხვა",
    "faq.legal_filter": "იურიდიული ძალა",
    "faq.finance_filter": "ფინანსები & ვალუტა",
    "faq.security_filter": "უსაფრთხოება & ექსპორტი",

    "faq.q1_title": "აქვს თუ არა ამ ხელშეკრულებას იურიდიული ძალა?",
    "faq.q1_ans": "დიახ. ხელშეკრულება შედგენილია საქართველოს სამოქალაქო კოდექსის (მუხლები 531–575) და მოქმედი სასამართლო პრაქტიკის სრული დაცვით. მხარეთა მიერ ხელმოწერილი (მატერიალურად ან სენსორული ელექტრონული ხელმოწერით) ხელშეკრულება და მისი დანართები წარმოადგენს სრულფასოვან, იურიდიულად სავალდებულო დოკუმენტს სასამართლოსა და მესამე პირების წინაშე.",

    "faq.q2_title": "საჭიროა თუ არა ნოტარიუსი ან საჯარო რეესტრში რეგისტრაცია?",
    "faq.q2_ans": "საქართველოს კანონმდებლობით, საცხოვრებელი ბინის ქირავნობის ხელშეკრულებისთვის ნოტარიული დამოწმება სავალდებულო არ არის — მარტივი წერილობითი ხელმოწერილი ფორმა სრულიად საკმარისია. თუმცა, თუ ქირავნობის ვადა აღემატება 1 (ერთ) წელს, მიზანშეწონილია და კანონით ნებადართულია მისი რეგისტრაცია საჯარო რეესტრში მესამე პირთა წინაშე უფლების დასაცავად (დოკუმენტის მე-12 მუხლში გათვალისწინებულია რეესტრის ხარჯის განაწილების პუნქტი).",

    "faq.q3_title": "როგორ მუშაობს ხელშეკრულება უცხოელ მოქალაქეებთან და რა ენობრივი ვარიანტებია ხელმისაწვდომი?",
    "faq.q3_ans": "სისტემა სრულად ერგება უცხოეთის მოქალაქეებს — პირადი ნომრის ველში შეგიძლიათ შეიყვანოთ ნებისმიერი საერთაშორისო პასპორტის ან ბინადრობის მოწმობის ნომერი (ასოებით, ციფრებით, დეფისით). დოკუმენტის ენის ველში ხელმისაწვდომია 5 ვარიანტი: 1) ქართული, 2) ინგლისური, 3) რუსული, 4) ქართულ-ინგლისური (ორენოვანი პარალელური სვეტებით) და 5) ქართულ-რუსული (ორენოვანი). ორენოვან ვერსიაში დაცულია ქართული ტექსტის იურიდიული უპირატესობა.",

    "faq.q4_title": "როგორ რეგულირდება უცხოურ ვალუტაში (USD/EUR) ქირის გადახდა?",
    "faq.q4_ans": "საქართველოს სავალუტო რეგულაციებით ქვეყნის შიგნით ანგარიშსწორება ხდება ეროვნულ ვალუტაში (ლარში). ხელშეკრულების 2.1 მუხლში ავტომატურად ერთვება ოფიციალური დათქმა: USD ან EUR არჩევისას ანგარიშსწორება წარმოებს გადახდის დღეს საქართველოს ეროვნული ბანკის (სებ) ოფიციალური გაცვლითი კურსით ლარში, რაც სრულად შეესაბამება კანონმდებლობას.",

    "faq.q5_title": "რა დანიშნულება აქვს 3 ინტეგრირებულ დანართს (მიღება-ჩაბარება, ინვენტარი, მცხოვრებლები)?",
    "faq.q5_ans": "დანართები წარმოადგენს ხელშეკრულების განუყოფელ ნაწილს: დანართი №1 (მიღება-ჩაბარების აქტი) აფიქსირებს მრიცხველების ჩვენებებს (დენი, გაზი, წყალი), გასაღებების რაოდენობას, დეფექტებსა და ფოტოებს; დანართი №2 (ავეჯისა და ტექნიკის ნუსხა) დეტალურად აღწერს გადაცემულ ნივთებს, მოდელებსა და მდგომარეობას; დანართი №3 (მცხოვრებ პირთა ნუსხა) კი განსაზღვრავს ბინაში ცხოვრების უფლების მქონე პირებს და კრძალავს უცხო პირთა უნებართვო განთავსებას.",

    "faq.q6_title": "რას ნიშნავს სოლიდარული პასუხისმგებლობა რამდენიმე დამქირავებლისას?",
    "faq.q6_ans": "თუ ბინას ერთდროულად რამდენიმე პირი (მაგ. მეგობრები, თანამცხოვრებლები) ქირაობს, ფორმაში შეგიძლიათ დაამატოთ რამდენიმე დამქირავებელი. სისტემა ავტომატურად ააქტიურებს სოლიდარული პასუხისმგებლობის მუხლს (4.3) — გამქირავებელს უფლება აქვს ქირისა და ზიანის სრული ანაზღაურება მოსთხოვოს ნებისმიერ მათგანს ცალ-ცალკე ან ყველას ერთად.",

    "faq.q7_title": "რით განსხვავდება „ბოლო თვის ქირა“ „საგარანტიო დეპოზიტისგან“ და რა მოდელებია მხარდაჭერილი?",
    "faq.q7_ans": "გენერატორი მხარს უჭერს 4 ფინანსურ მოდელს: 1) პირველი და ბოლო თვე; 2) საგარანტიო დეპოზიტი; 3) პირველი + ბოლო + დეპოზიტი; 4) მხოლოდ პირველი თვე. საგარანტიო დეპოზიტი არ არის ბოლო თვის ქირა — იგი უზრუნველყოფს ქონების დაცვას და კომუნალურების დაფარვას. ხელშეკრულების თანახმად, ბინის დაბრუნებიდან 7 სამუშაო დღეში გამქირავებელი უბრუნებს დეპოზიტს დამქირავებელს ან წარუდგენს ხარჯების წერილობით გაანგარიშებას. გადახდის ვადაგადაცილებისთვის დაწესებულია პირგასამტეხლო (0.1% დღეში, მაქსიმუმ 20%).",

    "faq.q8_title": "როგორ მუშაობს ელექტრონული ხელმოწერა სენსორულ ეკრანზე?",
    "faq.q8_ans": "აპლიკაციაში ჩაშენებულია ელექტრონული ხელმოწერის მოდული (Signature Pad). გამქირავებელსა და დამქირავებელ(ებ)ს შეუძლიათ ხელი მოაწერონ უშუალოდ მობილურის/ტაბლეტის სენსორულ ეკრანზე ან კომპიუტერის მაუსით. ხელმოწერა მომენტალურად და სუფთად თავსდება როგორც ხელშეკრულების ბოლოს, ასევე სამივე დანართის ხელმოწერის ველებში.",

    "faq.q9_title": "როგორ მუშაობს დრაფტების (მრავალი ხელშეკრულების) და მზა პრესეტების სისტემა?",
    "faq.q9_ans": "ზედა პანელიდან შეგიძლიათ შექმნათ შეუზღუდავი რაოდენობის დრაფტი (მაგ. სხვადასხვა გასაქირავებელი ბინისთვის), შეინახოთ, შეცვალოთ სახელი ან გააკეთოთ ასლი (დუბლირება). ასევე ხელმისაწვდომია მზა პრესეტები (ვაკე/პრემიუმი, სტანდარტული ოჯახი, სტუდენტური ბიუჯეტი, მოქნილი ვადა), რაც 1 კლიკით ავსებს ყველა იურიდიულ და ფინანსურ ველს.",

    "faq.q10_title": "სად ინახება ჩემი მონაცემები და როგორ ხდება ექსპორტი (PDF, Word, Share Link)?",
    "faq.q10_ans": "LegalTech მუშაობს 100% ლოკალურად (Client-Side) და ოფლაინში (PWA). თქვენი პერსონალური მონაცემები, პირადი ნომრები და ხელმოწერები არასდროს იგზავნება გარე სერვერზე. ხელშეკრულება და დანართები შეგიძლიათ ჩამოტვირთოთ სუფთა A4 PDF ფაილად, დაბეჭდოთ, დააექსპორტოთ რედაქტირებად Word-ში (.docx), გააკეთოთ სარეზერვო JSON ასლი ან შექმნათ უსაფრთხო Share Link მეორე მხარესთან მომენტალურად გასაგზავნად.",

    "faq.q11_title": "როგორ მუშაობს დანართ №1-ზე (მიღება-ჩაბარების აქტი) ფოტოების მიბმა და სად ინახება ისინი?",
    "faq.q11_ans": "მიღება-ჩაბარების აქტზე შეგიძლიათ ატვირთოთ 8-მდე ფოტო (მრიცხველების ჩვენებები, ბინის საწყისი მდგომარეობა, დეფექტები). სისტემა კლიენტის მხარეს (Client-Side) ავტომატურად ახდენს ფოტოების ოპტიმიზაციას და შეკუმშვას (~30-40KB-მდე), რაც უზრუნველყოფს სწრაფ შენახვას ბრაუზერის ლოკალურ მეხსიერებაში და სუფთა ექსპორტს PDF-სა და ბეჭდვისას, ინტერნეტისა და გარე სერვერების გარეშე.",

    "faq.q12_title": "როგორ არის დაცული დამქირავებელი და მესაკუთრე საბანკო რეკვიზიტების ცვლილებისას?",
    "faq.q12_ans": "ხელშეკრულების 2.3 პუნქტის თანახმად, გამქირავებელი ვალდებულია საბანკო რეკვიზიტების ნებისმიერი ცვლილების შესახებ მინიმუმ 10 კალენდარული დღით ადრე წერილობით აცნობოს დამქირავებელს. წინააღმდეგ შემთხვევაში, ძველ ანგარიშზე თანხის გადარიცხვა ჩაითვლება ვალდებულების ჯეროვნად შესრულებად, რაც დამქირავებელს იცავს გაუგებრობებისა და ჯარიმებისგან.",

    "faq.q13_title": "როგორ გავასუფთაოთ ფორმა ან დავაბრუნოთ საწყისი სანიმუშო მონაცემები?",
    "faq.q13_ans": "ყველა შეყვანილი ველის სრულად დასაცარიელებლად დააჭირეთ ღილაკს „მონაცემების გასუფთავება“ (წითელი ურნის ხატულა ზედა პანელზე ან მობილურის მენიუში). ხოლო თუ გსურთ საწყისი სრული სანიმუშო მონაცემების დაბრუნება/ჩატვირთვა, შეგიძლიათ დააჭიროთ სწრაფი შაბლონების ზოლში „🏙️ 1-წლიანი“ (ან ნებისმიერ სხვა მზა პრესეტს), ან მობილურის მენიუში (Drawer) აირჩიოთ „📋 სანიმუშო მონაცემები“. სისტემა მომენტალურად შეავსებს ყველა ველს, ინვენტარსა და დანართებს მზა სანიმუშო ხელშეკრულებით.",

    "faq.q14_title": "რა პირობებით არის შესაძლებელი ხელშეკრულების ვადაზე ადრე შეწყვეტა?",
    "faq.q14_ans": "სტანდარტულად, ხელშეკრულება ითვალისწინებს ვადაზე ადრე შეწყვეტის უფლებას, თუ ერთ-ერთი მხარე მეორეს წერილობით (მათ შორის ელექტრონულად) გააფრთხილებს მინიმუმ 30 კალენდარული დღით ადრე. თუ დამქირავებელი დატოვებს ბინას გაფრთხილების ვადის დაუცველად, გამქირავებელს უფლება აქვს დაიტოვოს საგარანტიო დეპოზიტი მიყენებული ზიანის კომპენსაციის მიზნით.",

    "faq.q15_title": "ვის ეკისრება ბინის გაქირავებიდან მიღებული შემოსავლის გადასახადის (5%) გადახდა?",
    "faq.q15_ans": "საქართველოს საგადასახადო კოდექსის თანახმად, ფიზიკური პირის მიერ საცხოვრებელი ფართის გაქირავებისას საშემოსავლო გადასახადი შეადგენს შეღავათიან 5%-ს (ნაცვლად სტანდარტული 20%-ისა). ამ გადასახადის დეკლარირება და გადახდა წარმოადგენს გამქირავებლის (მესაკუთრის) ვალდებულებას. ამისათვის მესაკუთრე უნდა დარეგისტრირდეს შემოსავლების სამსახურის (rs.ge) პორტალზე „ბინის გამქირავებელ ფიზიკურ პირად“.",
    "faq.empty_state": "🔍 კითხვა მითითებული პარამეტრით ვერ მოიძებნა.",
    "progress.label": "შევსების პროგრესი:",
    "progress.filled": "შევსებულია",
    "field.doc_language": "დოკუმენტის ენა (5 ვარიანტი)",
    "photo.counter": "ფოტოები (მაქს. 8)",
    "msg.photo_limit_reached": "მაქსიმუმ 8 ფოტოს ატვირთვაა შესაძლებელი.",
    "msg.storage_quota_warning": "მეხსიერების ლიმიტი: ფოტოების ზომა ოპტიმიზირდა.",
    "validation.id_invalid": "პირადი ნომერი / პასპორტის № უნდა შეიცავდეს მინიმუმ 4 სიმბოლოს",
    "validation.id_11_digits": "პირადი ნომერი / პასპორტის № უნდა შეიცავდეს მინიმუმ 4 სიმბოლოს",
    "field.id_placeholder": "11-ნიშნა პ/ნ ან პასპორტის №",
    "validation.dates_invalid": "დასრულების თარიღი უნდა იყოს დაწყების თარიღზე გვიან",
    "validation.email_invalid": "არასწორი ელფოსტის ფორმატი (მაგ. user@example.com)",
    "validation.phone_invalid": "არასწორი ტელეფონის ფორმატი (მაგ. +995 599 00 00 00)"
  },

  en: {
    "app.title": "LegalTech",
    "app.subtitle": "Residential Apartment Lease Agreement & Annexes",
    "nav.form_tab": "Form",
    "nav.preview_tab": "Document",
    "nav.language": "Language",
    "nav.preview_lang": "Document Language",
    "nav.help": "Help",
    "nav.clear_data": "Clear",
    "nav.load_sample": "Sample Data",
    "nav.export_backup": "Export JSON",
    "nav.import_backup": "Import JSON",
    "nav.share_link": "Share Link",
    "nav.export_word": "Word (DOCX)",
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
    "field.add_tenant": "+ Additional Tenant (Joint Liability)",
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
    "field.end_date": "End Date",
    "field.duration_months": "Duration (Months)",
    "field.duration_months_words": "Duration in Words",
    "field.auto_renewal": "Auto-Renewal (Month-to-month)",
    "field.registration_cost_bearer": "Public Registry Fee Bearer",
    "field.bearer_landlord": "Landlord",
    "field.bearer_tenant": "Tenant",
    "field.bearer_both": "Parties equally (50/50)",

    "field.occupant_name": "Full Name",
    "field.occupant_id": "Personal ID / Passport",
    "field.occupant_rel": "Relationship",
    "field.add_occupant": "+ Add Occupant",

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
    "annex1.add_defect": "+ Add Defect Record",
    "annex1.photos_title": "📷 Photo Attachments",
    "annex1.upload_photo": "+ Upload Photo",

    "annex2.inventory_title": "Furniture, Fixtures & Appliances Table",
    "annex2.col_item": "Item Description",
    "annex2.col_qty": "Qty",
    "annex2.col_serial": "Serial / Model",
    "annex2.col_condition": "Condition",
    "annex2.col_note": "Notes",
    "annex2.cond_good": "New / Flawless",
    "annex2.cond_normal": "Good / Functional",
    "annex2.cond_used": "Used (Normal wear)",
    "annex2.add_item": "+ Add Item",

    "sig.landlord_sign": "Landlord's Signature",
    "sig.tenant_sign": "Tenant's Signature",
    "sig.open_pad": "Sign on Canvas",
    "sig.clear": "Clear",
    "sig.save": "Attach",
    "sig.close": "Close",
    "sig.has_signature": "Signature Recorded ✓",

    "btn.save": "Save",
    "btn.export_pdf": "Export PDF",
    "btn.print": "Print",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "⛶ Fit",
    "preview.missing_field": "Empty: ",
    "preview.click_to_fill": "Click to fill",

    "msg.saved_ok": "Data saved successfully!",
    "msg.cleared_ok": "All fields cleared!",
    "msg.confirm_clear": "Are you sure you want to clear all contract data?",
    "msg.backup_exported": "Backup JSON exported!",
    "msg.backup_imported": "Data restored from JSON backup!",
    "msg.link_copied": "Encrypted share link copied to clipboard!",
    "msg.preset_applied": "Preset template applied!",
    "msg.sample_loaded": "Sample template data loaded successfully!",
    "msg.draft_saved": "Draft saved!",
    "msg.long_term_warning": "Notice: Lease duration exceeds 1 year. Public Registry registration is recommended.",
    "msg.solidary_notice": "Joint and Several liability clause (4.3) active due to multiple tenants.",
    "privacy.banner": "100% Local & Private (localStorage)",

    // About & FAQ
    "nav.about_faq": "About & FAQ",
    "footer.desc": "Residential Apartment Lease Agreement Generator & Legal Toolkit fully compliant with the Civil Code of Georgia (Articles 531–575).",
    "about.modal_title": "LegalTech — About Project & FAQ",
    "about.tab_about": "📖 About Project",
    "about.tab_faq": "❓ Frequently Asked Questions",
    "about.hero_title": "Professional Legal Toolkit for Apartment Rentals",
    "about.hero_subtitle": "LegalTech is a standalone, privacy-first legal application providing instant generation of residential lease agreements, handover & inspection acts (with photo attachments & utility meters), and inventory lists in full compliance with the Civil Code of Georgia.",
    "about.badge_offline": "🔒 100% Client-Side & Offline",
    "about.badge_law": "⚖️ Civil Code of Georgia",
    "about.badge_bilingual": "🌐 Bilingual (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / Print Ready",

    "about.features_title": "Key Features & Capabilities",
    "about.feat1_title": "Legal Accuracy & Protection",
    "about.hero_subtitle": "LegalTech is an independent professional legal platform that provides instant generation of residential lease agreements compliant with the Civil Code of Georgia (Articles 531–575), 3 integral annexes, digital touchscreen signatures, and multi-draft management.",
    "about.badge_offline": "🔒 100% Local & Offline",
    "about.badge_law": "⚖️ Civil Code of Georgia",
    "about.badge_bilingual": "🌐 Bilingual (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / Print",

    "about.features_title": "Key Platform Capabilities",
    "about.feat1_title": "Legal Precision & Enforceability",
    "about.feat1_desc": "Comprehensive 12-section contract tailored according to Georgian Civil Law (Articles 531–575) and active legal practice.",
    "about.feat2_title": "Bilingual Side-by-Side Documents",
    "about.feat2_desc": "Georgian-English and Georgian-Russian side-by-side columns designed for international tenants, with Georgian text holding legal precedence.",
    "about.feat3_title": "3 Integral Annexes & Photo Attachments",
    "about.feat3_desc": "Annex #1 (Handover Act & utility meters), Annex #2 (Inventory List of furniture/appliances), and Annex #3 (Permitted Occupants List) with photo verification.",
    "about.feat4_title": "100% Client-Side Privacy",
    "about.feat4_desc": "Zero data transmission to external servers. All personal IDs, names, addresses, and signatures stay strictly in your browser.",

    "about.principle_title": "How Does LegalTech Work? (Working Principle)",
    "about.step1_title": "1. Input Data & Real Estate Presets",
    "about.step1_desc": "Input details in the intuitive smart form or apply pre-configured real estate presets (Vake Luxury, Standard Family, Student Budget) with 1 click.",
    "about.step2_title": "2. Real-Time Live Preview",
    "about.step2_desc": "Every keystroke immediately renders onto an A4 document layout with accurate typography and formatting.",
    "about.step3_title": "3. Language & Currency Options",
    "about.step3_desc": "Choose your language (Georgian, English, Russian, or Bilingual) and currency (GEL, USD, EUR with official NBG rate clause).",
    "about.step4_title": "4. 3 Annexes & Photo Attachments",
    "about.step4_desc": "Toggle Annex #1 (Handover Act), Annex #2 (Inventory list), and Annex #3 (Occupants list) as needed.",
    "about.step5_title": "5. Sign, Manage Drafts & Export",
    "about.step5_desc": "Add electronic signatures with touchscreen or mouse, save multiple drafts, print directly, save as PDF or Word (.docx), or share via secure link.",

    "about.privacy_title": "Privacy & Security Guarantee",
    "about.privacy_text": "LegalTech is built privacy-first and offline-ready (PWA). Your data is stored only on your device (LocalStorage) and is never transmitted to third parties.",

    "faq.search_placeholder": "Search questions or keywords...",
    "faq.all_filter": "All Questions",
    "faq.legal_filter": "Legal Validity",
    "faq.finance_filter": "Finances & Currency",
    "faq.security_filter": "Security & Export",

    "faq.q1_title": "Does this lease agreement have full legal force?",
    "faq.q1_ans": "Yes. The contract is crafted in strict accordance with the Civil Code of Georgia (Articles 531-575) and standard judicial practice. Once signed by both parties (physically or via touchscreen digital signature), it constitutes a fully legally binding and enforceable contract in court.",

    "faq.q2_title": "Is notarization or Public Registry registration mandatory?",
    "faq.q2_ans": "Under Georgian law, notarization of a residential lease agreement is not required — a simple written agreement signed by the parties is fully valid. However, for leases exceeding 1 (one) year, registration with the National Agency of Public Registry is permitted and advisable to protect tenant rights against third parties (clause 12.6 specifies registration cost sharing).",

    "faq.q3_title": "How does the agreement work for foreign citizens and what language options are available?",
    "faq.q3_ans": "The system is fully adapted for foreign citizens — in the Personal ID field you can enter any international passport number or residency ID (letters, numbers, hyphens). 5 document language options are available: 1) Georgian, 2) English, 3) Russian, 4) Georgian-English (bilingual parallel columns), and 5) Georgian-Russian (bilingual). Pursuant to Georgian law, the Georgian text retains legal precedence in bilingual agreements.",

    "faq.q4_title": "How is foreign currency (USD/EUR) handled under Georgian law?",
    "faq.q4_ans": "Georgian financial regulations require internal settlements in Georgian Lari (GEL). When USD or EUR is selected, clause 2.1 automatically embeds a mandatory stipulation that payment shall be executed in GEL at the official National Bank of Georgia (NBG) exchange rate on the payment day.",

    "faq.q5_title": "What is the purpose of the 3 integral Annexes (Handover, Inventory, Occupants)?",
    "faq.q5_ans": "The annexes form an integral part of the Agreement: Annex No. 1 (Handover Act) records utility meter readings (electricity, gas, water), key counts, initial cleanliness, defects, and photos; Annex No. 2 (Inventory List) details all furniture and appliances with serial numbers and condition; Annex No. 3 (Occupants List) lists all permitted residents and prevents unauthorized subleasing.",

    "faq.q6_title": "What does solidary (joint and several) liability mean for multiple tenants?",
    "faq.q6_ans": "When multiple individuals rent an apartment together, you can add multiple tenants. The system automatically activates the solidary liability clause (4.3), enabling the landlord to demand full performance of rental and damage obligations from any individual tenant or all of them collectively.",

    "faq.q7_title": "How do security deposits, last month rent, and penalties differ?",
    "faq.q7_ans": "The generator supports 4 financial guarantee models: 1) First & Last Month; 2) Security Deposit; 3) First + Last + Deposit; 4) First Month only. A security deposit is not rent — it protects against property damage and unpaid utilities, refundable within 7 business days. Overdue payments incur a 0.1% daily penalty (capped at 20%).",

    "faq.q8_title": "How does the touchscreen electronic signature work?",
    "faq.q8_ans": "The application includes an in-browser digital Signature Pad. Landlords and tenants can sign directly on mobile/tablet touchscreens or using a desktop mouse. Signatures are automatically and cleanly embedded into the contract and all three annex signature blocks.",

    "faq.q9_title": "How does the multi-contract Drafts and Presets system work?",
    "faq.q9_ans": "From the top navigation bar, you can create unlimited drafts (e.g. for different rental apartments), save them, rename, or duplicate them. Pre-configured real estate presets (Vake Luxury, Standard Family, Student Budget, Short-Term) allow you to pre-fill all legal and financial parameters in a single click.",

    "faq.q10_title": "Where is my data stored and how does export (PDF, Word, Share Link) work?",
    "faq.q10_ans": "LegalTech operates 100% locally (Client-Side) and offline (PWA). No personal data or signatures are ever sent to a remote server. You can export clean A4 PDFs, print directly, download editable Word (.docx) documents, create JSON backups, or generate a secure Share Link to send to the other party.",

    "faq.q11_title": "How does photo attachment to Annex No. 1 (Handover Act) work and where are photos stored?",
    "faq.q11_ans": "You can attach up to 8 photos to the Handover Act (utility meter readings, initial property condition, defects). The system automatically compresses images on the client side (~30-40KB each), ensuring instantaneous offline storage in the browser and clean export to PDF and print without external servers.",

    "faq.q12_title": "How are landlord and tenant protected if bank payment details change?",
    "faq.q12_ans": "Under Clause 2.3 of the Agreement, the Landlord is obligated to provide at least 10 calendar days prior written notice before changing bank account details. Otherwise, payment to the previously designated account is deemed valid fulfillment of rental obligations.",

    "faq.q13_title": "How to clear form data or restore/load initial sample template?",
    "faq.q13_ans": "To completely empty all form fields, click the 'Clear Data' button (trash icon in header or mobile menu). If you want to restore or load the complete demonstration dataset, click '🏙️ Standard 1-Year' (or any other preset in the Quick Presets banner), or select '📋 Sample Data' in the mobile drawer. The system will instantly populate all fields, inventory items, and annexes with a pre-filled sample agreement.",

    "faq.q14_title": "Under what conditions can the lease agreement be terminated early?",
    "faq.q14_ans": "By default, the agreement allows early termination if either party provides at least 30 calendar days' prior written notice (including electronic communication). If the tenant vacates without adhering to the 30-day notice period, the landlord is entitled to retain the security deposit as compensation for damages and vacancy.",

    "faq.q15_title": "Who is responsible for paying the 5% rental income tax in Georgia?",
    "faq.q15_ans": "Under the Tax Code of Georgia, income tax on residential property rented by individuals is set at a preferential rate of 5% (instead of the standard 20%). Declaring and paying this tax is the sole obligation of the Landlord (property owner). To benefit from this rate, the owner must register as a residential landlord on the Revenue Service portal (rs.ge).",
    "faq.empty_state": "🔍 No questions found matching your search.",
    "progress.label": "Form Completion:",
    "progress.filled": "Completed",
    "field.doc_language": "Document Language (5 Options)",
    "photo.counter": "Photos (Max 8)",
    "msg.photo_limit_reached": "Maximum 8 photos allowed.",
    "msg.storage_quota_warning": "Storage limit: images were compressed.",
    "validation.id_invalid": "Personal ID / Passport number must contain at least 4 characters",
    "validation.id_11_digits": "Personal ID / Passport number must contain at least 4 characters",
    "field.id_placeholder": "11-digit Personal No. or Passport No.",
    "validation.dates_invalid": "End date must be later than start date",
    "validation.email_invalid": "Invalid email address format (e.g. user@example.com)",
    "validation.phone_invalid": "Invalid phone format (e.g. +995 599 00 00 00)"
  },

  ru: {
    "app.title": "LegalTech",
    "app.subtitle": "Договор аренды жилой квартиры и приложения",
    "nav.form_tab": "Форма",
    "nav.preview_tab": "Документ",
    "nav.language": "Язык",
    "nav.preview_lang": "Язык документа",
    "nav.help": "Помощь",
    "nav.clear_data": "Очистить",
    "nav.load_sample": "Образец данных",
    "nav.export_backup": "Экспорт JSON",
    "nav.import_backup": "Импорт JSON",
    "nav.share_link": "Поделиться",
    "nav.export_word": "Word (DOCX)",
    "nav.drafts": "Договоры",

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
    "field.add_tenant": "+ Дополнительный арендатор (солидарно)",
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
    "field.end_date": "Дата окончания",
    "field.duration_months": "Срок (месяцев)",
    "field.duration_months_words": "Срок прописью",
    "field.auto_renewal": "Автопродление (помесячно)",
    "field.registration_cost_bearer": "Плательщик сбора за регистрацию",
    "field.bearer_landlord": "Арендодатель",
    "field.bearer_tenant": "Арендатор",
    "field.bearer_both": "Стороны поровну (50/50)",

    "field.occupant_name": "ФИО проживающего",
    "field.occupant_id": "Личный номер",
    "field.occupant_rel": "Родство",
    "field.add_occupant": "+ Добавить проживающего",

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
    "annex1.add_defect": "+ Добавить дефект",
    "annex1.photos_title": "📷 Фотоматериалы к акту",
    "annex1.upload_photo": "+ Загрузить фото",

    "annex2.inventory_title": "Опись мебели и техники",
    "annex2.col_item": "Предмет",
    "annex2.col_qty": "Кол-во",
    "annex2.col_serial": "Серия/Модель",
    "annex2.col_condition": "Состояние",
    "annex2.col_note": "Примечание",
    "annex2.cond_good": "Новое / Отличное",
    "annex2.cond_normal": "Хорошее / Исправное",
    "annex2.cond_used": "Бывшее в употреблении",
    "annex2.add_item": "+ Добавить предмет",

    "sig.landlord_sign": "Подпись Арендодателя",
    "sig.tenant_sign": "Подпись Арендатора",
    "sig.open_pad": "Распишитесь на Canvas",
    "sig.clear": "Очистить",
    "sig.save": "Прикрепить",
    "sig.close": "Закрыть",
    "sig.has_signature": "Подпись зафиксирована ✓",

    "btn.save": "Сохранить",
    "btn.export_pdf": "Экспорт PDF",
    "btn.print": "Печать",
    "btn.zoom_in": "+",
    "btn.zoom_out": "−",
    "btn.zoom_reset": "100%",
    "btn.fit_width": "⛶ По ширине",
    "preview.missing_field": "Не заполнено: ",
    "preview.click_to_fill": "Нажмите для заполнения",

    "msg.saved_ok": "Данные сохранены!",
    "msg.cleared_ok": "Все поля очищены!",
    "msg.confirm_clear": "Вы уверены, что хотите удалить все данные?",
    "msg.backup_exported": "Файл JSON экспортирован!",
    "msg.backup_imported": "Данные восстановлены из JSON!",
    "msg.link_copied": "Зашифрованная ссылка скопирована!",
    "msg.preset_applied": "Шаблон успешно применен!",
    "msg.sample_loaded": "Образец данных успешно загружен!",
    "msg.draft_saved": "Договор сохранен!",
    "msg.long_term_warning": "Внимание: Срок аренды превышает 1 год. Рекомендуется регистрация в Публичном реестре.",
    "msg.solidary_notice": "Включен пункт о солидарной ответственности (4.3) из-за нескольких арендаторов.",
    "privacy.banner": "100% Локально и Конфиденциально (localStorage)",

    // About & FAQ
    "nav.about_faq": "О проекте и FAQ",
    "footer.desc": "Генератор договоров аренды жилья и правовой инструмент в строгом соответствии с Гражданским кодексом Грузии (ст. 531–575).",
    "about.modal_title": "LegalTech — О проекте и FAQ",
    "about.tab_about": "📖 О проекте",
    "about.tab_faq": "❓ Часто задаваемые вопросы",
    "about.hero_title": "Юридический инструмент для аренды жилья в Грузии",
    "about.hero_subtitle": "LegalTech — это автономная профессиональная платформа для мгновенной генерации юридически выверенных договоров аренды жилья (ст. 531–575 ГК Грузии), 3 встроенных приложений, цифровых подписей на экране и управления множеством черновиков.",
    "about.badge_offline": "🔒 100% Локально & Offline",
    "about.badge_law": "⚖️ Гражданский кодекс Грузии",
    "about.badge_bilingual": "🌐 Двуязычные (GE / EN / RU)",
    "about.badge_export": "📄 PDF / Word / Печать",

    "about.features_title": "Ключевые возможности продукта",
    "about.feat1_title": "Юридическая точность и защита",
    "about.feat1_desc": "Полноценный договор из 12 разделов, составленный на основе Гражданского кодекса Грузии (ст. 531–575) и судебной практики.",
    "about.feat2_title": "Двуязычные параллельные колонки",
    "about.feat2_desc": "Грузинско-английские и грузинско-русские документы для иностранных арендаторов (с юридическим приоритетом грузинского текста).",
    "about.feat3_title": "3 встроенных приложения и фотофиксация",
    "about.feat3_desc": "Приложение №1 (Акт приема-передачи и счетчики), Приложение №2 (Опись мебели/техники) и Приложение №3 (Список проживающих) с фотоконтролем.",
    "about.feat4_title": "100% Конфиденциальность (Client-Side)",
    "about.feat4_desc": "Данные не передаются на внешние серверы. Все персональные номера, имена и подписи хранятся только в вашем браузере.",

    "about.principle_title": "Как работает LegalTech? (Принцип работы)",
    "about.step1_title": "1. Заполнение данных & Пресеты",
    "about.step1_desc": "Интерактивная умная форма или быстрая загрузка готовых шаблонов (Люкс/Ваке, Стандартный, Студенческий) в 1 клик.",
    "about.step2_title": "2. Real-Time Live Preview",
    "about.step2_desc": "Любое изменение мгновенно отображается на макете официального документа формата A4 в правой панели.",
    "about.step3_title": "3. Выбор языка и валюты",
    "about.step3_desc": "Выбирайте язык (грузинский, английский, русский или двуязычный) и валюту (GEL, USD, EUR с официальной оговоркой по курсу НБГ).",
    "about.step4_title": "4. 3 приложения и фотофиксация",
    "about.step4_desc": "Подключайте Приложение №1 (Акт приема-передачи), Приложение №2 (Опись мебели/техники) и Приложение №3 (Список проживающих).",
    "about.step5_title": "5. Подпись, драфты и экспорт",
    "about.step5_desc": "Добавляйте электронную подпись на экране или мышью, управляйте несколькими договорами, печатайте, сохраняйте в PDF или Word (.docx) и делитесь ссылкой.",

    "about.privacy_title": "Гарантия конфиденциальности",
    "about.privacy_text": "LegalTech работает по принципу Privacy-First и Offline-Ready (PWA). Ваши данные хранятся исключительно на вашем устройстве (LocalStorage).",

    "faq.search_placeholder": "Поиск вопросов или ключевых слов...",
    "faq.all_filter": "Все вопросы",
    "faq.legal_filter": "Юридическая сила",
    "faq.finance_filter": "Оплата и валюта",
    "faq.security_filter": "Безопасность и экспорт",

    "faq.q1_title": "Имеет ли данный договор юридическую силу?",
    "faq.q1_ans": "Да. Договор составлен в строгом соответствии с Гражданским кодексом Грузии (статьи 531-575) и судебной практикой. Подписанный обеими сторонами (на бумаге или электронно на экране), он является полноценным юридически обязывающим документом в суде и перед третьими лицами.",

    "faq.q2_title": "Нужно ли заверять у нотариуса или регистрировать в Реестре?",
    "faq.q2_ans": "Законодательство Грузии не требует нотариального заверения договора аренды жилья — достаточно простой письменной формы. Однако, если срок аренды превышает 1 год, регистрация в Публичном реестре возможна и рекомендуется для защиты прав перед третьими лицами (пункт 12.6).",

    "faq.q3_title": "Как работает двуязычный договор для иностранцев?",
    "faq.q3_ans": "Если арендатор — иностранный гражданин, выберите «Грузинско-английский» или «Грузинско-русский». Система сформирует параллельные колонки. В соответствии с практикой, юридический приоритет сохраняется за грузинским текстом, что защищает собственника.",

    "faq.q4_title": "Как регулируется аренда в иностранной валюте (USD/EUR)?",
    "faq.q4_ans": "В Грузии расчеты внутри страны производятся в лари (GEL). При выборе USD или EUR в пункт 2.1 автоматически включается оговорка об оплате в GEL по официальному курсу Национального банка Грузии на день платежа.",

    "faq.q5_title": "Для чего нужны 3 приложения (Акт приема-передачи, Опись, Список проживающих)?",
    "faq.q5_ans": "Приложения являются неотъемлемой частью договора: Приложение №1 (Акт приема-передачи) фиксирует показания счетчиков (свет, газ, вода), ключи, дефекты и фото; Приложение №2 (Опись) подробно описывает технику и мебель с номерами и состоянием; Приложение №3 (Проживающие) определяет круг лиц, имеющих право проживания.",

    "faq.q6_title": "Что означает солидарная ответственность нескольких арендаторов?",
    "faq.q6_ans": "Если квартиру арендуют несколько человек, система автоматически включает пункт 4.3 о солидарной ответственности — арендодатель вправе требовать полную оплату и возмещение ущерба с любого из них или со всех вместе.",

    "faq.q7_title": "Чем отличается «последний месяц» от «гарантийного депозита»?",
    "faq.q7_ans": "Генератор поддерживает 4 финансовые модели: 1) Первый и последний месяц; 2) Гарантийный депозит; 3) Первый + последний + депозит; 4) Только первый месяц. Депозит не является арендой — он обеспечивает сохранность имущества и коммунальные, подлежит возврату за 7 рабочих дней. За просрочку установлена неустойка 0.1% в день.",

    "faq.q8_title": "Как работает электронная подпись на сенсорном экране?",
    "faq.q8_ans": "В приложение встроен модуль цифровой подписи (Signature Pad). Стороны могут расписаться прямо на экране смартфона/планшета или мышью. Подписи автоматически и аккуратно вставляются в договор и во все три приложения.",

    "faq.q9_title": "Как работает система черновиков (драфтов) и готовых пресетов?",
    "faq.q9_ans": "В верхней панели можно создавать неограниченное количество черновиков (для разных квартир), переключаться между ними и дублировать. Также доступны готовые пресеты (Люкс/Ваке, Стандартный, Студенческий), заполняющие параметры в 1 клик.",

    "faq.q10_title": "Где сохраняются данные и как экспортировать документ (PDF, Word, Share Link)?",
    "faq.q10_ans": "LegalTech работает на 100% локально (Client-Side) и оффлайн (PWA). Данные не передаются на сервер. Вы можете скачать чистый A4 PDF, распечатать, экспортировать в Word (.docx), создать резервную копию JSON или зашифрованную ссылку.",

    "faq.q11_title": "Как работает прикрепление фотографий к Акту приема-передачи (Приложение №1)?",
    "faq.q11_ans": "К Акту приема-передачи можно прикрепить до 8 фотографий (показания счетчиков, состояние квартиры, дефекты). Система сжимает фото на стороне клиента (~30-40 КБ), обеспечивая надежное сохранение в браузере и экспорт в PDF без отправки на сервер.",

    "faq.q12_title": "Как защищены стороны при изменении банковских реквизитов для оплаты?",
    "faq.q12_ans": "Согласно пункту 2.3 Договора, Арендодатель обязан письменно уведомить Арендатора об изменении банковских реквизитов не менее чем за 10 календарных дней. В противном случае оплата по прежним реквизитам считается надлежащим исполнением обязательств.",

    "faq.q13_title": "Как очистить форму или вернуть/загрузить исходный образец данных?",
    "faq.q13_ans": "Чтобы полностью очистить все поля формы, нажмите кнопку «Очистить» (иконка корзины в верхней панели или мобильном меню). Если вы хотите вернуть или загрузить исходный заполненный образец данных, нажмите «🏙️ Стандартный 1 год» (или любой другой пресет в верхней панели быстрых шаблонов) либо выберите «📋 Образец данных» в мобильном меню (Drawer). Система мгновенно заполнит все поля, опись инвентаря и приложения готовым образцом договора.",

    "faq.q14_title": "На каких условиях возможно досрочное расторжение договора?",
    "faq.q14_ans": "По умолчанию договор предусматривает право досрочного расторжения при условии письменного (в т.ч. электронного) уведомления другой стороны минимум за 30 календарных дней. Если арендатор съезжает без соблюдения срока предупреждения, арендодатель имеет право удержать гарантийный депозит в качестве компенсации ущерба.",

    "faq.q15_title": "Кто обязан платить 5% подоходный налог от сдачи жилья в Грузии?",
    "faq.q15_ans": "Согласно Налоговому кодексу Грузии, подоходный налог при сдаче жилья физическим лицом составляет льготные 5% (вместо стандартных 20%). Декларирование и уплата данного налога является обязанностью арендодателя (собственника). Для этого собственнику необходимо зарегистрироваться на портале Налоговой службы (rs.ge) в качестве арендодателя жилья.",
    "faq.empty_state": "🔍 Вопрос по вашему запросу не найден.",
    "progress.label": "Прогресс заполнения:",
    "progress.filled": "Заполнено",
    "field.doc_language": "Язык документа (5 вариантов)",
    "photo.counter": "Фотографии (макс. 8)",
    "msg.photo_limit_reached": "Максимально разрешено 8 фотографий.",
    "msg.storage_quota_warning": "Лимит памяти: фото были сжаты.",
    "validation.id_invalid": "Личный номер / номер паспорта должен содержать не менее 4 символов",
    "validation.id_11_digits": "Личный номер / номер паспорта должен содержать не менее 4 символов",
    "field.id_placeholder": "11-значный личный номер или номер паспорта",
    "validation.dates_invalid": "Дата окончания должна быть позже даты начала",
    "validation.email_invalid": "Неверный формат эл. почты (например, user@example.com)",
    "validation.phone_invalid": "Неверный формат телефона (например, +995 599 00 00 00)"
  }
};

/**
 * Georgian Number to Words with Currency
 */
function numberToWordsKa(num, currency = 'GEL') {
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

  let millions = Math.floor(num / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let result = '';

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
function numberToWordsEn(num) {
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

  let millions = Math.floor(num / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let parts = [];
  if (millions > 0) parts.push(convertChunk(millions) + ' million');
  if (thousands > 0) parts.push(convertChunk(thousands) + ' thousand');
  if (remainder > 0) parts.push(convertChunk(remainder));

  return parts.join(' ');
}

/**
 * Russian Number to Words
 */
function numberToWordsRu(num) {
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

  let millions = Math.floor(num / 1000000);
  let thousands = Math.floor((num % 1000000) / 1000);
  let remainder = num % 1000;

  let parts = [];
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

function numberToWords(num, lang = 'ka', currency = '') {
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

function formatDate(dateStr, lang = 'ka') {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;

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
function transliterateKaToEn(text) {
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
function transliterateKaToRu(text) {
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
const SMART_TRANSLATION_DICTIONARY = {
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

function resolveTextForLang(rawText, targetLang = 'ka') {
  if (rawText === undefined || rawText === null) return '';
  let str = String(rawText).trim();
  if (str === '' || str === '-') return str;

  // 1. Check for slash-separated multilingual input (e.g. "Georgian / English" or "Georgian / English / Russian")
  if (str.includes('/')) {
    const parts = str.split('/').map(p => p.trim());
    if (parts.length >= 3) {
      if (targetLang === 'ka') return parts[0];
      if (targetLang === 'en') return parts[1];
      if (targetLang === 'ru') return parts[2];
      return parts[0];
    } else if (parts.length === 2) {
      if (targetLang === 'ka') return parts[0];
      if (targetLang === 'en') return parts[1];
      if (targetLang === 'ru') {
        if (SMART_TRANSLATION_DICTIONARY[parts[0]] && SMART_TRANSLATION_DICTIONARY[parts[0]].ru) {
          return SMART_TRANSLATION_DICTIONARY[parts[0]].ru;
        }
        return transliterateKaToRu(parts[0]);
      }
      return parts[0];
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
    if (rep.ka.test(transformed)) {
      transformed = transformed.replace(rep.ka, rep[targetLang]);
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
    if (rep.ka.test(transformed)) {
      transformed = transformed.replace(rep.ka, (match) => {
        const hasComma = match.trim().startsWith(',');
        return (hasComma ? ', ' : ' ') + rep[targetLang].trim() + ' ';
      });
    }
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


  // --- STORAGE & HELPERS ---
/**
 * LocalStorage, Drafts & Data Model Manager
 */

const STORAGE_KEY = 'legal_contract_generator_v2';
const DRAFTS_KEY = 'legal_contract_drafts_v2';
const ACTIVE_DRAFT_KEY = 'legal_contract_active_draft_id';

const DEFAULT_FORM_DATA = {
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

const EMPTY_FORM_DATA = {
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

function getEmptyFormData(metaOverrides = {}) {
  const empty = JSON.parse(JSON.stringify(EMPTY_FORM_DATA));
  const today = new Date().toISOString().split('T')[0];
  empty.meta.agreement_date = today;
  empty.term.start_date = today;
  if (metaOverrides && typeof metaOverrides === 'object') {
    empty.meta = Object.assign({}, empty.meta, metaOverrides);
  }
  return empty;
}

function deepMerge(target, source) {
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

class StorageManager {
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

class DraftsManager {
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

class PresetsManager {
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

class LinkShare {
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


  // --- DIGITAL SIGNATURE ---
/**
 * Digital Canvas Signature Capture Module
 */

class SignaturePad {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.isDrawing = false;
    this.hasDrawn = false;
    this.points = [];
    this.setupCanvas();
    this.bindEvents();

    window.addEventListener('resize', () => {
      // Re-setup if modal is currently open
      const modal = document.getElementById('signature-modal');
      if (modal && modal.classList.contains('open')) {
        const data = this.toDataURL();
        this.setupCanvas();
        if (data) this.loadDataURL(data);
      }
    });
  }

  setupCanvas() {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width || (window.innerWidth < 500 ? window.innerWidth - 60 : 450);
    const height = rect.height || 200;

    this.canvas.width = width * ratio;
    this.canvas.height = height * ratio;
    this.ctx.scale(ratio, ratio);
    this.ctx.lineWidth = 2.8;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = '#1e3a8a';
  }

  bindEvents() {
    // Mouse
    this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    window.addEventListener('mouseup', () => this.stopDrawing());

    // Touch
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.startDrawing(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.draw(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.stopDrawing();
    }, { passive: false });
  }

  getCoordinates(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  startDrawing(event) {
    this.isDrawing = true;
    this.hasDrawn = true;
    const { x, y } = this.getCoordinates(event);
    this.points = [{ x, y }];
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
  }

  draw(event) {
    if (!this.isDrawing) return;
    const { x, y } = this.getCoordinates(event);
    this.points.push({ x, y });

    if (this.points.length >= 3) {
      const xc = (this.points[this.points.length - 2].x + this.points[this.points.length - 1].x) / 2;
      const yc = (this.points[this.points.length - 2].y + this.points[this.points.length - 1].y) / 2;
      this.ctx.quadraticCurveTo(this.points[this.points.length - 2].x, this.points[this.points.length - 2].y, xc, yc);
    } else {
      this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
  }

  stopDrawing() {
    if (this.isDrawing) {
      this.isDrawing = false;
      this.points = [];
    }
  }

  clear() {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    this.ctx.clearRect(0, 0, this.canvas.width / ratio, this.canvas.height / ratio);
    this.hasDrawn = false;
    this.points = [];
  }

  isEmpty() {
    return !this.hasDrawn;
  }

  toDataURL() {
    if (this.isEmpty()) return '';
    return this.canvas.toDataURL('image/png');
  }

  loadDataURL(dataURL) {
    if (!dataURL) return;
    const img = new Image();
    img.onload = () => {
      this.clear();
      const rect = this.canvas.getBoundingClientRect();
      this.ctx.drawImage(img, 0, 0, rect.width, rect.height);
      this.hasDrawn = true;
    };
    img.src = dataURL;
  }
}


  // --- DOCUMENT PREVIEW ---
/**
 * Live A4 Document Renderer Engine
 * Full 12-Section Legal parsing with Dynamic Clause Filtering,
 * Cash/Bank Payment Adaptivity, and Seamless Auto-Renumbering
 */


class DocumentPreview {
  constructor(previewContainer, templates) {
    this.container = previewContainer;
    this.templates = templates;
    this.zoomLevel = 1.0;
    this.currentLang = 'ka';
    this.initControls();
  }

  initControls() {
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const zoomResetBtn = document.getElementById('zoom-reset-btn');
    const fitWidthBtn = document.getElementById('fit-width-btn');
    const langSelect = document.getElementById('preview-lang-select');
    const viewport = document.getElementById('preview-viewport');

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => this.setZoom(this.zoomLevel + 0.15));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => this.setZoom(this.zoomLevel - 0.15));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => this.setZoom(1.0));
    if (fitWidthBtn) fitWidthBtn.addEventListener('click', () => this.fitToWidth());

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
      if (window.innerWidth <= 768) {
        if (viewport) viewport.style.height = '';
        const prevCol = document.getElementById('preview-column');
        if (prevCol && prevCol.classList.contains('active-tab')) {
          this.fitToWidth();
        }
      }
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

  // Dynamic Clause Filter: checks if an optional clause is active
  isClauseActive(sectionId, clauseId, data) {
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
    const gType = data.rent.guarantee_type || 'first_last';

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
      if (data.term.auto_renewal === false) {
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
    const curr = data.rent.currency || 'GEL';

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
    const activeUtilities = Object.keys(data.utilities).filter(k => data.utilities[k]).map(k => currentUtMap[k]).join(', ') || noneText;

    // Rules Booleans
    const allowedText = lang === 'en' ? 'permitted' : (lang === 'ru' ? 'разрешено' : 'დაშვებულია');
    const prohibitedText = lang === 'en' ? 'strictly prohibited' : (lang === 'ru' ? 'запрещено' : 'აკრძალულია');
    const smokingAllowedText = lang === 'en' ? 'permitted (on balcony only)' : (lang === 'ru' ? 'разрешено (только на балконе)' : 'დაშვებულია (მხოლოდ აივანზე)');

    // Registration cost bearer
    let regCostText = '';
    if (data.term.registration_cost_bearer === 'both') {
      regCostText = lang === 'en' ? 'the Parties equally (50/50)' : (lang === 'ru' ? 'Стороны поровну (50/50)' : 'მხარეები თანაბრად (50/50)');
    } else if (data.term.registration_cost_bearer === 'tenant') {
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

    return {
      '{{city}}': this.createPlaceholder(data.meta.city, 'meta.city', cityLabel, lang),
      '{{agreement_date}}': this.createPlaceholder(data.meta.agreement_date ? formatDate(data.meta.agreement_date, lang) : '', 'meta.agreement_date', dateLabel, lang),
      
      '{{address}}': this.createPlaceholder(data.property.address, 'property.address', addrLabel, lang),
      '{{cadastral_code}}': this.createPlaceholder(data.property.cadastral_code, 'property.cadastral_code', cadLabel, lang),
      '{{area}}': this.createPlaceholder(data.property.area, 'property.area', areaLabel, lang),
      '{{rooms}}': this.createPlaceholder(data.property.rooms, 'property.rooms', roomsLabel, lang),
      '{{floor}}': this.createPlaceholder(data.property.floor, 'property.floor', floorLabel, lang),
      '{{additional_space}}': this.createPlaceholder(data.property.additional_space, 'property.additional_space', addSpaceLabel, lang),

      '{{occupants_summary}}': data.occupants.map(o => resolveTextForLang(o.name, lang)).filter(Boolean).join(', ') || '-',

      '{{currency}}': currencyLabel,
      '{{nbg_clause}}': nbgClause,

      '{{rent_amount}}': this.createPlaceholder(data.rent.amount, 'rent.amount', rentLabel, lang),
      '{{rent_amount_words}}': this.createPlaceholder(data.rent.amount ? numberToWords(data.rent.amount, lang, curr) : '', 'rent.amount', '', lang),
      '{{payment_day}}': this.createPlaceholder(data.rent.payment_day, 'rent.payment_day', payDayLabel, lang),
      
      '{{first_month_rent}}': this.createPlaceholder(data.rent.first_month_rent, 'rent.first_month_rent', rentLabel, lang),
      '{{first_month_rent_words}}': this.createPlaceholder(data.rent.first_month_rent ? numberToWords(data.rent.first_month_rent, lang, curr) : '', 'rent.first_month_rent', '', lang),
      '{{last_month_rent}}': this.createPlaceholder(data.rent.last_month_rent || data.rent.amount, 'rent.last_month_rent', rentLabel, lang),
      '{{last_month_rent_words}}': this.createPlaceholder((data.rent.last_month_rent || data.rent.amount) ? numberToWords(data.rent.last_month_rent || data.rent.amount, lang, curr) : '', 'rent.last_month_rent', '', lang),
      
      '{{deposit_amount}}': this.createPlaceholder(data.rent.deposit_amount, 'rent.deposit_amount', depLabel, lang),
      '{{deposit_amount_words}}': this.createPlaceholder(data.rent.deposit_amount ? numberToWords(data.rent.deposit_amount, lang, curr) : '', 'rent.deposit_amount', '', lang),

      '{{bank_name}}': this.createPlaceholder(data.rent.bank_name, 'rent.bank_name', bankLabel, lang),
      '{{iban}}': this.createPlaceholder(data.rent.iban, 'rent.iban', ibanLabel, lang),
      '{{beneficiary}}': this.createPlaceholder(data.rent.beneficiary, 'rent.beneficiary', benLabel, lang),

      '{{start_date}}': this.createPlaceholder(data.term.start_date ? formatDate(data.term.start_date, lang) : '', 'term.start_date', sDateLabel, lang),
      '{{end_date}}': this.createPlaceholder(data.term.end_date ? formatDate(data.term.end_date, lang) : '', 'term.end_date', eDateLabel, lang),
      '{{duration_months}}': this.createPlaceholder(data.term.duration_months, 'term.duration_months', durLabel, lang),
      '{{duration_months_words}}': this.createPlaceholder(data.term.duration_months ? numberToWords(data.term.duration_months, lang) : '', 'term.duration_months', '', lang),

      '{{utilities_list}}': activeUtilities,
      '{{keys_apartment}}': this.createPlaceholder(data.rules.keys_apartment, 'rules.keys_apartment', '2', lang),
      '{{keys_building}}': this.createPlaceholder(data.rules.keys_building, 'rules.keys_building', '2', lang),
      '{{quiet_hours}}': this.createPlaceholder(data.rules.quiet_hours, 'rules.quiet_hours', '23:00 — 08:00', lang),

      '{{included_annexes_summary}}': includedAnnexes,

      '{{clause_5_1_text}}': data.rules.pets_allowed ? allowedText : prohibitedText,
      '{{clause_5_2_text}}': data.rules.smoking_allowed ? smokingAllowedText : prohibitedText,
      '{{clause_5_3_text}}': data.rules.sublease_allowed ? allowedText : prohibitedText,
      '{{clause_7_3_text}}': regCostText,
      '{{clause_12_6_cost_bearer}}': regCostText,
      '{{clause_12_6_text}}': regCostText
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

  renderSingleAgreement(container, lang) {
    const tmpl = this.templates[lang] || this.templates.ka;
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    const vars = this.buildResolvedVariables(this.state, lang);

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page';

    let html = '';
    let secCounter = 0;

    tmpl.sections.forEach(section => {
      if (section.type === 'header') {
        html += `
          <div class="doc-header-block">
            <h1 class="doc-title">${tmpl.meta.title}</h1>
            <div class="doc-meta-row">
              <div>${dict['field.city']}: <strong>${vars['{{city}}']}</strong></div>
              <div>${vars['{{agreement_date}}']}</div>
            </div>
          </div>
        `;
      } else if (section.type === 'parties') {
        html += this.renderPartiesPreamble(this.state, lang, vars);
      } else if (section.type === 'signatures') {
        html += this.buildSignaturesBlockHTML(this.state, lang);
      } else if (section.type === 'section') {
        secCounter++;
        // Extract section number from id (e.g. section_1 -> 1)
        const sNum = section.id.replace('section_', '') || secCounter;
        
        let clausesHTML = '';
        let activeClauseIdx = 0;

        section.clauses.forEach(clause => {
          if (this.isClauseActive(section.id, clause.id, this.state)) {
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
    const t1 = this.templates[l1] || this.templates.ka;
    const t2 = this.templates[l2] || (l2 === 'ru' ? this.templates.ru : this.templates.en);
    const dict1 = UI_TRANSLATIONS[l1] || UI_TRANSLATIONS.ka;
    const dict2 = UI_TRANSLATIONS[l2] || (l2 === 'ru' ? UI_TRANSLATIONS.ru : UI_TRANSLATIONS.en);

    const vars1 = this.buildResolvedVariables(this.state, l1);
    const vars2 = this.buildResolvedVariables(this.state, l2);

    const mainPage = document.createElement('div');
    mainPage.className = 'a4-page a4-bilingual-page';

    let html = '';
    let secCounter = 0;

    t1.sections.forEach((sec1, idx) => {
      const sec2 = t2.sections[idx] || sec1;
      
      if (sec1.type === 'header') {
        html += `
          <div class="bilingual-header-grid">
            <div class="bi-col">
              <h1 class="doc-title">${t1.meta.title}</h1>
              <div class="doc-meta-row"><div>${dict1['field.city']}: <strong>${vars1['{{city}}']}</strong></div><div>${vars1['{{agreement_date}}']}</div></div>
            </div>
            <div class="bi-col">
              <h1 class="doc-title">${t2.meta.title}</h1>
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
      } else if (sec1.type === 'signatures') {
        html += this.buildBilingualSignaturesBlock(this.state, l1, l2);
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

    const getTexts = (l) => {
      const isRet = data.handover.act_type === 'return';
      let aType = isRet ? 'ბინის დაბრუნება გამქირავებლისათვის' : 'ბინის გადაცემა დამქირავებლისათვის';
      let title = 'ბინის მიღება-ჩაბარების აქტი';
      let label = 'დანართი №1';
      let aTypeLbl = 'აქტის სახე';
      let preamble = 'მხარეები ადასტურებენ, რომ წინამდებარე აქტის შედგენისას ბინა დათვალიერდა ერთობლივად და მასში აღწერილი მდგომარეობა შეესაბამება ფაქტობრივ მდგომარეობას.';
      let s1 = '1. მრიცხველების ჩვენებები';
      let s2 = '2. გასაღებები და წვდომის საშუალებები';
      let s3 = '3. გამოვლენილი ნაკლი და დაზიანება';
      let s4 = '4. ფოტო- და ვიდეოფიქსაცია';
      let s5 = '5. დაბრუნებისას დამატებითი პირობები';
      let s5Text = '5.1. ავეჯი და ტექნიკა დანართი №2-ის შესაბამისად სრულად და იმავე მდგომარეობითაა დაბრუნებული ბუნებრივი ცვეთის გათვალისწინებით.';
      let s6 = '6. დასკვნა და დადასტურება';
      let s6Text = isRet
        ? 'დაბრუნებისას გამქირავებელი ადასტურებს ბინის მიღებას ამ აქტში მითითებული მდგომარეობით. ფარული ნაკლის გარდა მოგვიანებით სხვა პრეტენზია დაუშვებელია.'
        : 'გადაცემისას დამქირავებელი ადასტურებს, რომ ბინა მიიღო გამოსაყენებლად ვარგის მდგომარეობაში, ამ აქტში აღწერილი ნაკლის გათვალისწინებით.';
      let keys = `ბინის კარის გასაღები — <strong>${data.rules.keys_apartment || 2}</strong> ცალი, სადარბაზოს/ლიფტის გასაღები — <strong>${data.rules.keys_building || 2}</strong> ცალი.`;
      let noDef = 'ნაკლი არ გამოვლენილა.';
      let photoTxt = (data.handover.photos && data.handover.photos.length > 0)
        ? `აქტს ერთვის ფოტოები — ${data.handover.photos.length} ცალი. ფიქსაცია წარმოადგენს ამ აქტის განუყოფელ ნაწილს.`
        : 'ფიქსაცია არ განხორციელებულა.';

      if (l === 'en') {
        aType = isRet ? 'Apartment Return to Landlord' : 'Apartment Delivery to Tenant';
        title = 'Apartment Handover and Acceptance Act';
        label = 'Annex No. 1';
        aTypeLbl = 'Act Type';
        preamble = 'The Parties confirm that upon drawing up this Act, the Apartment was jointly inspected and its condition corresponds to the actual status described herein.';
        s1 = '1. Utility Meter Readings';
        s2 = '2. Keys and Access Cards';
        s3 = '3. Identified Defects & Damages';
        s4 = '4. Photo & Video Evidence';
        s5 = '5. Additional Return Conditions';
        s5Text = '5.1. All furniture and equipment under Annex No. 2 have been returned in full and in the same condition, accounting for normal wear and tear.';
        s6 = '6. Conclusion & Confirmation';
        s6Text = isRet
          ? 'Upon return, the Landlord confirms receipt of the Apartment in the condition described herein. No further claims may be made except for latent defects.'
          : 'Upon handover, the Tenant confirms receipt of the Apartment in a usable condition subject to the defects recorded herein.';
        keys = `Apartment door keys — <strong>${data.rules.keys_apartment || 2}</strong> pcs, building/elevator keys — <strong>${data.rules.keys_building || 2}</strong> pcs.`;
        noDef = 'No defects identified.';
        photoTxt = (data.handover.photos && data.handover.photos.length > 0)
          ? `Attached photos: ${data.handover.photos.length} item(s). Forms an integral part of this Act.`
          : 'No photos attached.';
      } else if (l === 'ru') {
        aType = isRet ? 'Возврат квартиры Арендодателю' : 'Передача квартиры Арендатору';
        title = 'Акт приема-передачи жилого помещения';
        label = 'Приложение №1';
        aTypeLbl = 'Вид акта';
        preamble = 'Стороны подтверждают, что при составлении настоящего Акта Квартира была совместно осмотрена, и указанное состояние соответствует фактическому.';
        s1 = '1. Показания счетчиков';
        s2 = '2. Ключи и средства доступа';
        s3 = '3. Выявленные дефекты и повреждения';
        s4 = '4. Фото- и видеофиксация';
        s5 = '5. Дополнительные условия возврата';
        s5Text = '5.1. Имущество по Приложению №2 возвращено полностью в надлежащем состоянии с учетом естественного износа.';
        s6 = '6. Заключение и подтверждение';
        s6Text = isRet
          ? 'При возврате Арендодатель подтверждает принятие Квартиры в указанном состоянии. За исключением скрытых дефектов, последующие претензии не принимаются.'
          : 'При передаче Арендатор подтверждает принятие Квартиры в пригодном состоянии с учетом зафиксированных дефектов.';
        keys = `Ключи от входной двери — <strong>${data.rules.keys_apartment || 2}</strong> шт, ключи от подъезда/лифта — <strong>${data.rules.keys_building || 2}</strong> шт.`;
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

    const getNotes = (l) => {
      if (l === 'en') {
        return {
          label: 'Annex No. 2',
          title: 'Furniture & Equipment Inventory List',
          heading: 'Notes',
          n1: '1. Items listed herein are transferred for temporary use and shall be returned upon expiration or termination of the Agreement.',
          n2: '2. Any unlisted item brought into the Apartment is deemed the Tenant\'s property unless otherwise agreed in writing.',
          empty: 'Inventory list is empty'
        };
      } else if (l === 'ru') {
        return {
          label: 'Приложение №2',
          title: 'Опись мебели и техники',
          heading: 'Примечания',
          n1: '1. Указанное имущество передается во временное пользование и подлежит возврату при прекращении Договора.',
          n2: '2. Не внесенное в опись имущество считается собственностью Арендатора, если не доказано иное.',
          empty: 'Опись пуста'
        };
      } else {
        return {
          label: 'დანართი №2',
          title: 'ავეჯისა და ტექნიკის ნუსხა',
          heading: 'შენიშვნები',
          n1: '1. ნუსხაში შეტანილი ნივთები გადაეცემა დამქირავებელს დროებით სარგებლობაში და ხელშეკრულების ვადის გასვლის ან შეწყვეტისას უბრუნდება გამქირავებელს.',
          n2: '2. ნუსხაში არშეტანილი ნივთი დამქირავებლის საკუთრებად ითვლება, თუ გამქირავებელი წერილობით სხვა რამეს არ დაადასტურებს.',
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


  // --- PDF EXPORTER ---
/**
 * PDF & Word Export Engine
 */

class PDFExporter {
  static prepareDocumentTitle(state) {
    const originalTitle = document.title;
    try {
      const landlord = (state && state.landlord && state.landlord.name) ? state.landlord.name.trim().replace(/\s+/g, '_') : 'ხელშეკრულება';
      const city = (state && state.meta && state.meta.city) ? state.meta.city.trim().replace(/\s+/g, '_') : '';
      const date = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
      
      const newTitle = `ხელშეკრულება_${landlord}${city ? '_' + city : ''}_${date}`;
      document.title = newTitle;

      const restoreTitle = () => {
        document.title = originalTitle;
        window.removeEventListener('afterprint', restoreTitle);
      };

      window.addEventListener('afterprint', restoreTitle);
      setTimeout(restoreTitle, 5000);
    } catch (err) {
      console.warn('Could not set custom document title', err);
    }
  }

  static printCurrentDocument(state) {
    this.prepareDocumentTitle(state);
    window.print();
  }

  static exportPDF(state, templates, mode = 'single') {
    this.prepareDocumentTitle(state);
    window.print();
  }

  static exportWordDocument(state) {
    const container = document.getElementById('preview-paper-container');
    if (!container) return;

    const date = (state && state.meta && state.meta.agreement_date) ? state.meta.agreement_date : new Date().toISOString().split('T')[0];
    const landlord = (state && state.landlord && state.landlord.name) ? state.landlord.name.trim().replace(/\s+/g, '_') : 'ხელშეკრულება';

    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>ხელშეკრულება_${landlord}_${date}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: 595.3pt 841.9pt; /* A4 */
            margin: 1.0in 1.0in 1.0in 1.0in;
            mso-header-margin: 35.4pt;
            mso-footer-margin: 35.4pt;
            mso-paper-source: 0;
          }
          div.Section1 { page: Section1; }
          body {
            font-family: 'Times New Roman', 'Noto Sans Georgian', Arial, sans-serif;
            font-size: 11pt;
            line-height: 1.4;
            color: #000000;
          }
          .a4-page {
            page-break-before: auto;
            page-break-after: always;
            margin-bottom: 25px;
          }
          .a4-page:last-child {
            page-break-after: auto !important;
          }
          .doc-header-block {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 2px solid #000000;
            padding-bottom: 8px;
          }
          .doc-title {
            text-align: center;
            font-size: 14pt;
            font-weight: bold;
            margin-bottom: 6px;
            text-transform: uppercase;
          }
          .annex-label {
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            color: #475569;
            margin-bottom: 4px;
          }
          .doc-meta-row {
            display: table;
            width: 100%;
            margin-top: 8px;
            font-size: 10.5pt;
          }
          .doc-meta-row > div {
            display: table-cell;
            width: 50%;
          }
          .doc-meta-row > div:last-child {
            text-align: right;
          }
          .section-title {
            font-size: 12pt;
            font-weight: bold;
            margin-top: 14px;
            margin-bottom: 6px;
            border-bottom: 1px solid #94a3b8;
            padding-bottom: 2px;
            text-transform: uppercase;
          }
          .clause-p {
            margin-bottom: 5px;
            text-align: justify;
          }
          .clause-num {
            font-weight: bold;
          }
          .doc-val {
            font-weight: bold;
          }
          .doc-missing {
            border-bottom: 1px dashed #000000;
            padding: 0 2px;
          }
          .doc-table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 10pt;
          }
          .doc-table th, .doc-table td {
            border: 1px solid #475569;
            padding: 5px 7px;
          }
          .doc-table th {
            background-color: #f1f5f9;
            font-weight: bold;
          }
          .doc-signatures-container {
            margin-top: 25px;
            display: table;
            width: 100%;
            table-layout: fixed;
          }
          .sig-box {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding: 5px 10px;
            border-top: 1px solid #000000;
          }
          .sig-title {
            font-size: 10pt;
            font-weight: bold;
          }
          .sig-name {
            font-size: 10pt;
            margin-bottom: 6px;
          }
          .sig-space {
            height: 40px;
          }
          .sig-img {
            max-height: 40px;
            max-width: 140px;
          }
          .sig-line {
            border-bottom: 1px dotted #94a3b8;
            height: 20px;
          }
          .bilingual-header-grid, .bilingual-clause-row {
            display: table;
            width: 100%;
            table-layout: fixed;
            margin-bottom: 8px;
          }
          .bi-col {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding: 0 10px;
            text-align: justify;
          }
          .annex-photos-grid {
            display: table;
            width: 100%;
            margin-top: 8px;
          }
          .annex-photo-thumb {
            max-height: 100px;
            max-width: 150px;
          }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${container.innerHTML}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + htmlContent], {
      type: 'application/msword;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ხელშეკრულება_${landlord}_${date}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}


  // --- FORM CONTROLLER ---
/**
 * Form Controller & Dynamic UI Management
 */


class FormController {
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
    this.validateForm();
    this.updateFormProgress();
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

        if (path === 'rent.amount') {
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

  syncRentAmounts(val) {
    if (!val) return;
    this.state.rent.first_month_rent = val;
    this.state.rent.last_month_rent = val;
    this.state.rent.deposit_amount = val;

    const firstInput = document.querySelector('[data-path="rent.first_month_rent"]');
    const lastInput = document.querySelector('[data-path="rent.last_month_rent"]');
    const depInput = document.querySelector('[data-path="rent.deposit_amount"]');
    if (firstInput) firstInput.value = val;
    if (lastInput) lastInput.value = val;
    if (depInput) depInput.value = val;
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
  }

  updateFormProgress() {
    const requiredChecks = [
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


  // --- MAIN APP CONTROLLER ---
/**
 * Main Application Orchestrator
 * Integrates Drafts, Presets, Bilingual Preview, Photos, Word Export, and Sharing
 */


class App {
  constructor() {
    this.templates = TEMPLATES;

    // Check if loaded from a share link
    const sharedData = LinkShare.loadFromShareLink();
    if (sharedData) {
      this.state = deepMerge(EMPTY_FORM_DATA, sharedData);
      StorageManager.saveData(this.state);
      this.showToast('ხელშეკრულება ჩაიტვირთა გაზიარებული ბმულიდან!');
    } else {
      this.state = StorageManager.loadData();
    }

    this.init();
  }

  init() {
    this.initUI();
    this.initSignatureModal();
    this.initAboutFaqModal();
    this.initServiceWorker();
  }

  initUI() {
    // 1. Language selector
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect) {
      langSelect.value = this.state.meta.uiLanguage || 'ka';
      langSelect.addEventListener('change', (e) => {
        this.setLanguage(e.target.value);
      });
    }

    // 2. Initialize Document Preview
    const previewContainer = document.getElementById('preview-paper-container');
    this.preview = new DocumentPreview(previewContainer, this.templates);

    // 3. Initialize Form Controller
    this.formController = new FormController(this.state, (updatedState) => {
      this.state = updatedState;
      this.preview.update(this.state);
      this.renderSignatureBoxes();
    });

    // Initial render
    this.preview.update(this.state);
    this.renderSignatureBoxes();
    this.renderPhotoThumbnails();
    this.applyTranslations(this.state.meta.uiLanguage || 'ka');
    this.initDraftsDropdown();
    this.initThemeManager();

    // 4. Quick Presets
    document.querySelectorAll('.btn-preset').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pType = e.currentTarget.getAttribute('data-preset');
        const pData = PresetsManager.getPreset(pType);
        const preservedMeta = {
          uiLanguage: this.state.meta.uiLanguage || 'ka',
          previewLanguage: this.state.meta.previewLanguage || 'ka',
          theme: this.state.meta.theme || 'system'
        };
        this.state = JSON.parse(JSON.stringify(pData));
        this.state.meta = Object.assign({}, this.state.meta, preservedMeta);
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.preset_applied']);
      });
    });

    // 5. Header Actions (Share Link, Word Export, Backup, Clear)
    const shareBtn = document.getElementById('btn-share-link');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const link = LinkShare.generateShareLink(this.state);
        navigator.clipboard.writeText(link).then(() => {
          this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.link_copied']);
        }).catch(() => {
          prompt('დააკოპირეთ ბმული:', link);
        });
      });
    }

    const wordBtn = document.getElementById('btn-export-word');
    if (wordBtn) {
      wordBtn.addEventListener('click', () => {
        PDFExporter.exportWordDocument(this.state);
      });
    }

    const clearBtn = document.getElementById('btn-clear-data');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.handleClearData());
    }

    const exportBackupBtn = document.getElementById('btn-export-backup');
    if (exportBackupBtn) {
      exportBackupBtn.addEventListener('click', () => {
        StorageManager.exportBackup(this.state);
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.backup_exported']);
      });
    }

    const importBackupInput = document.getElementById('import-backup-file');
    const importBackupBtn = document.getElementById('btn-import-backup');
    if (importBackupBtn && importBackupInput) {
      importBackupBtn.addEventListener('click', () => importBackupInput.click());
      importBackupInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          StorageManager.importBackup(e.target.files[0], (err, loadedData) => {
            if (err) {
              alert('Error importing JSON backup');
              return;
            }
            this.state = loadedData;
            this.formController.state = this.state;
            this.formController.updateAllFieldsFromState();
            this.preview.update(this.state);
            this.renderSignatureBoxes();
            this.renderPhotoThumbnails();
            this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.backup_imported']);
          });
        }
      });
    }

    // Photo Upload with Client-Side Compression (800px max, JPEG 0.65)
    const uploadPhotoBtn = document.getElementById('btn-upload-photo');
    const photoFileInput = document.getElementById('photo-file-input');
    if (uploadPhotoBtn && photoFileInput) {
      uploadPhotoBtn.addEventListener('click', () => photoFileInput.click());
      photoFileInput.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!this.state.handover.photos) this.state.handover.photos = [];

        for (const file of files) {
          if (!file.type.startsWith('image/')) continue;
          if (this.state.handover.photos.length >= 8) {
            const lang = this.state.meta.uiLanguage || 'ka';
            const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
            this.showToast(dict['msg.photo_limit_reached']);
            break;
          }
          try {
            const compressedBase64 = await this.compressImage(file, 800, 0.65);
            this.state.handover.photos.push(compressedBase64);
          } catch (err) {
            console.error('Photo compression error', err);
          }
        }
        StorageManager.saveData(this.state);
        this.renderPhotoThumbnails();
        this.preview.update(this.state);
        photoFileInput.value = '';
      });
    }

    // Export PDF & Print
    const printBtn = document.getElementById('btn-print-doc');
    if (printBtn) {
      printBtn.addEventListener('click', () => PDFExporter.printCurrentDocument(this.state));
    }

    const pdfBtn = document.getElementById('btn-export-pdf');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => PDFExporter.exportPDF(this.state, this.templates, 'single'));
    }

    // Mobile tabs switching
    const tabFormBtn = document.getElementById('tab-form-btn');
    const tabPrevBtn = document.getElementById('tab-preview-btn');
    const formCol = document.getElementById('form-column');
    const prevCol = document.getElementById('preview-column');
    const floatingFab = document.getElementById('floating-preview-fab');

    const activateFormTab = () => {
      if (tabFormBtn) tabFormBtn.classList.add('active');
      if (tabPrevBtn) tabPrevBtn.classList.remove('active');
      if (formCol) formCol.classList.add('active-tab');
      if (prevCol) prevCol.classList.remove('active-tab');
    };

    const activatePreviewTab = () => {
      if (tabPrevBtn) tabPrevBtn.classList.add('active');
      if (tabFormBtn) tabFormBtn.classList.remove('active');
      if (prevCol) prevCol.classList.add('active-tab');
      if (formCol) formCol.classList.remove('active-tab');
      requestAnimationFrame(() => {
        setTimeout(() => this.preview.fitToWidth(), 40);
        setTimeout(() => this.preview.fitToWidth(), 150);
      });
    };

    if (tabFormBtn) tabFormBtn.addEventListener('click', activateFormTab);
    if (tabPrevBtn) tabPrevBtn.addEventListener('click', activatePreviewTab);
    if (floatingFab) floatingFab.addEventListener('click', activatePreviewTab);

    // Mobile Preview Bottom Dock Actions
    const dockPdfBtn = document.getElementById('mobile-dock-pdf');
    if (dockPdfBtn) {
      dockPdfBtn.addEventListener('click', () => PDFExporter.exportPDF(this.state, this.templates, 'single'));
    }

    const dockPrintBtn = document.getElementById('mobile-dock-print');
    if (dockPrintBtn) {
      dockPrintBtn.addEventListener('click', () => PDFExporter.printCurrentDocument(this.state));
    }

    const dockShareBtn = document.getElementById('mobile-dock-share');
    if (dockShareBtn) {
      dockShareBtn.addEventListener('click', () => {
        const link = LinkShare.generateShareLink(this.state);
        navigator.clipboard.writeText(link).then(() => {
          this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.link_copied']);
        }).catch(() => {
          prompt('დააკოპირეთ ბმული:', link);
        });
      });
    }

    // Mobile Action Drawer / Bottom Sheet
    this.initMobileDrawer();
  }

  initMobileDrawer() {
    const drawer = document.getElementById('mobile-menu-drawer');
    const btnOpen = document.getElementById('btn-mobile-menu');
    const btnClose = document.getElementById('btn-close-drawer');

    const openDrawer = () => {
      if (drawer) {
        drawer.classList.add('open');
        this.syncDrawerStates();
      }
    };

    const closeDrawer = () => {
      if (drawer) drawer.classList.remove('open');
    };

    if (btnOpen) btnOpen.addEventListener('click', openDrawer);
    if (btnClose) btnClose.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }

    // Theme selector in drawer
    document.querySelectorAll('.drawer-btn-theme').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme-val');
        this.applyTheme(theme);
        const themeSelect = document.getElementById('theme-select');
        if (themeSelect) themeSelect.value = theme;
        this.syncDrawerStates();
      });
    });

    // Language selector in drawer
    document.querySelectorAll('.drawer-btn-lang').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-val');
        this.setLanguage(lang);
        const langSelect = document.getElementById('ui-lang-select');
        if (langSelect) langSelect.value = lang;
        this.syncDrawerStates();
      });
    });

    // Document Language selector in drawer (5 variants)
    document.querySelectorAll('.drawer-btn-doc-lang').forEach(btn => {
      btn.addEventListener('click', () => {
        const dLang = btn.getAttribute('data-doc-lang-val');
        this.setDocumentLanguage(dLang);
      });
    });

    // Drawer action buttons
    const drawerShare = document.getElementById('drawer-btn-share');
    if (drawerShare) {
      drawerShare.addEventListener('click', () => {
        closeDrawer();
        const shareBtn = document.getElementById('btn-share-link');
        if (shareBtn) shareBtn.click();
      });
    }

    const drawerWord = document.getElementById('drawer-btn-word');
    if (drawerWord) {
      drawerWord.addEventListener('click', () => {
        closeDrawer();
        const wordBtn = document.getElementById('btn-export-word');
        if (wordBtn) wordBtn.click();
      });
    }

    const drawerExportBackup = document.getElementById('drawer-btn-export-backup');
    if (drawerExportBackup) {
      drawerExportBackup.addEventListener('click', () => {
        closeDrawer();
        const expBtn = document.getElementById('btn-export-backup');
        if (expBtn) expBtn.click();
      });
    }

    const drawerImportBackup = document.getElementById('drawer-btn-import-backup');
    if (drawerImportBackup) {
      drawerImportBackup.addEventListener('click', () => {
        closeDrawer();
        const impBtn = document.getElementById('btn-import-backup');
        if (impBtn) impBtn.click();
      });
    }

    const drawerClear = document.getElementById('drawer-btn-clear');
    if (drawerClear) {
      drawerClear.addEventListener('click', () => {
        closeDrawer();
        this.handleClearData();
      });
    }

    const drawerLoadSample = document.getElementById('drawer-btn-load-sample');
    if (drawerLoadSample) {
      drawerLoadSample.addEventListener('click', () => {
        closeDrawer();
        const pData = PresetsManager.getPreset('standard');
        const preservedMeta = {
          uiLanguage: this.state.meta.uiLanguage || 'ka',
          previewLanguage: this.state.meta.previewLanguage || 'ka',
          theme: this.state.meta.theme || 'system'
        };
        this.state = JSON.parse(JSON.stringify(pData));
        this.state.meta = Object.assign({}, this.state.meta, preservedMeta);
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(UI_TRANSLATIONS[this.state.meta.uiLanguage]['msg.sample_loaded'] || 'სანიმუშო მონაცემები ჩაიტვირთა!');
      });
    }
  }

  syncDrawerStates() {
    const currentTheme = localStorage.getItem('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
    document.querySelectorAll('.drawer-btn-theme').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme-val') === currentTheme);
    });

    const currentLang = (this.state && this.state.meta && this.state.meta.uiLanguage) || 'ka';
    document.querySelectorAll('.drawer-btn-lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-val') === currentLang);
    });

    const currentDocLang = (this.state && this.state.meta && this.state.meta.previewLanguage) || 'ka';
    document.querySelectorAll('.drawer-btn-doc-lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-doc-lang-val') === currentDocLang);
    });
  }

  setDocumentLanguage(lang) {
    this.state.meta.previewLanguage = lang;
    StorageManager.saveData(this.state);
    const prevLangSelect = document.getElementById('preview-lang-select');
    if (prevLangSelect && prevLangSelect.value !== lang) {
      prevLangSelect.value = lang;
    }
    const formDocLangSelect = document.querySelector('[data-path="meta.previewLanguage"]');
    if (formDocLangSelect && formDocLangSelect.value !== lang) {
      formDocLangSelect.value = lang;
    }
    this.syncDrawerStates();
    this.preview.update(this.state);
  }

  initDraftsDropdown() {
    const draftsSelect = document.getElementById('drafts-select');
    const btnNewDraft = document.getElementById('btn-new-draft');
    if (!draftsSelect) return;

    const drafts = DraftsManager.listDrafts();
    const activeId = DraftsManager.getActiveDraftId();

    draftsSelect.innerHTML = '';
    drafts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d.name;
      if (d.id === activeId) opt.selected = true;
      draftsSelect.appendChild(opt);
    });

    draftsSelect.addEventListener('change', (e) => {
      const targetId = e.target.value;
      const allDrafts = DraftsManager.listDrafts();
      const selected = allDrafts.find(d => d.id === targetId);
      if (selected) {
        DraftsManager.setActiveDraftId(targetId);
        this.state = deepMerge(EMPTY_FORM_DATA, selected.data);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.showToast(`ჩაიტვირთა: ${selected.name}`);
      }
    });

    if (btnNewDraft) {
      btnNewDraft.addEventListener('click', () => {
        const name = prompt('შეიყვანეთ ახალი ხელშეკრულების სახელი:', `ხელშეკრულება #${drafts.length + 1}`);
        if (!name) return;
        const newD = DraftsManager.createNewDraft(name);
        this.state = getEmptyFormData({
          uiLanguage: this.state.meta.uiLanguage || 'ka',
          previewLanguage: this.state.meta.previewLanguage || 'ka',
          theme: this.state.meta.theme || 'system'
        });
        StorageManager.saveData(this.state);
        this.formController.state = this.state;
        this.formController.updateAllFieldsFromState();
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        this.renderPhotoThumbnails();
        this.initDraftsDropdown();
        this.initThemeManager();
        this.showToast(`შეიქმნა: ${newD.name}`);
      });
    }
  }

  renderPhotoThumbnails() {
    const container = document.getElementById('photos-thumbnails-container');
    if (!container) return;
    container.innerHTML = '';

    const photos = this.state.handover.photos || [];
    photos.forEach((src, idx) => {
      const card = document.createElement('div');
      card.className = 'photo-card-item';
      card.innerHTML = `
        <img src="${src}" alt="Attachment ${idx + 1}" />
        <button type="button" class="btn-del-photo" title="წაშლა">✕</button>
      `;
      card.querySelector('.btn-del-photo').addEventListener('click', () => {
        this.state.handover.photos.splice(idx, 1);
        StorageManager.saveData(this.state);
        this.renderPhotoThumbnails();
        this.preview.update(this.state);
      });
      container.appendChild(card);
    });
  }

  renderSignatureBoxes() {
    const container = document.getElementById('signature-boxes-container');
    if (!container) return;
    container.innerHTML = '';

    const lang = this.state.meta.uiLanguage || 'ka';
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;

    // Landlord box
    const lBox = document.createElement('div');
    lBox.className = 'sig-card';
    const landlordName = this.state.landlord.name || '...';
    lBox.innerHTML = `
      <h4>${dict['sig.landlord_sign']} (${landlordName})</h4>
      <div class="sig-status">${this.state.landlord.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
      <button type="button" class="btn-secondary" id="btn-sign-landlord">${dict['sig.open_pad']}</button>
    `;
    lBox.querySelector('#btn-sign-landlord').addEventListener('click', () => this.openSignatureModal('landlord'));
    container.appendChild(lBox);

    // Tenant boxes
    this.state.tenants.forEach((tenant, idx) => {
      const tBox = document.createElement('div');
      tBox.className = 'sig-card';
      const label = this.state.tenants.length > 1 ? `${dict['sig.tenant_sign']} #${idx + 1}` : dict['sig.tenant_sign'];
      tBox.innerHTML = `
        <h4>${label} (${tenant.name || '...'})</h4>
        <div class="sig-status">${tenant.signature ? '✓ ' + dict['sig.has_signature'] : ''}</div>
        <button type="button" class="btn-secondary" id="btn-sign-tenant-${idx}">${dict['sig.open_pad']}</button>
      `;
      tBox.querySelector(`#btn-sign-tenant-${idx}`).addEventListener('click', () => this.openSignatureModal({ type: 'tenant', idx }));
      container.appendChild(tBox);
    });
  }

  setLanguage(lang) {
    this.state.meta.uiLanguage = lang;
    StorageManager.saveData(this.state);
    const langSelect = document.getElementById('ui-lang-select');
    if (langSelect && langSelect.value !== lang) {
      langSelect.value = lang;
    }
    this.syncDrawerStates();
    this.applyTranslations(lang);
    this.formController.renderDynamicTenants();
    this.formController.renderDynamicOccupants();
    this.formController.renderDynamicInventory();
    this.formController.renderDynamicDefects();
    this.formController.validateForm();
    this.formController.updateFormProgress();
    this.renderSignatureBoxes();
  }

  compressImage(file, maxDimension = 800, quality = 0.65) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  applyTranslations(lang) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.ka;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
  }

  initAboutFaqModal() {
    const modal = document.getElementById('about-faq-modal');
    if (!modal) return;

    const tabBtns = modal.querySelectorAll('.about-tab-btn');
    const tabPanes = modal.querySelectorAll('.about-tab-pane');

    const switchTab = (targetId) => {
      tabBtns.forEach(b => {
        if (b.getAttribute('data-target-pane') === targetId) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      tabPanes.forEach(p => {
        if (p.id === targetId) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
    };

    const openAboutBtn = document.getElementById('footer-btn-about');
    if (openAboutBtn) {
      openAboutBtn.addEventListener('click', () => {
        switchTab('pane-about');
        modal.classList.add('open');
      });
    }

    const openFaqBtn = document.getElementById('footer-btn-faq');
    if (openFaqBtn) {
      openFaqBtn.addEventListener('click', () => {
        switchTab('pane-faq');
        modal.classList.add('open');
      });
    }

    const drawerBtn = document.getElementById('drawer-btn-about-faq');
    if (drawerBtn) {
      drawerBtn.addEventListener('click', () => {
        modal.classList.add('open');
        const drawer = document.getElementById('mobile-menu-drawer');
        if (drawer) drawer.classList.remove('open');
      });
    }

    const closeBtn = document.getElementById('btn-close-about-faq');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });

    // Tab switching inside modal
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = e.currentTarget.getAttribute('data-target-pane');
        switchTab(targetId);
      });
    });

    // FAQ Accordion Toggles
    const accordionContainer = document.getElementById('faq-accordion-container');
    if (accordionContainer) {
      accordionContainer.querySelectorAll('.faq-accordion-header').forEach(header => {
        header.addEventListener('click', () => {
          const item = header.closest('.faq-accordion-item');
          item.classList.toggle('open');
        });
      });
    }

    // FAQ Search & Filter
    const searchInput = document.getElementById('faq-search-input');
    const filterChips = modal.querySelectorAll('.faq-chip');
    const emptyState = document.getElementById('faq-empty-state');
    let activeFilter = 'all';

    const runFilter = () => {
      const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
      const items = accordionContainer ? accordionContainer.querySelectorAll('.faq-accordion-item') : [];
      let visibleCount = 0;

      items.forEach(item => {
        const cat = item.getAttribute('data-faq-category');
        const text = item.textContent.toLowerCase();
        const matchesCategory = activeFilter === 'all' || cat === activeFilter;
        const matchesQuery = !query || text.includes(query);

        if (matchesCategory && matchesQuery) {
          item.style.display = 'block';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', runFilter);
    }

    filterChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        filterChips.forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
        activeFilter = e.currentTarget.getAttribute('data-faq-filter');
        runFilter();
      });
    });
  }

  handleClearData() {
    const dict = UI_TRANSLATIONS[this.state.meta.uiLanguage] || UI_TRANSLATIONS.ka;
    if (confirm(dict['msg.confirm_clear'])) {
      const preservedMeta = {
        uiLanguage: this.state.meta.uiLanguage || 'ka',
        previewLanguage: this.state.meta.previewLanguage || 'ka',
        theme: this.state.meta.theme || 'system'
      };
      this.state = getEmptyFormData(preservedMeta);
      StorageManager.saveData(this.state);
      this.formController.state = this.state;
      this.formController.updateAllFieldsFromState();
      this.preview.update(this.state);
      this.renderSignatureBoxes();
      this.renderPhotoThumbnails();
      this.showToast(dict['msg.cleared_ok']);
    }
  }

  initSignatureModal() {
    const modal = document.getElementById('signature-modal');
    const canvas = document.getElementById('signature-canvas');
    if (!modal || !canvas) return;

    this.sigPad = new SignaturePad(canvas);
    this.currentSigTarget = null;

    const clearBtn = document.getElementById('modal-sig-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => this.sigPad.clear());

    const saveBtn = document.getElementById('modal-sig-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const dataUrl = this.sigPad.toDataURL();
        if (this.currentSigTarget === 'landlord') {
          this.state.landlord.signature = dataUrl;
        } else if (this.currentSigTarget && this.currentSigTarget.type === 'tenant') {
          this.state.tenants[this.currentSigTarget.idx].signature = dataUrl;
        }
        StorageManager.saveData(this.state);
        this.preview.update(this.state);
        this.renderSignatureBoxes();
        modal.classList.remove('open');
      });
    }

    const closeBtn = document.getElementById('modal-sig-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    }
  }

  openSignatureModal(target) {
    const modal = document.getElementById('signature-modal');
    if (!modal) return;
    this.currentSigTarget = target;
    modal.classList.add('open');
    setTimeout(() => {
      this.sigPad.setupCanvas();
      if (target === 'landlord' && this.state.landlord.signature) {
        this.sigPad.loadDataURL(this.state.landlord.signature);
      } else if (target && target.type === 'tenant' && this.state.tenants[target.idx] && this.state.tenants[target.idx].signature) {
        this.sigPad.loadDataURL(this.state.tenants[target.idx].signature);
      } else {
        this.sigPad.clear();
      }
    }, 100);
  }

  showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast-alert';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  initServiceWorker() {
    // Only register ServiceWorker and Web Manifest if hosted via HTTP/HTTPS (file:// doesn't support SW/Manifest)
    if (window.location.protocol.startsWith('http')) {
      // Dynamically attach manifest if not already present in HTML
      if (!document.querySelector('link[rel="manifest"]')) {
        const manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        manifestLink.href = 'manifest.json';
        document.head.appendChild(manifestLink);
      }

      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js').catch(() => {
            // Silently ignore if offline
          });
        });
      }
    }
  }

  initThemeManager() {
    const savedTheme = localStorage.getItem('legal_contract_theme') || (this.state && this.state.meta && this.state.meta.theme) || 'system';
    this.applyTheme(savedTheme);

    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
      themeSelect.value = savedTheme;
      themeSelect.addEventListener('change', (e) => {
        const theme = e.target.value;
        this.applyTheme(theme);
      });
    }

    // Listen to system OS theme changes
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const currentTheme = localStorage.getItem('legal_contract_theme') || 'system';
        if (currentTheme === 'system') {
          this.applyTheme('system');
        }
      });
    } catch (err) {}
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('legal_contract_theme', theme);
    if (this.state && this.state.meta) {
      this.state.meta.theme = theme;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
  } catch (e) {
    console.error('App initialization error:', e);
  }
});

})();
