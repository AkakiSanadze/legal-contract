/**
 * Embedded Templates Module - Works seamlessly with file:// and http://
 */

export const TEMPLATES = {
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
          "text": "დამქირავებელი ვალდებულია: ა) გამოიყენოს ბინა მხოლოდ საცხოვრებელი მიზნით; ბ) დაიცვას სანიტარულ-ჰიგიენური, უსაფრთხოებისა და ხანძარსაწინააღმდეგო ნორმები, აგრეთვე კორპუსის შინაგანაწესი; გ) გაუფრთხილდეს ბინას, ავეჯსა და ტექნიკას და არ დაუშვას მათი გაუარესება ბუნებრივი ცვეთის გათვალისწინებით; დ) დროულად გადაიხადოს ქირა და ამ ხელშეკრულებით მასზე დაკისრებული სხვა გადასახდელები; ე) დაუყოვნებლივ შეატყობინოს გამქირავებელს ავარიის, არსებითი გაუმართაობის ან მესამე პირის მიერ უფლების წაყენების შესახებ; ვ) არ დაარღვიოს მეზობლების მშვიდობა, მათ შორის {{quiet_hours}} საათებში არ გამოსცეს ისეთი ხმაური, რომელიც არღვევს საცხოვრებელი გარემოს ჩვეულ პირობებს; ზ) ხელშეკრულების ვადის გასვლის ან შეწყვეტისას დააბრუნოს ბინა სუფთა, გამოსაყენებლად ვარგის მდგომარეობაში, გასაღებების სრული რაოდენობით, ბუნებრივი ცვეთის გათვალისწინებით."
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
          "text": "ბინის ან მისი ნაწილის ქვექირავნობით გადაცემა, მესამე პირისათვის უსასყიდლოდ დათმობა, აგრეთვე მოკლევადიანი გაქირავების პლატფორმებზე, მათ შორის Airbnb-სა და Booking-ზე, განთავსება {{clause_5_3_text}} გამქირავებლის წინასწარი წერილობითი თანხმობის გარეშე."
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
          "text": "თუ არცერთი მხარე ვადის ამოწურვამდე არანაკლებ {{term.notice_period_days}} კალენდარული დღით ადრე არ აცნობებს მეორე მხარეს ხელშეკრულების არგაგრძელების შესახებ, ხელშეკრულება გრძელდება განუსაზღვრელი ვადით, თვე-თვეზე, იმავე პირობებით. ასეთ შემთხვევაში ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს მეორე მხარისათვის {{term.notice_period_days}} კალენდარული დღით ადრე გაგზავნილი წერილობითი შეტყობინებით."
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
          "text": "გამქირავებელი უფლებამოსილია ხელშეკრულება დაუყოვნებლივ, წერილობითი შეტყობინებით შეწყვიტოს, თუ დამქირავებელი: ა) ქირას ან ამ ხელშეკრულებით გათვალისწინებულ სხვა არსებით გადასახდელს არ იხდის 10 (ათი) კალენდარულ დღეზე მეტი ვადით; ბ) ბინას იყენებს არასაცხოვრებელი მიზნით; გ) არღვევს {{ref:5.1}} პუნქტს (ქვექირავნობა / მოკლევადიანი გაქირავება); დ) ბინაში დააბინავებს პირს {{ref:1.6}} პუნქტის დარღვევით; ე) ბინაში ახორციელებს უკანონო საქმიანობას."
        },
        {
          "id": "8.2",
          "text": "გამქირავებელი უფლებამოსილია ხელშეკრულება შეწყვიტოს წერილობითი გაფრთხილებისა და გამოსასწორებლად მიცემული 5 (ხუთი) კალენდარული დღის უშედეგოდ გასვლის შემდეგ, თუ დამქირავებელი: ა) აყენებს ბინას ან კორპუსს მატერიალურ ზიანს; ბ) განმეორებით არღვევს მეზობლების მშვიდობას; გ) არღვევს {{ref:5.2}} ან {{ref:5.3}} პუნქტს."
        },
        {
          "id": "8.3",
          "text": "დამქირავებელი უფლებამოსილია ხელშეკრულება წერილობითი შეტყობინებით შეწყვიტოს, თუ: ა) ბინა საცხოვრებლად უვარგისი გახდა გამქირავებლის ბრალით ან ისეთი მიზეზით, რომელიც დამქირავებელს არ ეკისრება; ბ) გამქირავებელი არსებითად ზღუდავს ბინით სარგებლობას; გ) გამქირავებელი, წერილობითი შეტყობინების შემდეგ, გონივრულ ვადაში არ აღმოფხვრის ისეთ ავარიას ან ნაკლს, რომელიც შეუძლებელს ხდის ნორმალურ საცხოვრებელ სარგებლობას."
        },
        {
          "id": "8.4",
          "text": "{{ref:8.1}} და {{ref:8.2}} პუნქტებით შეწყვეტისას დამქირავებელი ვალდებულია ბინა გაათავისუფლოს შეტყობინებიდან 5 (ხუთი) კალენდარული დღის ვადაში, გადაიხადოს სარგებლობის ფაქტობრივი პერიოდის ქირა და კომუნალური გადასახადები და დააბრუნოს გასაღებები."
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
          "text": "თუ დაუძლეველი ძალის გარემოება გრძელდება 60 (სამოცი) კალენდარულ დღეზე მეტ ხანს, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობითი შეტყობინებით. ასეთ შემთხვევაში ხდება ფაქტობრივი სარგებლობის პერიოდის ანგარიშსწორება, ხოლო დეპოზიტი უბრუნდება ამ ხელშეკრულების {{ref:2.6}}–{{ref:2.8}} პუნქტების შესაბამისად."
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
          "text": "თუ ხელშეკრულების ვადა აღემატება ერთ წელს, მხარეები უფლებამოსილნი არიან იგი დაარეგისტრირონ საჯარო რეესტრში. რეგისტრაციის ხარჯს ფარავს {{clause_12_6_cost_bearer}}. რეგისტრაციის გარეშეც ხელშეკრულება ძალაშია მხარეებს შორის."
        },
        {
          "id": "12.7",
          "text": "ხელშეკრულების განუყოფელი ნაწილია: {{included_annexes_summary}}."
        },
        {
          "id": "12.8",
          "text": "{{contract_language_clause}}"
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
          "text": "If neither party notifies the other of non-renewal at least {{term.notice_period_days}} calendar days before expiration, the Agreement automatically rolls over to a month-to-month basis on the same terms. In such case, either party may terminate with a {{term.notice_period_days}} calendar days prior written notice."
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
          "text": "The Landlord may terminate this Agreement immediately with written notice if the Tenant: a) Fails to pay rent or essential charges for more than 10 (ten) calendar days; b) Uses the Apartment for non-residential purposes; c) Violates clause {{ref:5.1}} (unauthorized sublease/Airbnb); d) Accommodates unauthorized persons in breach of clause {{ref:1.6}}; e) Conducts unlawful or illicit activities."
        },
        {
          "id": "8.2",
          "text": "The Landlord may terminate upon written warning and failure to cure within 5 (five) calendar days if the Tenant: a) Causes physical damage to the property or building; b) Repeatedly disturbs neighbors' peace; c) Breaches clause {{ref:5.2}} (pets) or {{ref:5.3}} (smoking)."
        },
        {
          "id": "8.3",
          "text": "The Tenant may terminate with written notice if: a) The Apartment becomes uninhabitable due to Landlord's fault or external force; b) Landlord materially obstructs use; c) Landlord fails within reasonable time to remediate severe defects preventing normal living."
        },
        {
          "id": "8.4",
          "text": "Upon termination under clauses {{ref:8.1}} or {{ref:8.2}}, the Tenant shall vacate the Apartment within 5 (five) calendar days, pay rent for actual occupancy and all utilities, and return keys."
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
          "text": "If Force Majeure persists for more than 60 (sixty) calendar days, either party may terminate upon written notice. Accounts for actual occupancy will be settled and the deposit refunded pursuant to clauses {{ref:2.6}}–{{ref:2.8}}."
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
          "text": "{{contract_language_clause}}"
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
          "text": "Арендодатель передает Арендатору во временное возмездное пользование жилое помещение (квартиру), расположенное по адресу: {{address}}, кадастровый код: {{cadastral_code}} (далее — «Квартира»)."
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
          "text": "В течение 7 (семи) рабочих дней после возврата Квартиры и подписания Акта приёма-передачи Арендодатель возвращает депозит либо предоставляет письменный обоснованный расчет удержаний. В ожидании итоговых коммунальных счетов Арендодатель вправе временно удержать разумную сумму сроком не более 30 (тридцати) календарных дней с момента возврата Квартиры; остаток возвращается незамедлительно."
        },
        {
          "id": "2.8",
          "text": "Если сумма удержаний превышает размер депозита, Арендатор обязан возместить разницу в течение 5 (пяти) рабочих дней со дня предъявления расчета."
        },
        {
          "id": "2.9",
          "text": "В случае просрочки оплаты аренды или иных платежей Арендатор выплачивает неустойку (пеню) в размере 0,1% (ноль целых одна десятая процента) от суммы задолженности за каждый день просрочки. Общий размер неустойки не может превышать 20% от суммы долга. Начисление неустойки не освобождает Арендатора от исполнения основного обязательства."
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
          "text": "Налог на имущество, взносы на капитальный ремонт и расходы товарищества собственников, не являющиеся текущими коммунальными услугами, возлагаются на Арендодателя, если стороны письменно не договорились об ином."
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
          "text": "Арендатор обязан: а) использовать Квартиру только для проживания; б) соблюдать санитарные, пожарные нормы и правила дома; в) бережно относиться к имуществу и технике; г) вовремя вносить аренду и коммунальные платежи; д) незамедлительно сообщать об авариях; е) соблюдать тишину в период {{quiet_hours}}; ж) по окончании срока вернуть Квартиру в чистом и исправном состоянии со всеми ключами."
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
          "text": "Перепланировка, покраска стен, замена замков или вмешательство в инженерные сети разрешены только с предварительного письменного согласия Арендодателя. Улучшения, произведенные Арендатором, остаются в Квартире и компенсации не подлежат, если письменно не согласовано иное."
        },
        {
          "id": "5.6",
          "text": "Арендодатель передает Арендатору {{keys_apartment}} шт. ключей от квартиры и {{keys_building}} шт. ключей/чипов от подъезда/лифта. Изготовление дубликатов без согласия запрещено. В случае разрешенной замены замка копия нового ключа передается также Арендодателю."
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
          "text": "Пользование Квартирой начинается с момента подписания Акта приёма-передачи, если в Акте не указана иная дата."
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
          "text": "В течение срока действия стороны не вправе в одностороннем порядке без оснований расторгать договор, кроме случаев, предусмотренных законом или данным договором. Досрочное расторжение допускается по письменному соглашению сторон."
        },
        {
          "id": "7.3",
          "text": "Если ни одна из сторон не уведомит о непродлении не менее чем за {{term.notice_period_days}} календарных дней до окончания срока, договор автоматически продлевается на неопределенный срок помесячно на тех же условиях. В этом случае расторжение допускается с письменным уведомлением за {{term.notice_period_days}} календарных дней."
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
          "text": "Арендодатель вправе расторгнуть договор немедленно с письменным уведомлением, если Арендатор: а) задерживает оплату аренды или иных предусмотренных настоящим договором существенных платежей более чем на 10 (десять) календарных дней; б) использует Квартиру не по назначению; в) нарушает п. {{ref:5.1}} (субаренда); г) вселяет посторонних лиц в нарушение п. {{ref:1.6}}; д) ведет незаконную деятельность."
        },
        {
          "id": "8.2",
          "text": "Арендодатель вправе расторгнуть договор после письменного предупреждения и истечения 5 (пяти) календарных дней на исправление, если Арендатор: а) причиняет ущерб имуществу; б) регулярно нарушает покой соседей; в) нарушает правила о животных или курении (п. {{ref:5.2}}, {{ref:5.3}})."
        },
        {
          "id": "8.3",
          "text": "Арендатор вправе расторгнуть договор, если: а) Квартира стала непригодной для проживания не по его вине; б) Арендодатель существенно препятствует пользованию; в) Арендодатель не устраняет критические аварии."
        },
        {
          "id": "8.4",
          "text": "При расторжении по п. {{ref:8.1}} или {{ref:8.2}} Арендатор обязан освободить Квартиру в течение 5 (пяти) календарных дней со дня уведомления, оплатить арендную плату за фактический период пользования и коммунальные платежи, а также вернуть ключи."
        },
        {
          "id": "8.5",
          "text": "При досрочном освобождении Квартиры Арендатором без предусмотренных настоящим договором оснований или письменного согласия сторон, либо без соблюдения сроков уведомления Арендодатель вправе полностью удержать депозит в качестве штрафа. Это не исключает права требовать возмещения иного ущерба."
        },
        {
          "id": "8.6",
          "text": "При неосвобождении Квартиры по истечении срока или после расторжения договора Арендатор выплачивает за каждый день просрочки двойную суточную арендную плату (месячная арендная плата ÷ 30 × 2), а также коммунальные расходы. Это не означает продления договора."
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
          "text": "Электронное письмо считается доставленным на следующий рабочий день после отправки, если не поступило автоматическое уведомление о невозможности доставки. Уведомление, врученное под расписку, считается доставленным в день вручения."
        },
        {
          "id": "9.3",
          "text": "Об изменении контактов стороны уведомляют друг друга в письменной форме в течение 3 (трех) рабочих дней. Риск неуведомления несет сторона, не обновившая данные."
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
          "text": "При длительности форс-мажора свыше 60 (шестидесяти) календарных дней любая сторона вправе расторгнуть договор путем письменного уведомления с проведением взаиморасчета за фактический период пользования и возвратом депозита по п. {{ref:2.6}}–{{ref:2.8}}."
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
          "text": "Если срок аренды превышает один год, Стороны вправе зарегистрировать договор в Публичном реестре. Сторона, несущая расходы на регистрацию: {{clause_12_6_cost_bearer}}. Договор действителен между сторонами и без регистрации."
        },
        {
          "id": "12.7",
          "text": "Неотъемлемой частью договора являются: {{included_annexes_summary}}."
        },
        {
          "id": "12.8",
          "text": "{{contract_language_clause}}"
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

export const COMMERCIAL_TEMPLATES = {
  ka: {
    "meta": {
      "title": "კომერციული ფართის იჯარის ხელშეკრულება",
      "language": "ka",
      "jurisdiction": "საქართველო",
      "annex1_title": "დანართი №1 — ფართის მიღება-ჩაბარების აქტი",
      "annex2_title": "დანართი №2 — ინვენტარის ნუსხა",
      "annex3_title": "დანართი №3 — თავდებობის ხელშეკრულება"
    },
    "sections": [
      {
        "id": "header",
        "type": "commercial_header"
      },
      {
        "id": "parties",
        "type": "commercial_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. ხელშეკრულების საგანი და ქონების აღწერა",
        "clauses": [
          {
            "id": "1.1",
            "text": "მეიჯარე გადასცემს, ხოლო მოიჯარე იღებს დროებით სასყიდლიან სარგებლობაში (იჯარით) მეიჯარის კანონიერ საკუთრებაში/მფლობელობაში არსებულ არასაცხოვრებელ/კომერციულ უძრავ ქონებას, მდებარეს მისამართზე: {{address}}, საკადასტრო კოდი: {{cadastral_code}}, საკადასტრო დანიშნულება: {{commercial.cadastral_purpose}} (შემდგომში „ფართი“)."
          },
          {
            "id": "1.2",
            "text": "ფართის საერთო ფართობი შეადგენს {{area}} კვ.მ-ს. იგი მდებარეობს {{floor}} სართულზე. {{commercial_additional_area_clause}}"
          },
          {
            "id": "1.3",
            "text": "მოიჯარეს, ფართით სარგებლობის ფარგლებში, უფლება აქვს გამოიყენოს შენობის/კომპლექსის საერთო სარგებლობის ფართები და კომუნიკაციები ჩვეულებრივი დანიშნულებით, შინაგანაწესის დაცვით: {{commercial.common_areas}}."
          },
          {
            "id": "1.4",
            "text": "ფართთან ერთად მოიჯარეს სარგებლობაში გადაეცემა მიღება-ჩაბარების აქტში (დანართი №1) და ინვენტარის ნუსხაში (დანართი №2) მითითებული მოწყობილობები, ავეჯი და ინვენტარი."
          },
          {
            "id": "1.5",
            "text": "მეიჯარე ადასტურებს, რომ: ა) არის ფართის მესაკუთრე ან მისი იჯარით გადაცემის კანონიერად უფლებამოსილი პირი; ბ) ხელშეკრულების დადების მომენტისთვის არ არსებობს ისეთი სამართლებრივი დაბრკოლება, იპოთეკა, ყადაღა, სერვიტუტი ან მესამე პირის უფლება, რომელიც მოიჯარეს შეუძლებელს გაუხდიდა ფართით შეთანხმებული მიზნით სარგებლობას, გარდა ამ ხელშეკრულებაში პირდაპირ მითითებულისა; გ) ფართის საკადასტრო/ფუნქციური დანიშნულება იძლევა {{ref:2.1}} პუნქტში მითითებული საქმიანობის განხორციელების შესაძლებლობას, ხოლო კონკრეტული საქმიანობის ლიცენზია/ნებართვა მოიჯარის ვალდებულებაა."
          },
          {
            "id": "1.6",
            "text": "ფართი გადაეცემა იმ მდგომარეობით, რაც დაფიქსირებულია მიღება-ჩაბარების აქტში. მოიჯარემ ფართი დაათვალიერა, იცის მისი ფაქტობრივი მდგომარეობა და უარს ამბობს იმ ნაკლზე პრეტენზიაზე, რომელიც დათვალიერებისას აშკარა იყო ან აქტშია აღწერილი."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. იჯარის მიზანი და სარგებლობის პირობები",
        "clauses": [
          {
            "id": "2.1",
            "text": "ფართი გამოიყენება მხოლოდ კომერციული/სამეწარმეო საქმიანობისთვის, კერძოდ: {{commercial.business_purpose}}. სხვა მიზნით, მათ შორის საცხოვრებლად ან {{ref:2.1}} პუნქტში არმითითებული საქმიანობისთვის გამოყენება დაუშვებელია მეიჯარის წინასწარი წერილობითი თანხმობის გარეშე."
          },
          {
            "id": "2.2",
            "text": "მოიჯარე საკუთარი ხარჯით და პასუხისმგებლობით იღებს ყველა ლიცენზიას, ნებართვას, სანიტარულ, ხანძარსაწინააღმდეგო, გარემოსდაცვით და მუნიციპალურ თანხმობას, რომელიც საჭიროა {{ref:2.1}} პუნქტში მითითებული საქმიანობისთვის. მეიჯარე არ აგებს პასუხს მოიჯარის საქმიანობის ლიცენზირებაზე, თუ კანონით პირდაპირ სხვა რამე არ არის დადგენილი."
          },
          {
            "id": "2.3",
            "text": "მოიჯარეს უფლება აქვს განათავსოს სარეკლამო აბრა/ბანერი ფართის ექსტერიერზე მხოლოდ: ა) კანონმდებლობითა და ადგილობრივი თვითმმართველობის წესებით დადგენილი ნებართვით; ბ) მეიჯარის წინასწარი წერილობითი თანხმობით; გ) შენობის/კომპლექსის შინაგანაწესის დაცვით. აბრის დამონტაჟება, მოვლა, დემონტაჟი და ამასთან დაკავშირებული ჯარიმები მოიჯარეს ეკისრება."
          },
          {
            "id": "2.4",
            "text": "ფართით სარგებლობის საათები: {{commercial.operating_hours}}. მოიჯარე ვალდებულია დაიცვას შენობის/კომპლექსის შინაგანაწესი, უსაფრთხოებისა და დაშვების წესები."
          },
          {
            "id": "2.5",
            "text": "მოიჯარეს არა აქვს უფლება მეიჯარის წინასწარი წერილობითი თანხმობის გარეშე: ა) ფართი ან მისი ნაწილი გადასცეს ქვეიჯარით მესამე პირს; ბ) ხელშეკრულებით მიღებული უფლება გადასცეს/დათმოს მესამე პირს; გ) ფართში განათავსოს სხვა პირის საქმიანობა. თანხმობის შემთხვევაშიც მოიჯარე სრულად და სოლიდარულად რჩება პასუხისმგებელი მეიჯარის წინაშე."
          },
          {
            "id": "2.6",
            "text": "აკრძალულია ფართში უკანონო საქმიანობა, ისეთი საქმიანობა, რომელიც არსებითად ზრდის ხანძრის, ავარიის ან მესამე პირთა ზიანის რისკს, აგრეთვე ისეთი ხმაური, სუნი, ვიბრაცია ან გამონაბოლქვი, რომელიც არღვევს მეზობელი ფართების ჩვეულ სარგებლობას."
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. საიჯარო ქირა და ანგარიშსწორება",
        "clauses": [
          {
            "id": "3.1",
            "text": "ფართის საიჯარო ქირა 1 (ერთი) კალენდარული თვისთვის შეადგენს {{rent_amount}} {{currency}} (სიტყვიერად: {{rent_amount_words}})."
          },
          {
            "id": "3.2",
            "text": "{{ref:3.1}} პუნქტში მითითებული თანხა {{commercial.tax_condition}}. მეიჯარე თავად აგებს პასუხს ქირიდან მიღებული შემოსავლის დაბეგვრაზე. უძრავი ქონების გადასახადი ეკისრება მეიჯარეს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდებიან."
          },
          {
            "id": "3.3",
            "text": "{{commercial_currency_exchange_clause}}"
          },
          {
            "id": "3.4",
            "text": "ქირა იხდება ყოველთვიურად, არაუგვიანეს ყოველი საანგარიშო თვის {{payment_day}} რიცხვისა, მეიჯარის საბანკო ანგარიშზე უნაღდო ჩარიცხვით: ბანკი — {{bank_name}}; ანგარიში/IBAN — {{iban}}; მიმღები — {{beneficiary}}."
          },
          {
            "id": "3.5",
            "text": "ვალდებულება შესრულებულად ითვლება თანხის მეიჯარის ანგარიშზე ჩარიცხვის მომენტიდან. გადარიცხვის საკომისიო, თუ წარმოიშობა, ეკისრება მოიჯარეს."
          },
          {
            "id": "3.6",
            "text": "ხელშეკრულების ხელმოწერისას/ფართის მიღებისას მოიჯარე იხდის: ა) პირველი თვის საიჯარო ქირას — {{first_month_rent}} {{currency}}; ბ) საგარანტიო დეპოზიტს {{ref:4.1}} პუნქტის მიხედვით{{commercial_last_month_clause}}."
          },
          {
            "id": "3.7",
            "condition": "commercial.fitout_enabled",
            "text": "მოიჯარეს ეძლევა {{commercial.fitout_days}} კალენდარული დღე ფართის მოსაწყობად (საიჯარო არდადეგები/ფიტ-აუტი). ამ პერიოდში ქირა {{commercial.fitout_rent_condition}}. კომუნალური გადასახადი ამ პერიოდშიც მოიჯარეს ეკისრება, თუ ფაქტობრივი სარგებლობა/მოხმარება არსებობს."
          },
          {
            "id": "3.8",
            "condition": "commercial.indexation_enabled",
            "text": "ყოველ {{commercial.indexation_period}} თვეში ერთხელ ქირა იზრდება {{commercial.indexation_method}}. ინდექსაცია არ საჭიროებს ხელშეკრულების ცალკე დამატებას; მეიჯარე წერილობით აცნობებს ახალ ოდენობას არანაკლებ 10 კალენდარული დღით ადრე."
          },
          {
            "id": "3.9",
            "text": "ქირის ან სხვა ფულადი ვალდებულების ვადაში გადაუხდელობისას მოიჯარე იხდის პირგასამტეხლოს ყოველ ვადაგადაცილებულ კალენდარულ დღეზე დავალიანებული თანხის 0,1 (ნული მთელი ერთი) პროცენტის ოდენობით. პირგასამტეხლოს ჯამური ოდენობა არ უნდა აღემატებოდეს შესაბამისი დავალიანების 20 (ოცი) პროცენტს. პირგასამტეხლო არ ათავისუფლებს ძირითადი ვალდებულებისაგან."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. საგარანტიო დეპოზიტი",
        "clauses": [
          {
            "id": "4.1",
            "text": "მოიჯარე იხდის საგარანტიო დეპოზიტს {{deposit_amount}} (სიტყვიერად: {{deposit_amount_words}}) {{currency}} ოდენობით. დეპოზიტი არ არის ბოლო თვის ქირა და მასზე პროცენტი არ ერიცხება, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდებიან."
          },
          {
            "id": "4.2",
            "text": "დეპოზიტიდან მეიჯარეს უფლება აქვს დაიფაროს: ა) ფართისთვის, ინვენტარისთვის ან საერთო ფართისთვის მოიჯარის ბრალით მიყენებული ზიანი, ბუნებრივი ცვეთის გარდა; ბ) გადაუხდელი ქირა და პირგასამტეხლო; გ) კომუნალური და სხვა ამ ხელშეკრულებით მოიჯარეზე დაკისრებული დავალიანება; დ) ფართის გაუთავისუფლებლობით გამოწვეული თანხა."
          },
          {
            "id": "4.3",
            "text": "დეპოზიტის გამოყენებისას მეიჯარე მოიჯარეს წარუდგენს წერილობით გაანგარიშებას და დამადასტურებელ დოკუმენტებს. თუ დეპოზიტი არ ჰყოფნის, მოიჯარე სხვაობას იხდის მოთხოვნიდან {{commercial.shortage_days}} სამუშაო დღეში."
          },
          {
            "id": "4.4",
            "text": "დეპოზიტის გამოუყენებელი ნაწილი უბრუნდება მოიჯარეს ფართის უნაკლოდ ჩაბარებიდან, გასაღებების დაბრუნებიდან და კომუნალური საბოლოო ანგარიშსწორებიდან {{commercial.deposit_return_days}} სამუშაო დღეში, მოიჯარის მიერ მითითებულ ანგარიშზე. მოიჯარეს არა აქვს უფლება დეპოზიტი თვითნებურად ჩაითვალოს ბოლო თვის ქირაში."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. კომუნალური გადასახადები და სხვა ხარჯები",
        "clauses": [
          {
            "id": "5.1",
            "text": "ფართით სარგებლობისას წარმოშობილ შემდეგ გადასახადებს იხდის მოიჯარე საკუთარი სახსრებით, დადგენილ ვადებში: {{utilities_list}}."
          },
          {
            "id": "5.2",
            "condition": "commercial.cam_enabled",
            "text": "შენობის/კომპლექსის საერთო სარგებლობის ხარჯი (CAM: მმართველობა, დაცვა, დასუფთავება, ლიფტი, საერთო ელექტროენერგია) ნაწილდება შემდეგი წესით: {{commercial.cam_rule}} და იხდის {{commercial.cam_payer}}."
          },
          {
            "id": "5.3",
            "text": "მხარეები თანხმდებიან, რომ კომუნალური ხელშეკრულებები/აბონენტობა, სადაც ეს ტექნიკურად და სამართლებრივად შესაძლებელია, გადაფორმდება მოიჯარის სახელზე იჯარის ვადით. წინააღმდეგ შემთხვევაში მოიჯარე ანაზღაურებს მეიჯარის მიერ გადახდილ, ფართზე მიკუთვნებულ თანხას ქვითრის/ამონაწერის წარდგენიდან {{commercial.reimburse_days}} სამუშაო დღეში."
          },
          {
            "id": "5.4",
            "text": "მრიცხველების ჩვენებები ფიქსირდება მიღება-ჩაბარების აქტში როგორც გადაცემის, ისე დაბრუნებისას. მრიცხველის დაზიანება, ბეჭდის მოხსნა ან ჩვენების დამახინჯება მოიჯარის პასუხისმგებლობაა."
          },
          {
            "id": "5.5",
            "text": "კაპიტალური რემონტის შენატანი, უძრავი ქონების გადასახადი და თანამესაკუთრეთა კრების მიერ დადგენილი ის ხარჯი, რომელიც არ წარმოადგენს მიმდინარე კომუნალურ მომსახურებას, ეკისრება მეიჯარეს, თუ წერილობით სხვა რამე არ არის შეთანხმებული."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. მხარეთა უფლება-მოვალეობები",
        "clauses": [
          {
            "id": "6.1",
            "text": "მეიჯარე ვალდებულია: ა) გადასცეს მოიჯარეს გამოსაყენებლად ვარგისი ფართი მიღება-ჩაბარების აქტით დაფიქსირებული მდგომარეობით; ბ) უზრუნველყოს მოიჯარის მშვიდი და შეუფერხებელი სარგებლობა შეთანხმებული მიზნით; გ) საკუთარი ხარჯით შეასრულოს კაპიტალური რემონტი და აღმოფხვრას შენობის კონსტრუქციის ან ძირითადი კომუნიკაციების ის არსებითი გაუმართაობა, რომელიც არ არის გამოწვეული მოიჯარის ბრალით; დ) ფართში შევიდეს მხოლოდ მოიჯარისათვის არანაკლებ 24 (ოცდაოთხი) საათით ადრე გაგზავნილი შეტყობინებით, გონივრულ სამუშაო დროს; ავარიის, ხანძრის, წყალდიდობის, გაზის ჟონვისა და სხვა გადაუდებელი აუცილებლობისას შესვლა დასაშვებია დაუყოვნებლივ, შეტყობინებით რაც შეიძლება მალე; ე) არ გადასცეს იგივე ფართი სარგებლობაში სხვა პირს ამ ხელშეკრულების მოქმედების პერიოდში."
          },
          {
            "id": "6.2",
            "text": "მოიჯარე ვალდებულია: ა) გამოიყენოს ფართი მხოლოდ {{ref:2.1}} პუნქტის მიზნით; ბ) დაიცვას სანიტარული, უსაფრთხოების, ხანძარსაწინააღმდეგო ნორმები და შენობის შინაგანაწესი; გ) გაუფრთხილდეს ფართსა და ინვენტარს, არ დაუშვას მათი გაუარესება ბუნებრივი ცვეთის გარდა; დ) დროულად გადაიხადოს ქირა, დეპოზიტი, კომუნალური და სხვა ამ ხელშეკრულებით დაკისრებული გადასახდელები; ე) დაუყოვნებლივ შეატყობინოს მეიჯარეს ავარიის, არსებითი გაუმართაობის ან მესამე პირის მიერ უფლების წაყენების შესახებ; ვ) არ დააზიანოს მეზობელი ფართები; სრულად აგებს პასუხს საკუთარი ბრალით გამოწვეულ ზიანზე, მათ შორის გაჟონვაზე, ხანძარზე და მესამე პირთა მოთხოვნებზე; ზ) ხელშეკრულების ვადის გასვლის ან შეწყვეტისას დააბრუნოს ფართი სუფთა, გამოსაყენებლად ვარგის მდგომარეობაში, გასაღებების სრული რაოდენობით, ბუნებრივი ცვეთის გათვალისწინებით, თუ {{ref:7.4}} პუნქტით სხვა რამე არ არის გათვალისწინებული; თ) არ შეცვალოს საკეტი და არ დაამზადოს გასაღების დამატებითი ასლი მეიჯარის წინასწარი წერილობითი თანხმობის გარეშე; ნებადართული გამოცვლისას ახალი გასაღების ასლი გადაეცემა მეიჯარესაც."
          },
          {
            "id": "6.3",
            "condition": "commercial.guarantor_enabled",
            "text": "{{commercial.guarantor_name}} (პ/ნ ან ს/კ: {{commercial.guarantor_id}}) სოლიდარულად უზრუნველყოფს მოიჯარის ყველა ფულად ვალდებულებას ამ ხელშეკრულებით, თავდებობის ცალკე დანართის (დანართი №3) პირობებით."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. რემონტი, მოწყობა-გადაკეთება და გაუმჯობესება",
        "clauses": [
          {
            "id": "7.1",
            "text": "ფართის მიმდინარე შეკეთებასა და მოვლა-პატრონობას უზრუნველყოფს მოიჯარე საკუთარი ხარჯით. კაპიტალური რემონტი (შენობის კონსტრუქცია ან ძირითადი კომუნიკაციები, მოიჯარის ბრალის გარეშე) მეიჯარის ვალდებულებაა."
          },
          {
            "id": "7.2",
            "text": "მოიჯარეს უფლება აქვს განახორციელოს სარემონტო, გადაკეთების ან მოწყობის სამუშაოები მხოლოდ მეიჯარის წინასწარი წერილობითი თანხმობით. თანხმობა არ ათავისუფლებს მოიჯარეს ნებართვების, პროექტისა და უსაფრთხოების ნორმების დაცვისაგან."
          },
          {
            "id": "7.3",
            "text": "იჯარის ვადის გასვლის შემდეგ ფართთან მყარად დაკავშირებული გაუმჯობესებები, რომელთა მოხსნაც შეუძლებელია ფართის დაზიანების გარეშე, უსასყიდლოდ რჩება მეიჯარეს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდნენ. მოხსნადი მოწყობილობა, რომელიც მოიჯარემ საკუთარი ხარჯით დაამონტაჟა და რომლის მოხსნაც ფართს არსებითად არ აზიანებს, მოიჯარის საკუთრებაა და მას იგი იხსნის ჩაბარებამდე."
          },
          {
            "id": "7.4",
            "text": "ჩაბარებისას მოიჯარე ფართს აბრუნებს შემდეგ მდგომარეობაში: {{commercial.return_condition}}."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. დაზღვევა და პასუხისმგებლობა",
        "clauses": [
          {
            "id": "8.1",
            "text": "მეიჯარე საკუთარი ხარჯით ზღვავს ფართის, როგორც უძრავი ქონების, კონსტრუქციულ რისკებს, თუ მხარეები სხვა რამეზე არ შეთანხმდებიან."
          },
          {
            "id": "8.2",
            "condition": "commercial.insurance_required", "text": "მოიჯარე ვალდებულია იჯარის მთელი ვადის განმავლობაში ჰქონდეს მოქმედი სამოქალაქო პასუხისმგებლობის დაზღვევა არანაკლებ {{commercial.liability_insurance_amount}} {{currency}} ლიმიტით და, თუ საქმიანობა ამას მოითხოვს, ქონების/საქონლის დაზღვევა. მეიჯარის მოთხოვნისას მოიჯარე წარადგენს პოლისის ასლს {{commercial.insurance_proof_days}} სამუშაო დღეში."
          },
          {
            "id": "8.3",
            "text": "მოიჯარე სრულად აგებს პასუხს საკუთარი, მისი თანამშრომლების, მომწოდებლების, მომხმარებლებისა და ქვემოიჯარის ბრალით ფართისთვის, შენობისთვის, მეიჯარისთვის ან მესამე პირისთვის მიყენებულ ზიანზე."
          },
          {
            "id": "8.4",
            "text": "მეიჯარე არ აგებს პასუხს მოიჯარის კომერციულ შედეგზე, მოგების მიუღებლობაზე ან საქმიანობის შეჩერებაზე, გარდა იმ შემთხვევისა, როცა ეს გამოწვეულია მეიჯარის განზრახი ან უხეში გაუფრთხილებელი ქმედებით."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. მიღება-ჩაბარება",
        "clauses": [
          {
            "id": "9.1",
            "text": "ფართის, ინვენტარის, გასაღებებისა და მრიცხველების ჩვენებების ფაქტობრივი გადაცემა და დაბრუნება ხორციელდება მიღება-ჩაბარების აქტით (დანართი №1), რომელიც ხელშეკრულების განუყოფელი ნაწილია."
          },
          {
            "id": "9.2",
            "text": "აქტში მიეთითება: ფართის მდგომარეობა, არსებული ნაკლი, ინვენტარის ნუსხა, გასაღებების რაოდენობა, მრიცხველების ნომრები და ჩვენებები. მხარეებს უფლება აქვთ აქტს დაურთონ ფოტო- ან ვიდეოფიქსაცია."
          },
          {
            "id": "9.3",
            "text": "სარგებლობა იწყება მიღება-ჩაბარების აქტის ხელმოწერის მომენტიდან, თუ აქტში სხვა თარიღი არ არის მითითებული."
          },
          {
            "id": "9.4",
            "text": "დაბრუნებისას ბუნებრივ ცვეთად არ ითვლება: ხვრელები, გატეხილი ან დამწვარი ზედაპირები, დაუფიქსირებელი კონსტრუქციული ჩარევა, დაკარგული ინვენტარი, გაუწმენდავი ფართი და კომუნიკაციების მოიჯარის ბრალით გამოწვეული დაზიანება."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. ხელშეკრულების ვადა",
        "clauses": [
          {
            "id": "10.1",
            "text": "ხელშეკრულება ძალაში შედის მხარეთა ხელმოწერის მომენტიდან და მოქმედებს {{start_date}}-დან {{end_date}}-მდე, ანუ {{duration_months}} (სიტყვიერად: {{duration_months_words}}) თვის ვადით."
          },
          {
            "id": "10.2",
            "text": "ვადის განმავლობაში მხარეებს არ აქვთ უფლება ხელშეკრულება ცალმხრივად, უსაფუძვლოდ, ვადამდე შეწყვიტონ, გარდა ამ ხელშეკრულებით ან კანონით პირდაპირ გათვალისწინებული შემთხვევებისა. ვადამდე შეწყვეტა დასაშვებია მხარეთა წერილობითი შეთანხმებით."
          },
          {
            "id": "10.3",
            "text": "{{commercial_auto_renewal_clause}}"
          },
          {
            "id": "10.4",
            "condition": "commercial.early_exit_enabled",
            "text": "მხარეს უფლება აქვს ხელშეკრულება ვადამდე შეწყვიტოს მეორე მხარისთვის {{commercial.early_exit_notice}} კალენდარული დღით ადრე გაგზავნილი წერილობითი შეტყობინებით. ასეთ შემთხვევაში შეტყობინების ინიციატორი მხარე იხდის პირგასამტეხლოს: {{commercial.early_exit_penalty}}."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. ხელშეკრულების შეწყვეტა",
        "clauses": [
          {
            "id": "11.1",
            "text": "მეიჯარე უფლებამოსილია ხელშეკრულება დაუყოვნებლივ, წერილობითი შეტყობინებით შეწყვიტოს, თუ მოიჯარე: ა) ქირას ან სხვა არსებით გადასახდელს არ იხდის {{commercial.nonpayment_days}} კალენდარულ დღეზე მეტი ვადით; ბ) ფართს იყენებს არამიზნობრივად ან {{ref:2.1}} პუნქტის დარღვევით; გ) არღვევს {{ref:2.5}} პუნქტს (ქვეიჯარა/დათმობა); დ) ფართში ახორციელებს უკანონო საქმიანობას; ე) არსებითად აზიანებს ფართს ან უარს ამბობს ზიანის აღმოფხვრაზე."
          },
          {
            "id": "11.2",
            "text": "მეიჯარე უფლებამოსილია ხელშეკრულება შეწყვიტოს წერილობითი გაფრთხილებისა და გამოსასწორებლად მიცემული {{commercial.cure_days}} კალენდარული დღის უშედეგოდ გასვლის შემდეგ, თუ მოიჯარე: ა) არღვევს შინაგანაწესს, სანიტარულ ან ხანძარსაწინააღმდეგო ნორმებს; ბ) არ წარადგენს {{ref:8.2}} პუნქტით გათვალისწინებულ დაზღვევას; გ) სხვაგვარად არსებითად არღვევს ხელშეკრულებას."
          },
          {
            "id": "11.3",
            "text": "მოიჯარე უფლებამოსილია ხელშეკრულება წერილობითი შეტყობინებით შეწყვიტოს, თუ: ა) ფართი შეთანხმებული მიზნით სარგებლობისთვის უვარგისი გახდა მეიჯარის ბრალით ან ისეთი მიზეზით, რომელიც მოიჯარეს არ ეკისრება; ბ) მეიჯარე არსებითად ზღუდავს ფართით სარგებლობას; გ) მეიჯარე, წერილობითი შეტყობინების შემდეგ, გონივრულ ვადაში არ აღმოფხვრის ისეთ ავარიას ან ნაკლს, რომელიც შეუძლებელს ხდის ნორმალურ კომერციულ სარგებლობას."
          },
          {
            "id": "11.4",
            "text": "{{ref:11.1}} და {{ref:11.2}} პუნქტებით შეწყვეტისას მოიჯარე ვალდებულია ფართი გაათავისუფლოს შეტყობინებიდან {{commercial.vacate_days}} კალენდარული დღის ვადაში, გადაიხადოს ფაქტობრივი სარგებლობის ქირა და კომუნალური გადასახადები და დააბრუნოს გასაღებები."
          },
          {
            "id": "11.5",
            "text": "თუ მოიჯარე ვადის გასვლის ან შეწყვეტის შემდეგ ფართს არ გაათავისუფლებს, იგი იხდის ყოველი ასეთი დღისთვის ქირის ორმაგ დღიურ ოდენობას (თვიური ქირა ÷ 30 × 2), აგრეთვე კომუნალურ გადასახადებს. ეს არ ნიშნავს ხელშეკრულების გაგრძელებას და არ გამორიცხავს სხვა ზიანის ანაზღაურებას."
          },
          {
            "id": "11.6",
            "text": "შეწყვეტა არ ათავისუფლებს მხარეებს შეწყვეტამდე წარმოშობილი ვალდებულებებისაგან, მათ შორის გადაუხდელი ქირის, კომუნალური დავალიანებისა და პირგასამტეხლოსაგან."
          }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. შეტყობინებები",
        "clauses": [
          {
            "id": "12.1",
            "text": "ამ ხელშეკრულებით გათვალისწინებული შეტყობინება წერილობითია, თუ იგი გადაცემულია ხელმოწერით დადასტურებით ან გაგზავნილია მხარის ამ ხელშეკრულებაში მითითებულ ელექტრონულ ფოსტაზე."
          },
          {
            "id": "12.2",
            "text": "ელექტრონულ ფოსტაზე გაგზავნილი შეტყობინება ჩაბარებულად ითვლება გაგზავნის მომდევნო სამუშაო დღეს, თუ არ მოსულა მიწოდების შეუძლებლობის ავტომატური შეტყობინება. ხელმოწერით გადაცემული შეტყობინება ჩაბარებულად ითვლება გადაცემის დღეს."
          },
          {
            "id": "12.3",
            "text": "მხარე ვალდებულია საკონტაქტო მონაცემების ცვლილება მეორე მხარეს 3 (სამი) სამუშაო დღეში წერილობით აცნობოს. არცნობის რისკს აგებს ის მხარე, რომელმაც მონაცემი არ განაახლა."
          }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. დაუძლეველი ძალა (ფორს-მაჟორი)",
        "clauses": [
          {
            "id": "13.1",
            "text": "მხარე თავისუფლდება პასუხისმგებლობისაგან ვალდებულების შეუსრულებლობის ან არაჯეროვანი შესრულებისთვის, თუ იგი გამოწვეულია დაუძლეველი ძალის გარემოებით — ისეთი არაჩვეულებრივი და გარდაუვალი მოვლენით, რომელიც არ ექვემდებარებოდა მხარის კონტროლს და რომლის გონივრულად განჭვრეტა ან თავიდან აცილება შეუძლებელი იყო."
          },
          {
            "id": "13.2",
            "text": "დაუძლეველი ძალის წარმოშობის შესახებ მხარე მეორეს აცნობებს 5 (ხუთი) კალენდარული დღის ვადაში და, მოთხოვნისას, წარადგენს მტკიცებულებას."
          },
          {
            "id": "13.3",
            "text": "თუ დაუძლეველი ძალა გრძელდება 60 (სამოცი) კალენდარულ დღეზე მეტ ხანს, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობითი შეტყობინებით. ხდება ფაქტობრივი სარგებლობის ანგარიშსწორება, ხოლო დეპოზიტი უბრუნდება მე-4 მუხლის შესაბამისად. ქირა არ ირიცხება იმ პერიოდზე, როცა ფართით სარგებლობა ობიექტურად სრულად შეუძლებელი იყო."
          }
        ]
      },
      {
        "id": "section_14",
        "type": "section",
        "title": "14. დავების გადაწყვეტა",
        "clauses": [
          {
            "id": "14.1",
            "text": "ხელშეკრულება რეგულირდება საქართველოს კანონმდებლობით."
          },
          {
            "id": "14.2",
            "text": "დავა წყდება მოლაპარაკებით. შეთანხმების მიუღწევლობისას დავას განიხილავს საქართველოს საერთო სასამართლო ფართის ადგილმდებარეობის მიხედვით."
          }
        ]
      },
      {
        "id": "section_15",
        "type": "section",
        "title": "15. დასკვნითი დებულებები",
        "clauses": [
          {
            "id": "15.1",
            "text": "მხარეები ადასტურებენ, რომ არიან ქმედუნარიანი / კანონიერად უფლებამოსილი, პირობები გაცნობილი აქვთ და ხელშეკრულებას აფორმებენ თავისუფალი ნებით."
          },
          {
            "id": "15.2",
            "text": "ხელშეკრულება წარმოადგენს მხარეთა სრულ შეთანხმებას მის საგანზე და ცვლის მასზე ადრე არსებულ ნებისმიერ ზეპირ ან წერილობით შეთანხმებას."
          },
          {
            "id": "15.3",
            "text": "ცვლილება ან დამატება ძალაშია მხოლოდ წერილობითი ფორმით, მხარეთა ხელმოწერით."
          },
          {
            "id": "15.4",
            "text": "რომელიმე დებულების ბათილობა არ იწვევს დანარჩენი დებულებების ბათილობას."
          },
          {
            "id": "15.5",
            "text": "მეიჯარის მიერ ფართის გასხვისების შემთხვევაში ხელშეკრულება ძალაში რჩება ახალი მესაკუთრის მიმართ კანონმდებლობით დადგენილი წესით."
          },
          {
            "id": "15.6",
            "text": "თუ ხელშეკრულების ვადა აღემატება 1 (ერთ) წელს, მხარეები უფლებამოსილნი არიან იგი დაარეგისტრირონ საჯარო რეესტრის ეროვნულ სააგენტოში. სარეგისტრაციო ხარჯს ფარავს {{clause_12_6_cost_bearer}}. რეგისტრაციის გარეშეც ხელშეკრულება ძალაშია მხარეებს შორის."
          },
          {
            "id": "15.7",
            "text": "ხელშეკრულების განუყოფელი ნაწილია: დანართი №1 (მიღება-ჩაბარების აქტი), დანართი №2 (ინვენტარის ნუსხა){{commercial_included_annex_3_mention}}."
          },
          {
            "id": "15.8",
            "text": "{{contract_language_clause}}"
          }
        ]
      },
      {
        "id": "signatures",
        "type": "commercial_signatures"
      }
    ]
  },
en: {
    "meta": {
      "title": "Commercial Premises Lease Agreement",
      "language": "en",
      "jurisdiction": "Georgia",
      "annex1_title": "Annex No. 1 — Premises Handover and Acceptance Act",
      "annex2_title": "Annex No. 2 — Inventory List",
      "annex3_title": "Annex No. 3 — Suretyship (Guarantee) Agreement"
    },
    "sections": [
      { "id": "header", "type": "commercial_header" },
      { "id": "parties", "type": "commercial_parties" },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Subject Matter of the Agreement and Description of the Premises",
        "clauses": [
          { "id": "1.1", "text": "The Lessor transfers, and the Lessee accepts into temporary paid use (lease) the non-residential/commercial real estate lawfully owned/possessed by the Lessor, located at: {{address}}, Cadastral Code: {{cadastral_code}}, Cadastral Designation: {{commercial.cadastral_purpose}} (hereinafter the “Premises”)." },
          { "id": "1.2", "text": "The total area of the Premises is {{area}} sq.m. It is located on floor {{floor}}. {{commercial_additional_area_clause}}" },
          { "id": "1.3", "text": "Within the scope of using the Premises, the Lessee is entitled to use the common areas and engineering networks of the building/complex for their ordinary purpose, in compliance with the internal regulations: {{commercial.common_areas}}." },
          { "id": "1.4", "text": "Together with the Premises, the equipment, furniture, and inventory specified in the Handover Act (Annex No. 1) and the Inventory List (Annex No. 2) are transferred to the Lessee for use." },
          { "id": "1.5", "text": "The Lessor confirms that: a) they are the lawful owner of the Premises or duly authorized to lease it; b) at the time of entering into this Agreement, there is no legal impediment, mortgage, seizure, easement, or third-party right that would prevent the Lessee from using the Premises for the agreed purpose, except as expressly stated herein; c) the cadastral/functional designation of the Premises permits the business activity specified in Clause {{ref:2.1}}, while obtaining specific operational licenses/permits is the Lessee’s responsibility." },
          { "id": "1.6", "text": "The Premises are handed over in the condition recorded in the Handover Act. The Lessee has inspected the Premises, is aware of its actual condition, and waives any claims regarding defects that were apparent upon inspection or described in the Act." }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Purpose of Lease and Terms of Use",
        "clauses": [
          { "id": "2.1", "text": "The Premises shall be used exclusively for commercial/business activities, specifically: {{commercial.business_purpose}}. Use for any other purpose, including residential use or activities not specified in Clause {{ref:2.1}}, is prohibited without the Lessor’s prior written consent." },
          { "id": "2.2", "text": "The Lessee shall, at its own expense and responsibility, obtain all licenses, permits, sanitary, fire safety, environmental, and municipal approvals required for the activity specified in Clause {{ref:2.1}}. The Lessor shall not be liable for licensing the Lessee’s business unless expressly required by law." },
          { "id": "2.3", "text": "The Lessee may install an advertising sign/banner on the exterior of the Premises only: a) with permits required by law and municipal regulations; b) with the Lessor’s prior written consent; c) in compliance with the building/complex internal rules. Installation, maintenance, removal, and any related fines shall be borne by the Lessee." },
          { "id": "2.4", "text": "Operating hours of the Premises: {{commercial.operating_hours}}. The Lessee shall comply with the building/complex internal rules, security, and access procedures." },
          { "id": "2.5", "text": "Without the Lessor’s prior written consent, the Lessee shall not: a) sublease the Premises or any part thereof to a third party; b) assign/transfer rights under this Agreement to a third party; c) host another person’s business in the Premises. Even if consent is granted, the Lessee remains fully and jointly liable to the Lessor." },
          { "id": "2.6", "text": "Unlawful activities, activities that materially increase the risk of fire, accidents, or third-party harm, as well as noise, odors, vibration, or emissions that disrupt the normal use of neighboring premises, are strictly prohibited." }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Lease Rent and Settlement",
        "clauses": [
          { "id": "3.1", "text": "The monthly lease rent for 1 (one) calendar month is {{rent_amount}} {{currency}} (in words: {{rent_amount_words}})." },
          { "id": "3.2", "text": "The amount specified in Clause {{ref:3.1}} is stated {{commercial.tax_condition}}. The Lessor is responsible for taxation of rental income. Property tax shall be borne by the Lessor unless the Parties agree otherwise in writing." },
          { "id": "3.3", "text": "{{commercial_currency_exchange_clause}}" },
          { "id": "3.4", "text": "Rent shall be paid monthly, no later than day {{payment_day}} of each billing month, by bank transfer to the Lessor’s account: Bank — {{bank_name}}; Account/IBAN — {{iban}}; Beneficiary — {{beneficiary}}." },
          { "id": "3.5", "text": "The payment obligation is deemed fulfilled upon crediting of funds to the Lessor’s bank account. Bank transfer fees, if any, shall be borne by the Lessee." },
          { "id": "3.6", "text": "Upon signing the Agreement / accepting the Premises, the Lessee pays: a) the first month’s rent — {{first_month_rent}} {{currency}}; b) the security deposit under Clause {{ref:4.1}}{{commercial_last_month_clause}}." },
          { "id": "3.7", "condition": "commercial.fitout_enabled", "text": "The Lessee is granted {{commercial.fitout_days}} calendar days to fit out the Premises (rent-free/fit-out period). During this period, rent {{commercial.fitout_rent_condition}}. Utility charges during this period shall still be borne by the Lessee based on actual consumption." },
          { "id": "3.8", "condition": "commercial.indexation_enabled", "text": "Every {{commercial.indexation_period}} months, the rent shall be indexed/increased by {{commercial.indexation_method}}. Indexation does not require a separate addendum; the Lessor shall notify the Lessee in writing at least 10 calendar days in advance." },
          { "id": "3.9", "text": "In case of late payment of rent or other monetary obligations, the Lessee shall pay a late penalty of 0.1% of the overdue amount for each calendar day of delay, capped at 20% of the respective overdue amount. Payment of the penalty does not release the Lessee from the principal obligation." }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Security Deposit",
        "clauses": [
          { "id": "4.1", "text": "The Lessee pays a security deposit of {{deposit_amount}} (in words: {{deposit_amount_words}}) {{currency}}. The deposit is not the last month’s rent and bears no interest unless agreed otherwise in writing." },
          { "id": "4.2", "text": "From the deposit, the Lessor is entitled to deduct: a) damage caused to the Premises, inventory, or common areas through the Lessee’s fault beyond normal wear and tear; b) unpaid rent and accrued penalties; c) unpaid utilities and other charges payable by the Lessee; d) holdover amounts due to failure to vacate." },
          { "id": "4.3", "text": "When applying the deposit, the Lessor shall provide the Lessee with a written calculation and supporting documents. If the deposit is insufficient, the Lessee shall pay the difference within {{commercial.shortage_days}} business days of demand." },
          { "id": "4.4", "text": "The unused balance of the deposit shall be returned to the Lessee within {{commercial.deposit_return_days}} business days after proper return of the Premises, keys, and final settlement of utilities. The Lessee may not unilaterally offset the deposit against the last month’s rent." }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Utilities and Operating Expenses",
        "clauses": [
          { "id": "5.1", "text": "The Lessee shall timely pay at its own expense the following charges arising during use of the Premises: {{utilities_list}}." },
          { "id": "5.2", "condition": "commercial.cam_enabled", "text": "Common Area Maintenance (CAM: management, security, cleaning, elevator, common electricity) expenses shall be allocated as follows: {{commercial.cam_rule}} and paid by {{commercial.cam_payer}}." },
          { "id": "5.3", "text": "Where technically and legally feasible, utility accounts shall be temporarily registered in the Lessee’s name for the lease term; otherwise, the Lessee shall reimburse the Lessor within {{commercial.reimburse_days}} business days of receiving invoices/receipts." },
          { "id": "5.4", "text": "Meter readings are recorded in the Handover Act both upon delivery and return. Damage to meters, broken seals, or tampering with readings is the Lessee’s responsibility." },
          { "id": "5.5", "text": "Capital repair contributions, property tax, and Homeowners’ Association charges unrelated to ongoing utilities shall be borne by the Lessor unless agreed otherwise in writing." }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Rights and Obligations of the Parties",
        "clauses": [
          { "id": "6.1", "text": "The Lessor is obligated to: a) hand over the Premises fit for use in the condition recorded in the Handover Act; b) ensure quiet and uninterrupted use for the agreed purpose; c) perform capital repairs and remedy structural or major utility failures not caused by the Lessee at its own expense; d) enter the Premises only with at least 24 hours’ prior notice during reasonable business hours, except in emergencies (fire, flood, gas leak); e) not grant use of the same Premises to another person during the term of this Agreement." },
          { "id": "6.2", "text": "The Lessee is obligated to: a) use the Premises solely for the purpose in Clause {{ref:2.1}}; b) comply with sanitary, safety, fire regulations, and building rules; c) take good care of the Premises and inventory and prevent their deterioration beyond normal wear and tear; d) timely pay rent, deposit, utilities, and other charges; e) immediately notify the Lessor of emergencies, major defects, or third-party claims; f) not damage neighboring premises and bear full liability for fault-based damage; g) upon expiration or termination, return the Premises clean and fit for use with all keys, normal wear and tear excepted, unless otherwise provided in Clause {{ref:7.4}}; h) not replace locks or duplicate keys without prior written consent, and provide the Lessor with a copy of any permitted new key." },
          { "id": "6.3", "condition": "commercial.guarantor_enabled", "text": "{{commercial.guarantor_name}} (ID/Tax No.: {{commercial.guarantor_id}}) jointly and severally guarantees all monetary obligations of the Lessee under this Agreement pursuant to the Suretyship Agreement (Annex No. 3)." }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Repairs, Alterations, and Improvements",
        "clauses": [
          { "id": "7.1", "text": "Routine maintenance and minor repairs of the Premises shall be carried out by the Lessee at its own expense. Capital repairs (building structure or main engineering networks not caused by the Lessee) are the Lessor’s obligation." },
          { "id": "7.2", "text": "The Lessee may perform renovation, alteration, or fit-out works only with the Lessor’s prior written consent, while complying with all building permits, design approvals, and safety standards." },
          { "id": "7.3", "text": "Upon expiration of the lease, inseparable improvements permanently affixed to the Premises shall remain with the Lessor free of charge unless agreed otherwise in writing. Removable equipment installed by the Lessee at its own expense that can be detached without damaging the Premises remains the Lessee’s property and shall be removed prior to return." },
          { "id": "7.4", "text": "Upon return, the Lessee shall hand back the Premises in the following condition: {{commercial.return_condition}}." }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Insurance and Liability",
        "clauses": [
          { "id": "8.1", "text": "The Lessor insures the structural risks of the Premises as real estate at its own expense unless agreed otherwise." },
          { "id": "8.2", "condition": "commercial.insurance_required", "text": "Throughout the lease term, the Lessee shall maintain valid civil liability insurance with a limit of at least {{commercial.liability_insurance_amount}} {{currency}} and, where applicable, property/inventory insurance, providing a copy of the policy within {{commercial.insurance_proof_days}} business days upon the Lessor’s request." },
          { "id": "8.3", "text": "The Lessee is fully liable for any damage caused to the Premises, the building, the Lessor, or third parties through the fault of the Lessee, its employees, suppliers, customers, or sublessees." },
          { "id": "8.4", "text": "The Lessor is not liable for the Lessee’s commercial performance, lost profits, or business interruption unless caused by the Lessor’s willful misconduct or gross negligence." }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Handover and Return",
        "clauses": [
          { "id": "9.1", "text": "Actual delivery and return of the Premises, inventory, keys, and meter readings shall be documented by the Handover and Acceptance Act (Annex No. 1), which forms an integral part of this Agreement." },
          { "id": "9.2", "text": "The Act records the condition of the Premises, existing defects, inventory list, number of keys, meter numbers, and readings, and may include photo/video documentation." },
          { "id": "9.3", "text": "Use of the Premises commences upon signing the Handover Act unless another date is specified therein." },
          { "id": "9.4", "text": "Normal wear and tear upon return does not include: holes, broken or burned surfaces, unauthorized structural alterations, missing inventory, uncleaned premises, or utility damage caused by the Lessee." }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Term of the Agreement",
        "clauses": [
          { "id": "10.1", "text": "This Agreement enters into force upon signing and remains valid from {{start_date}} to {{end_date}}, for a term of {{duration_months}} (in words: {{duration_months_words}}) months." },
          { "id": "10.2", "text": "During the term, neither Party may unilaterally terminate the Agreement early without cause, except as expressly provided herein or by law. Early termination is permitted by mutual written agreement." },
          { "id": "10.3", "text": "{{commercial_auto_renewal_clause}}" },
          { "id": "10.4", "condition": "commercial.early_exit_enabled", "text": "Either Party may terminate this Agreement early by giving at least {{commercial.early_exit_notice}} calendar days’ prior written notice to the other Party, subject to paying the early exit penalty: {{commercial.early_exit_penalty}}." }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Termination of the Agreement",
        "clauses": [
          { "id": "11.1", "text": "The Lessor may terminate this Agreement immediately by written notice if the Lessee: a) fails to pay rent or other material charges for more than {{commercial.nonpayment_days}} calendar days; b) uses the Premises contrary to Clause {{ref:2.1}}; c) breaches Clause {{ref:2.5}} (sublease/assignment); d) conducts unlawful activities; e) materially damages the Premises or refuses to remedy damage." },
          { "id": "11.2", "text": "The Lessor may terminate this Agreement after written warning and expiration of a {{commercial.cure_days}}-calendar-day cure period if the Lessee: a) violates internal, sanitary, or fire safety rules; b) fails to provide insurance under Clause {{ref:8.2}}; c) otherwise materially breaches the Agreement." },
          { "id": "11.3", "text": "The Lessee may terminate this Agreement by written notice if: a) the Premises become unfit for the agreed use through the Lessor’s fault or a cause not attributable to the Lessee; b) the Lessor materially restricts use of the Premises; c) the Lessor fails to remedy a critical failure within a reasonable time after written notice." },
          { "id": "11.4", "text": "Upon termination under Clauses {{ref:11.1}} or {{ref:11.2}}, the Lessee shall vacate the Premises within {{commercial.vacate_days}} calendar days of notice, pay rent and utilities for actual use, and return all keys." },
          { "id": "11.5", "text": "If the Lessee fails to vacate the Premises upon expiration or termination, the Lessee shall pay double the daily rent (monthly rent ÷ 30 × 2) for each day of holdover plus utilities, without implying renewal of the Agreement and without prejudice to claiming other damages." },
          { "id": "11.6", "text": "Termination does not release the Parties from obligations accrued prior to termination, including unpaid rent, utilities, and penalties." }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Notices",
        "clauses": [
          { "id": "12.1", "text": "Any notice under this Agreement shall be in writing and delivered against signed receipt or sent to the Party’s email address specified herein." },
          { "id": "12.2", "text": "An email notice is deemed delivered on the next business day after sending unless an automated delivery failure occurs. Hand-delivered notices are deemed delivered on the day of delivery." },
          { "id": "12.3", "text": "Each Party shall notify the other in writing of any change in contact details within 3 (three) business days; otherwise, the non-notifying Party bears the risk of non-delivery." }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. Force Majeure",
        "clauses": [
          { "id": "13.1", "text": "A Party is released from liability for non-performance or improper performance if caused by Force Majeure — an extraordinary and unavoidable event beyond the Party’s control that could not reasonably be foreseen or prevented." },
          { "id": "13.2", "text": "The affected Party shall notify the other within 5 (five) calendar days of the occurrence of Force Majeure and provide supporting evidence upon request." },
          { "id": "13.3", "text": "If Force Majeure lasts for more than 60 (sixty) calendar days, either Party may terminate the Agreement by written notice, settling actual use and returning the deposit per Article 4. No rent accrues for periods when use of the Premises was objectively impossible." }
        ]
      },
      {
        "id": "section_14",
        "type": "section",
        "title": "14. Dispute Resolution",
        "clauses": [
          { "id": "14.1", "text": "This Agreement is governed by the laws of Georgia." },
          { "id": "14.2", "text": "Disputes shall be resolved by negotiation, and failing agreement, by the common courts of Georgia at the location of the Premises." }
        ]
      },
      {
        "id": "section_15",
        "type": "section",
        "title": "15. Final Provisions",
        "clauses": [
          { "id": "15.1", "text": "The Parties confirm that they have legal capacity / due authority, have reviewed the terms, and enter into this Agreement of their own free will." },
          { "id": "15.2", "text": "This Agreement constitutes the entire agreement between the Parties and supersedes all prior oral or written understandings." },
          { "id": "15.3", "text": "Any amendment or supplement is valid only if made in writing and signed by both Parties." },
          { "id": "15.4", "text": "Invalidity of any provision does not affect the validity of the remaining provisions." },
          { "id": "15.5", "text": "In case of alienation of the Premises by the Lessor, this Agreement remains binding on the new owner in accordance with law." },
          { "id": "15.6", "text": "If the lease term exceeds 1 (one) year, the Parties are entitled to register this Agreement with the National Agency of Public Registry. Registration costs shall be borne by {{clause_12_6_cost_bearer}}. The Agreement remains valid between the Parties even without registration." },
          { "id": "15.7", "text": "Integral parts of this Agreement are: Annex No. 1 (Handover Act), Annex No. 2 (Inventory List){{commercial_included_annex_3_mention}}." },
          { "id": "15.8", "text": "{{contract_language_clause}}" }
        ]
      },
      { "id": "signatures", "type": "commercial_signatures" }
    ]
  },
  ru: {
    "meta": {
      "title": "Договор аренды коммерческого помещения",
      "language": "ru",
      "jurisdiction": "Грузия",
      "annex1_title": "Приложение №1 — Акт приёма-передачи помещения",
      "annex2_title": "Приложение №2 — Опись инвентаря",
      "annex3_title": "Приложение №3 — Договор поручительства"
    },
    "sections": [
      { "id": "header", "type": "commercial_header" },
      { "id": "parties", "type": "commercial_parties" },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Предмет договора и описание помещения",
        "clauses": [
          { "id": "1.1", "text": "Арендодатель передает, а Арендатор принимает во временное возмездное пользование (аренду) нежилое/коммерческое недвижимое имущество, находящееся в законной собственности/владении Арендодателя, по адресу: {{address}}, кадастровый код: {{cadastral_code}}, кадастровое назначение: {{commercial.cadastral_purpose}} (далее — «Помещение»)." },
          { "id": "1.2", "text": "Общая площадь Помещения составляет {{area}} кв.м. Оно расположено на {{floor}} этаже. {{commercial_additional_area_clause}}" },
          { "id": "1.3", "text": "Арендатор вправе пользоваться местами общего пользования и коммуникациями здания/комплекса по их обычному назначению с соблюдением внутреннего распорядка: {{commercial.common_areas}}." },
          { "id": "1.4", "text": "Вместе с Помещением Арендатору передаются в пользование оборудование, мебель и инвентарь, указанные в Акте приёма-передачи (Приложение №1) и Описи инвентаря (Приложение №2)." },
          { "id": "1.5", "text": "Арендодатель подтверждает, что: а) является собственником Помещения или лицом, законно уполномоченным на передачу его в аренду; б) на момент заключения договора отсутствуют правовые препятствия, ипотека, арест, сервитут или права третьих лиц, препятствующие использованию Помещения по согласованному назначению, за исключением прямо указанных в настоящем договоре; в) функциональное назначение Помещения допускает деятельность по п. {{ref:2.1}}, а получение специальных лицензий/разрешений лежит на Арендаторе." },
          { "id": "1.6", "text": "Помещение передается в состоянии, зафиксированном в Акте приёма-передачи. Арендатор осмотрел Помещение, знает его фактическое состояние и отказывается от претензий по недостаткам, которые были явными при осмотре или описаны в Акте." }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Цель аренды и условия пользования",
        "clauses": [
          { "id": "2.1", "text": "Помещение используется исключительно для коммерческой/предпринимательской деятельности, а именно: {{commercial.business_purpose}}. Использование в иных целях, включая проживание или деятельность, не указанную в п. {{ref:2.1}}, без предварительного письменного согласия Арендодателя запрещено." },
          { "id": "2.2", "text": "Арендатор за свой счет и под свою ответственность получает все лицензии, разрешения, санитарные, противопожарные и муниципальные согласования, необходимые для деятельности по п. {{ref:2.1}}." },
          { "id": "2.3", "text": "Арендатор вправе разместить рекламную вывеску/баннер на фасаде Помещения только: а) при наличии установленных законом и муниципалитетом разрешений; б) с предварительного письменного согласия Арендодателя; в) с соблюдением правил здания. Монтаж, обслуживание, демонтаж и возможные штрафы возлагаются на Арендатора." },
          { "id": "2.4", "text": "Часы работы Помещения: {{commercial.operating_hours}}. Арендатор обязан соблюдать внутренний распорядок здания/комплекса и правила безопасности." },
          { "id": "2.5", "text": "Арендатор не вправе без предварительного письменного согласия Арендодателя: а) передавать Помещение или его часть в субаренду; б) уступать права по договору третьим лицам; в) размещать в Помещении бизнес третьих лиц. Даже при наличии согласия Арендатор несет полную солидарную ответственность перед Арендодателем." },
          { "id": "2.6", "text": "В Помещении запрещена незаконная деятельность, деятельность, существенно повышающая риск пожара или аварии, а также шум, запахи, вибрация или выбросы, нарушающие нормальное пользование соседними помещениями." }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Арендная плата и расчеты",
        "clauses": [
          { "id": "3.1", "text": "Арендная плата за 1 (один) календарный месяц составляет {{rent_amount}} {{currency}} (прописью: {{rent_amount_words}})." },
          { "id": "3.2", "text": "Сумма, указанная в п. {{ref:3.1}}, определена {{commercial.tax_condition}}. Арендодатель самостоятельно несет ответственность за налогообложение дохода от аренды. Налог на недвижимое имущество несет Арендодатель, если стороны письменно не договорились об ином." },
          { "id": "3.3", "text": "{{commercial_currency_exchange_clause}}" },
          { "id": "3.4", "text": "Арендная плата вносится ежемесячно не позднее {{payment_day}} числа каждого расчетного месяца безналичным переводом на счет Арендодателя: Банк — {{bank_name}}; Счет/IBAN — {{iban}}; Получатель — {{beneficiary}}." },
          { "id": "3.5", "text": "Обязательство считается исполненным с момента зачисления средств на счет Арендодателя. Комиссия за перевод возлагается на Арендатора." },
          { "id": "3.6", "text": "При подписании договора / приёме Помещения Арендатор оплачивает: а) арендную плату за первый месяц — {{first_month_rent}} {{currency}}; б) гарантийный депозит согласно п. {{ref:4.1}}{{commercial_last_month_clause}}." },
          { "id": "3.7", "condition": "commercial.fitout_enabled", "text": "Арендатору предоставляется {{commercial.fitout_days}} календарных дней для обустройства Помещения (арендные каникулы / фит-аут). В этот период арендная плата {{commercial.fitout_rent_condition}}. Коммунальные платежи в этот период оплачиваются Арендатором по факту потребления." },
          { "id": "3.8", "condition": "commercial.indexation_enabled", "text": "Каждые {{commercial.indexation_period}} месяцев арендная плата индексируется/увеличивается {{commercial.indexation_method}}. Индексация не требует отдельного соглашения; Арендодатель письменно уведомляет о новом размере минимум за 10 календарных дней." },
          { "id": "3.9", "text": "При просрочке оплаты аренды или иных платежей Арендатор уплачивает пеню в размере 0,1% от суммы задолженности за каждый календарный день просрочки, но не более 20% от суммы долга. Уплата неустойки не освобождает Арендатора от исполнения основного обязательства." }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Гарантийный депозит",
        "clauses": [
          { "id": "4.1", "text": "Арендатор вносит гарантийный депозит в размере {{deposit_amount}} (прописью: {{deposit_amount_words}}) {{currency}}. Депозит не является оплатой за последний месяц и проценты на него не начисляются." },
          { "id": "4.2", "text": "Из депозита Арендодатель вправе покрыть: а) ущерб Помещению, инвентарю или общему имуществу сверх естественного износа; б) неоплаченную аренду и пеню; в) задолженность по коммунальным и иным платежам; г) суммы за несвоевременное освобождение Помещения." },
          { "id": "4.3", "text": "При удержании из депозита Арендодатель предоставляет письменный расчет и подтверждающие документы. При нехватке депозита Арендатор доплачивает разницу в течение {{commercial.shortage_days}} рабочих дней." },
          { "id": "4.4", "text": "Неиспользованная часть депозита возвращается Арендатору в течение {{commercial.deposit_return_days}} рабочих дней после надлежащего возврата Помещения, ключей и окончательного расчета по коммунальным услугам. Арендатор не вправе в одностороннем порядке засчитывать депозит в счет арендной платы за последний месяц." }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Коммунальные платежи и прочие расходы",
        "clauses": [
          { "id": "5.1", "text": "Следующие платежи, возникающие при пользовании Помещением, оплачивает Арендатор за свой счет: {{utilities_list}}." },
          { "id": "5.2", "condition": "commercial.cam_enabled", "text": "Расходы на содержание общих зон здания/комплекса (CAM: управление, охрана, уборка, лифт, общее освещение) распределяются по правилу: {{commercial.cam_rule}} и оплачиваются {{commercial.cam_payer}}." },
          { "id": "5.3", "text": "Где это возможно, коммунальные абонентские счета переоформляются на Арендатора на срок аренды; в противном случае Арендатор возмещает оплаченные Арендодателем суммы в течение {{commercial.reimburse_days}} рабочих дней с момента предъявления квитанций." },
          { "id": "5.4", "text": "Показания счетчиков фиксируются в Акте приёма-передачи при передаче и возврате. Ответственность за повреждение счетчиков или срыв пломб несет Арендатор." },
          { "id": "5.5", "text": "Взносы на капитальный ремонт, налог на недвижимость и расходы товарищества собственников, не относящиеся к текущим коммунальным услугам, несет Арендодатель." }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Права и обязанности сторон",
        "clauses": [
          { "id": "6.1", "text": "Арендодатель обязан: а) передать пригодное к использованию Помещение по Акту приёма-передачи; б) обеспечить спокойное пользование по назначению; в) за свой счет производить капитальный ремонт и устранять существенные неисправности конструкций и основных сетей не по вине Арендатора; г) посещать Помещение с уведомлением минимум за 24 часа в рабочее время, кроме аварийных ситуаций; д) не передавать Помещение третьим лицам в период действия договора." },
          { "id": "6.2", "text": "Арендатор обязан: а) использовать Помещение только по назначению п. {{ref:2.1}}; б) соблюдать санитарные, противопожарные нормы и правила здания; в) беречь Помещение и инвентарь; г) своевременно оплачивать аренду, депозит и коммунальные услуги; д) незамедлительно сообщать об авариях и претензиях третьих лиц; е) не причинять ущерб соседним помещениям и в полном объеме возмещать причиненный по своей вине ущерб; ж) по окончании договора вернуть Помещение чистым и исправным со всеми ключами, с учетом естественного износа, если иное не предусмотрено п. {{ref:7.4}}; з) не менять замки без письменного согласия Арендодателя, а при разрешенной замене передать копию нового ключа Арендодателю." },
          { "id": "6.3", "condition": "commercial.guarantor_enabled", "text": "{{commercial.guarantor_name}} (л/н или и/к: {{commercial.guarantor_id}}) солидарно обеспечивает все денежные обязательства Арендатора по настоящему договору на условиях Договора поручительства (Приложение №3)." }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Ремонт, перепланировка и улучшения",
        "clauses": [
          { "id": "7.1", "text": "Текущий ремонт и обслуживание Помещения осуществляет Арендатор за свой счет. Капитальный ремонт лежит на Арендодателе." },
          { "id": "7.2", "text": "Арендатор вправе проводить ремонтные работы или перепланировку только с предварительного письменного согласия Арендодателя и с соблюдением строительных и технических норм." },
          { "id": "7.3", "text": "По окончании аренды неотделимые улучшения безвозмездно остаются Арендодателю, если письменно не согласовано иное. Отделимое оборудование, установленное Арендатором за свой счет, является его собственностью и демонтируется до возврата Помещения." },
          { "id": "7.4", "text": "При возврате Арендатор передает Помещение в следующем состоянии: {{commercial.return_condition}}." }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Страхование и ответственность",
        "clauses": [
          { "id": "8.1", "text": "Арендодатель за свой счет страхует конструктивные риски Помещения как недвижимости, если стороны не договорились об ином." },
          { "id": "8.2", "condition": "commercial.insurance_required", "text": "Арендатор обязан в течение всего срока аренды иметь действующее страхование гражданской ответственности с лимитом не менее {{commercial.liability_insurance_amount}} {{currency}}, а также, если этого требует характер деятельности, страхование имущества/товара, и предоставить копию полиса в течение {{commercial.insurance_proof_days}} рабочих дней по запросу Арендодателя." },
          { "id": "8.3", "text": "Арендатор несет полную ответственность за ущерб, причиненный Помещению, зданию, Арендодателю или третьим лицам по вине Арендатора, его сотрудников, поставщиков, клиентов или субарендаторов." },
          { "id": "8.4", "text": "Арендодатель не отвечает за коммерческие результаты Арендатора и упущенную выгоду, кроме случаев умысла или грубой неосторожности Арендодателя." }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Приём-передача",
        "clauses": [
          { "id": "9.1", "text": "Фактическая передача и возврат Помещения, инвентаря, ключей и показаний счетчиков оформляются Актом приёма-передачи (Приложение №1)." },
          { "id": "9.2", "text": "В Акте фиксируются состояние Помещения, имеющиеся дефекты, опись инвентаря, количество ключей, номера и показания счетчиков, а также фото/видеоматериалы." },
          { "id": "9.3", "text": "Пользование начинается с момента подписания Акта приёма-передачи, если в Акте не указана иная дата." },
          { "id": "9.4", "text": "При возврате естественным износом не считаются: пробоины, разбитые или прожженные поверхности, несогласованные конструктивные изменения, утраченный инвентарь, неубранное помещение и повреждение коммуникаций по вине Арендатора." }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Срок действия договора",
        "clauses": [
          { "id": "10.1", "text": "Договор вступает в силу с момента подписания и действует с {{start_date}} по {{end_date}}, сроком на {{duration_months}} (прописью: {{duration_months_words}}) месяцев." },
          { "id": "10.2", "text": "В течение срока действия стороны не вправе в одностороннем порядке без оснований досрочно расторгнуть договор, кроме случаев, прямо предусмотренных договором или законом. Досрочное расторжение допускается по письменному соглашению сторон." },
          { "id": "10.3", "text": "{{commercial_auto_renewal_clause}}" },
          { "id": "10.4", "condition": "commercial.early_exit_enabled", "text": "Сторона вправе досрочно расторгнуть договор, направив другой стороне письменное уведомление за {{commercial.early_exit_notice}} календарных дней и уплатив неустойку за досрочный выход: {{commercial.early_exit_penalty}}." }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Прекращение договора",
        "clauses": [
          { "id": "11.1", "text": "Арендодатель вправе немедленно расторгнуть договор письменным уведомлением, если Арендатор: а) задерживает оплату аренды или иных существенных платежей более чем на {{commercial.nonpayment_days}} календарных дней; б) использует Помещение не по назначению п. {{ref:2.1}}; в) нарушает п. {{ref:2.5}} (субаренда/уступка); г) ведет незаконную деятельность; д) существенно повреждает Помещение." },
          { "id": "11.2", "text": "Арендодатель вправе расторгнуть договор после письменного предупреждения и истечения {{commercial.cure_days}} календарных дней на исправление, если Арендатор: а) нарушает внутренний распорядок, санитарные или пожарные нормы; б) не предоставляет страховку по п. {{ref:8.2}}; в) иным образом существенно нарушает договор." },
          { "id": "11.3", "text": "Арендатор вправе расторгнуть договор письменным уведомлением, если: а) Помещение стало непригодным для использования не по вине Арендатора; б) Арендодатель существенно препятствует пользованию; в) Арендодатель в разумный срок не устраняет критическую аварию." },
          { "id": "11.4", "text": "При расторжении по п. {{ref:11.1}} и {{ref:11.2}} Арендатор обязан освободить Помещение в течение {{commercial.vacate_days}} календарных дней, оплатить фактическое пользование и вернуть ключи." },
          { "id": "11.5", "text": "При несвоевременном освобождении Помещения Арендатор уплачивает двойную суточную арендную плату (месячная аренда ÷ 30 × 2) за каждый день просрочки плюс коммунальные платежи. Это не означает продления договора и не исключает права требовать возмещения иных убытков." },
          { "id": "11.6", "text": "Расторжение не освобождает стороны от обязательств, возникших до расторжения." }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Уведомления",
        "clauses": [
          { "id": "12.1", "text": "Уведомления по настоящему договору направляются в письменной форме под расписку либо на электронную почту стороны, указанную в договоре." },
          { "id": "12.2", "text": "Уведомление по электронной почте считается доставленным на следующий рабочий день после отправки, а врученное лично — в день вручения." },
          { "id": "12.3", "text": "Об изменении контактных данных сторона обязана письменно уведомить другую сторону в течение 3 (трех) рабочих дней. Риск неуведомления несет сторона, не обновившая данные." }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. Непреодолимая сила (Форс-мажор)",
        "clauses": [
          { "id": "13.1", "text": "Сторона освобождается от ответственности за неисполнение обязательств, если оно вызвано обстоятельствами непреодолимой силы — чрезвычайными и непредотвратимыми событиями вне контроля стороны." },
          { "id": "13.2", "text": "О наступлении форс-мажора сторона уведомляет другую в течение 5 (пяти) календарных дней и по требованию предоставляет подтверждающие документы." },
          { "id": "13.3", "text": "Если форс-мажор длится более 60 (шестидесяти) календарных дней, любая сторона вправе расторгнуть договор письменным уведомлением с проведением взаиморасчетов и возвратом депозита по ст. 4. Арендная плата не начисляется за период, в течение которого пользование Помещением было объективно полностью невозможным." }
        ]
      },
      {
        "id": "section_14",
        "type": "section",
        "title": "14. Разрешение споров",
        "clauses": [
          { "id": "14.1", "text": "Договор регулируется законодательством Грузии." },
          { "id": "14.2", "text": "Споры разрешаются путем переговоров, а при недостижении согласия — общим судом Грузии по месту нахождения Помещения." }
        ]
      },
      {
        "id": "section_15",
        "type": "section",
        "title": "15. Заключительные положения",
        "clauses": [
          { "id": "15.1", "text": "Стороны подтверждают свою правоспособность/полномочия, ознакомление с условиями и заключение договора по свободной воле." },
          { "id": "15.2", "text": "Договор представляет собой полное соглашение сторон и заменяет все предыдущие устные или письменные договоренности." },
          { "id": "15.3", "text": "Изменения и дополнения действительны только в письменной форме за подписью обеих сторон." },
          { "id": "15.4", "text": "Недействительность отдельного положения не влечет недействительности остальных положений." },
          { "id": "15.5", "text": "При отчуждении Помещения Арендодателем договор сохраняет силу в отношении нового собственника в установленном законом порядке." },
          { "id": "15.6", "text": "Если срок аренды превышает 1 (один) год, Стороны вправе зарегистрировать настоящий договор в Национальном агентстве публичного реестра. Сторона, несущая расходы на регистрацию: {{clause_12_6_cost_bearer}}. Договор действителен между сторонами и без регистрации." },
          { "id": "15.7", "text": "Неотъемлемой частью договора являются: Приложение №1 (Акт приёма-передачи), Приложение №2 (Опись инвентаря){{commercial_included_annex_3_mention}}." },
          { "id": "15.8", "text": "{{contract_language_clause}}" }
        ]
      },
      { "id": "signatures", "type": "commercial_signatures" }
    ]
  }
};

export const VEHICLE_TEMPLATES = {
  ka: {
    "meta": {
      "title": "ავტომობილის ნასყიდობის ხელშეკრულება",
      "language": "ka",
      "jurisdiction": "საქართველო",
      "annex1_title": "დანართი №1 — ავტომობილის მიღება-ჩაბარების აქტი",
      "annex2_title": "დანართი №2 — დოკუმენტებისა და კომპლექტაციის ნუსხა",
      "annex3_title": "დანართი №3 — დამატებითი შეთანხმება"
    },
    "sections": [
      {
        "id": "header",
        "type": "vehicle_header"
      },
      {
        "id": "parties",
        "type": "vehicle_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. ხელშეკრულების საგანი და ავტომობილის იდენტიფიკაცია",
        "clauses": [
          {
            "id": "1.1",
            "text": "გამყიდველი ყიდის, ხოლო მყიდველი ყიდულობს საკუთრებაში შემდეგ ავტოსატრანსპორტო საშუალებას (შემდგომში „ავტომობილი“): ა) მარკა / მოდელი: {{make}} {{model}}; ბ) გამოშვების წელი: {{year}}; გ) საიდენტიფიკაციო ნომერი (VIN): {{vin}}; დ) ძრავის ნომერი: {{engine_no}}; ე) ძარის ტიპი: {{body_type}}; ფერი: {{color}}; ვ) საწვავის ტიპი: {{fuel}}; ძრავის მოცულობა: {{engine_volume}}; სიმძლავრე: {{power}}; ზ) კატეგორია: {{category}}; ადგილების რაოდენობა: {{seats}}; თ) გარბენი ხელშეკრულების დადებისას: {{mileage}} კმ; ი) სახელმწიფო სარეგისტრაციო ნომერი: {{plate_number}}; კ) რეგისტრაციის მოწმობა: {{reg_cert}}; ლ) წარმოშობის ქვეყანა / განბაჟების სტატუსი: {{origin}} / {{customs_status}}."
          },
          {
            "id": "1.2",
            "text": "ავტომობილთან ერთად მყიდველს გადაეცემა დანართი №2-ით განსაზღვრული დოკუმენტები, გასაღებები, დისტანციური პულტები და კომპლექტაცია."
          },
          {
            "id": "1.3",
            "text": "გამყიდველი ადასტურებს, რომ არის ავტომობილის მესაკუთრე ან მისი გასხვისების კანონიერად უფლებამოსილი პირი და რომ საიდენტიფიკაციო ნომერი, ძრავის ნომერი და რეგისტრაციის მოწმობის მონაცემები შეესაბამება ავტომობილის ფაქტობრივ მდგომარეობას."
          },
          {
            "id": "1.4",
            "condition": "vehicle.has_co_sellers",
            "text": "თანამესაკუთრეები ავტომობილს ყიდიან ერთობლივად და მყიდველის წინაშე სოლიდარულად აგებენ პასუხს ამ ხელშეკრულებით."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. ფასი და ანგარიშსწორება",
        "clauses": [
          {
            "id": "2.1",
            "text": "ავტომობილის ნასყიდობის ფასი შეადგენს {{price}} {{currency}} (სიტყვიერად: {{price_words}})."
          },
          {
            "id": "2.2",
            "text": "{{ref:2.1}} პუნქტში მითითებული თანხა {{tax_condition}}. თითოეული მხარე თავად აგებს პასუხს საკუთარ საგადასახადო ვალდებულებაზე საქართველოს საგადასახადო კოდექსის შესაბამისად."
          },
          {
            "id": "2.3",
            "condition": "vehicle.is_foreign_currency",
            "text": "ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება {{currency}}-ში, ხოლო ჩარიცხვა სრულდება ლარში."
          },
          {
            "id": "2.4",
            "text": "ანგარიშსწორების ფორმა: {{payment_method_desc}}."
          },
          {
            "id": "2.5",
            "condition": "vehicle.payment_full",
            "text": "მყიდველი {{ref:2.1}} პუნქტის თანხას სრულად იხდის ხელშეკრულების ხელმოწერისას / ავტომობილის მიღება-ჩაბარებამდე."
          },
          {
            "id": "2.6",
            "condition": "vehicle.payment_advance",
            "text": "მყიდველი ხელმოწერისას იხდის ავანსს {{advance_amount}} {{currency}} ოდენობით. ნაშთი {{remainder_amount}} {{currency}} იხდება არაუგვიანეს {{remainder_date}}-ისა, ავტომობილის ფაქტობრივ გადაცემამდე ან მხარეთა შეთანხმებით — მომსახურების სააგენტოში რეგისტრაციისას. ავანსი ითვლება ფასის ნაწილად. თუ ნასყიდობა არ შედგა მყიდველის ბრალით, გამყიდველს უფლება აქვს ავანსი დაიტოვოს პირგასამტეხლოს სახით {{ref:8.3}} პუნქტის ჭერის ფარგლებში. თუ ნასყიდობა არ შედგა გამყიდველის ბრალით, გამყიდველი ავანსს აბრუნებს სრულად 3 (სამი) სამუშაო დღეში და დამატებით იხდის იმავე ოდენობის პირგასამტეხლოს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდნენ."
          },
          {
            "id": "2.7",
            "condition": "vehicle.payment_installment",
            "text": "ფასი იხდება დანართი №3-ის გრაფიკით. სრულ გადახდამდე საკუთრების უფლება რჩება გამყიდველს (საკუთრების უფლების დათქმა), თუნდაც ავტომობილი მყიდველს სარგებლობაში გადაეცეს. მყიდველს არა აქვს უფლება ავტომობილი გასცეს, დაგირავოს ან სხვაგვარად დატვირთოს სრულ გადახდამდე. ერთი შენატანის {{installment_grace_days}} კალენდარულ დღეზე მეტი ვადით გადაუხდელობისას გამყიდველს უფლება აქვს ხელშეკრულება შეწყვიტოს, მოითხოვოს ავტომობილის დაბრუნება და დაკავებული შენატანებიდან დაიფაროს ცვეთა, ზიანი და პირგასამტეხლო, ხოლო ნაშთი დაუბრუნოს მყიდველს წერილობითი გაანგარიშებით."
          },
          {
            "id": "2.8",
            "text": "გამყიდველი ვალდებულია საბანკო რეკვიზიტების ცვლილება მყიდველს აცნობოს არანაკლებ 3 (სამი) სამუშაო დღით ადრე. არცნობისას ძველ ანგარიშზე ჩარიცხვა ითვლება ჯეროვან შესრულებად."
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. ავტომობილის მდგომარეობა, დათვალიერება და ნაკლი",
        "clauses": [
          {
            "id": "3.1",
            "text": "ავტომობილი იყიდება {{condition_type_text}} მდგომარეობით."
          },
          {
            "id": "3.2",
            "text": "მყიდველმა ავტომობილი ხელშეკრულების დადებამდე დაათვალიერა, გაეცნო რეგისტრაციის მოწმობას, საიდენტიფიკაციო ნომერს, გარბენს და კომპლექტაციას. საცდელი მართვა (ტესტ-დრაივი): {{test_drive_desc}}. დამოუკიდებელი ტექნიკური შემოწმება: {{inspection_desc}}."
          },
          {
            "id": "3.3",
            "text": "გამყიდველი მყიდველს აცნობებს შემდეგს: ა) ცნობილი ავარია/დაზიანება: {{accident_disclosure}}; ბ) ძარის/საღებავის შეკეთება: {{body_repair}}; გ) გაზის მოწყობილობა ან სხვა მოდიფიკაცია: {{modifications}}; დ) ტაქსად ან კომერციულად გამოყენება: {{commercial_use}}; ე) დაფაზე ანთებული გამაფრთხილებელი ნათურები: {{warning_lights}}; ვ) ტექნიკური ინსპექტირების ვადა: {{tech_until}}; ზ) მოქმედი დაზღვევა: {{insurance_info}}."
          },
          {
            "id": "3.4",
            "text": "ხილული ნაკლი, რომელიც დათვალიერებისას აშკარა იყო ან დაფიქსირებულია დანართი №1-ში, მყიდველმა იცის და მასზე პრეტენზიას არ წარადგენს."
          },
          {
            "id": "3.5",
            "condition": "vehicle.warranty_as_is",
            "text": "ავტომობილი იყიდება არსებული მდგომარეობით („როგორც არის“). გამყიდველი არ იძლევა დამატებით გარანტიას რესურსზე, მომავალ შეკეთებაზე ან კომერციულ ვარგისიანობაზე. ეს პუნქტი არ ათავისუფლებს გამყიდველს პასუხისმგებლობისაგან განზრახ დამალულ ნაკლზე, გარბენის გაყალბებაზე, სამართლებრივ ტვირთზე და {{ref:4.1}} პუნქტის გარანტიების დარღვევაზე."
          },
          {
            "id": "3.6",
            "condition": "vehicle.warranty_limited",
            "text": "გამყიდველი {{warranty_days}} კალენდარული დღის ან {{warranty_km}} კმ-ის განმავლობაში (რომელიც უფრო ადრე დადგება) პასუხს აგებს შემდეგი კვანძების/აგრეგატების ფარულ არსებით ნაკლზე: {{warranty_units}}, რომელიც არსებობდა გადაცემისას და რომელიც მყიდველმა გონივრული დათვალიერებით ვერ აღმოაჩინა. გარანტია არ ვრცელდება ხარჯვად ნაწილებზე, არასწორ ექსპლუატაციაზე, ავარიაზე გადაცემის შემდეგ და მყიდველის ჩარევაზე."
          },
          {
            "id": "3.7",
            "text": "გამყიდველი ადასტურებს, რომ გარბენი {{mileage}} კმ არის ნამდვილი, გარბენის მრიცხველი არ არის ხელყოფილი და მას არ მიუმართავს გარბენის შემცირებისთვის."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. საკუთრება, ტვირთები და გამყიდველის გარანტიები",
        "clauses": [
          {
            "id": "4.1",
            "text": "გამყიდველი ადასტურებს და გარანტიას იძლევა, რომ ხელშეკრულების დადებისა და გადაცემის მომენტისთვის: ა) ავტომობილი არ არის მოპარული, დაკარგული ან ძებნაში; ბ) არ არსებობს გირავნობა, ყადაღა, ლიზინგი, სასამართლო აკრძალვა ან სხვა სამართლებრივი ტვირთი, გარდა ამ ხელშეკრულებაში პირდაპირ მითითებულისა: {{encumbrances}}; გ) არ არსებობს მესამე პირის უფლება, რომელიც მყიდველს შეუძლებელს გაუხდიდა საკუთრების მოპოვებას ან რეგისტრაციას; დ) საიდენტიფიკაციო ნომერი, ძრავის ნომერი და ძარა არ არის შეცვლილი/გაყალბებული; ე) განბაჟება და იმპორტთან დაკავშირებული სავალდებულო გადასახდელები შესრულებულია; ვ) გადაცემის მომენტამდე წარმოშობილი ჯარიმები, პარკირების გადასახადი და ავტომობილზე მიბმული ადმინისტრაციული დავალიანება გამყიდველს ეკისრება."
          },
          {
            "id": "4.2",
            "text": "თუ {{ref:4.1}} პუნქტი არასწორი აღმოჩნდება, მყიდველს უფლება აქვს მოსთხოვოს ხელშეკრულების მოშლა და გადახდილი თანხის სრული დაბრუნება, ან ფასის შემცირება, ან ტვირთის/ნაკლის აღმოფხვრა გამყიდველის ხარჯით, აგრეთვე მიყენებული ზიანის ანაზღაურება."
          },
          {
            "id": "4.3",
            "text": "გამყიდველი ვალდებულია სრულ ანგარიშსწორებამდე და რეგისტრაციამდე არ დატვირთოს ავტომობილი ახალი უფლებით, არ გასცეს იგი სხვაზე და არ შეცვალოს სარეგისტრაციო მონაცემები მყიდველის საზიანოდ."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. გადაცემა, რისკი და საკუთრების გადასვლა",
        "clauses": [
          {
            "id": "5.1",
            "text": "ავტომობილის, გასაღებების, დოკუმენტებისა და კომპლექტაციის ფაქტობრივი გადაცემა ხორციელდება მიღება-ჩაბარების აქტით (დანართი №1) ადგილზე: {{handover_place}}, თარიღი/დრო: {{handover_datetime}}."
          },
          {
            "id": "5.2",
            "text": "გადაცემამდე შემთხვევითი დაღუპვისა და დაზიანების რისკი გამყიდველს ეკისრება. გადაცემის შემდეგ — მყიდველს, თუნდაც რეგისტრაცია ჯერ არ დასრულებულა."
          },
          {
            "id": "5.3",
            "text": "მხარეებს შორის საკუთრების უფლება გადადის {{title_transfer_desc}} მომენტში. მესამე პირების წინაშე მყიდველის, როგორც მესაკუთრის, უფლება სრულყოფილად ფორმდება უფლებამოსილ ორგანოში რეგისტრაციით."
          },
          {
            "id": "5.4",
            "text": "გადაცემისას აქტში ფიქსირდება: გარბენი, საწვავის დონე, გასაღებების რაოდენობა, ხილული ნაკლი, დაფის ნათურები და დანართი №2-ის ნუსხა. მხარეებს უფლება აქვთ აქტს დაურთონ ფოტო- ან ვიდეოფიქსაცია, მათ შორის საიდენტიფიკაციო ნომრისა და გარბენის მრიცხველის."
          },
          {
            "id": "5.5",
            "text": "გამყიდველი გადაცემამდე ან გადაცემისთანავე წყვეტს ავტომობილზე არსებულ საკუთარ წვდომას: სიგნალიზაციის კოდს, დისტანციურ დაბლოკვას, თვალთვალის მოწყობილობას და მულტიმედიის პირად მონაცემებს. თვალთვალის მოწყობილობა: {{tracker_disclosure}}. გადაცემის შემდეგ გამყიდველის მიერ ავტომობილის დაბლოკვა ან თვალთვალი დაუშვებელია."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. რეგისტრაცია მომსახურების სააგენტოში",
        "clauses": [
          {
            "id": "6.1",
            "text": "მხარეები ვალდებულნი არიან ავტომობილი მყიდველის სახელზე დაარეგისტრირონ უფლებამოსილ ორგანოში (მომსახურების სააგენტო) {{registration_days}} კალენდარული დღის ვადაში მიღება-ჩაბარებიდან, თუ კანონით უფრო მოკლე ვადა არ არის დადგენილი."
          },
          {
            "id": "6.2",
            "text": "რეგისტრაციის სახელმწიფო მოსაკრებელს და დაკავშირებულ ხარჯს ფარავს {{registration_fee_payer_desc}}. სახელმწიფო ნომრის დატოვება/შეცვლა: {{plates_rule_desc}}."
          },
          {
            "id": "6.3",
            "text": "გამყიდველი გამოცხადდება რეგისტრაციაზე, წარადგენს რეგისტრაციის მოწმობის დედანს, პირადობის დამადასტურებელ დოკუმენტს და ხელს აწერს საჭირო ფორმებს. მყიდველი წარადგენს საკუთარ დოკუმენტებს და იხდის მასზე დაკისრებულ ხარჯს."
          },
          {
            "id": "6.4",
            "condition": "vehicle.poa_enabled",
            "text": "თუ გამყიდველი რეგისტრაციაზე პირადად ვერ გამოცხადდება, იგი გასცემს სანოტარო წესით დამოწმებულ მინდობილობას (დანართი №3) მხოლოდ რეგისტრაციის მოქმედებისთვის. მინდობილობა არ ანიჭებს მყიდველს ავტომობილის ხელახალი გასხვისების უფლებას, სანამ საკუთრება {{ref:5.3}} პუნქტით არ გადავა."
          },
          {
            "id": "6.5",
            "text": "რეგისტრაციის შეუძლებლობა გამყიდველის სფეროს გარემოებით (ყადაღა, გირავნობა, მონაცემთა შეუსაბამობა, ძებნა) ითვლება {{ref:4.1}} პუნქტის დარღვევად და მყიდველს {{ref:4.2}} პუნქტის უფლებებს ანიჭებს."
          },
          {
            "id": "6.6",
            "text": "მყიდველის მიერ {{ref:6.1}} პუნქტის ვადის დარღვევა, თუ გამყიდველმა თავისი ვალდებულება შეასრულა, არ აბრუნებს საკუთრებას გამყიდველზე და არ აჩერებს ფასის გადახდის ვალდებულებას, ხოლო მყიდველი იხდის პირგასამტეხლოს {{ref:8.2}} პუნქტით გათვალისწინებული ოდენობით (ნასყიდობის ფასის 0,1% ყოველ ვადაგადაცილებულ კალენდარულ დღეზე)."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. მხარეთა უფლება-მოვალეობები",
        "clauses": [
          {
            "id": "7.1",
            "text": "გამყიდველი ვალდებულია: ა) გადასცეს ავტომობილი {{ref:1.1}} პუნქტით იდენტიფიცირებული, {{ref:3.3}}–{{ref:3.7}} და {{ref:4.1}} პუნქტების შესაბამისად; ბ) გადასცეს რეგისტრაციის მოწმობის დედანი, ყველა გასაღები/პულტი და დანართი №2-ის კომპლექტაცია; გ) თანამშრომლობდეს რეგისტრაციაზე და აღმოფხვრას საკუთარი სფეროს დაბრკოლება; დ) გადაცემამდე წარმოშობილი ჯარიმები და დავალიანება თავად დაფაროს ან მყიდველს აუნაზღაუროს; ე) არ გამოიყენოს ავტომობილის დუბლიკატი გასაღები, სიგნალიზაცია ან თვალთვალი გადაცემის შემდეგ {{ref:5.5}} პუნქტის საწინააღმდეგოდ."
          },
          {
            "id": "7.2",
            "text": "მყიდველი ვალდებულია: ა) გადაიხადოს ფასი მე-2 მუხლის შესაბამისად; ბ) მიიღოს ავტომობილი შეთანხმებულ დროსა და ადგილზე; გ) დაარეგისტრიროს ავტომობილი {{ref:6.1}} პუნქტის ვადაში; დ) გადაცემის შემდეგ წარმოშობილი ჯარიმები, დაზღვევა, ინსპექტირება და ექსპლუატაციის ხარჯი თავად დაფაროს; ე) განვადებისას ავტომობილი გაუფრთხილდეს, არ გაასხვისოს და გამყიდველს მოთხოვნისას მისცეს დათვალიერების შესაძლებლობა გონივრულ დროს."
          },
          {
            "id": "7.3",
            "condition": "vehicle.multiple_buyers",
            "text": "თუ მყიდველი ერთზე მეტი პირისაგან შედგება, ისინი გამყიდველის წინაშე სოლიდარულად აგებენ პასუხს ამ ხელშეკრულებით გათვალისწინებულ ყველა ვალდებულებაზე."
          },
          {
            "id": "7.4",
            "condition": "vehicle.guarantor_enabled",
            "text": "{{guarantor_name}} (პ/ნ ან ს/კ: {{guarantor_id}}) სოლიდარულად უზრუნველყოფს მყიდველის ფულად ვალდებულებებს დანართი №3-ის პირობებით."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. პასუხისმგებლობა და პირგასამტეხლო",
        "clauses": [
          {
            "id": "8.1",
            "text": "მხარე სრულად აგებს პასუხს ამ ხელშეკრულების დარღვევით მიყენებულ ზიანზე."
          },
          {
            "id": "8.2",
            "text": "ავტომობილის გადაცემის დაყოვნებისას ბრალეული მხარე იხდის პირგასამტეხლოს ყოველ ვადაგადაცილებულ დღეზე ფასის 0,1 (ნული მთელი ერთი) პროცენტის ოდენობით."
          },
          {
            "id": "8.3",
            "text": "ფულადი ვალდებულების ვადაში გადაუხდელობისას მოვალე იხდის პირგასამტეხლოს ყოველ ვადაგადაცილებულ კალენდარულ დღეზე დავალიანებული თანხის 0,1 პროცენტის ოდენობით. პირგასამტეხლოს ჯამი არ უნდა აღემატებოდეს შესაბამისი დავალიანების 20 (ოცი) პროცენტს. პირგასამტეხლო არ ათავისუფლებს ძირითადი ვალდებულებისაგან."
          },
          {
            "id": "8.4",
            "text": "თუ გადაცემის შემდეგ აღმოჩნდება, რომ გარბენი გაყალბებულია ან საიდენტიფიკაციო ნომერი/ძრავის ნომერი არ ემთხვევა დოკუმენტებს, ეს არსებით დარღვევად ითვლება და მყიდველს {{ref:4.2}} პუნქტის უფლებები აქვს დამატებითი მტკიცების ტვირთის გარეშე, გარდა გამყიდველის მიერ საწინააღმდეგოს დამტკიცებისა."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. ხელშეკრულების მოშლა",
        "clauses": [
          {
            "id": "9.1",
            "text": "მყიდველს უფლება აქვს ხელშეკრულება წერილობით მოშალოს, თუ: ა) გამყიდველი არ გადასცემს ავტომობილს 5 (ხუთ) კალენდარულ დღეზე მეტი ვადით; ბ) რეგისტრაცია შეუძლებელია {{ref:4.1}} პუნქტის დარღვევის გამო; გ) გამოვლინდა განზრახ დამალული არსებითი ნაკლი, გარბენის გაყალბება ან სამართლებრივი ტვირთი; დ) ავტომობილი არსებითად განსხვავდება {{ref:1.1}} პუნქტის იდენტიფიკაციისგან."
          },
          {
            "id": "9.2",
            "text": "გამყიდველს უფლება აქვს ხელშეკრულება წერილობით მოშალოს, თუ: ა) მყიდველი არ იხდის ფასს ან ნაშთს 5 (ხუთ) კალენდარულ დღეზე მეტი ვადით; ბ) მყიდველი უარს ამბობს მიღებაზე საპატიო მიზეზის გარეშე; გ) ირღვევა {{ref:2.7}} პუნქტი (განვადება)."
          },
          {
            "id": "9.3",
            "text": "მოშლისას მხარეები აბრუნებენ მიღებულს: მყიდველი — ავტომობილს, გასაღებებსა და დოკუმენტებს იმავე მდგომარეობით, ბუნებრივი ცვეთის გათვალისწინებით; გამყიდველი — გადახდილ თანხას, გარდა ამ ხელშეკრულებით დაშვებული დასაკავებელი პირგასამტეხლოსი და დადასტურებული ზიანისა. დაბრუნება ხდება 3 (სამ) სამუშაო დღეში."
          },
          {
            "id": "9.4",
            "text": "მოშლა არ ათავისუფლებს მხარეებს მოშლამდე წარმოშობილი ვალდებულებებისაგან."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. შეტყობინებები",
        "clauses": [
          {
            "id": "10.1",
            "text": "ამ ხელშეკრულებით გათვალისწინებული შეტყობინება წერილობითია, თუ იგი გადაცემულია ხელმოწერით დადასტურებით ან გაგზავნილია მხარის ამ ხელშეკრულებაში მითითებულ ელექტრონულ ფოსტაზე."
          },
          {
            "id": "10.2",
            "text": "ელექტრონულ ფოსტაზე გაგზავნილი შეტყობინება ჩაბარებულად ითვლება გაგზავნის მომდევნო სამუშაო დღეს, თუ არ მოსულა მიწოდების შეუძლებლობის ავტომატური შეტყობინება. ხელმოწერით გადაცემული — გადაცემის დღეს."
          },
          {
            "id": "10.3",
            "text": "მხარე ვალდებულია საკონტაქტო მონაცემების ცვლილება მეორე მხარეს 3 (სამი) სამუშაო დღის ვადაში წერილობით აცნობოს. არცნობის შედეგად გამოწვეულ რისკს აგებს ის მხარე, რომელმაც მონაცემი არ განაახლა."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. დაუძლეველი ძალა (ფორს-მაჟორი)",
        "clauses": [
          {
            "id": "11.1",
            "text": "მხარე თავისუფლდება პასუხისმგებლობისაგან ვალდებულების შეუსრულებლობისთვის, თუ იგი გამოწვეულია დაუძლეველი ძალით — ისეთი არაჩვეულებრივი და გარდაუვალი მოვლენით, რომელიც არ ექვემდებარებოდა მის კონტროლს და რომლის გონივრულად განჭვრეტა ან თავიდან აცილება შეუძლებელი იყო."
          },
          {
            "id": "11.2",
            "text": "დაუძლეველი ძალის წარმოშობის შესახებ მხარე მეორეს აცნობებს 5 (ხუთი) კალენდარული დღის ვადაში და, მოთხოვნის შემთხვევაში, წარადგენს მტკიცებულებას."
          },
          {
            "id": "11.3",
            "text": "თუ დაუძლეველი ძალის გარემოება გრძელდება 30 (ოცდაათ) კალენდარულ დღეზე მეტ ხანს და ავტომობილი ჯერ არ არის გადაცემული, ნებისმიერ მხარეს უფლება აქვს ხელშეკრულება შეწყვიტოს წერილობით. გადახდილი თანხა უბრუნდება მყიდველს 3 (სამ) სამუშაო დღეში, პირგასამტეხლოს გარეშე."
          }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. დავების გადაწყვეტა",
        "clauses": [
          {
            "id": "12.1",
            "text": "ხელშეკრულება რეგულირდება საქართველოს კანონმდებლობით."
          },
          {
            "id": "12.2",
            "text": "დავა წყდება მოლაპარაკებით. შეთანხმების მიუღწევლობისას დავას განიხილავს საქართველოს საერთო სასამართლო მხარეთა მიერ განსაზღვრული ადგილის ({{city}}) მიხედვით."
          }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. დასკვნითი დებულებები",
        "clauses": [
          {
            "id": "13.1",
            "text": "მხარეები ადასტურებენ, რომ არიან ქმედუნარიანი / კანონიერად უფლებამოსილი, პირობები გაცნობილი აქვთ და ხელშეკრულებას აფორმებენ თავისუფალი ნებით, იძულებისა და შეცდომის გარეშე."
          },
          {
            "id": "13.2",
            "text": "ხელშეკრულება წარმოადგენს მხარეთა სრულ შეთანხმებას მის საგანზე და ცვლის მასზე ადრე არსებულ ნებისმიერ ზეპირ ან წერილობით შეთანხმებას."
          },
          {
            "id": "13.3",
            "text": "ხელშეკრულებაში ცვლილება ან დამატება ძალაშია მხოლოდ იმ შემთხვევაში, თუ იგი შედგენილია წერილობით და ხელმოწერილია მხარეების მიერ."
          },
          {
            "id": "13.4",
            "text": "რომელიმე დებულების ბათილობა არ იწვევს დანარჩენი დებულებების ბათილობას."
          },
          {
            "id": "13.5",
            "text": "ხელშეკრულების განუყოფელი ნაწილია: დანართი №1 (მიღება-ჩაბარების აქტი), დანართი №2 (დოკუმენტებისა და კომპლექტაციის ნუსხა){{vehicle_included_annex_3_mention}}."
          },
          {
            "id": "13.6",
            "text": "{{contract_language_clause}}"
          }
        ]
      },
      {
        "id": "signatures",
        "type": "vehicle_signatures"
      }
    ]
  },
en: {
    "meta": {
      "title": "Vehicle Purchase and Sale Agreement",
      "language": "en",
      "jurisdiction": "Georgia",
      "annex1_title": "Annex No. 1 — Vehicle Handover and Acceptance Act",
      "annex2_title": "Annex No. 2 — Equipment & Documents Checklist",
      "annex3_title": "Annex No. 3 — Supplementary Agreement"
    },
    "sections": [
      { "id": "header", "type": "vehicle_header" },
      { "id": "parties", "type": "vehicle_parties" },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Subject Matter of the Agreement and Vehicle Identification",
        "clauses": [
          { "id": "1.1", "text": "The Seller sells, and the Buyer purchases into ownership the following motor vehicle (hereinafter the “Vehicle”): a) Make / Model: {{make}} {{model}}; b) Year of Manufacture: {{year}}; c) Vehicle Identification Number (VIN): {{vin}}; d) Engine Number: {{engine_no}}; e) Body Type: {{body_type}}; Color: {{color}}; f) Fuel Type: {{fuel}}; Engine Displacement: {{engine_volume}}; Power: {{power}}; g) Category: {{category}}; Number of Seats: {{seats}}; h) Odometer Reading (Mileage) at Signing: {{mileage}} km; i) State Registration Plate: {{plate_number}}; j) Registration Certificate No.: {{reg_cert}}; k) Country of Origin / Customs Status: {{origin}} / {{customs_status}}." },
          { "id": "1.2", "text": "Together with the Vehicle, the Buyer receives the documents, keys, remote controls, and equipment specified in Annex No. 2." },
          { "id": "1.3", "text": "The Seller confirms that they are the lawful owner of the Vehicle or duly authorized to alienate it, and that the VIN, engine number, and registration certificate details match the actual condition of the Vehicle." },
          { "id": "1.4", "condition": "vehicle.has_co_sellers", "text": "The co-owners sell the Vehicle jointly and are jointly and severally liable to the Buyer under this Agreement." }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Purchase Price and Settlement",
        "clauses": [
          { "id": "2.1", "text": "The purchase price of the Vehicle is {{price}} {{currency}} (in words: {{price_words}})." },
          { "id": "2.2", "text": "Tax status of the amount specified in Clause {{ref:2.1}}: {{tax_condition}}. Each Party bears sole responsibility for its own tax obligations in accordance with the Tax Code of Georgia." },
          { "id": "2.3", "condition": "vehicle.is_foreign_currency", "text": "Settlement shall be executed in the national currency (GEL) at the official exchange rate of the National Bank of Georgia on the date of payment. The obligation is denominated in {{currency}}, while payment is executed in GEL." },
          { "id": "2.4", "text": "Method of Settlement: {{payment_method_desc}}." },
          { "id": "2.5", "condition": "vehicle.payment_full", "text": "The Buyer pays the amount in Clause {{ref:2.1}} in full upon signing this Agreement / prior to handover of the Vehicle." },
          { "id": "2.6", "condition": "vehicle.payment_advance", "text": "Upon signing, the Buyer pays an advance/deposit of {{advance_amount}} {{currency}}. The remaining balance of {{remainder_amount}} {{currency}} shall be paid no later than {{remainder_date}}, prior to physical handover or upon registration at the Service Agency. The advance counts toward the purchase price. If the sale fails due to the Buyer’s fault, the Seller may retain the advance as a penalty within the cap of Clause {{ref:8.3}}. If the sale fails due to the Seller’s fault, the Seller shall refund the advance in full within 3 (three) business days and pay an equal amount as a penalty unless agreed otherwise in writing." },
          { "id": "2.7", "condition": "vehicle.payment_installment", "text": "The price shall be paid according to the schedule in Annex No. 3. Until full payment, ownership title remains with the Seller (retention of title), even if the Vehicle is handed over to the Buyer for use. The Buyer shall not alienate, pledge, or encumber the Vehicle prior to full payment. If any installment is overdue by more than {{installment_grace_days}} calendar days, the Seller may terminate the Agreement, demand return of the Vehicle, deduct wear and tear, damages, and penalties from paid installments, and refund any balance to the Buyer with a written calculation." },
          { "id": "2.8", "text": "The Seller shall notify the Buyer of any change in bank details at least 3 (three) business days in advance; otherwise, payment to the prior account constitutes due performance." }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Condition of the Vehicle, Inspection, and Defects",
        "clauses": [
          { "id": "3.1", "text": "The Vehicle is sold in {{condition_type_text}} condition." },
          { "id": "3.2", "text": "Prior to signing, the Buyer inspected the Vehicle, registration certificate, VIN, mileage, and equipment. Test drive: {{test_drive_desc}}. Independent technical inspection: {{inspection_desc}}." },
          { "id": "3.3", "text": "The Seller discloses to the Buyer: a) Known accidents/damage: {{accident_disclosure}}; b) Body/paint repairs: {{body_repair}}; c) Gas (LPG/CNG) system or other modifications: {{modifications}}; d) Use as taxi or commercial vehicle: {{commercial_use}}; e) Active dashboard warning lights: {{warning_lights}}; f) Periodic technical inspection valid until: {{tech_until}}; g) Active insurance: {{insurance_info}}." },
          { "id": "3.4", "text": "Visible defects that were apparent upon inspection or recorded in Annex No. 1 are known to the Buyer and are not subject to claims." },
          { "id": "3.5", "condition": "vehicle.warranty_as_is", "text": "The Vehicle is sold in its current condition (“as is”). The Seller provides no additional warranty regarding service life, future repairs, or commercial fitness. This clause does not release the Seller from liability for fraudulently concealed defects, odometer tampering, legal encumbrances, or breach of warranties under Clause {{ref:4.1}}." },
          { "id": "3.6", "condition": "vehicle.warranty_limited", "text": "For {{warranty_days}} calendar days or {{warranty_km}} km (whichever occurs first), the Seller is liable for hidden material defects in the following covered components: {{warranty_units}}, provided such defects existed at handover and could not be discovered upon reasonable inspection. This warranty excludes consumables, improper operation, post-handover accidents, and unauthorized modifications by the Buyer." },
          { "id": "3.7", "text": "The Seller confirms that the mileage of {{mileage}} km is genuine, the odometer has not been tampered with, and the Seller has not rolled back the mileage." }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Ownership Title, Encumbrances, and Seller’s Warranties",
        "clauses": [
          { "id": "4.1", "text": "The Seller represents and warrants that at the time of signing and handover: a) the Vehicle is not stolen, lost, or wanted; b) there is no pledge, lien, seizure, leasing, court prohibition, or other legal encumbrance except as expressly stated herein: {{encumbrances}}; c) no third-party right prevents the Buyer from acquiring or registering ownership; d) the VIN, engine number, and chassis have not been altered/forged; e) customs clearance and mandatory import duties are fully paid; f) all traffic fines, parking fees, and administrative debts accrued prior to handover are borne by the Seller." },
          { "id": "4.2", "text": "If Clause {{ref:4.1}} proves untrue, the Buyer may demand rescission of the Agreement and a full refund, or price reduction, or removal of the encumbrance/defect at the Seller’s expense, together with compensation for damages." },
          { "id": "4.3", "text": "Prior to full settlement and registration, the Seller shall not encumber the Vehicle with new rights, transfer it to another person, or alter registration data to the Buyer’s detriment." }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Handover, Passage of Risk, and Transfer of Title",
        "clauses": [
          { "id": "5.1", "text": "Physical handover of the Vehicle, keys, documents, and equipment is documented by the Handover Act (Annex No. 1) at: {{handover_place}}, Date/Time: {{handover_datetime}}." },
          { "id": "5.2", "text": "Prior to handover, the risk of accidental loss or damage lies with the Seller; after handover, it passes to the Buyer even if registration is not yet completed." },
          { "id": "5.3", "text": "Between the Parties, ownership title transfers upon: {{title_transfer_desc}}. Against third parties, the Buyer’s ownership title is perfected upon registration with the competent authority." },
          { "id": "5.4", "text": "Upon handover, the Act records: mileage, fuel level, number of keys, visible defects, dashboard lights, and the checklist in Annex No. 2, and may include photo/video documentation." },
          { "id": "5.5", "text": "Upon handover, the Seller terminates all personal access to the Vehicle: alarm codes, remote immobilization, GPS tracking, and multimedia personal data. Tracking device disclosure: {{tracker_disclosure}}. Post-handover remote blocking or tracking by the Seller is prohibited." }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Registration at the Service Agency",
        "clauses": [
          { "id": "6.1", "text": "The Parties shall register the Vehicle in the Buyer’s name with the competent authority (LEPL Service Agency of the Ministry of Internal Affairs) within {{registration_days}} calendar days from handover unless a shorter period is required by law." },
          { "id": "6.2", "text": "State registration fees and related charges shall be borne by: {{registration_fee_payer_desc}}. License plate retention/replacement: {{plates_rule_desc}}." },
          { "id": "6.3", "text": "The Seller shall appear for registration, present the original registration certificate and ID, and sign the required forms; the Buyer shall present their documents and pay applicable charges." },
          { "id": "6.4", "condition": "vehicle.poa_enabled", "text": "If the Seller cannot appear in person for registration, the Seller shall issue a notarized Power of Attorney (Annex No. 3) solely for completing registration. Such Power of Attorney does not grant the Buyer the right to resell or alienate the Vehicle until ownership title transfers pursuant to Clause {{ref:5.3}}." },
          { "id": "6.5", "text": "Inability to register due to circumstances attributable to the Seller (seizure, lien, data mismatch, wanted status) constitutes a breach of Clause {{ref:4.1}} entitling the Buyer to remedies under Clause {{ref:4.2}}." },
          { "id": "6.6", "text": "If the Buyer delays registration beyond Clause {{ref:6.1}} while the Seller has fulfilled their obligations, ownership does not revert to the Seller nor is payment suspended, and the Buyer shall pay a penalty at the rate specified in Clause {{ref:8.2}} (0.1% of the Purchase Price for each calendar day of delay)." }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Rights and Obligations of the Parties",
        "clauses": [
          { "id": "7.1", "text": "The Seller is obligated to: a) deliver the Vehicle identified in Clause {{ref:1.1}} in compliance with Clauses {{ref:3.3}}–{{ref:3.7}} and {{ref:4.1}}; b) hand over the original registration certificate, all keys/remotes, and Annex No. 2 items; c) cooperate in registration and remove any Seller-side obstacles; d) pay or reimburse any fines and debts accrued prior to handover; e) not use duplicate keys, alarms, or trackers after handover contrary to Clause {{ref:5.5}}." },
          { "id": "7.2", "text": "The Buyer is obligated to: a) pay the price in accordance with Article 2; b) accept the Vehicle at the agreed time and place; c) register the Vehicle within the deadline in Clause {{ref:6.1}}; d) bear all fines, insurance, inspection, and operating costs incurred after handover; e) in case of installment sale, maintain the Vehicle, not alienate it, and allow the Seller reasonable inspection upon request." },
          { "id": "7.3", "condition": "vehicle.multiple_buyers", "text": "If the Buyer consists of more than one person, they are jointly and severally liable to the Seller for all obligations under this Agreement." },
          { "id": "7.4", "condition": "vehicle.guarantor_enabled", "text": "{{guarantor_name}} (ID/Tax No.: {{guarantor_id}}) jointly and severally guarantees the Buyer’s monetary obligations under the terms of Annex No. 3." }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Liability and Penalties",
        "clauses": [
          { "id": "8.1", "text": "Each Party is fully liable for damages caused by breach of this Agreement." },
          { "id": "8.2", "text": "In case of delay in handing over the Vehicle, the defaulting Party shall pay a penalty of 0.1% of the price for each day of delay." },
          { "id": "8.3", "text": "In case of late payment of any monetary obligation, the debtor shall pay a penalty of 0.1% of the overdue amount for each calendar day of delay, capped at 20% of the overdue amount. Payment of the penalty does not release the debtor from the principal obligation." },
          { "id": "8.4", "text": "If after handover it is discovered that the mileage was falsified or the VIN/engine number does not match the documents, this constitutes a material breach entitling the Buyer to remedies under Clause {{ref:4.2}} without additional burden of proof on the Buyer, unless the Seller proves otherwise." }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Rescission of the Agreement",
        "clauses": [
          { "id": "9.1", "text": "The Buyer may rescind this Agreement in writing if: a) the Seller delays handover by more than 5 (five) calendar days; b) registration is impossible due to breach of Clause {{ref:4.1}}; c) a fraudulently concealed material defect, odometer tampering, or legal encumbrance is discovered; d) the Vehicle materially differs from Clause {{ref:1.1}}." },
          { "id": "9.2", "text": "The Seller may rescind this Agreement in writing if: a) the Buyer fails to pay the price or balance for more than 5 (five) calendar days; b) the Buyer refuses acceptance without valid cause; c) Clause {{ref:2.7}} (installments) is breached." },
          { "id": "9.3", "text": "Upon rescission, the Parties shall return what they received within 3 (three) business days: the Buyer returns the Vehicle, keys, and documents in the same condition (allowing for normal wear), and the Seller refunds the paid amount less permitted penalties and proven damages." },
          { "id": "9.4", "text": "Rescission does not release the Parties from obligations accrued prior to rescission." }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Notices",
        "clauses": [
          { "id": "10.1", "text": "Notices under this Agreement shall be in writing and delivered against signed receipt or sent to the Party’s email address specified herein." },
          { "id": "10.2", "text": "Email notices are deemed delivered on the next business day after sending unless an automated non-delivery notice is received; hand-delivered notices — on the day of delivery." },
          { "id": "10.3", "text": "Each Party shall notify the other in writing of any change in contact details within 3 (three) business days. The defaulting Party bears all risks of non-notification." }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Force Majeure",
        "clauses": [
          { "id": "11.1", "text": "A Party is released from liability for non-performance if caused by Force Majeure — an extraordinary and unavoidable event beyond its control." },
          { "id": "11.2", "text": "The affected Party shall notify the other within 5 (five) calendar days and provide evidence upon request." },
          { "id": "11.3", "text": "If Force Majeure lasts more than 30 (thirty) calendar days and the Vehicle has not yet been handed over, either Party may terminate the Agreement in writing with a full refund within 3 (three) business days without penalty." }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Dispute Resolution",
        "clauses": [
          { "id": "12.1", "text": "This Agreement is governed by the laws of Georgia." },
          { "id": "12.2", "text": "Disputes shall be resolved by negotiation, and failing agreement, by the common courts of Georgia in {{city}}." }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. Final Provisions",
        "clauses": [
          { "id": "13.1", "text": "The Parties confirm that they have full legal capacity / authority, have reviewed the terms, and enter into this Agreement of their own free will." },
          { "id": "13.2", "text": "This Agreement constitutes the entire agreement between the Parties and supersedes all prior understandings." },
          { "id": "13.3", "text": "Amendments or supplements are valid only if made in writing and signed by the Parties." },
          { "id": "13.4", "text": "Invalidity of any provision does not affect the validity of the remaining provisions." },
          { "id": "13.5", "text": "Integral parts of this Agreement are: Annex No. 1 (Handover Act), Annex No. 2 (Equipment & Documents Checklist){{vehicle_included_annex_3_mention}}." },
          { "id": "13.6", "text": "{{contract_language_clause}}" }
        ]
      },
      { "id": "signatures", "type": "vehicle_signatures" }
    ]
  },
  ru: {
    "meta": {
      "title": "Договор купли-продажи транспортного средства (автомобиля)",
      "language": "ru",
      "jurisdiction": "Грузия",
      "annex1_title": "Приложение №1 — Акт приёма-передачи автомобиля",
      "annex2_title": "Приложение №2 — Перечень документов и комплектации",
      "annex3_title": "Приложение №3 — Дополнительное соглашение"
    },
    "sections": [
      { "id": "header", "type": "vehicle_header" },
      { "id": "parties", "type": "vehicle_parties" },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Предмет договора и идентификация автомобиля",
        "clauses": [
          { "id": "1.1", "text": "Продавец продает, а Покупатель покупает в собственность следующее автотранспортное средство (далее — «Автомобиль»): а) Марка / Модель: {{make}} {{model}}; б) Год выпуска: {{year}}; в) Идентификационный номер (VIN): {{vin}}; г) Номер двигателя: {{engine_no}}; д) Тип кузова: {{body_type}}; Цвет: {{color}}; е) Тип топлива: {{fuel}}; Объем двигателя: {{engine_volume}}; Мощность: {{power}}; ж) Категория: {{category}}; Количество мест: {{seats}}; з) Пробег при заключении договора: {{mileage}} км; и) Государственный регистрационный номер: {{plate_number}}; к) Свидетельство о регистрации: {{reg_cert}}; л) Страна происхождения / статус растаможки: {{origin}} / {{customs_status}}." },
          { "id": "1.2", "text": "Вместе с Автомобилем Покупателю передаются документы, ключи, пульты дистанционного управления и комплектация согласно Приложению №2." },
          { "id": "1.3", "text": "Продавец подтверждает, что является собственником Автомобиля или законно уполномоченным на его отчуждение лицом, и что VIN, номер двигателя и данные свидетельства о регистрации соответствуют фактическому состоянию Автомобиля." },
          { "id": "1.4", "condition": "vehicle.has_co_sellers", "text": "Сособственники продают Автомобиль совместно и несут солидарную ответственность перед Покупателем по настоящему договору." }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Цена и порядок расчетов",
        "clauses": [
          { "id": "2.1", "text": "Цена купли-продажи Автомобиля составляет {{price}} {{currency}} (прописью: {{price_words}})." },
          { "id": "2.2", "text": "Налоговый статус суммы, указанной в п. {{ref:2.1}}: {{tax_condition}}. Каждая сторона самостоятельно несет ответственность за свои налоговые обязательства согласно Налоговому кодексу Грузии." },
          { "id": "2.3", "condition": "vehicle.is_foreign_currency", "text": "Расчеты производятся в национальной валюте (лари) по официальному обменному курсу Национального банка Грузии на день оплаты. Размер обязательства определяется в {{currency}}, а перечисление осуществляется в лари." },
          { "id": "2.4", "text": "Форма расчетов: {{payment_method_desc}}." },
          { "id": "2.5", "condition": "vehicle.payment_full", "text": "Покупатель полностью оплачивает сумму п. {{ref:2.1}} при подписании договора / до приёма-передачи Автомобиля." },
          { "id": "2.6", "condition": "vehicle.payment_advance", "text": "При подписании Покупатель уплачивает аванс/задаток в размере {{advance_amount}} {{currency}}. Остаток {{remainder_amount}} {{currency}} оплачивается не позднее {{remainder_date}} до фактической передачи Автомобиля или при регистрации в Агентстве обслуживания. Аванс засчитывается в счет цены купли-продажи. Если сделка не состоялась по вине Покупателя, Продавец вправе удержать аванс в качестве неустойки в пределах п. {{ref:8.3}}. Если сделка не состоялась по вине Продавца, Продавец возвращает аванс полностью в течение 3 (трех) рабочих дней и дополнительно уплачивает неустойку в том же размере, если стороны письменно не договорились об ином." },
          { "id": "2.7", "condition": "vehicle.payment_installment", "text": "Цена выплачивается по графику Приложения №3. До полной оплаты право собственности сохраняется за Продавцом (оговорка о сохранении права собственности), даже если Автомобиль передан Покупателю в пользование. Покупатель не вправе отчуждать, закладывать или обременять Автомобиль до полной оплаты. При просрочке взноса более чем на {{installment_grace_days}} календарных дней Продавец вправе расторгнуть договор, потребовать возврата Автомобиля и удержать из внесенных платежей износ, ущерб и неустойку, вернув остаток Покупателю с письменным расчетом." },
          { "id": "2.8", "text": "Продавец обязан уведомить Покупателя об изменении банковских реквизитов не менее чем за 3 (три) рабочих дня; при неуведомлении перевод на прежний счет считается надлежащим исполнением." }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Состояние автомобиля, осмотр и недостатки",
        "clauses": [
          { "id": "3.1", "text": "Автомобиль продается в состоянии: {{condition_type_text}}." },
          { "id": "3.2", "text": "До заключения договора Покупатель осмотрел Автомобиль, ознакомился со свидетельством о регистрации, VIN, пробегом и комплектацией. Тест-драйв: {{test_drive_desc}}. Независимая техническая проверка: {{inspection_desc}}." },
          { "id": "3.3", "text": "Продавец сообщает Покупателю следующее: а) Известные ДТП/повреждения: {{accident_disclosure}}; б) Ремонт кузова/окраска: {{body_repair}}; в) Газобаллонное оборудование или иные модификации: {{modifications}}; г) Использование в качестве такси или в коммерческих целях: {{commercial_use}}; д) Горящие индикаторы неисправностей на панели: {{warning_lights}}; е) Срок действия техосмотра: {{tech_until}}; ж) Действующая страховка: {{insurance_info}}." },
          { "id": "3.4", "text": "Явные недостатки, очевидные при осмотре или зафиксированные в Приложении №1, известны Покупателю и претензии по ним не предъявляются." },
          { "id": "3.5", "condition": "vehicle.warranty_as_is", "text": "Автомобиль продается в существующем состоянии («как есть»). Продавец не дает дополнительных гарантий на ресурс или будущий ремонт. Данный пункт не освобождает Продавца от ответственности за умышленно скрытые недостатки, скрученный пробег, правовые обременения и нарушение гарантий п. {{ref:4.1}}." },
          { "id": "3.6", "condition": "vehicle.warranty_limited", "text": "Продавец в течение {{warranty_days}} календарных дней или {{warranty_km}} км пробега (в зависимости от того, что наступит раньше) несет ответственность за скрытые существенные недостатки следующих узлов и агрегатов: {{warranty_units}}, существовавшие при передаче и не выявленные при разумном осмотре. Гарантия не распространяется на расходные материалы, неправильную эксплуатацию, ДТП после передачи и несанкционированное вмешательство Покупателя." },
          { "id": "3.7", "text": "Продавец подтверждает, что пробег {{mileage}} км является подлинным, одометр не подвергался вмешательству и Продавец не прибегал к корректировке пробега." }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Право собственности, обременения и гарантии Продавца",
        "clauses": [
          { "id": "4.1", "text": "Продавец подтверждает и гарантирует, что на момент заключения договора и передачи: а) Автомобиль не числится в угоне или розыске; б) отсутствуют залог, арест, лизинг, судебный запрет или иные обременения, кроме прямо указанных в договоре: {{encumbrances}}; в) отсутствуют права третьих лиц, препятствующие приобретению или регистрации собственности Покупателем; г) VIN, номер двигателя и кузов не изменены/не подделаны; д) растаможка и обязательные импортные платежи полностью исполнены; е) штрафы, плата за парковку и административные долги, возникшие до момента передачи, лежат на Продавце." },
          { "id": "4.2", "text": "Если гарантии п. {{ref:4.1}} окажутся недостоверными, Покупатель вправе потребовать расторжения договора и полного возврата уплаченной суммы, либо соразмерного уменьшения цены, либо устранения обременения за счет Продавца, а также возмещения убытков." },
          { "id": "4.3", "text": "Продавец обязуется до полного расчета и регистрации не обременять Автомобиль новыми правами, не отчуждать его третьим лицам и не изменять регистрационные данные во вред Покупателю." }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Передача, переход риска и права собственности",
        "clauses": [
          { "id": "5.1", "text": "Фактическая передача Автомобиля, ключей, документов и комплектации оформляется Актом приёма-передачи (Приложение №1) в месте: {{handover_place}}, дата/время: {{handover_datetime}}." },
          { "id": "5.2", "text": "До передачи риск случайной гибели и повреждения несет Продавец, после передачи — Покупатель, даже если регистрация еще не завершена." },
          { "id": "5.3", "text": "Между сторонами право собственности переходит в момент: {{title_transfer_desc}}. В отношении третьих лиц право собственности Покупателя оформляется регистрацией в уполномоченном органе." },
          { "id": "5.4", "text": "При передаче в Акте фиксируются: пробег, уровень топлива, количество ключей, видимые дефекты, индикаторы панели и перечень Приложения №2, а также фото/видеофиксация." },
          { "id": "5.5", "text": "Продавец при передаче прекращает любой собственный доступ к Автомобилю: коды сигнализации, дистанционную блокировку, GPS-маяки и личные данные мультимедиа. Сведения о трекерах: {{tracker_disclosure}}. После передачи блокировка или отслеживание Автомобиля Продавцом запрещены." }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Регистрация в Агентстве обслуживания",
        "clauses": [
          { "id": "6.1", "text": "Стороны обязаны зарегистрировать Автомобиль на имя Покупателя в уполномоченном органе (Агентство обслуживания МВД Грузии) в течение {{registration_days}} календарных дней с момента приёма-передачи." },
          { "id": "6.2", "text": "Государственную пошлину за регистрацию и сопутствующие расходы оплачивает: {{registration_fee_payer_desc}}. Сохранение/замена номерного знака: {{plates_rule_desc}}." },
          { "id": "6.3", "text": "Продавец является на регистрацию, предъявляет оригинал свидетельства о регистрации, удостоверение личности и подписывает необходимые формы; Покупатель предъявляет свои документы и оплачивает возложенные на него расходы." },
          { "id": "6.4", "condition": "vehicle.poa_enabled", "text": "Если Продавец не может лично явиться на регистрацию, он выдает нотариально удостоверенную доверенность (Приложение №3) исключительно для совершения регистрационных действий. Данная доверенность не предоставляет Покупателю право повторного отчуждения Автомобиля до перехода права собственности в соответствии с п. {{ref:5.3}}." },
          { "id": "6.5", "text": "Невозможность регистрации по обстоятельствам Продавца (арест, залог, несовпадение данных, розыск) считается нарушением п. {{ref:4.1}} и предоставляет Покупателю права по п. {{ref:4.2}}." },
          { "id": "6.6", "text": "Нарушение Покупателем срока п. {{ref:6.1}} при исполнении Продавцом своих обязательств не возвращает собственность Продавцу и не приостанавливает оплату, при этом Покупатель уплачивает пеню в размере, предусмотренном п. {{ref:8.2}} (0,1% от цены купли-продажи за каждый календарный день просрочки)." }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Права и обязанности сторон",
        "clauses": [
          { "id": "7.1", "text": "Продавец обязан: а) передать Автомобиль согласно п. {{ref:1.1}}, {{ref:3.3}}–{{ref:3.7}} и {{ref:4.1}}; б) передать оригинал техпаспорта, все ключи/пульты и комплектацию Приложения №2; в) содействовать при регистрации и устранять препятствия на своей стороне; г) погасить или возместить Покупателю штрафы и долги, возникшие до передачи; д) не использовать дубликаты ключей, сигнализацию или трекеры после передачи в нарушение п. {{ref:5.5}}." },
          { "id": "7.2", "text": "Покупатель обязан: а) уплатить цену согласно ст. 2; б) принять Автомобиль в согласованное время и в согласованном месте; в) зарегистрировать Автомобиль в срок п. {{ref:6.1}}; г) нести все штрафы, расходы на страховку, техосмотр и эксплуатацию после передачи; д) при рассрочке бережно хранить Автомобиль, не отчуждать его и предоставлять Продавцу возможность осмотра." },
          { "id": "7.3", "condition": "vehicle.multiple_buyers", "text": "Если на стороне Покупателя выступают несколько лиц, они несут солидарную ответственность перед Продавцом по всем обязательствам договора." },
          { "id": "7.4", "condition": "vehicle.guarantor_enabled", "text": "{{guarantor_name}} (л/н или и/к: {{guarantor_id}}) солидарно обеспечивает денежные обязательства Покупателя на условиях Приложения №3." }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Ответственность и неустойка",
        "clauses": [
          { "id": "8.1", "text": "Сторона несет полную ответственность за убытки, причиненные нарушением настоящего договора." },
          { "id": "8.2", "text": "При просрочке передачи Автомобиля виновная сторона уплачивает пеню в размере 0,1% от цены за каждый день просрочки." },
          { "id": "8.3", "text": "При просрочке исполнения денежного обязательства должник уплачивает пеню в размере 0,1% от суммы задолженности за каждый календарный день просрочки, но не более 20% от суммы долга. Уплата неустойки не освобождает должника от исполнения основного обязательства." },
          { "id": "8.4", "text": "Если после передачи обнаружится фальсификация пробега или несовпадение VIN/номера двигателя с документами, это считается существенным нарушением и дает Покупателю права по п. {{ref:4.2}} без возложения на Покупателя дополнительного бремени доказывания, если Продавец не докажет обратное." }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Расторжение договора",
        "clauses": [
          { "id": "9.1", "text": "Покупатель вправе письменно расторгнуть договор, если: а) Продавец задерживает передачу Автомобиля более чем на 5 календарных дней; б) регистрация невозможна из-за нарушения п. {{ref:4.1}}; в) выявлен умышленно скрытый существенный недостаток, скрученный пробег или правовое обременение; г) Автомобиль существенно отличается от описания п. {{ref:1.1}}." },
          { "id": "9.2", "text": "Продавец вправе письменно расторгнуть договор, если: а) Покупатель задерживает оплату цены или остатка более чем на 5 календарных дней; б) Покупатель отказывается от приёма без уважительной причины; в) нарушен п. {{ref:2.7}} (рассрочка)." },
          { "id": "9.3", "text": "При расторжении стороны в течение 3 (трех) рабочих дней возвращают полученное: Покупатель — Автомобиль, ключи и документы в том же состоянии с учетом естественного износа; Продавец — уплаченную сумму за вычетом предусмотренной неустойки и доказанного ущерба." },
          { "id": "9.4", "text": "Расторжение не освобождает стороны от обязательств, возникших до расторжения." }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Уведомления",
        "clauses": [
          { "id": "10.1", "text": "Уведомления по настоящему договору направляются в письменной форме под расписку либо на электронную почту стороны, указанную в договоре." },
          { "id": "10.2", "text": "Уведомление по электронной почте считается доставленным на следующий рабочий день после отправки, если не поступило автоматическое уведомление о невозможности доставки, а врученное лично — в день вручения." },
          { "id": "10.3", "text": "Об изменении контактных данных сторона обязана письменно уведомить другую сторону в течение 3 (трех) рабочих дней. Риск неуведомления несет сторона, не обновившая данные." }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Непреодолимая сила (Форс-мажор)",
        "clauses": [
          { "id": "11.1", "text": "Сторона освобождается от ответственности за неисполнение обязательств, если оно вызвано обстоятельствами непреодолимой силы." },
          { "id": "11.2", "text": "О наступлении форс-мажора сторона уведомляет другую в течение 5 календарных дней и по требованию предоставляет доказательства." },
          { "id": "11.3", "text": "Если форс-мажор длится более 30 календарных дней и Автомобиль еще не передан, любая сторона вправе письменно расторгнуть договор с возвратом уплаченной суммы в течение 3 рабочих дней без неустойки." }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Разрешение споров",
        "clauses": [
          { "id": "12.1", "text": "Договор регулируется законодательством Грузии." },
          { "id": "12.2", "text": "Споры разрешаются путем переговоров, а при недостижении согласия — общим судом Грузии в г. {{city}}." }
        ]
      },
      {
        "id": "section_13",
        "type": "section",
        "title": "13. Заключительные положения",
        "clauses": [
          { "id": "13.1", "text": "Стороны подтверждают свою дееспособность/полномочия, ознакомление с условиями и заключение договора по свободной воле." },
          { "id": "13.2", "text": "Договор представляет собой полное соглашение сторон и заменяет все предыдущие договоренности." },
          { "id": "13.3", "text": "Изменения или дополнения к договору действительны только в письменной форме за подписью сторон." },
          { "id": "13.4", "text": "Недействительность отдельного положения не влечет недействительности остальных положений." },
          { "id": "13.5", "text": "Неотъемлемой частью договора являются: Приложение №1 (Акт приёма-передачи), Приложение №2 (Перечень документов и комплектации){{vehicle_included_annex_3_mention}}." },
          { "id": "13.6", "text": "{{contract_language_clause}}" }
        ]
      },
      { "id": "signatures", "type": "vehicle_signatures" }
    ]
  }
};


export const EMPLOYMENT_TEMPLATES = {
  ka: {
    "meta": {
      "title": "შრომითი ხელშეკრულება",
      "language": "ka",
      "jurisdiction": "საქართველო (შრომის კოდექსი)",
      "annex1_title": "დანართი №1 — სამუშაოს აღწერილობა და მოვალეობები",
      "annex2_title": "დანართი №2 — მატერიალურ ფასეულობათა და ინვენტარის მიღება-ჩაბარების აქტი",
      "annex3_title": "დანართი №3 — კონფიდენციალურობისა და პერსონალურ მონაცემთა დაცვის შეთანხმება"
    },
    "sections": [
      {
        "id": "header",
        "type": "employment_header"
      },
      {
        "id": "parties",
        "type": "employment_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. ხელშეკრულების საგანი, თანამდებობა და სამუშაო ადგილი",
        "clauses": [
          {
            "id": "1.1",
            "text": "დამსაქმებელი ასაქმებს, ხოლო დასაქმებული იღებს ვალდებულებას კეთილსინდისიერად შეასრულოს შრომითი ფუნქციები თანამდებობაზე: {{position}} (სტრუქტურული ერთეული / დეპარტამენტი: {{department}})."
          },
          {
            "id": "1.2",
            "text": "დასაქმებულის ძირითადი ფუნქცია-მოვალეობები, საკვალიფიკაციო მოთხოვნები და პასუხისმგებლობის სფერო დეტალურად განისაზღვრება ამ ხელშეკრულების დანართი №1-ით (სამუშაოს აღწერილობა), რომელიც წარმოადგენს ხელშეკრულების განუყოფელ ნაწილს."
          },
          {
            "id": "1.3",
            "text": "სამუშაო ადგილი და ფორმატი: {{workplace_desc}} (მისამართი: {{workplace_address}}). დამსაქმებელი უფლებამოსილია საწარმოო აუცილებლობის შემთხვევაში დასაქმებულს დააკისროს სამსახურებრივი მივლინება საქართველოს ფარგლებში ან მის გარეთ კანონმდებლობით დადგენილი წესით."
          },
          {
            "id": "1.4",
            "text": "დასაქმებული უშუალოდ ექვემდებარება: {{supervisor_title}} ({{supervisor_name}})."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. ხელშეკრულების ვადა და გამოსაცდელი ვადა",
        "clauses": [
          {
            "id": "2.1",
            "text": "ხელშეკრულება ძალაში შედის მხარეთა მიერ ხელმოწერის დღიდან. დასაქმებულის მიერ სამუშაოს ფაქტობრივად დაწყების თარიღია: {{employment_start_date}}."
          },
          {
            "id": "2.2",
            "text": "ხელშეკრულების ვადიანობა: {{term_type_desc}}."
          },
          {
            "id": "2.3",
            "condition": "employment.is_fixed_term",
            "text": "ხელშეკრულების განსაზღვრული ვადით დადების საფუძველია: {{fixed_term_reason}} (საქართველოს შრომის კოდექსის მე-12 და მე-13 მუხლების შესაბამისად)."
          },
          {
            "id": "2.4",
            "text": "{{probation_clause}}"
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. სამუშაო დრო, შესვენება და ზეგანაკვეთური სამუშაო",
        "clauses": [
          {
            "id": "3.1",
            "text": "სამუშაო დროის ხანგრძლივობა წარმოადგენს ნორმირებულ სამუშაო დროს და შეადგენს კვირაში {{work_hours_per_week}} საათს ({{work_days_per_week}}-დღიანი სამუშაო კვირა)."
          },
          {
            "id": "3.2",
            "text": "ყოველდღიური სამუშაო განრიგი: {{work_hours_daily}}, შესვენების დრო: {{break_duration}}. შესვენების დრო არ შედის სამუშაო დროის ხანგრძლივობაში."
          },
          {
            "id": "3.3",
            "text": "დასვენების დღეებია: {{rest_days_desc}}, აგრეთვე საქართველოს ორგანული კანონით „საქართველოს შრომის კოდექსით“ განსაზღვრული ოფიციალური უქმე დღეები."
          },
          {
            "id": "3.4",
            "text": "ზეგანაკვეთურ სამუშაოდ მიიჩნევა მხარეთა შეთანხმებით დასაქმებულის მიერ სამუშაოს შესრულება დროის იმ მონაკვეთში, რომლის ხანგრძლივობა აღემატება ნორმირებულ სამუშაო დროს. ზეგანაკვეთური სამუშაო ანაზღაურდება შრომის საათობრივი განაკვეთის გაზრდილი ოდენობით (არანაკლებ +30%-ის დანამატით) ან მხარეთა შეთანხმებით კომპენსირდება დამატებითი პროპორციული დასვენების დროით."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. შრომის ანაზღაურება, გადახდის წესი და გადასახადები",
        "clauses": [
          {
            "id": "4.1",
            "text": "დასაქმებულის შრომის ყოველთვიური ანაზღაურება (ხელფასი) შეადგენს {{salary_amount}} {{currency}} (სიტყვიერად: {{salary_amount_words}})."
          },
          {
            "id": "4.2",
            "text": "ხელფასის დაბეგვრისა და დარიცხვის რეჟიმი: {{salary_tax_desc}}."
          },
          {
            "id": "4.3",
            "condition": "employment.is_foreign_currency",
            "text": "ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში (ლარში), გადახდის დღეს საქართველოს ეროვნული ბანკის ოფიციალური გაცვლითი კურსით. ვალდებულების ოდენობა განისაზღვრება {{currency}}-ში, ხოლო ჩარიცხვა სრულდება ლარში."
          },
          {
            "id": "4.4",
            "text": "ხელფასის გაცემა წარმოებს თვეში ერთხელ, არაუგვიანეს საანგარიშო თვის მომდევნო თვის {{salary_pay_day}} რიცხვამდე, უნაღდო ანგარიშსწორებით, დასაქმებულის საბანკო ანგარიშზე (IBAN: {{employee_iban}}, ბანკი: {{employee_bank}})."
          },
          {
            "id": "4.5",
            "condition": "employment.bonus_enabled",
            "text": "დამსაქმებელი უფლებამოსილია დასაქმებულზე გასცეს დამატებითი ბონუსი / პრემია მიღწეული შედეგებისა და KPI მაჩვენებლების შესაბამისად: {{bonus_conditions}}."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. შვებულება და დასვენების გარანტიები",
        "clauses": [
          {
            "id": "5.1",
            "text": "დასაქმებულს ეძლევა ანაზღაურებადი შვებულება წელიწადში არანაკლებ {{paid_vacation_days}}{{paid_vacation_days_words}} სამუშაო დღის ოდენობით. შვებულების მოთხოვნის უფლება დასაქმებულს წარმოეშობა მუშაობის დაწყებიდან 11 (თერთმეტი) თვის შემდეგ, მხარეთა შეთანხმებით კი — ამ ვადამდეც."
          },
          {
            "id": "5.2",
            "text": "დასაქმებულს უფლება აქვს ისარგებლოს ანაზღაურების გარეშე შვებულებით წელიწადში არანაკლებ {{unpaid_vacation_days}}{{unpaid_vacation_days_words}} კალენდარული დღის ოდენობით."
          },
          {
            "id": "5.3",
            "text": "დროებითი შრომისუუნარობის (ბიულეტენის), ორსულობის, მშობიარობისა და ბავშვის მოვლის გამო შვებულების გაცემა და ანაზღაურება რეგულირდება საქართველოს მოქმედი კანონმდებლობით."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. მხარეთა უფლებები და მოვალეობები",
        "clauses": [
          {
            "id": "6.1",
            "text": "დამსაქმებელი ვალდებულია: ა) შეუქმნას დასაქმებულს შრომის უსაფრთხო და ჯანსაღი პირობები; ბ) დროულად და სრულად გასცეს შრომის ანაზღაურება; გ) უზრუნველყოს დასაქმებული სამუშაოს შესასრულებლად აუცილებელი ტექნიკითა და რესურსებით; დ) დაიცვას დასაქმებულის პერსონალური მონაცემები."
          },
          {
            "id": "6.2",
            "text": "დასაქმებული ვალდებულია: ა) პირადად და კეთილსინდისიერად შეასრულოს მასზე დაკისრებული მოვალეობები; ბ) დაიცვას შრომის დისციპლინა, შინაგანაწესი და შრომის უსაფრთხოების წესები; გ) გაუფრთხილდეს დამსაქმებლის ქონებასა და საქმიან რეპუტაციას; დ) დაუყოვნებლივ აცნობოს ხელმძღვანელს ნებისმიერი გარემოების შესახებ, რამაც შეიძლება ზიანი მიაყენოს დამსაქმებელს."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. შრომის უსაფრთხოება და ჯანმრთელობის დაცვა",
        "clauses": [
          {
            "id": "7.1",
            "text": "დამსაქმებელი პასუხისმგებელია სამუშაო ადგილზე „შრომის უსაფრთხოების შესახებ“ საქართველოს ორგანული კანონით დადგენილი ნორმების სრულ დაცვაზე."
          },
          {
            "id": "7.2",
            "text": "დასაქმებული ვალდებულია გაიაროს შრომის უსაფრთხოების შესაბამისი ინსტრუქტაჟი და მკაცრად დაიცვას დადგენილი უსაფრთხოების წესები."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. კონფიდენციალურობა და პერსონალურ მონაცემთა დაცვა",
        "clauses": [
          {
            "id": "8.1",
            "text": "დასაქმებული იღებს ვალდებულებას, როგორც ხელშეკრულების მოქმედების პერიოდში, ისე მისი შეწყვეტის შემდეგ {{confidentiality_duration}} წლის განმავლობაში არ გაამჟღავნოს და მესამე პირებს არ გადასცეს დამსაქმებლის კომერციული, ფინანსური, ტექნიკური ან სხვა კონფიდენციალური ინფორმაცია."
          },
          {
            "id": "8.2",
            "text": "კონფიდენციალურობისა და პერსონალურ მონაცემთა დაცვის დეტალური წესები და სანქციები რეგულირდება ამ ხელშეკრულების დანართი №3-ით."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. ინტელექტუალური საკუთრება (სამსახურებრივი ნაწარმოები)",
        "clauses": [
          {
            "id": "9.1",
            "text": "ნებისმიერ ინტელექტუალური საკუთრების ობიექტზე (საავტორო ნაწარმოებები, პროგრამული კოდი, დიზაინი, ტექსტები, სავაჭრო ნიშნები, გამოგონებები, მონაცემთა ბაზები), რომელიც შექმნილია დასაქმებულის მიერ სამსახურებრივი მოვალეობის შესრულებისას (სამსახურებრივი ნაწარმოები), განსაკუთრებული ქონებრივი უფლებები შექმნის მომენტიდან სრულად და ექსკლუზიურად ეკუთვნის დამსაქმებელს დამატებითი საზღაურის გარეშე (საქართველოს კანონის „საავტორო და მომიჯნავე უფლებების შესახებ“ მე-16 მუხლის შესაბამისად), ავტორის კანონით განსაზღვრული პირადი არაქონებრივი უფლებების შეულახავად."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. მატერიალური პასუხისმგებლობა და ინვენტარის დაბრუნება",
        "clauses": [
          {
            "id": "10.1",
            "text": "დამსაქმებლის მიერ დასაქმებულზე გადაცემული ტექნიკური აღჭურვილობა, კომპიუტერული ტექნიკა, მობილური მოწყობილობები და სხვა ინვენტარი ფიქსირდება დანართ №2-ში (მიღება-ჩაბარების აქტი)."
          },
          {
            "id": "10.2",
            "text": "დასაქმებული პასუხისმგებელია მისთვის გადაცემული ქონების შენახვაზე და შრომითი ურთიერთობის შეწყვეტისას ვალდებულია სრულად და გამართულ მდგომარეობაში დაუბრუნოს დამსაქმებელს აღნიშნული ქონება."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. ხელშეკრულების შეწყვეტა და კომპენსაცია",
        "clauses": [
          {
            "id": "11.1",
            "text": "ხელშეკრულების შეწყვეტის საფუძვლები განისაზღვრება საქართველოს ორგანული კანონის „საქართველოს შრომის კოდექსის“ 47-ე მუხლის შესაბამისად."
          },
          {
            "id": "11.2",
            "text": "დამსაქმებლის ინიციატივით ხელშეკრულების კანონით გათვალისწინებული შესაბამისი საფუძვლებით შეწყვეტისას (საქართველოს შრომის კოდექსის 47-ე მუხლის პირველი პუნქტის „ა“, „ვ“, „ი“ ან „ო“ ქვეპუნქტები და 48-ე მუხლი), დამსაქმებელი წერილობით აფრთხილებს დასაქმებულს არანაკლებ 30 კალენდარული დღით ადრე და შეწყვეტიდან 30 კალენდარული დღის ვადაში უხდის კომპენსაციას არანაკლებ 1 თვის შრომის ანაზღაურების ოდენობით, ან წერილობით აფრთხილებს არანაკლებ 3 კალენდარული დღით ადრე და შეწყვეტიდან 30 კალენდარული დღის ვადაში უხდის კომპენსაციას არანაკლებ 2 თვის შრომის ანაზღაურების ოდენობით."
          },
          {
            "id": "11.3",
            "text": "დასაქმებულის ინიციატივით ხელშეკრულების შეწყვეტისას დასაქმებული ვალდებულია წერილობით გააფრთხილოს დამსაქმებელი არანაკლებ 30 კალენდარული დღით ადრე."
          },
          {
            "id": "11.4",
            "text": "შრომითი ურთიერთობის შეწყვეტისას დამსაქმებელი ვალდებულია მოახდინოს დასაქმებულთან სრული ანგარიშსწორება (მათ შორის გამოუყენებელი შვებულების კომპენსაცია) შეწყვეტიდან არაუგვიანეს 7 კალენდარული დღისა."
          }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. დავების გადაწყვეტა და დასკვნითი დებულებები",
        "clauses": [
          {
            "id": "12.1",
            "text": "ამ ხელშეკრულებიდან გამომდინარე ნებისმიერი დავა წყდება მხარეთა შორის მოლაპარაკებისა და შემათანხმებელი პროცედურების გზით, ხოლო შეთანხმების მიუღწევლობისას — საქართველოს შესაბამისი საერთო სასამართლოს მიერ საქართველოს მოქმედი კანონმდებლობის შესაბამისად."
          },
          {
            "id": "12.2",
            "text": "ხელშეკრულებაში ნებისმიერი ცვლილება და დამატება იურიდიულ ძალას იძენს მხოლოდ წერილობითი ფორმით, ორივე მხარის მიერ ხელმოწერის შემთხვევაში."
          },
          {
            "id": "12.3",
            "text": "{{contract_language_clause}}"
          }
        ]
      },
      {
        "id": "signatures",
        "type": "employment_signatures"
      }
    ]
  },
  en: {
    "meta": {
      "title": "Employment Agreement",
      "language": "en",
      "jurisdiction": "Georgia (Labor Code)",
      "annex1_title": "Annex No. 1 — Job Description and Responsibilities",
      "annex2_title": "Annex No. 2 — Equipment and Material Handover-Acceptance Act",
      "annex3_title": "Annex No. 3 — Non-Disclosure and Personal Data Protection Agreement"
    },
    "sections": [
      {
        "id": "header",
        "type": "employment_header"
      },
      {
        "id": "parties",
        "type": "employment_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Subject of Agreement, Position and Place of Work",
        "clauses": [
          {
            "id": "1.1",
            "text": "The Employer employs, and the Employee agrees to faithfully perform labor duties in the position of: {{position}} (Structural unit / Department: {{department}})."
          },
          {
            "id": "1.2",
            "text": "The primary duties, qualification requirements and scope of responsibility of the Employee are set forth in Annex No. 1 (Job Description), forming an integral part of this Agreement."
          },
          {
            "id": "1.3",
            "text": "Place of work and format: {{workplace_desc}} (Address: {{workplace_address}}). In case of operational necessity, the Employer is entitled to assign business trips in Georgia or abroad in accordance with applicable law."
          },
          {
            "id": "1.4",
            "text": "The Employee reports directly to: {{supervisor_title}} ({{supervisor_name}})."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Term of Agreement and Probationary Period",
        "clauses": [
          {
            "id": "2.1",
            "text": "This Agreement enters into force upon signing. The Employee's actual start date is: {{employment_start_date}}."
          },
          {
            "id": "2.2",
            "text": "Term duration: {{term_type_desc}}."
          },
          {
            "id": "2.3",
            "condition": "employment.is_fixed_term",
            "text": "Grounds for fixed-term employment: {{fixed_term_reason}} (pursuant to Articles 12 and 13 of the Labor Code of Georgia)."
          },
          {
            "id": "2.4",
            "text": "{{probation_clause}}"
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Working Hours, Breaks and Overtime",
        "clauses": [
          {
            "id": "3.1",
            "text": "Working hours constitute standard working time of {{work_hours_per_week}} hours per week ({{work_days_per_week}}-day working week)."
          },
          {
            "id": "3.2",
            "text": "Daily working schedule: {{work_hours_daily}}, break time: {{break_duration}}. Break time is not included in working hours."
          },
          {
            "id": "3.3",
            "text": "Days of rest: {{rest_days_desc}}, as well as official public holidays established by the Labor Code of Georgia."
          },
          {
            "id": "3.4",
            "text": "Overtime work is performance of work exceeding standard working hours upon mutual agreement. Overtime shall be compensated at an increased hourly rate (at least +30% increment) or compensated by proportional rest time as agreed."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Remuneration, Payment Terms and Taxes",
        "clauses": [
          {
            "id": "4.1",
            "text": "Monthly remuneration (salary) of the Employee is {{salary_amount}} {{currency}} (in words: {{salary_amount_words}})."
          },
          {
            "id": "4.2",
            "text": "Taxation and calculation regime: {{salary_tax_desc}}."
          },
          {
            "id": "4.3",
            "condition": "employment.is_foreign_currency",
            "text": "Payments shall be made in national currency (GEL) at the official NBG exchange rate on the payment date. The obligation amount is fixed in {{currency}}, while settlement is executed in GEL."
          },
          {
            "id": "4.4",
            "text": "Salary is disbursed once a month, no later than the {{salary_pay_day}} day of the following month, by non-cash bank transfer to Employee's account (IBAN: {{employee_iban}}, Bank: {{employee_bank}})."
          },
          {
            "id": "4.5",
            "condition": "employment.bonus_enabled",
            "text": "The Employer may grant performance bonuses/incentives based on KPI achievements: {{bonus_conditions}}."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Annual Leave and Guarantees",
        "clauses": [
          {
            "id": "5.1",
            "text": "The Employee is entitled to paid annual leave of not less than {{paid_vacation_days}}{{paid_vacation_days_words}} working days per year. The right to leave arises after 11 (eleven) months of work, or earlier by mutual agreement."
          },
          {
            "id": "5.2",
            "text": "The Employee is entitled to unpaid leave of not less than {{unpaid_vacation_days}}{{unpaid_vacation_days_words}} calendar days per year."
          },
          {
            "id": "5.3",
            "text": "Temporary disability, maternity, and parental leaves are provided and compensated in accordance with the legislation of Georgia."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Rights and Obligations of the Parties",
        "clauses": [
          {
            "id": "6.1",
            "text": "The Employer shall: a) maintain safe and healthy working conditions; b) disburse salary timely and in full; c) provide necessary tools and equipment; d) protect personal data of the Employee."
          },
          {
            "id": "6.2",
            "text": "The Employee shall: a) conscientiously perform duties in person; b) comply with internal regulations and safety rules; c) safeguard Employer's property and reputation; d) promptly inform management of potential harm or damages."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Occupational Health and Safety",
        "clauses": [
          {
            "id": "7.1",
            "text": "The Employer is responsible for full compliance with the Organic Law of Georgia on Occupational Safety."
          },
          {
            "id": "7.2",
            "text": "The Employee shall undergo mandatory safety training and strictly adhere to all established safety standards."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Confidentiality and Data Protection",
        "clauses": [
          {
            "id": "8.1",
            "text": "The Employee agrees not to disclose or transfer to third parties any commercial, financial, technical, or other confidential information of the Employer during employment and for {{confidentiality_duration}} years thereafter."
          },
          {
            "id": "8.2",
            "text": "Specific confidentiality and personal data protection obligations are governed by Annex No. 3."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Intellectual Property (Work for Hire)",
        "clauses": [
          {
            "id": "9.1",
            "text": "All exclusive economic (property) rights to any intellectual property objects (copyrighted works, software code, designs, texts, trademarks, inventions, databases) created by the Employee in the course of employment (work made for hire) vest fully and exclusively in the Employer upon creation without additional remuneration (pursuant to Article 16 of the Law of Georgia on Copyright and Related Rights), without prejudice to the author's statutory inalienable moral rights."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Material Liability and Equipment Handover",
        "clauses": [
          {
            "id": "10.1",
            "text": "Equipment, laptops, mobile devices and inventory transferred to the Employee are documented in Annex No. 2 (Handover Act)."
          },
          {
            "id": "10.2",
            "text": "The Employee is responsible for safekeeping and must return all assets in working order upon termination."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Termination and Severance Pay",
        "clauses": [
          {
            "id": "11.1",
            "text": "Grounds for termination are determined in accordance with Article 47 of the Organic Law of Georgia — Labor Code of Georgia."
          },
          {
            "id": "11.2",
            "text": "Upon termination on the Employer's initiative on the applicable statutory grounds (Article 47(1)(a), (f), (i), or (o) and Article 48 of the Labor Code of Georgia), the Employer shall provide written notice at least 30 calendar days in advance and pay severance compensation of at least 1 month's remuneration within 30 calendar days of termination, OR provide written notice at least 3 calendar days in advance and pay severance compensation of at least 2 months' remuneration within 30 calendar days of termination."
          },
          {
            "id": "11.3",
            "text": "Upon termination on Employee's initiative, Employee shall provide written notice at least 30 calendar days in advance."
          },
          {
            "id": "11.4",
            "text": "Full final settlement (including unused leave compensation) shall be made within 7 calendar days from termination."
          }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Dispute Resolution and Final Provisions",
        "clauses": [
          {
            "id": "12.1",
            "text": "Disputes shall be resolved through negotiations; unsettled disputes shall be submitted to the competent common courts of Georgia in accordance with Georgian law."
          },
          {
            "id": "12.2",
            "text": "Amendments are valid only in written form signed by both Parties."
          },
          {
            "id": "12.3",
            "text": "{{contract_language_clause}}"
          }
        ]
      },
      {
        "id": "signatures",
        "type": "employment_signatures"
      }
    ]
  },
  ru: {
    "meta": {
      "title": "Трудовой договор",
      "language": "ru",
      "jurisdiction": "Грузия (Трудовой кодекс)",
      "annex1_title": "Приложение №1 — Должностная инструкция и обязанности",
      "annex2_title": "Приложение №2 — Акт приёма-передачи материальных ценностей и оборудования",
      "annex3_title": "Приложение №3 — Соглашение о конфиденциальности и защите персональных данных"
    },
    "sections": [
      {
        "id": "header",
        "type": "employment_header"
      },
      {
        "id": "parties",
        "type": "employment_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Предмет договора, должность и место работы",
        "clauses": [
          {
            "id": "1.1",
            "text": "Работодатель нанимает, а Работник обязуется добросовестно выполнять трудовые функции в должности: {{position}} (структурное подразделение / отдел: {{department}})."
          },
          {
            "id": "1.2",
            "text": "Основные обязанности, квалификационные требования и сфера ответственности Работника определены в Приложении №1 (Должностная инструкция), являющемся неотъемлемой частью договора."
          },
          {
            "id": "1.3",
            "text": "Место работы и формат: {{workplace_desc}} (адрес: {{workplace_address}}). В случае производственной необходимости Работодатель вправе направлять Работника в служебные командировки в пределах Грузии или за её пределами в порядке, установленном законодательством."
          },
          {
            "id": "1.4",
            "text": "Работник подчиняется непосредственно: {{supervisor_title}} ({{supervisor_name}})."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Срок действия договора и испытательный срок",
        "clauses": [
          {
            "id": "2.1",
            "text": "Договор вступает в силу с момента подписания. Дата фактического начала работы: {{employment_start_date}}."
          },
          {
            "id": "2.2",
            "text": "Срок договора: {{term_type_desc}}."
          },
          {
            "id": "2.3",
            "condition": "employment.is_fixed_term",
            "text": "Основание для срочного трудового договора: {{fixed_term_reason}} (согласно ст. 12 и 13 Трудового кодекса Грузии)."
          },
          {
            "id": "2.4",
            "text": "{{probation_clause}}"
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Рабочее время, перерывы и сверхурочная работа",
        "clauses": [
          {
            "id": "3.1",
            "text": "Продолжительность рабочего времени составляет нормированное время {{work_hours_per_week}} часов в неделю ({{work_days_per_week}}-дневная рабочая неделя)."
          },
          {
            "id": "3.2",
            "text": "Ежедневный график работы: {{work_hours_daily}}, время перерыва: {{break_duration}}. Перерыв не включается в рабочее время."
          },
          {
            "id": "3.3",
            "text": "Выходные дни: {{rest_days_desc}}, а также официальные праздничные дни, установленные Трудовым кодексом Грузии."
          },
          {
            "id": "3.4",
            "text": "Сверхурочной признается работа сверх нормальной продолжительности по соглашению сторон. Сверхурочная работа оплачивается в повышенном размере (не менее +30% к часовой ставке) или по соглашению сторон компенсируется дополнительным пропорциональным временем отдыха."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Оплата труда, порядок выплат и налоги",
        "clauses": [
          {
            "id": "4.1",
            "text": "Ежемесячная оплата труда (заработная плата) Работника составляет {{salary_amount}} {{currency}} (прописью: {{salary_amount_words}})."
          },
          {
            "id": "4.2",
            "text": "Режим налогообложения и начисления заработной платы: {{salary_tax_desc}}."
          },
          {
            "id": "4.3",
            "condition": "employment.is_foreign_currency",
            "text": "Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день выплаты. Размер обязательства определяется в {{currency}}, а перечисление осуществляется в лари."
          },
          {
            "id": "4.4",
            "text": "Выплата заработной платы производится один раз в месяц, не позднее {{salary_pay_day}} числа следующего месяца, в безналичном порядке на банковский счет Работника (IBAN: {{employee_iban}}, Банк: {{employee_bank}})."
          },
          {
            "id": "4.5",
            "condition": "employment.bonus_enabled",
            "text": "Работодатель вправе выплачивать премии/бонусы на основании показателей эффективности (KPI): {{bonus_conditions}}."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Отпуска и гарантии отдыха",
        "clauses": [
          {
            "id": "5.1",
            "text": "Работнику предоставляется оплачиваемый ежегодный отпуск продолжительностью не менее {{paid_vacation_days}}{{paid_vacation_days_words}} рабочих дней в год. Право на отпуск возникает через 11 (одиннадцать) месяцев работы, а по соглашению сторон — и ранее указанного срока."
          },
          {
            "id": "5.2",
            "text": "Работник имеет право на отпуск без сохранения заработной платы продолжительностью не менее {{unpaid_vacation_days}}{{unpaid_vacation_days_words}} календарных дней в год."
          },
          {
            "id": "5.3",
            "text": "Отпуска по временной нетрудоспособности (больничный), беременности, родам и уходу за ребенком предоставляются и оплачиваются в соответствии с действующим законодательством Грузии."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Права и обязанности сторон",
        "clauses": [
          {
            "id": "6.1",
            "text": "Работодатель обязан: а) обеспечивать безопасные и здоровые условия труда; б) своевременно и в полном объеме выплачивать заработную плату; в) предоставлять необходимые ресурсы и технику; г) защищать персональные данные Работника."
          },
          {
            "id": "6.2",
            "text": "Работник обязан: а) добросовестно и лично выполнять возложенные обязанности; б) соблюдать трудовую дисциплину, правила внутреннего распорядка и правила безопасности; в) бережно относиться к имуществу и деловой репутации Работодателя; г) незамедлительно уведомлять руководителя о любых обстоятельствах, которые могут причинить ущерб Работодателю."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Охрана труда и здоровье",
        "clauses": [
          {
            "id": "7.1",
            "text": "Работодатель несет ответственность за соблюдение норм Органического закона Грузии «Об охране труда»."
          },
          {
            "id": "7.2",
            "text": "Работник обязан пройти инструктаж по технике безопасности и строго следовать установленным правилам."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Конфиденциальность и защита персональных данных",
        "clauses": [
          {
            "id": "8.1",
            "text": "Работник обязуется не разглашать и не передавать третьим лицам коммерческую, финансовую, техническую или иную конфиденциальную информацию Работодателя в течение срока договора и {{confidentiality_duration}} лет после его прекращения."
          },
          {
            "id": "8.2",
            "text": "Порядок защиты конфиденциальности и персональных данных регулируется Приложением №3."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Интеллектуальная собственность (служебные произведения)",
        "clauses": [
          {
            "id": "9.1",
            "text": "Все исключительные имущественные права на объекты интеллектуальной собственности (произведения, охраняемые авторским правом, программный код, тексты, дизайн, товарные знаки, изобретения, базы данных), созданные Работником при исполнении трудовых обязанностей (служебные произведения), принадлежат исключительно Работодателю с момента создания без дополнительной оплаты (в соответствии со статьей 16 Закона Грузии «Об авторских и смежных правах») без ущерба для неотчуждаемых личных неимущественных прав автора."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Материальная ответственность и возврат имущества",
        "clauses": [
          {
            "id": "10.1",
            "text": "Оборудование, компьютерная техника, мобильные устройства и инвентарь, переданные Работнику, фиксируются в Приложении №2 (Акт приёма-передачи)."
          },
          {
            "id": "10.2",
            "text": "Работник несет ответственность за сохранность и обязан вернуть все имущество в исправном состоянии при расторжении договора."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Прекращение договора и компенсации",
        "clauses": [
          {
            "id": "11.1",
            "text": "Основания прекращения трудового договора определяются статьей 47 Органического закона Грузии «Трудовой кодекс Грузии»."
          },
          {
            "id": "11.2",
            "text": "При расторжении по инициативе Работодателя по предусмотренным законом основаниям (пункт 1 статьи 47 и статья 48 Трудового кодекса Грузии — сокращение штата, несоответствие квалификации, длительная нетрудоспособность или иное объективное обстоятельство) Работодатель направляет письменное уведомление не менее чем за 30 календарных дней и в течение 30 календарных дней с даты прекращения выплачивает выходное пособие в размере не менее 1 месяца оплаты труда, либо направляет письменное уведомление не менее чем за 3 календарных дня и в течение 30 календарных дней выплачивает выходное пособие в размере не менее 2 месяцев оплаты труда."
          },
          {
            "id": "11.3",
            "text": "При расторжении по инициативе Работника предоставляется письменное предупреждение не менее чем за 30 календарных дней."
          },
          {
            "id": "11.4",
            "text": "Окончательный расчет (включая компенсацию за неиспользованный отпуск) производится не позднее 7 календарных дней с момента увольнения."
          }
        ]
      },
      {
        "id": "section_12",
        "type": "section",
        "title": "12. Разрешение споров и заключительные положения",
        "clauses": [
          {
            "id": "12.1",
            "text": "Споры разрешаются путем переговоров, а при недостижении согласия — компетентным общим судом Грузии согласно законодательству Грузии."
          },
          {
            "id": "12.2",
            "text": "Любые изменения имеют силу только в письменной форме за подписью обеих сторон."
          },
          {
            "id": "12.3",
            "text": "{{contract_language_clause}}"
          }
        ]
      },
      {
        "id": "signatures",
        "type": "employment_signatures"
      }
    ]
  }
};

export const REAL_ESTATE_TEMPLATES = {
  ka: {
    "meta": {
      "title": "უძრავი ქონების ნასყიდობის ხელშეკრულება",
      "language": "ka",
      "jurisdiction": "საქართველო (სამოქალაქო კოდექსი, მუხლები 183, 312, 477–520)",
      "annex1_title": "დანართი №1 — უძრავი ქონების ფაქტობრივი მიღება-ჩაბარების აქტი",
      "annex2_title": "დანართი №2 — უძრავ ქონებასთან ერთად გადასაცემი ავეჯის, ტექნიკისა და ინვენტარის ნუსხა",
      "annex3_title": "დანართი №3 — ანგარიშსწორების გრაფიკი და ბეს/ავანსის ან იპოთეკის დამატებითი პირობები"
    },
    "sections": [
      {
        "id": "header",
        "type": "real_estate_header"
      },
      {
        "id": "parties",
        "type": "real_estate_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. ხელშეკრულების საგანი და უძრავი ქონების იდენტიფიკაცია",
        "clauses": [
          {
            "id": "1.1",
            "text": "საქართველოს სამოქალაქო კოდექსის 477-ე და 183-ე მუხლების შესაბამისად, გამყიდველი ყიდის და საკუთრებაში გადასცემს მყიდველს, ხოლო მყიდველი ყიდულობს და საკუთრებაში იღებს შემდეგ უძრავ ნივთს (შემდგომში — „უძრავი ქონება“ ან „ქონება“): ა) ქონების ტიპი და დანიშნულება: {{re_property_type}} ({{re_land_category}}); ბ) მდებარეობა / სრული მისამართი: {{re_address}}; გ) უძრავი ქონების საკადასტრო კოდი: {{re_cadastral_code}}; დ) საერთო ფართობი: {{re_total_area}} კვ.მ{{re_detailed_area_clause}}; ე) კორპუსი/შენობა: {{re_building_no}}, სადარბაზო: {{re_entrance}}, სართული: {{re_floor}}/{{re_total_floors}}, ბინა/ერთეული №{{re_unit_no}}, ოთახების რაოდენობა: {{re_rooms}} (საძინებელი: {{re_bedrooms}}); ვ) ტექნიკური და სარემონტო მდგომარეობა: {{re_condition_status}}, მხარეთა მიერ ხელმოწერამდე დათვალიერებულ მდგომარეობაში, რაც აისახება მიღება-ჩაბარების აქტში (დანართი №1). საჯარო რეესტრის ამონაწერის მონაცემებსა და წინამდებარე ხელშეკრულების აღწერილობით ნაწილს შორის ნებისმიერი შეუსაბამობის შემთხვევაში, უპირატესობა ენიჭება საჯარო რეესტრის ამონაწერის მონაცემებს. თუ აზომვითი ნახაზით დადგინდება რეალური ფართობის სხვაობა ±2%-ზე მეტი ოდენობით, მხარეები უფლებამოსილნი არიან მოითხოვონ ფასის პროპორციული კორექტირება."
          },
          {
            "id": "1.2",
            "condition": "real_estate.parking_or_storage",
            "text": "ძირითად უძრავ ქონებასთან ერთად, ნასყიდობის საგანს და მის განუყოფელ ნაწილს წარმოადგენს დამხმარე უძრავი ნივთი/ერთეული, რომლის ღირებულებაც სრულად შედის ამ ხელშეკრულების {{ref:2.1}} პუნქტით განსაზღვრულ ნასყიდობის ფასში: {{re_parking_storage_desc}}."
          },
          {
            "id": "1.3",
            "text": "უძრავ ქონებაზე გამყიდველის საკუთრების უფლება დასტურდება: {{re_ownership_basis}} (ამონაწერის/განცხადების რეგისტრაციის №{{re_extract_number}}, თარიღი: {{re_extract_date}}). საქართველოს სამოქალაქო კოდექსის 312-ე მუხლის შესაბამისად, საჯარო რეესტრის მონაცემების მიმართ მოქმედებს უტყუარობისა და სისრულის პრეზუმფცია."
          },
          {
            "id": "1.4",
            "text": "უძრავ ქონებასთან ერთად მყიდველს საკუთრებაში გადაეცემა შენობის/მიწის ნაკვეთის საერთო სარგებლობის სივრცეებზე (სადარბაზო, სახურავი, მზიდი კონსტრუქციები, ლიფტი, ეზო, კომუნიკაციები) გამყიდველის კუთვნილი თანასაკუთრების წილი კანონის ძალით (ex lege, საქართველოს სამოქალაქო კოდექსის 208–211-ე მუხლებისა და „ბინათმესაკუთრეთა ამხანაგობის შესახებ“ საქართველოს კანონის შესაბამისად, დამატებითი საზღაურის გარეშე), აგრეთვე დანართი №2-ით გათვალისწინებული ავეჯი, საყოფაცხოვრებო ტექნიკა და მოძრავი ინვენტარი (ასეთის არსებობისას), რომელზეც საკუთრების უფლება მყიდველზე გადადის უძრავ ქონებაზე საკუთრების რეგისტრაციისა და ნივთების ფაქტობრივი გადაცემის (სსკ 186-ე მუხლი) მომენტიდან."
          },
          {
            "id": "1.5",
            "condition": "real_estate.has_co_sellers",
            "text": "გამყიდველის მხარეს წარმოდგენილი თანამესაკუთრეები ({{re_co_sellers_info}}) უძრავ ქონებას ასხვისებენ ერთობლივად და მყიდველის წინაშე სოლიდარულად აგებენ პასუხს ამ ხელშეკრულებით ნაკისრი ყველა ვალდებულებისა და გარანტიის შესრულებაზე."
          },
          {
            "id": "1.6",
            "condition": "real_estate.multiple_buyers",
            "text": "მყიდველის მხარეს წარმოდგენილი პირები ({{re_co_buyers_info}}) უძრავ ქონებას იძენენ შემდეგი წილობრივი განაწილებით: {{re_buyer_share_type}} და გამყიდველის წინაშე სოლიდარულად აგებენ პასუხს ნასყიდობის ფასის სრულად გადახდაზე."
          },
          {
            "id": "1.7",
            "condition": "real_estate.is_under_construction",
            "text": "მხარეები ადასტურებენ, რომ უძრავი ქონება წარმოადგენს მშენებარე/დეველოპერულ ობიექტს (მშენებელი/დეველოპერი: {{re_developer_company}}). სამშენებლო-სამონტაჟო სამუშაოების დასრულების ვადაა {{re_construction_completion_date}}, ხოლო შენობის ექსპლუატაციაში მიღების ვადა — {{re_commissioning_deadline}}. აზომვითი ნახაზის საფუძველზე ფართობის ცდომილება 2%-ის ფარგლებში არ იწვევს ნასყიდობის ფასის ცვლილებას."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. ნასყიდობის ფასი და ანგარიშსწორების წესი",
        "clauses": [
          {
            "id": "2.1",
            "text": "მხარეთა შეთანხმებით, უძრავი ქონების (მათ შორის 1-ლი მუხლით გათვალისწინებული დამხმარე ფართის, საერთო საკუთრების წილისა და ინვენტარის) სრული ნასყიდობის ფასი შეადგენს {{re_price}} {{re_currency}} (სიტყვიერად: {{re_price_words}}). 1 კვ.მ-ის საორიენტაციო ღირებულება გაანგარიშებულია საერთო ფართობზე ({{re_total_area}} კვ.მ) და შეადგენს {{re_price_per_sqm}} {{re_currency}}-ს."
          },
          {
            "id": "2.2",
            "text": "{{ref:2.1}} პუნქტში მითითებული თანხის საგადასახადო სტატუსი: {{re_tax_condition}}.{{re_vat_warranty_clause}} საქართველოს საგადასახადო კოდექსით გათვალისწინებული ქონების რეალიზაციით წარმოშობილი საშემოსავლო ან მოგების გადასახადის დეკლარირებასა და გადახდაზე სრულად პასუხისმგებელია გამყიდველი. გამყიდველის საგადასახადო ვალდებულების შეუსრულებლობით ქონებაზე საგადასახადო გირავნობის/იპოთეკის წარმოშობის შემთხვევაში, მყიდველი უფლებამოსილია შესაბამისი თანხა დააკავოს გადასახდელი ნაშთიდან."
          },
          {
            "id": "2.3",
            "condition": "real_estate.is_foreign_currency",
            "text": "საქართველოს კანონმდებლობისა და „საქართველოს ეროვნული ბანკის შესახებ“ ორგანული კანონის მოთხოვნათა გათვალისწინებით, საქართველოს ტერიტორიაზე ანგარიშსწორება წარმოებს ეროვნულ ვალუტაში — ლარში (GEL), გადახდის (საბანკო საგადახდო დავალების შესრულების) დღეს საქართველოს ეროვნული ბანკის მიერ დადგენილი ოფიციალური გაცვლითი კურსის შესაბამისად, თუ კანონმდებლობით ან საბანკო ესქრო/აკრედიტივის ოპერაციით დაშვებული არ არის უცხოური ვალუტით უნაღდო ჩარიცხვა. ციფრებითა და სიტყვიერად მითითებულ თანხებს შორის განსხვავების შემთხვევაში, უპირატესობა ენიჭება სიტყვიერად მითითებულ ოდენობას."
          },
          {
            "id": "2.4",
            "text": "ანგარიშსწორების ფორმა და საბანკო რეკვიზიტები: {{re_payment_method}}. გამყიდველის ბანკი: {{bank_name}}; ანგარიშის ნომერი (IBAN): {{iban}}; მიმღები: {{beneficiary}}. ფულადი ვალდებულება შესრულებულად ითვლება შესაბამისი თანხის გამყიდველის საბანკო ანგარიშზე სრულად ასახვის ან საბანკო ესქრო/აკრედიტივის პირობის (მყიდველის სახელზე უფლებრივად უნაკლო ამონაწერის წარდგენის) დადგომის მომენტიდან. საბანკო გადარიცხვის საკომისიოს ფარავს მყიდველი."
          },
          {
            "id": "2.5",
            "condition": "real_estate.payment_full",
            "text": "ერთიანი (სრული) ანგარიშსწორება: მყიდველი ნასყიდობის ფასს — {{re_price}} {{re_currency}}-ს სრულად იხდის წინამდებარე ხელშეკრულების ხელმოწერისა და საჯარო რეესტრის ეროვნულ სააგენტოში საკუთრების უფლების რეგისტრაციის განცხადების წარდგენის დღეს."
          },
          {
            "id": "2.6",
            "condition": "real_estate.payment_advance",
            "text": "ანგარიშსწორება წინასწარი თანხით ({{re_advance_type}}): ა) ხელშეკრულების ხელმოწერისას მყიდველი გამყიდველს უხდის {{re_advance_amount}} {{re_currency}}-ს (სიტყვიერად: {{re_advance_amount_words}}), რომელიც ითვლება ნასყიდობის ფასის ანგარიშში; ბ) დარჩენილ ნაშთს — {{re_remainder_amount}} {{re_currency}}-ს მყიდველი იხდის არაუგვიანეს {{re_remainder_date}}-ისა, საჯარო რეესტრში მყიდველის სახელზე უძრავ ქონებაზე უფლებრივად უნაკლო საკუთრების უფლების რეგისტრაციის დამადასტურებელი ამონაწერის მიღებისთანავე (ან საბანკო ესქრო დეპონირებით); გ) საქართველოს სამოქალაქო კოდექსის 421–423-ე მუხლების შესაბამისად, თუ წინასწარი თანხა გადახდილია „ბეს“ სახით და ვალდებულების შეუსრულებლობა გამოწვეულია მყიდველის ბრალით, ბე რჩება გამყიდველს; ხოლო თუ ვალდებულების შეუსრულებლობა გამოწვეულია გამყიდველის ბრალით, გამყიდველი ვალდებულია მყიდველს დაუბრუნოს ბე ორმაგი ოდენობით 5 (ხუთი) სამუშაო დღის ვადაში. თუ თანხა გადახდილია „ავანსის“ სახით, გარიგების ჩაშლისას იგი უბრუნდება მყიდველს დამატებით {{ref:8.3}} პუნქტით გათვალისწინებული პირგასამტეხლოს დარიცხვით ბრალეულ მხარეზე."
          },
          {
            "id": "2.7",
            "condition": "real_estate.payment_mortgage",
            "text": "ანგარიშსწორება საბანკო იპოთეკური სესხით: ა) ნასყიდობის ფასიდან საკუთარი თანამონაწილეობის თანხას — {{re_mortgage_own_funds}} {{re_currency}}-ს მყიდველი იხდის ხელშეკრულების ხელმოწერისას; ბ) დარჩენილი ნაშთი — {{re_mortgage_loan_amount}} {{re_currency}} დაფინანსდება კომერციული ბანკის ({{re_mortgage_bank_name}}) მიერ გაცემული იპოთეკური სესხით და ჩაირიცხება გამყიდველის ანგარიშზე საჯარო რეესტრში მყიდველის საკუთრების უფლებისა და ბანკის სასარგებლოდ იპოთეკის რეგისტრაციიდან (ან სამმხრივი იპოთეკის/ესქრო ხელშეკრულების გაფორმებიდან) არაუგვიანეს {{re_mortgage_disbursement_days}} სამუშაო დღისა."
          },
          {
            "id": "2.8",
            "condition": "real_estate.payment_installments",
            "text": "განვადებით ნასყიდობა (საქართველოს სამოქალაქო კოდექსის 505–508-ე მუხლები): მყიდველი ხელმოწერისას იხდის პირველად შენატანს {{re_installment_down_payment}} {{re_currency}} ოდენობით, ხოლო დარჩენილ თანხას ფარავს დანართი №3-ით განსაზღვრული გადახდის გრაფიკის მიხედვით. ნასყიდობის ფასის სრულად დაფარვამდე მოქმედებს უზრუნველყოფის შემდეგი მექანიზმი: {{re_installment_security_type}}. მყიდველს არა აქვს უფლება გამყიდველის წინასწარი წერილობითი თანხმობის გარეშე გაასხვისოს ან დატვირთოს უძრავი ქონება ფასის სრულად გადახდამდე."
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. საკუთრების უფლების წარმოშობა და საჯარო რეესტრში რეგისტრაცია",
        "clauses": [
          {
            "id": "3.1",
            "text": "საქართველოს სამოქალაქო კოდექსის 183-ე მუხლის შესაბამისად, უძრავ ნივთზე მყიდველის საკუთრების უფლება წარმოიშობა წინამდებარე წერილობითი ხელშეკრულების საფუძველზე საჯარო რეესტრის ეროვნულ სააგენტოში უფლების რეგისტრაციის მომენტიდან. საჯარო რეესტრში სარეგისტრაციო განცხადების ჩაბარების შემდეგ არცერთ მხარეს არ აქვს უფლება ცალმხრივად გამოითხოვოს განცხადება ან მოითხოვოს სარეგისტრაციო წარმოების შეწყვეტა/შეჩერება მეორე მხარის წერილობითი თანხმობის გარეშე."
          },
          {
            "id": "3.2",
            "text": "მხარეები ვალდებულნი არიან წინამდებარე ხელშეკრულების ხელმოწერიდან არაუგვიანეს {{re_registration_days}} კალენდარული დღისა პირადად ან კანონიერი/ნოტარიულად დამოწმებული წარმომადგენლის მეშვეობით გამოცხადდნენ სარეგისტრაციო ორგანოში ({{re_registration_place}}), დაამოწმონ ხელმოწერები უფლებამოსილი პირის წინაშე და წარადგინონ განცხადება მყიდველის საკუთრების უფლების რეგისტრაციის შესახებ. გამყიდველი ვალდებულია რეგისტრაციის დღეს წარადგინოს საჯარო რეესტრის განახლებული ამონაწერი, რომელიც ადასტურებს, რომ ხელშეკრულების ხელმოწერის შემდეგ ქონებაზე არ წარმოშობილა ახალი ყადაღა, იპოთეკა ან სხვა შეზღუდვა."
          },
          {
            "id": "3.3",
            "text": "საჯარო რეესტრში რეგისტრაციის წარმოების ვადა/ტარიფი განისაზღვრება როგორც: {{re_registration_service_tier}}, ხოლო სარეგისტრაციო მოსაკრებელსა და ხელმოწერის დამოწმების საფასურს იხდის: {{re_registration_fee_payer}}."
          },
          {
            "id": "3.4",
            "text": "თუ საჯარო რეესტრის ეროვნული სააგენტო შეაჩერებს სარეგისტრაციო წარმოებას ტექნიკური ან დოკუმენტური ხარვეზის გამო, მხარეები ვალდებულნი არიან კეთილსინდისიერად ითანამშრომლონ და სარეგისტრაციო წარმოების შეჩერების ვადის ამოწურვამდე (არაუგვიანეს 5 სამუშაო დღისა) წარადგინონ ყველა საჭირო დამატებითი დოკუმენტი ან თანხმობა."
          },
          {
            "id": "3.5",
            "condition": "real_estate.preliminary_registration",
            "text": "წინასწარი რეგისტრაცია: მხარეთა შეთანხმებით, მყიდველის საკუთრების უფლების ან მოთხოვნის უზრუნველყოფის უპირატესი უფლების დასაცავად, საჯარო რეესტრში შეიძლება განხორციელდეს მყიდველის უფლების წინასწარი რეგისტრაცია საქართველოს კანონმდებლობით დადგენილი წესით, რის შემდეგაც გამყიდველს ეკრძალება ქონების გასხვისება ან დატვირთვა მყიდველის წერილობითი თანხმობის გარეშე."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. გამყიდველის განცხადებები, გარანტიები და ნივთობრივი/უფლებრივი უნაკლობა",
        "clauses": [
          {
            "id": "4.1",
            "text": "საქართველოს სამოქალაქო კოდექსის 487-ე და 489-ე მუხლების შესაბამისად, გამყიდველი ვალდებულია მყიდველს გადასცეს ნივთობრივი და უფლებრივი ნაკლისაგან თავისუფალი უძრავი ქონება. გამყიდველი აცხადებს და იძლევა უპირობო გარანტიას, რომ ხელშეკრულების დადებისა და რეგისტრაციის მომენტისთვის: ა) იგი არის ქონების ერთადერთი კანონიერი მესაკუთრე (ან თანამესაკუთრე {{ref:1.5}} პუნქტის შესაბამისად) და სრულად უფლებამოსილია გაასხვისოს ქონება; ბ) {{re_spousal_consent_status}}; გ) ქონების სამართლებრივი მდგომარეობაა: {{re_encumbrances_note}}; დ) ქონებასთან დაკავშირებით არ მიმდინარეობს სასამართლო, საარბიტრაჟო, სააღსრულებო ან ადმინისტრაციული დავა და არ არსებობს უნებართვო მშენებლობის/რეკონსტრუქციის გამო დაკისრებული ჯარიმა ან დემონტაჟის/პირვანდელ მდგომარეობაში მოყვანის ადმინისტრაციული მიწერილობა ან ზედამხედველობის ორგანოს სამართალდარღვევის ოქმი."
          },
          {
            "id": "4.2",
            "condition": "real_estate.has_existing_mortgage",
            "text": "არსებული იპოთეკის მოხსნის სპეციალური პირობა: მხარეები ადასტურებენ, რომ ხელშეკრულების დადების მომენტისთვის უძრავი ქონება დატვირთულია იპოთეკით კრედიტორის — {{re_existing_mortgage_bank}}-ის სასარგებლოდ, სადაც სრული დასაფარი დავალიანება შეადგენს {{re_existing_mortgage_payoff_amount}} {{re_currency}}-ს. გამყიდველი ვალდებულია მყიდველის მიერ გადახდილი ნასყიდობის ფასის პირველი ნაწილით (ან პირდაპირი საბანკო გადაფარვის გზით) სრულად დაფაროს აღნიშნული სესხი და უზრუნველყოს საჯარო რეესტრში არსებული იპოთეკის გაუქმების (მოხსნის) რეგისტრაცია არაუგვიანეს {{re_existing_mortgage_release_days}} სამუშაო დღისა."
          },
          {
            "id": "4.3",
            "text": "გამყიდველი გარანტიას იძლევა, რომ უძრავი ქონების ფაქტობრივ გადაცემამდე (მიღება-ჩაბარების აქტის გაფორმებამდე) სრულად დაფარული იქნება ქონებაზე რიცხული ყველა კომუნალური გადასახადი (ელექტროენერგია, ბუნებრივი აირი, წყალმომარაგება, დასუფთავება), ბინათმესაკუთრეთა ამხანაგობის კრების მიერ დადგენილი გადასახდელები, ლიფტის/დაცვის/მოვლა-პატრონობის საფასური და ქონების გადასახადი {{re_arrears_guarantee_date}}-ის მდგომარეობით."
          },
          {
            "id": "4.4",
            "condition": "real_estate.occupied_by_tenants",
            "text": "მესამე პირთა მფლობელობის (იჯარის/ქირავნობის) საკითხი: ხელშეკრულების დადების მომენტისთვის ქონებით სარგებლობენ მესამე პირები (მოიჯარე/დამქირავებელი), რომელთა მიმართაც მოქმედებს შემდეგი პირობა: {{re_tenant_vacate_terms}}."
          },
          {
            "id": "4.5",
            "text": "გამყიდველი ადასტურებს, რომ მისთვის არ არის ცნობილი უძრავი ქონების ფარული კონსტრუქციული, საინჟინრო, ჰიდროიზოლაციის, ელექტროგაყვანილობის, გათბობის ან წყალმომარაგების სისტემის ისეთი არსებითი ნაკლი, რომელიც დათვალიერებისას შეუმჩნეველი იყო და რომლის შესახებაც მას მყიდველისათვის წინასწარ არ უცნობებია. ფარული ნაკლის გამოვლენისას მყიდველი ვალდებულია წერილობით აცნობოს გამყიდველს აღმოჩენიდან 30 (ოცდაათი) კალენდარული დღის ვადაში (სსკ 495-497 მუხლები). განზრახ დამალულ ნაკლზე გამყიდველი პასუხს აგებს სრულად საქართველოს სამოქალაქო კოდექსის 497-ე მუხლის შესაბამისად."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. მფლობელობის გადაცემა, გამოთავისუფლება და რისკის გადასვლა",
        "clauses": [
          {
            "id": "5.1",
            "text": "გამყიდველი ვალდებულია უძრავი ქონება გამოათავისუფლოს პირადი ნივთებისაგან (გარდა დანართი №2-ით მყიდველისათვის დასატოვებელი ავეჯისა და ტექნიკისა), მოიყვანოს სუფთა მდგომარეობაში და ფაქტობრივ მფლობელობაში გადასცეს მყიდველს არაუგვიანეს {{re_possession_transfer_date}}-ისა (ან სრული ანგარიშსწორებიდან {{re_vacate_deadline_days}} კალენდარული დღის ვადაში), რაზედაც მხარეები ადგენენ და ხელს აწერენ უძრავი ქონების ფაქტობრივი მიღება-ჩაბარების აქტს (დანართი №1)."
          },
          {
            "id": "5.2",
            "text": "მიღება-ჩაბარების აქტის ხელმოწერისას გამყიდველი მყიდველს გადასცემს: შესასვლელი კარის გასაღებების კომპლექტები — {{re_keys_main_count}}, სადარბაზოს/ლიფტის ჩიპები — {{re_keys_entrance_count}}, პარკინგის/შლაგბაუმის პულტები — {{re_keys_parking_count}}, აგრეთვე კომუნალური აბონენტის ნომრებსა და საგარანტიო ტალონებს."
          },
          {
            "id": "5.3",
            "text": "საქართველოს სამოქალაქო კოდექსის 482-ე მუხლის შესაბამისად, უძრავი ქონების შემთხვევითი დაღუპვის ან შემთხვევითი დაზიანების რისკი, აგრეთვე ქონების მოვლა-პატრონობისა და კომუნალური მომსახურების ხარჯები მყიდველზე გადადის მიღება-ჩაბარების აქტის (დანართი №1) ხელმოწერის მომენტიდან (ან საჯარო რეესტრში საკუთრების რეგისტრაციის მომენტიდან, თუ მყიდველი უკვე ფლობს ქონებას)."
          },
          {
            "id": "5.4",
            "text": "გამყიდველი ვალდებულია ქონების გადაცემიდან 10 (ათი) სამუშაო დღის ვადაში უზრუნველყოს აღნიშნულ მისამართზე რეგისტრირებული (ჩაწერილი) ყველა ფიზიკური პირის რეგისტრაციიდან მოხსნა. აღნიშნული ვადის დარღვევისას გამყიდველი იხდის პირგასამტეხლოს 50 ლარის ოდენობით ყოველ ვადაგადაცილებულ დღეზე და მყიდველი უფლებამოსილია, როგორც ახალმა მესაკუთრემ, დამოუკიდებლად მიმართოს სსიპ სახელმწიფო სერვისების განვითარების სააგენტოს მესამე პირთა რეგისტრაციიდან მოხსნის მოთხოვნით."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. მხარეთა უფლება-მოვალეობები",
        "clauses": [
          {
            "id": "6.1",
            "text": "გამყიდველი ვალდებულია: ა) შეინარჩუნოს უძრავი ქონება და დანართი №2-ით გათვალისწინებული ინვენტარი არსებულ მდგომარეობაში ფაქტობრივ გადაცემამდე და არ დაუშვას მისი დაზიანება ან დემონტაჟი; ბ) არ გაასხვისოს, არ დატვირთოს იპოთეკით და არ გადასცეს სარგებლობაში ქონება მესამე პირს წინამდებარე ხელშეკრულების ხელმოწერის შემდეგ; გ) დროულად გამოცხადდეს საჯარო რეესტრში და წარადგინოს რეგისტრაციისათვის საჭირო ყველა დოკუმენტი; დ) სრულად დაფაროს გადაცემამდე არსებული კომუნალური და ამხანაგობის დავალიანება."
          },
          {
            "id": "6.2",
            "text": "მყიდველი ვალდებულია: ა) გადაიხადოს ნასყიდობის ფასი მე-2 მუხლით დადგენილი წესითა და ვადებში; ბ) დროულად გამოცხადდეს საჯარო რეესტრში საკუთრების უფლების დასარეგისტრირებლად; გ) მიიღოს უძრავი ქონება მე-5 მუხლით განსაზღვრულ ვადაში და ხელი მოაწეროს მიღება-ჩაბარების აქტს (დანართი №1), თუ ქონებას არ გააჩნია არსებითი შეუსაბამობა ამ ხელშეკრულების პირობებთან."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. კომუნალური მრიცხველები და სააბონენტო გადაფორმება",
        "clauses": [
          {
            "id": "7.1",
            "text": "უძრავი ქონების ფაქტობრივი გადაცემის დღეს მხარეები ერთობლივად ამოწმებენ და დანართი №1-ში (მიღება-ჩაბარების აქტში) აფიქსირებენ ელექტროენერგიის, ბუნებრივი აირისა და წყალმომარაგების მრიცხველების აბონენტის ნომრებსა და ფაქტობრივ ჩვენებებს."
          },
          {
            "id": "7.2",
            "text": "მიღება-ჩაბარების აქტში დაფიქსირებულ ჩვენებამდე მოხმარებული კომუნალური მომსახურების საფასურსა და დასუფთავების/ამხანაგობის გადასახდელს იხდის გამყიდველი, ხოლო აქტის ხელმოწერის შემდგომ წარმოშობილ ხარჯებს — მყიდველი. გამყიდველი ვალდებულია მყიდველის მოთხოვნიდან 3 (სამი) სამუშაო დღის ვადაში პირადად გამოცხადდეს ან გასცეს შესაბამისი რწმუნებულება/თანხმობა კომუნალური აბონენტების მყიდველის სახელზე გადაფორმების მიზნით."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. პასუხისმგებლობა და პირგასამტეხლო",
        "clauses": [
          {
            "id": "8.1",
            "text": "მხარეები პასუხს აგებენ ამ ხელშეკრულებით ნაკისრი ვალდებულებების შეუსრულებლობით ან არაჯეროვანი შესრულებით მეორე მხარისათვის მიყენებულ პირდაპირ ზიანზე საქართველოს კანონმდებლობის შესაბამისად."
          },
          {
            "id": "8.2",
            "text": "თუ გამყიდველი დაარღვევს {{ref:5.1}} პუნქტით დადგენილ უძრავი ქონების გამოთავისუფლებისა და ფაქტობრივი გადაცემის ვადას, იგი ვალდებულია მყიდველს გადაუხადოს პირგასამტეხლო ყოველ ვადაგადაცილებულ კალენდარულ დღეზე {{re_vacate_penalty_per_day}} {{re_currency}}-ის ოდენობით, აგრეთვე აუნაზღაუროს აღნიშნულ პერიოდში დარიცხული კომუნალური ხარჯები. პირგასამტეხლოს გადახდა არ ათავისუფლებს გამყიდველს ქონების დაუყოვნებლივ გამოთავისუფლების ვალდებულებისაგან."
          },
          {
            "id": "8.3",
            "text": "ნასყიდობის ფასის (ან მისი ნაწილის) დადგენილ ვადაში გადაუხდელობის ან საჯარო რეესტრში გამოცხადების უსაფუძვლოდ დაყოვნების შემთხვევაში, ვადაგადაცილებული მხარე მეორე მხარეს უხდის პირგასამტეხლოს ვადაგადაცილებული ვალდებულების ღირებულების {{re_penalty_per_day_percent}} ოდენობით ყოველ ვადაგადაცილებულ კალენდარულ დღეზე, მაგრამ ჯამურად არაუმეტეს ნასყიდობის ფასის 15%-ისა."
          },
          {
            "id": "8.4",
            "text": "თუ მე-4 მუხლით გათვალისწინებული გამყიდველის რომელიმე გარანტია აღმოჩნდება მცდარი ან მესამე პირი წარადგენს კანონიერ სანივთო/ვალდებულებით მოთხოვნას ქონებაზე, რომელიც წარმოშობილია მყიდველზე საკუთრების გადასვლამდე, გამყიდველი ვალდებულია საკუთარი ხარჯით აღმოფხვრას აღნიშნული ტვირთი/დავა 15 (თხუთმეტი) კალენდარული დღის ვადაში, ხოლო შეუძლებლობის შემთხვევაში — სრულად აუნაზღაუროს მყიდველს გადახდილი ნასყიდობის ფასი, სარეგისტრაციო/საბანკო ხარჯები და მიყენებული ზიანი. საქართველოს სამოქალაქო კოდექსის 417-423-ე მუხლების შესაბამისად, პირგასამტეხლოს გადახდა ან ბეს დაკავება/დაბრუნება არ ართმევს დაზარალებულ მხარეს უფლებას, მოითხოვოს პირგასამტეხლოთი/ბეთი დაუფარავი ზიანის სრული ანაზღაურება."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. ხელშეკრულების შეწყვეტა და მოშლა (გასვლა ხელშეკრულებიდან)",
        "clauses": [
          {
            "id": "9.1",
            "text": "საქართველოს სამოქალაქო კოდექსის 352-ე, 405-ე და 491-ე მუხლების შესაბამისად, მყიდველს უფლება აქვს ცალმხრივად უარი თქვას ხელშეკრულებაზე (მოშალოს ხელშეკრულება), თუ: ა) გამყიდველი უარს აცხადებს ან თავს არიდებს საჯარო რეესტრში საკუთრების უფლების გადმოფორმებას დადგენილი ვადის გასვლიდან 10 (ათი) კალენდარულ დღეზე მეტი ვადით; ბ) საჯარო რეესტრის მიერ საკუთრების რეგისტრაციაზე უარი ან შეჩერება გამოწვეულია ქონებაზე დადებული ყადაღით, აკრძალვით, მოუხსნელი იპოთეკით ან გამყიდველის უფლების ხარვეზით; გ) გამოვლინდა უძრავი ქონების ისეთი არსებითი სამართლებრივი ან კონსტრუქციული ნაკლი, რომელიც ქონებას უვარგისს ხდის დანიშნულებისამებრ სარგებლობისათვის."
          },
          {
            "id": "9.2",
            "text": "გამყიდველს უფლება აქვს მოშალოს ხელშეკრულება საქართველოს სამოქალაქო კოდექსის 405-ე მუხლით დადგენილი დამატებითი ვადის (არანაკლებ 10 კალენდარული დღის) უშედეგოდ გასვლის შემდეგ, თუ მყიდველი არ იხდის ნასყიდობის ფასს მე-2 მუხლით დადგენილ ვადაში და ნასყიდობის ფასი ჯერ არ არის სრულად გადახდილი."
          },
          {
            "id": "9.3",
            "text": "ხელშეკრულების მოშლის შემთხვევაში ხორციელდება ორმხრივი რესტიტუცია (სსკ 352-ე მუხლი): მხარეები ვალდებულნი არიან 5 (ხუთი) სამუშაო დღის ვადაში დაუბრუნონ ერთმანეთს ხელშეკრულებით მიღებული ყველაფერი და უზრუნველყონ საჯარო რეესტრში ჩანაწერის პირვანდელ მდგომარეობაში აღდგენა, მე-2 და მე-8 მუხლებით გათვალისწინებული ბეს/პირგასამტეხლოს წესების დაცვით."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. შეტყობინებები და კომუნიკაცია",
        "clauses": [
          {
            "id": "10.1",
            "text": "ამ ხელშეკრულების ფარგლებში ნებისმიერი ოფიციალური შეტყობინება, პრეტენზია ან გაფრთხილება უნდა შესრულდეს წერილობითი ფორმით და ჩაბარდეს მეორე მხარეს პირადად (ხელწერილით), დაზღვეული საფოსტო გზავნილით ან გაიგზავნოს მხარეთა რეკვიზიტებში მითითებულ ელექტრონულ ფოსტაზე."
          },
          {
            "id": "10.2",
            "text": "ელექტრონულ ფოსტაზე გაგზავნილი შეტყობინება ჩაბარებულად ითვლება გაგზავნის მომდევნო სამუშაო დღეს, ხოლო საფოსტო გზავნილი — ადრესატის მისამართზე მიწოდების (ან ჩაბარებაზე უარის თქმის) დღეს. მხარეები ვალდებულნი არიან დაუყოვნებლივ, მაგრამ არაუგვიანეს 3 (სამი) სამუშაო დღისა, წერილობით აცნობონ ერთმანეთს იურიდიული/ფაქტობრივი მისამართის, საბანკო რეკვიზიტის ან საკონტაქტო მონაცემების ცვლილების შესახებ, წინააღმდეგ შემთხვევაში ძველ რეკვიზიტზე გაგზავნილი შეტყობინება ჩაითვლება ჯეროვნად ჩაბარებულად."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. დაუძლეველი ძალა (ფორს-მაჟორი) და დავების გადაწყვეტა",
        "clauses": [
          {
            "id": "11.1",
            "text": "მხარეები თავისუფლდებიან პასუხისმგებლობისაგან ვალდებულების ნაწილობრივ ან სრულად შეუსრულებლობისათვის, თუ ეს გამოწვეულია დაუძლეველი ძალის (ფორს-მაჟორის) გარემოებებით (სტიქიური უბედურება, საომარი მოქმედება, სახელმწიფო ორგანოს ნორმატიული აქტი ან სარეგისტრაციო სისტემის გლობალური შეფერხება), რომელთა წინასწარ განჭვრეტა და თავიდან აცილება მხარეებს არ შეეძლოთ."
          },
          {
            "id": "11.2",
            "text": "წინამდებარე ხელშეკრულება რეგულირდება და განიმარტება საქართველოს მოქმედი კანონმდებლობის შესაბამისად."
          },
          {
            "id": "11.3",
            "text": "ხელშეკრულებიდან გამომდინარე ნებისმიერი დავა გადაწყდება ურთიერთმოლაპარაკების გზით, ხოლო შეთანხმების მიუღწევლობის შემთხვევაში დავას განიხილავს საქართველოს საერთო სასამართლო უძრავი ქონების ადგილმდებარეობის მიხედვით (შესაბამისი საქალაქო/რაიონული სასამართლო — ქ. {{re_city}})."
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
            "text": "მხარეები ადასტურებენ, რომ ხელშეკრულების დადების მომენტისთვის არიან სრულად ქმედუნარიანნი, არ იმყოფებიან ალკოჰოლური, ნარკოტიკული ან ფსიქოტროპული ნივთიერების ზემოქმედების ქვეშ, სრულად აცნობიერებენ გარიგების სამართლებრივ შედეგებს და ხელშეკრულებას დებენ თავისუფალი ნების გამოვლენის საფუძველზე, მოტყუების, იძულების ან შეცდომის გარეშე."
          },
          {
            "id": "12.2",
            "text": "ხელშეკრულებაში ნებისმიერი ცვლილება ან დამატება ნამდვილია მხოლოდ იმ შემთხვევაში, თუ იგი შედგენილია წერილობითი ფორმით, ხელმოწერილია მხარეთა მიერ და, კანონით გათვალისწინებულ შემთხვევაში, რეგისტრირებულია საჯარო რეესტრში."
          },
          {
            "id": "12.3",
            "text": "ხელშეკრულების განუყოფელ ნაწილს წარმოადგენს: {{re_included_annexes_summary}}."
          },
          {
            "id": "12.4",
            "text": "{{contract_language_clause}}"
          },
          {
            "id": "12.5",
            "text": "დოკუმენტის ბეჭდური ფორმის ზედა ან ქვედა კოლონტიტულში (Header/Footer) ასახული ტექნიკური ბრაუზერული წარწერები (URL, თარიღი, გვერდის ნუმერაცია) წარმოადგენს ტექნიკურ ინფორმაციას და არ ახდენს გავლენას წინამდებარე ხელშეკრულების დებულებათა იურიდიულ ნამდვილობაზე."
          }
        ]
      },
      {
        "id": "signatures",
        "type": "real_estate_signatures"
      }
    ]
  },
  en: {
    "meta": {
      "title": "Real Estate Purchase and Sale Agreement",
      "language": "en",
      "jurisdiction": "Georgia (Civil Code of Georgia, Articles 183, 312, 477–520)",
      "annex1_title": "Annex No. 1 — Real Estate Physical Handover and Acceptance Act",
      "annex2_title": "Annex No. 2 — Inventory List of Furniture, Appliances, and Fixtures Transferred with the Property",
      "annex3_title": "Annex No. 3 — Payment Schedule and Earnest Money / Advance or Mortgage Supplementary Terms"
    },
    "sections": [
      {
        "id": "header",
        "type": "real_estate_header"
      },
      {
        "id": "parties",
        "type": "real_estate_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Subject Matter of the Agreement and Identification of the Real Estate",
        "clauses": [
          {
            "id": "1.1",
            "text": "Pursuant to Articles 477 and 183 of the Civil Code of Georgia, the Seller sells and transfers ownership to the Buyer, and the Buyer purchases and accepts into ownership the following immovable property (hereinafter the “Real Estate” or “Property”): a) Property Type and Designation: {{re_property_type}} ({{re_land_category}}); b) Location / Full Address: {{re_address}}; c) Cadastral Code of the Real Estate: {{re_cadastral_code}}; d) Total Area: {{re_total_area}} sq.m{{re_detailed_area_clause}}; e) Building/Block: {{re_building_no}}, Entrance: {{re_entrance}}, Floor: {{re_floor}}/{{re_total_floors}}, Unit/Apartment No. {{re_unit_no}}, Number of Rooms: {{re_rooms}} (Bedrooms: {{re_bedrooms}}); f) Technical and Renovation Condition: {{re_condition_status}}, in the condition inspected by the Parties prior to signing, as recorded in the Handover and Acceptance Act (Annex No. 1). In the event of any discrepancy between the Public Registry extract and the descriptive part of this Agreement, the Public Registry extract shall prevail. If a survey measurement establishes a discrepancy in actual area exceeding ±2%, the Parties are entitled to request a proportional adjustment of the Purchase Price."
          },
          {
            "id": "1.2",
            "condition": "real_estate.parking_or_storage",
            "text": "Together with the primary Real Estate, the subject matter of the sale and an integral part thereof includes the following auxiliary immovable unit(s), the price of which is fully included in the Purchase Price set forth in Clause {{ref:2.1}}: {{re_parking_storage_desc}}."
          },
          {
            "id": "1.3",
            "text": "The Seller’s title to the Real Estate is evidenced by: {{re_ownership_basis}} (Extract/Application Registration No. {{re_extract_number}}, dated {{re_extract_date}}). Pursuant to Article 312 of the Civil Code of Georgia, the presumption of accuracy and completeness applies to the records of the Public Registry."
          },
          {
            "id": "1.4",
            "text": "Together with the Real Estate, the Buyer acquires by operation of law (ex lege, pursuant to Articles 208–211 of the Civil Code of Georgia and the Law of Georgia on Homeowners’ Associations, without additional remuneration) the Seller’s proportionate co-ownership share in the common areas of the building/land plot (entrance hall, roof, load-bearing structures, elevator, yard, engineering networks), as well as the furniture, household appliances, and movable inventory specified in Annex No. 2 (if any), ownership of which passes to the Buyer upon registration of title to the Real Estate and physical handover of the items (Article 186 of the Civil Code of Georgia)."
          },
          {
            "id": "1.5",
            "condition": "real_estate.has_co_sellers",
            "text": "The co-owners acting on the side of the Seller ({{re_co_sellers_info}}) sell the Real Estate jointly and are jointly and severally liable to the Buyer for the performance of all obligations and warranties assumed under this Agreement."
          },
          {
            "id": "1.6",
            "condition": "real_estate.multiple_buyers",
            "text": "The persons acting on the side of the Buyer ({{re_co_buyers_info}}) acquire the Real Estate in the following ownership shares: {{re_buyer_share_type}} and are jointly and severally liable to the Seller for the full payment of the Purchase Price."
          },
          {
            "id": "1.7",
            "condition": "real_estate.is_under_construction",
            "text": "The Parties acknowledge that the Real Estate constitutes a property under construction/development (Developer/Builder: {{re_developer_company}}). The scheduled completion date of construction works is {{re_construction_completion_date}}, and the deadline for commissioning the building is {{re_commissioning_deadline}}. A discrepancy in area within 2% based on the final as-built survey shall not result in an adjustment of the Purchase Price."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Purchase Price and Settlement Procedure",
        "clauses": [
          {
            "id": "2.1",
            "text": "By agreement of the Parties, the total Purchase Price of the Real Estate (including any auxiliary unit, common ownership share, and inventory specified in Article 1) is {{re_price}} {{re_currency}} (in words: {{re_price_words}}). The indicative price per 1 sq.m calculated on the total area ({{re_total_area}} sq.m) is {{re_price_per_sqm}} {{re_currency}}."
          },
          {
            "id": "2.2",
            "text": "Tax status of the amount specified in Clause {{ref:2.1}}: {{re_tax_condition}}.{{re_vat_warranty_clause}} The Seller bears sole responsibility for declaring and paying any personal income tax or corporate profit tax arising from the sale of the Property under the Tax Code of Georgia (if applicable). Should a tax lien or tax mortgage arise over the Property due to the Seller’s failure to fulfill tax obligations, the Buyer is entitled to withhold the corresponding amount from the unpaid balance."
          },
          {
            "id": "2.3",
            "condition": "real_estate.is_foreign_currency",
            "text": "In compliance with the legislation of Georgia and the Organic Law of Georgia on the National Bank of Georgia, settlement within the territory of Georgia shall be executed in the national currency — Georgian Lari (GEL), at the official exchange rate established by the National Bank of Georgia on the date of payment (execution of the bank payment order), unless non-cash settlement in foreign currency is permitted by law or executed through a bank escrow/letter of credit facility. In the event of any discrepancy between figures and words, the amount stated in words shall prevail."
          },
          {
            "id": "2.4",
            "text": "Method of Settlement and Bank Details: {{re_payment_method}}. Seller’s Bank: {{bank_name}}; Account Number (IBAN): {{iban}}; Beneficiary: {{beneficiary}}. The monetary obligation shall be deemed fulfilled upon full crediting of the respective amount to the Seller’s bank account or fulfillment of the bank escrow/letter of credit condition (submission of an unencumbered Public Registry extract in the Buyer’s name). Bank transfer fees shall be borne by the Buyer."
          },
          {
            "id": "2.5",
            "condition": "real_estate.payment_full",
            "text": "Lump-Sum (Full) Payment: The Buyer shall pay the Purchase Price of {{re_price}} {{re_currency}} in full on the date of signing this Agreement and submitting the application for ownership registration to the National Agency of Public Registry."
          },
          {
            "id": "2.6",
            "condition": "real_estate.payment_advance",
            "text": "Settlement with Upfront Payment ({{re_advance_type}}): a) Upon signing this Agreement, the Buyer pays the Seller {{re_advance_amount}} {{re_currency}} (in words: {{re_advance_amount_words}}), which is credited toward the Purchase Price; b) The remaining balance of {{re_remainder_amount}} {{re_currency}} shall be paid by the Buyer no later than {{re_remainder_date}}, immediately upon receipt of an unencumbered Public Registry extract confirming registration of the Buyer’s ownership title (or via bank escrow deposit); c) Pursuant to Articles 421–423 of the Civil Code of Georgia, if the upfront payment is designated as Earnest Money (“Be”) and non-performance is caused by the Buyer’s fault, the Earnest Money shall be retained by the Seller; if non-performance is caused by the Seller’s fault, the Seller shall return double the Earnest Money to the Buyer within 5 (five) business days. If designated as an Advance Payment, upon termination it shall be refunded to the Buyer together with the penalty accrued under Clause {{ref:8.3}} against the defaulting Party."
          },
          {
            "id": "2.7",
            "condition": "real_estate.payment_mortgage",
            "text": "Settlement via Bank Mortgage Loan: a) The Buyer pays the down payment (own funds contribution) of {{re_mortgage_own_funds}} {{re_currency}} upon signing this Agreement; b) The remaining balance of {{re_mortgage_loan_amount}} {{re_currency}} shall be financed through a mortgage loan issued by the commercial bank ({{re_mortgage_bank_name}}) and disbursed to the Seller’s account no later than {{re_mortgage_disbursement_days}} business days following registration of the Buyer’s ownership title and the bank’s mortgage in the Public Registry (or execution of the tripartite mortgage/escrow agreement)."
          },
          {
            "id": "2.8",
            "condition": "real_estate.payment_installments",
            "text": "Installment Sale (Articles 505–508 of the Civil Code of Georgia): Upon signing, the Buyer pays an initial down payment of {{re_installment_down_payment}} {{re_currency}}, and pays the remaining balance in accordance with the Payment Schedule set out in Annex No. 3. Until full payment of the Purchase Price, the following security mechanism shall apply: {{re_installment_security_type}}. The Buyer shall not alienate or encumber the Real Estate prior to full payment without the Seller’s prior written consent."
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Transfer of Ownership Title and Registration in the Public Registry",
        "clauses": [
          {
            "id": "3.1",
            "text": "Pursuant to Article 183 of the Civil Code of Georgia, the Buyer’s ownership title to the Real Estate arises upon registration of the right in the National Agency of Public Registry on the basis of this written Agreement. Once the registration application is submitted to the Public Registry, neither Party may unilaterally withdraw the application or request termination/suspension of the registration proceedings without the other Party’s written consent."
          },
          {
            "id": "3.2",
            "text": "The Parties undertake, no later than {{re_registration_days}} calendar days from signing this Agreement, to appear in person or through a duly authorized/notarized representative at the registration authority ({{re_registration_place}}), certify their signatures before an authorized officer, and submit the application for registration of the Buyer’s ownership title. On the date of registration, the Seller shall present an updated Public Registry extract confirming that no new seizure, mortgage, or other encumbrance has arisen over the Property since the signing of this Agreement."
          },
          {
            "id": "3.3",
            "text": "The registration processing tier in the Public Registry is agreed as: {{re_registration_service_tier}}, and the state registration fee and signature certification charges shall be borne by: {{re_registration_fee_payer}}."
          },
          {
            "id": "3.4",
            "text": "If the National Agency of Public Registry suspends the registration proceedings due to a technical or documentary deficiency, the Parties shall cooperate in good faith and submit all required additional documents or consents prior to the expiration of the suspension period (within no more than 5 business days)."
          },
          {
            "id": "3.5",
            "condition": "real_estate.preliminary_registration",
            "text": "Preliminary Registration: By agreement of the Parties, to secure priority of the Buyer’s ownership right or claim, preliminary registration of the Buyer’s right may be recorded in the Public Registry pursuant to Georgian legislation, after which the Seller is prohibited from alienating or encumbering the Property without the Buyer’s written consent."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Seller’s Representations, Warranties, and Freedom from Physical and Legal Defects",
        "clauses": [
          {
            "id": "4.1",
            "text": "Pursuant to Articles 487 and 489 of the Civil Code of Georgia, the Seller is obligated to transfer the Real Estate to the Buyer free from physical and legal defects. The Seller represents and unconditionally warrants that as of the date of signing and registration: a) The Seller is the sole lawful owner (or co-owner per Clause {{ref:1.5}}) of the Property and has full authority to alienate it; b) {{re_spousal_consent_status}}; c) Legal status regarding encumbrances: {{re_encumbrances_note}}; d) There are no pending judicial, arbitral, enforcement, or administrative proceedings concerning the Property, nor any fines, demolition/restoration orders, or supervisory authority violation notices issued for unauthorized construction or reconstruction."
          },
          {
            "id": "4.2",
            "condition": "real_estate.has_existing_mortgage",
            "text": "Special Condition on Release of Existing Mortgage: The Parties acknowledge that as of the date of this Agreement, the Real Estate is encumbered by a mortgage in favor of {{re_existing_mortgage_bank}}, with a total payoff balance of {{re_existing_mortgage_payoff_amount}} {{re_currency}}. The Seller undertakes to fully pay off said loan from the first tranche of the Purchase Price paid by the Buyer (or via direct bank refinancing/payoff) and ensure registration of the release (cancellation) of the existing mortgage in the Public Registry within no more than {{re_existing_mortgage_release_days}} business days."
          },
          {
            "id": "4.3",
            "text": "The Seller warrants that prior to physical handover of the Real Estate (signing of the Handover Act), all utility charges (electricity, natural gas, water supply, sanitation), Homeowners’ Association fees, elevator/security/maintenance charges, and property taxes accrued on the Property up to {{re_arrears_guarantee_date}} shall be paid in full."
          },
          {
            "id": "4.4",
            "condition": "real_estate.occupied_by_tenants",
            "text": "Third-Party Possession (Lease/Tenancy): As of the date of this Agreement, the Property is occupied by third parties (tenants/lessees) subject to the following arrangement: {{re_tenant_vacate_terms}}."
          },
          {
            "id": "4.5",
            "text": "The Seller confirms that they have no knowledge of any hidden structural, engineering, waterproofing, electrical, heating, or plumbing defects in the Real Estate that were not apparent upon inspection and were not disclosed to the Buyer in advance. Upon discovery of any hidden defect, the Buyer shall notify the Seller in writing within 30 (thirty) calendar days of discovery (Articles 495–497 of the Civil Code of Georgia). The Seller bears full liability for any fraudulently concealed defects pursuant to Article 497 of the Civil Code of Georgia."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Transfer of Possession, Vacation of Property, and Passage of Risk",
        "clauses": [
          {
            "id": "5.1",
            "text": "The Seller undertakes to vacate the Real Estate of personal belongings (except for the furniture and appliances to be left for the Buyer under Annex No. 2), leave it in a clean condition, and transfer physical possession to the Buyer no later than {{re_possession_transfer_date}} (or within {{re_vacate_deadline_days}} calendar days after full payment), whereupon the Parties shall execute the Real Estate Physical Handover and Acceptance Act (Annex No. 1)."
          },
          {
            "id": "5.2",
            "text": "Upon signing the Handover Act, the Seller shall deliver to the Buyer: main entrance door key sets — {{re_keys_main_count}}, building entrance/elevator chips — {{re_keys_entrance_count}}, parking/barrier remote controls — {{re_keys_parking_count}}, as well as utility subscriber account numbers and appliance warranty cards."
          },
          {
            "id": "5.3",
            "text": "Pursuant to Article 482 of the Civil Code of Georgia, the risk of accidental loss or accidental damage to the Real Estate, as well as maintenance and utility expenses, shall pass to the Buyer upon signing the Handover and Acceptance Act (Annex No. 1) (or upon registration of ownership in the Public Registry if the Buyer is already in possession of the Property)."
          },
          {
            "id": "5.4",
            "text": "Within 10 (ten) business days from handover of the Property, the Seller shall ensure deregistration of all individuals registered at the address of the Real Estate, failing which the Seller shall pay a daily penalty of 50 GEL for each day of delay, and the Buyer shall be entitled, as the new owner, to apply directly to the Public Services Development Agency to deregister third parties."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Rights and Obligations of the Parties",
        "clauses": [
          {
            "id": "6.1",
            "text": "The Seller is obligated to: a) Maintain the Real Estate and the inventory listed in Annex No. 2 in their current condition until physical handover and prevent any damage or dismantling; b) Refrain from alienating, mortgaging, or leasing the Property to any third party after signing this Agreement; c) Appear timely at the Public Registry and provide all documents required for registration; d) Fully settle all utility and Homeowners’ Association arrears accrued prior to handover."
          },
          {
            "id": "6.2",
            "text": "The Buyer is obligated to: a) Pay the Purchase Price in the manner and within the deadlines set forth in Article 2; b) Appear timely at the Public Registry to register ownership title; c) Accept the Real Estate within the deadline specified in Article 5 and sign the Handover and Acceptance Act (Annex No. 1), provided the Property has no material non-conformity with the terms of this Agreement."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Utility Meters and Subscriber Account Transfer",
        "clauses": [
          {
            "id": "7.1",
            "text": "On the date of physical handover of the Real Estate, the Parties shall jointly inspect and record in Annex No. 1 (Handover Act) the subscriber account numbers and actual meter readings for electricity, natural gas, and water supply."
          },
          {
            "id": "7.2",
            "text": "Utility services consumed up to the meter readings recorded in the Handover Act, as well as sanitation and Homeowners’ Association fees up to that date, shall be paid by the Seller, whereas charges incurred after signing the Handover Act shall be borne by the Buyer. The Seller shall, within 3 (three) business days of the Buyer’s request, appear in person or issue a power of attorney/consent for transferring utility subscriber accounts into the Buyer’s name."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Liability and Penalties",
        "clauses": [
          {
            "id": "8.1",
            "text": "Each Party shall be liable for direct damages caused to the other Party by non-performance or improper performance of obligations under this Agreement in accordance with Georgian law."
          },
          {
            "id": "8.2",
            "text": "If the Seller breaches the deadline for vacating and physically handing over the Real Estate set forth in Clause {{ref:5.1}}, the Seller shall pay the Buyer a daily penalty of {{re_vacate_penalty_per_day}} {{re_currency}} for each calendar day of delay and reimburse all utility charges accrued during such period. Payment of the penalty does not release the Seller from the obligation to vacate the Property immediately."
          },
          {
            "id": "8.3",
            "text": "In the event of late payment of the Purchase Price (or any part thereof) or unjustified delay in appearing at the Public Registry, the defaulting Party shall pay the other Party a penalty of {{re_penalty_per_day_percent}} of the overdue obligation for each calendar day of delay, capped at 15% of the total Purchase Price."
          },
          {
            "id": "8.4",
            "text": "If any representation or warranty of the Seller under Article 4 proves untrue, or if a third party asserts a valid proprietary or contractual claim against the Property arising prior to the transfer of ownership to the Buyer, the Seller shall cure such encumbrance/claim at their own expense within 15 (fifteen) calendar days, or failing that, fully refund the Purchase Price paid by the Buyer together with registration/banking costs and damages. Pursuant to Articles 417–423 of the Civil Code of Georgia, payment of penalties or retention/refund of earnest money does not prejudice the non-defaulting Party's right to claim full recovery of damages not covered by the penalty or earnest money."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Termination and Rescission (Withdrawal from the Agreement)",
        "clauses": [
          {
            "id": "9.1",
            "text": "Pursuant to Articles 352, 405, and 491 of the Civil Code of Georgia, the Buyer is entitled to unilaterally withdraw from (rescind) this Agreement if: a) The Seller refuses or evades transferring ownership title in the Public Registry for more than 10 (ten) calendar days past the agreed deadline; b) Registration of title is refused or suspended by the Public Registry due to a seizure, prohibition, unreleased mortgage, or defect in the Seller’s title; c) A material legal or structural defect is discovered that renders the Real Estate unfit for its intended use."
          },
          {
            "id": "9.2",
            "text": "The Seller is entitled to rescind this Agreement upon expiration of an additional cure period of at least 10 (ten) calendar days set in accordance with Article 405 of the Civil Code of Georgia, if the Buyer fails to pay the Purchase Price within the deadline set forth in Article 2 and the Purchase Price has not yet been settled."
          },
          {
            "id": "9.3",
            "text": "Upon rescission of the Agreement, bilateral restitution shall apply (Article 352 of the Civil Code of Georgia): within 5 (five) business days, the Parties shall return to each other everything received under the Agreement and restore the original registration record in the Public Registry, subject to the earnest money and penalty rules under Article 2 and Article 8."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Notices and Communication",
        "clauses": [
          {
            "id": "10.1",
            "text": "Any official notice, claim, or warning under this Agreement shall be made in writing and delivered to the other Party in person (against signed receipt), by registered mail, or sent to the email addresses specified in the Parties’ details."
          },
          {
            "id": "10.2",
            "text": "A notice sent by email shall be deemed delivered on the next business day after sending, and a notice sent by registered mail — on the date of delivery (or refusal of acceptance) at the addressee’s address. The Parties shall promptly, but no later than within 3 (three) business days, notify each other in writing of any change in their legal/actual address, bank details, or contact information, failing which any notice sent to the previous details shall be deemed duly delivered."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Force Majeure and Dispute Resolution",
        "clauses": [
          {
            "id": "11.1",
            "text": "Neither Party shall be liable for partial or total non-performance of obligations if caused by Force Majeure events (natural disasters, hostilities, government regulatory acts, or a nationwide outage of the Public Registry system) that could not have been reasonably foreseen or prevented by the Parties."
          },
          {
            "id": "11.2",
            "text": "This Agreement shall be governed by and construed in accordance with the laws of Georgia."
          },
          {
            "id": "11.3",
            "text": "Any dispute arising out of or in connection with this Agreement shall be resolved through mutual negotiations, and failing agreement, by the common courts of Georgia at the location of the Real Estate (City/District Court of {{re_city}})."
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
            "text": "The Parties confirm that at the time of executing this Agreement they have full legal capacity, are not under the influence of alcohol, narcotic, or psychotropic substances, fully understand the legal consequences of the transaction, and enter into this Agreement of their own free will, without fraud, duress, or mistake."
          },
          {
            "id": "12.2",
            "text": "Any amendment or supplement to this Agreement shall be valid only if made in writing, signed by the Parties, and, where required by law, registered with the Public Registry."
          },
          {
            "id": "12.3",
            "text": "The following form an integral part of this Agreement: {{re_included_annexes_summary}}."
          },
          {
            "id": "12.4",
            "text": "{{contract_language_clause}}"
          },
          {
            "id": "12.5",
            "text": "Technical browser print markings (URL, date, page numbering) appearing in the header or footer of the printed document constitute technical metadata and do not affect the legal validity of the provisions of this Agreement."
          }
        ]
      },
      {
        "id": "signatures",
        "type": "real_estate_signatures"
      }
    ]
  },
  ru: {
    "meta": {
      "title": "Договор купли-продажи недвижимого имущества",
      "language": "ru",
      "jurisdiction": "Грузия (Гражданский кодекс Грузии, статьи 183, 312, 477–520)",
      "annex1_title": "Приложение №1 — Акт фактического приёма-передачи недвижимого имущества",
      "annex2_title": "Приложение №2 — Опись мебели, бытовой техники и инвентаря, передаваемых вместе с недвижимостью",
      "annex3_title": "Приложение №3 — График платежей и дополнительные условия о задатке/авансе или ипотеке"
    },
    "sections": [
      {
        "id": "header",
        "type": "real_estate_header"
      },
      {
        "id": "parties",
        "type": "real_estate_parties"
      },
      {
        "id": "section_1",
        "type": "section",
        "title": "1. Предмет договора и идентификация недвижимого имущества",
        "clauses": [
          {
            "id": "1.1",
            "text": "В соответствии со статьями 477 и 183 Гражданского кодекса Грузии Продавец продает и передает в собственность Покупателю, а Покупатель покупает и принимает в собственность следующий объект недвижимости (далее — «Недвижимое имущество» или «Имущество»): а) Тип и назначение имущества: {{re_property_type}} ({{re_land_category}}); б) Местонахождение / полный адрес: {{re_address}}; в) Кадастровый код недвижимого имущества: {{re_cadastral_code}}; г) Общая площадь: {{re_total_area}} кв.м{{re_detailed_area_clause}}; д) Корпус/здание: {{re_building_no}}, подъезд: {{re_entrance}}, этаж: {{re_floor}}/{{re_total_floors}}, квартира/единица №{{re_unit_no}}, количество комнат: {{re_rooms}} (спален: {{re_bedrooms}}); е) Техническое состояние и ремонт: {{re_condition_status}}, в состоянии, осмотренном Сторонами до подписания, что отражается в Акте приёма-передачи (Приложение №1). В случае любого расхождения между данными выписки из Публичного реестра и описательной частью настоящего Договора приоритет имеют данные выписки из Публичного реестра. Если контрольный обмер установит расхождение фактической площади более чем на ±2%, Стороны вправе потребовать пропорциональной корректировки Цены купли-продажи."
          },
          {
            "id": "1.2",
            "condition": "real_estate.parking_or_storage",
            "text": "Вместе с основным Недвижимым имуществом предметом купли-продажи и его неотъемлемой частью является вспомогательный объект недвижимости, стоимость которого полностью включена в Цену купли-продажи, указанную в пункте {{ref:2.1}}: {{re_parking_storage_desc}}."
          },
          {
            "id": "1.3",
            "text": "Право собственности Продавца на Недвижимое имущество подтверждается: {{re_ownership_basis}} (регистрационный № выписки/заявления {{re_extract_number}}, дата: {{re_extract_date}}). В соответствии со статьей 312 Гражданского кодекса Грузии в отношении данных Публичного реестра действует презумпция достоверности и полноты."
          },
          {
            "id": "1.4",
            "text": "Вместе с Недвижимым имуществом Покупателю в собственность в силу закона (ex lege, в соответствии со статьями 208–211 Гражданского кодекса Грузии и Законом Грузии «О товариществах собственников жилья», без дополнительной оплаты) переходит принадлежащая Продавцу доля сособственности на места общего пользования здания/земельного участка (подъезд, крыша, несущие конструкции, лифт, двор, инженерные коммуникации), а также мебель, бытовая техника и движимый инвентарь согласно Приложению №2 (при наличии), право собственности на которые переходит к Покупателю с момента регистрации права собственности на Недвижимое имущество и фактической передачи вещей (статья 186 Гражданского кодекса Грузии)."
          },
          {
            "id": "1.5",
            "condition": "real_estate.has_co_sellers",
            "text": "Сособственники, выступающие на стороне Продавца ({{re_co_sellers_info}}), отчуждают Недвижимое имущество совместно и несут солидарную ответственность перед Покупателем за исполнение всех обязательств и гарантий по настоящему Договору."
          },
          {
            "id": "1.6",
            "condition": "real_estate.multiple_buyers",
            "text": "Лица, выступающие на стороне Покупателя ({{re_co_buyers_info}}), приобретают Недвижимое имущество в следующих долях: {{re_buyer_share_type}} и несут солидарную ответственность перед Продавцом за полную оплату Цены купли-продажи."
          },
          {
            "id": "1.7",
            "condition": "real_estate.is_under_construction",
            "text": "Стороны подтверждают, что Недвижимое имущество является строящимся/девелоперским объектом (Застройщик/Девелопер: {{re_developer_company}}). Срок завершения строительно-монтажных работ — {{re_construction_completion_date}}, а срок ввода здания в эксплуатацию — {{re_commissioning_deadline}}. Расхождение площади в пределах 2% по итогам контрольного обмера не влечет изменения Цены купли-продажи."
          }
        ]
      },
      {
        "id": "section_2",
        "type": "section",
        "title": "2. Цена купли-продажи и порядок расчетов",
        "clauses": [
          {
            "id": "2.1",
            "text": "По соглашению Сторон полная Цена купли-продажи Недвижимого имущества (включая вспомогательный объект, долю в общем имуществе и инвентарь, предусмотренные статьей 1) составляет {{re_price}} {{re_currency}} (прописью: {{re_price_words}}). Ориентировочная стоимость 1 кв.м, рассчитанная от общей площади ({{re_total_area}} кв.м), составляет {{re_price_per_sqm}} {{re_currency}}."
          },
          {
            "id": "2.2",
            "text": "Налоговый статус суммы, указанной в пункте {{ref:2.1}}: {{re_tax_condition}}.{{re_vat_warranty_clause}} Ответственность за декларирование и уплату подоходного налога или налога на прибыль от реализации имущества согласно Налоговому кодексу Грузии (в случае возникновения такового) полностью несет Продавец. В случае возникновения налогового залога/ипотеки на Имущество вследствие неисполнения Продавцом налоговых обязательств Покупатель вправе удержать соответствующую сумму из подлежащего оплате остатка."
          },
          {
            "id": "2.3",
            "condition": "real_estate.is_foreign_currency",
            "text": "В соответствии с требованиями законодательства Грузии и Органического закона «О Национальном банке Грузии», расчеты на территории Грузии производятся в национальной валюте — лари (GEL) по официальному обменному курсу Национального банка Грузии на день оплаты (исполнения банковского платежного поручения), если законодательством или условиями банковского эскроу/аккредитива не допускается безналичный перевод в иностранной валюте. В случае расхождения между суммой цифрами и прописью приоритет имеет сумма, указанная прописью."
          },
          {
            "id": "2.4",
            "text": "Форма расчетов и банковские реквизиты: {{re_payment_method}}. Банк Продавца: {{bank_name}}; Номер счета (IBAN): {{iban}}; Получатель: {{beneficiary}}. Денежное обязательство считается исполненным с момента полного зачисления соответствующей суммы на банковский счет Продавца или наступления условия банковского эскроу/аккредитива (представления выписки из Публичного реестра без обременений на имя Покупателя). Банковскую комиссию за перевод оплачивает Покупатель."
          },
          {
            "id": "2.5",
            "condition": "real_estate.payment_full",
            "text": "Единовременный (полный) расчет: Покупатель полностью оплачивает Цену купли-продажи — {{re_price}} {{re_currency}} в день подписания настоящего Договора и подачи заявления о регистрации права собственности в Национальное агентство публичного реестра."
          },
          {
            "id": "2.6",
            "condition": "real_estate.payment_advance",
            "text": "Расчет с предварительным платежом ({{re_advance_type}}): а) При подписании Договора Покупатель уплачивает Продавцу {{re_advance_amount}} {{re_currency}} (прописью: {{re_advance_amount_words}}), которые засчитываются в счет Цены купли-продажи; б) Оставшуюся сумму — {{re_remainder_amount}} {{re_currency}} Покупатель оплачивает не позднее {{re_remainder_date}}, непосредственно по получении выписки из Публичного реестра, подтверждающей регистрацию права собственности Покупателя без обременений (либо через банковский эскроу-депозит); в) Согласно статьям 421–423 Гражданского кодекса Грузии, если предварительная сумма внесена в качестве «задатка» и неисполнение обязательства произошло по вине Покупателя, задаток остается у Продавца; если же неисполнение произошло по вине Продавца, Продавец обязан вернуть Покупателю задаток в двойном размере в течение 5 (пяти) рабочих дней. Если сумма внесена в качестве «аванса», при срыве сделки она подлежит возврату Покупателю с начислением неустойки по пункту {{ref:8.3}} на виновную Сторону."
          },
          {
            "id": "2.7",
            "condition": "real_estate.payment_mortgage",
            "text": "Расчет с привлечением банковского ипотечного кредита: а) Собственный взнос из Цены купли-продажи — {{re_mortgage_own_funds}} {{re_currency}} Покупатель оплачивает при подписании настоящего Договора; б) Оставшаяся часть — {{re_mortgage_loan_amount}} {{re_currency}} финансируется за счет ипотечного кредита коммерческого банка ({{re_mortgage_bank_name}}) и перечисляется на счет Продавца не позднее {{re_mortgage_disbursement_days}} рабочих дней после регистрации права собственности Покупателя и ипотеки в пользу банка в Публичном реестре (или подписания трехстороннего договора ипотеки/эскроу)."
          },
          {
            "id": "2.8",
            "condition": "real_estate.payment_installments",
            "text": "Купля-продажа в рассрочку (статьи 505–508 Гражданского кодекса Грузии): При подписании Покупатель оплачивает первоначальный взнос в размере {{re_installment_down_payment}} {{re_currency}}, а оставшуюся сумму погашает согласно Графику платежей (Приложение №3). До полной оплаты Цены купли-продажи действует следующий механизм обеспечения: {{re_installment_security_type}}. Покупатель не вправе без предварительного письменного согласия Продавца отчуждать или обременять Недвижимое имущество до полной оплаты цены."
          }
        ]
      },
      {
        "id": "section_3",
        "type": "section",
        "title": "3. Возникновение права собственности и регистрация в Публичном реестре",
        "clauses": [
          {
            "id": "3.1",
            "text": "В соответствии со статьей 183 Гражданского кодекса Грузии право собственности Покупателя на Недвижимое имущество возникает с момента регистрации права в Национальном агентстве публичного реестра на основании настоящего письменного Договора. После подачи заявления о регистрации в Публичный реестр ни одна из Сторон не вправе в одностороннем порядке отозвать заявление либо потребовать прекращения/приостановления регистрационного производства без письменного согласия другой Стороны."
          },
          {
            "id": "3.2",
            "text": "Стороны обязаны не позднее {{re_registration_days}} календарных дней с даты подписания настоящего Договора лично или через законного/нотариально уполномоченного представителя явиться в регистрирующий орган ({{re_registration_place}}), заверить подписи у уполномоченного лица и подать заявление о регистрации права собственности Покупателя. В день регистрации Продавец обязан представить обновленную выписку из Публичного реестра, подтверждающую, что после подписания настоящего Договора в отношении Имущества не возникло новых арестов, ипотек или иных ограничений."
          },
          {
            "id": "3.3",
            "text": "Срок/тариф регистрационного производства в Публичном реестре определяется как: {{re_registration_service_tier}}, а государственную пошлину за регистрацию и плату за заверение подписей оплачивает: {{re_registration_fee_payer}}."
          },
          {
            "id": "3.4",
            "text": "В случае приостановления Национальным агентством публичного реестра регистрационного производства по причине технического или документального недостатка Стороны обязаны добросовестно сотрудничать и до истечения срока приостановления (не позднее 5 рабочих дней) представить все необходимые дополнительные документы или согласия."
          },
          {
            "id": "3.5",
            "condition": "real_estate.preliminary_registration",
            "text": "Предварительная регистрация: По соглашению Сторон для обеспечения приоритетного права собственности или требования Покупателя в Публичном реестре может быть осуществлена предварительная регистрация права Покупателя в порядке, установленном законодательством Грузии, после чего Продавцу запрещается отчуждать или обременять Имущество без письменного согласия Покупателя."
          }
        ]
      },
      {
        "id": "section_4",
        "type": "section",
        "title": "4. Заявления и гарантии Продавца, отсутствие вещных и правовых недостатков",
        "clauses": [
          {
            "id": "4.1",
            "text": "В соответствии со статьями 487 и 489 Гражданского кодекса Грузии Продавец обязан передать Покупателю Недвижимое имущество, свободное от вещных и правовых недостатков. Продавец заявляет и безоговорочно гарантирует, что на момент заключения Договора и регистрации: а) он является единственным законным собственником Имущества (или сособственником согласно п. {{ref:1.5}}) и обладает всеми полномочиями на его отчуждение; б) {{re_spousal_consent_status}}; в) правовое состояние Имущества: {{re_encumbrances_note}}; г) в отношении Имущества не ведется судебных, арбитражных, исполнительных или административных споров и не имеется штрафов, предписаний о сносе/приведении в первоначальное состояние либо протоколов об административном правонарушении органа надзора из-за самовольного строительства или реконструкции."
          },
          {
            "id": "4.2",
            "condition": "real_estate.has_existing_mortgage",
            "text": "Специальное условие о снятии существующей ипотеки: Стороны подтверждают, что на момент заключения Договора Недвижимое имущество обременено ипотекой в пользу кредитора — {{re_existing_mortgage_bank}}, где полная сумма задолженности к погашению составляет {{re_existing_mortgage_payoff_amount}} {{re_currency}}. Продавец обязан за счет первой части уплаченной Покупателем Цены купли-продажи (или путем прямого банковского рефинансирования/погашения) полностью погасить указанный кредит и обеспечить регистрацию прекращения (снятия) существующей ипотеки в Публичном реестре не позднее {{re_existing_mortgage_release_days}} рабочих дней."
          },
          {
            "id": "4.3",
            "text": "Продавец гарантирует, что до фактической передачи Недвижимого имущества (подписания Акта приёма-передачи) будут полностью погашены все числящиеся за Имуществом коммунальные платежи (электроэнергия, природный газ, водоснабжение, вывоз мусора), взносы товарищества собственников жилья, плата за лифт/охрану/обслуживание и налог на имущество по состоянию на {{re_arrears_guarantee_date}}."
          },
          {
            "id": "4.4",
            "condition": "real_estate.occupied_by_tenants",
            "text": "Вопрос владения третьих лиц (аренды/найма): На момент заключения Договора Имуществом пользуются третьи лица (арендаторы/наниматели), в отношении которых действует следующее условие: {{re_tenant_vacate_terms}}."
          },
          {
            "id": "4.5",
            "text": "Продавец подтверждает, что ему не известно о каких-либо скрытых конструктивных, инженерных, гидроизоляционных недостатках, а также дефектах электропроводки, отопления или водоснабжения Недвижимого имущества, которые были незаметны при осмотре и о которых он заранее не сообщил Покупателю. При выявлении скрытых недостатков Покупатель обязан письменно уведомить Продавца в течение 30 (тридцати) календарных дней с момента обнаружения (статьи 495–497 ГК Грузии). За умышленно скрытые недостатки Продавец несет полную ответственность согласно статье 497 Гражданского кодекса Грузии."
          }
        ]
      },
      {
        "id": "section_5",
        "type": "section",
        "title": "5. Передача владения, освобождение имущества и переход рисков",
        "clauses": [
          {
            "id": "5.1",
            "text": "Продавец обязан освободить Недвижимое имущество от личных вещей (за исключением мебели и техники, оставляемых Покупателю согласно Приложению №2), привести его в чистое состояние и передать в фактическое владение Покупателю не позднее {{re_possession_transfer_date}} (или в течение {{re_vacate_deadline_days}} календарных дней после полного расчета), о чем Стороны составляют и подписывают Акт фактического приёма-передачи недвижимого имущества (Приложение №1)."
          },
          {
            "id": "5.2",
            "text": "При подписании Акта приёма-передачи Продавец передает Покупателю: комплекты ключей от входной двери — {{re_keys_main_count}}, чипы от подъезда/лифта — {{re_keys_entrance_count}}, пульты от паркинга/шлагбаума — {{re_keys_parking_count}}, а также абонентские номера коммунальных служб и гарантийные талоны."
          },
          {
            "id": "5.3",
            "text": "В соответствии со статьей 482 Гражданского кодекса Грузии риск случайной гибели или случайного повреждения Недвижимого имущества, а также расходы на содержание имущества и коммунальные услуги переходят на Покупателя с момента подписания Акта приёма-передачи (Приложение №1) (или с момента регистрации права собственности в Публичном реестре, если Покупатель уже владеет Имуществом)."
          },
          {
            "id": "5.4",
            "text": "Продавец обязан в течение 10 (десяти) рабочих дней с момента передачи Имущества обеспечить снятие с регистрации всех физических лиц, зарегистрированных (прописанных) по данному адресу, под угрозой уплаты неустойки в размере 50 лари за каждый день просрочки; при этом Покупатель вправе как новый собственник самостоятельно обратиться в Агентство развития государственных сервисов за снятием третьих лиц с регистрации."
          }
        ]
      },
      {
        "id": "section_6",
        "type": "section",
        "title": "6. Права и обязанности Сторон",
        "clauses": [
          {
            "id": "6.1",
            "text": "Продавец обязан: а) сохранять Недвижимое имущество и инвентарь, предусмотренный Приложением №2, в существующем состоянии до фактической передачи и не допускать его повреждения или демонтажа; б) не отчуждать, не обременять ипотекой и не передавать Имущество в пользование третьим лицам после подписания настоящего Договора; в) своевременно явиться в Публичный реестр и представить все необходимые для регистрации документы; г) полностью погасить коммунальную задолженность и долги перед товариществом, возникшие до передачи."
          },
          {
            "id": "6.2",
            "text": "Покупатель обязан: а) уплатить Цену купли-продажи в порядке и в сроки, установленные статьей 2; б) своевременно явиться в Публичный реестр для регистрации права собственности; в) принять Недвижимое имущество в срок, указанный в статье 5, и подписать Акт приёма-передачи (Приложение №1), если Имущество не имеет существенных несоответствий условиям настоящего Договора."
          }
        ]
      },
      {
        "id": "section_7",
        "type": "section",
        "title": "7. Коммунальные счетчики и переоформление абонентов",
        "clauses": [
          {
            "id": "7.1",
            "text": "В день фактической передачи Недвижимого имущества Стороны совместно проверяют и фиксируют в Приложении №1 (Акте приёма-передачи) абонентские номера и фактические показания счетчиков электроэнергии, природного газа и водоснабжения."
          },
          {
            "id": "7.2",
            "text": "Стоимость коммунальных услуг, потребленных до показаний, зафиксированных в Акте приёма-передачи, а также плату за вывоз мусора/товарищество до этой даты оплачивает Продавец, а расходы, возникшие после подписания Акта, — Покупатель. Продавец обязан в течение 3 (трех) рабочих дней по требованию Покупателя лично явиться либо выдать доверенность/согласие для переоформления абонентских счетов на имя Покупателя."
          }
        ]
      },
      {
        "id": "section_8",
        "type": "section",
        "title": "8. Ответственность Сторон и неустойка",
        "clauses": [
          {
            "id": "8.1",
            "text": "Стороны несут ответственность за прямой ущерб, причиненный другой Стороне неисполнением или ненадлежащим исполнением обязательств по настоящему Договору, в соответствии с законодательством Грузии."
          },
          {
            "id": "8.2",
            "text": "Если Продавец нарушит установленный пунктом {{ref:5.1}} срок освобождения и фактической передачи Недвижимого имущества, он обязан уплатить Покупателю неустойку (пеню) за каждый календарный день просрочки в размере {{re_vacate_penalty_per_day}} {{re_currency}}, а также возместить начисленные за этот период коммунальные расходы. Уплата неустойки не освобождает Продавца от обязанности незамедлительно освободить Имущество."
          },
          {
            "id": "8.3",
            "text": "В случае просрочки оплаты Цены купли-продажи (или ее части) либо необоснованного уклонения от явки в Публичный реестр просрочившая Сторона уплачивает другой Стороне неустойку в размере {{re_penalty_per_day_percent}} от суммы просроченного обязательства за каждый календарный день просрочки, но суммарно не более 15% от Цены купли-продажи."
          },
          {
            "id": "8.4",
            "text": "Если какая-либо гарантия Продавца, предусмотренная статьей 4, окажется недостоверной или третье лицо предъявит законное вещное/обязательственное требование к Имуществу, возникшее до перехода права собственности к Покупателю, Продавец обязан за свой счет устранить данное обременение/спор в течение 15 (пятнадцати) календарных дней, а при невозможности — полностью возместить Покупателю уплаченную Цену купли-продажи, регистрационные/банковские расходы и причиненные убытки. В соответствии со статьями 417–423 ГК Грузии, уплата неустойки либо удержание/возврат задатка не лишает потерпевшую Сторону права требовать полного возмещения убытков, не покрытых неустойкой или задатком."
          }
        ]
      },
      {
        "id": "section_9",
        "type": "section",
        "title": "9. Прекращение и расторжение Договора (отказ от Договора)",
        "clauses": [
          {
            "id": "9.1",
            "text": "В соответствии со статьями 352, 405 и 491 Гражданского кодекса Грузии Покупатель вправе в одностороннем порядке отказаться от Договора (расторгнуть Договор), если: а) Продавец отказывается или уклоняется от переоформления права собственности в Публичном реестре более чем на 10 (десять) календарных дней сверх установленного срока; б) отказ или приостановление регистрации права Публичным реестром вызваны наложенным на Имущество арестом, запретом, неснятой ипотекой или пороком права Продавца; в) выявлен существенный правовой или конструктивный недостаток Недвижимого имущества, делающий его непригодным для использования по назначению."
          },
          {
            "id": "9.2",
            "text": "Продавец вправе расторгнуть Договор после безуспешного истечения дополнительного срока (не менее 10 календарных дней), назначенного в соответствии со статьей 405 Гражданского кодекса Грузии, если Покупатель не оплачивает Цену купли-продажи в установленный статьей 2 срок и Цена купли-продажи еще не оплачена полностью."
          },
          {
            "id": "9.3",
            "text": "При расторжении Договора осуществляется двусторонняя реституция (статья 352 ГК Грузии): Стороны обязаны в течение 5 (пяти) рабочих дней вернуть друг другу все полученное по Договору и обеспечить восстановление записи в Публичном реестре в первоначальное состояние с соблюдением правил о задатке и неустойке, предусмотренных статьей 2 и статьей 8."
          }
        ]
      },
      {
        "id": "section_10",
        "type": "section",
        "title": "10. Уведомления и связь",
        "clauses": [
          {
            "id": "10.1",
            "text": "Любое официальное уведомление, претензия или предупреждение в рамках настоящего Договора должны быть составлены в письменной форме и вручены другой Стороне лично (под расписку), заказным почтовым отправлением или направлены на адрес электронной почты, указанный в реквизитах Сторон."
          },
          {
            "id": "10.2",
            "text": "Уведомление, направленное по электронной почте, считается доставленным на следующий рабочий день после отправки, а почтовое отправление — в день доставки (или отказа от получения) по адресу адресата. Стороны обязаны незамедлительно, но не позднее 3 (трех) рабочих дней письменно уведомить друг друга об изменении юридического/фактического адреса, банковских реквизитов или контактных данных, в противном случае сообщение по прежним реквизитам считается надлежаще доставленным."
          }
        ]
      },
      {
        "id": "section_11",
        "type": "section",
        "title": "11. Обстоятельства непреодолимой силы (Форс-мажор) и разрешение споров",
        "clauses": [
          {
            "id": "11.1",
            "text": "Стороны освобождаются от ответственности за частичное или полное неисполнение обязательств, если оно вызвано обстоятельствами непреодолимой силы (форс-мажором: стихийное бедствие, военные действия, нормативный акт государственного органа или глобальный сбой регистрационной системы), которые Стороны не могли разумно предвидеть и предотвратить."
          },
          {
            "id": "11.2",
            "text": "Настоящий Договор регулируется и толкуется в соответствии с действующим законодательством Грузии."
          },
          {
            "id": "11.3",
            "text": "Любой спор, вытекающий из настоящего Договора, разрешается путем переговоров, а при недостижении согласия — общим судом Грузии по месту нахождения Недвижимого имущества (городской/районный суд г. {{re_city}})."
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
            "text": "Стороны подтверждают, что на момент заключения Договора они полностью дееспособны, не находятся под воздействием алкогольных, наркотических или психотропных веществ, полностью осознают правовые последствия сделки и заключают Договор по добровольному волеизъявлению, без обмана, принуждения или заблуждения."
          },
          {
            "id": "12.2",
            "text": "Любые изменения или дополнения к Договору действительны только в том случае, если они совершены в письменной форме, подписаны Сторонами и, в предусмотренных законом случаях, зарегистрированы в Публичном реестре."
          },
          {
            "id": "12.3",
            "text": "Неотъемлемой частью Договора являются: {{re_included_annexes_summary}}."
          },
          {
            "id": "12.4",
            "text": "{{contract_language_clause}}"
          },
          {
            "id": "12.5",
            "text": "Технические служебные надписи браузера (URL, дата, номера страниц), отображаемые в верхнем или нижнем колонтитуле при печати документа, являются техническими метаданными и не влияют на юридическую силу положений настоящего Договора."
          }
        ]
      },
      {
        "id": "signatures",
        "type": "real_estate_signatures"
      }
    ]
  }
};

export const DOCUMENT_TEMPLATES = {
  residential_lease: TEMPLATES,
  commercial_lease: COMMERCIAL_TEMPLATES,
  vehicle_sale: VEHICLE_TEMPLATES,
  employment_contract: EMPLOYMENT_TEMPLATES,
  real_estate_sale: REAL_ESTATE_TEMPLATES
};

export function getActiveTemplate(docType = 'residential_lease', lang = 'ka') {
  const bundle = DOCUMENT_TEMPLATES[docType] || DOCUMENT_TEMPLATES['residential_lease'];
  return bundle[lang] || bundle['ka'];
}

