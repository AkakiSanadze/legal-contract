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
            "text": "ფართის საერთო ფართობი შეადგენს {{area}} კვ.მ-ს. იგი მდებარეობს მე-{{floor}} სართულზე. {{commercial_additional_area_clause}}"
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
            "text": "მეიჯარე ადასტურებს, რომ: ა) არის ფართის მესაკუთრე ან მისი იჯარით გადაცემის კანონიერად უფლებამოსილი პირი; ბ) ხელშეკრულების დადების მომენტისთვის არ არსებობს ისეთი სამართლებრივი დაბრკოლება, იპოთეკა, ყადაღა, სერვიტუტი ან მესამე პირის უფლება, რომელიც მოიჯარეს შეუძლებელს გაუხდიდა ფართით შეთანხმებული მიზნით სარგებლობას, გარდა ამ ხელშეკრულებაში პირდაპირ მითითებულისა; გ) ფართის საკადასტრო/ფუნქციური დანიშნულება იძლევა 2.1 პუნქტში მითითებული საქმიანობის განხორციელების შესაძლებლობას, ხოლო კონკრეტული საქმიანობის ლიცენზია/ნებართვა მოიჯარის ვალდებულებაა."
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
            "text": "ფართი გამოიყენება მხოლოდ კომერციული/სამეწარმეო საქმიანობისთვის, კერძოდ: {{commercial.business_purpose}}. სხვა მიზნით, მათ შორის საცხოვრებლად ან 2.1 პუნქტში არმითითებული საქმიანობისთვის გამოყენება დაუშვებელია მეიჯარის წინასწარი წერილობითი თანხმობის გარეშე."
          },
          {
            "id": "2.2",
            "text": "მოიჯარე საკუთარი ხარჯით და პასუხისმგებლობით იღებს ყველა ლიცენზიას, ნებართვას, სანიტარულ, ხანძარსაწინააღმდეგო, გარემოსდაცვით და მუნიციპალურ თანხმობას, რომელიც საჭიროა 2.1 პუნქტში მითითებული საქმიანობისთვის. მეიჯარე არ აგებს პასუხს მოიჯარის საქმიანობის ლიცენზირებაზე, თუ კანონით პირდაპირ სხვა რამე არ არის დადგენილი."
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
            "text": "3.1 პუნქტში მითითებული თანხა {{commercial.tax_condition}}. მეიჯარე თავად აგებს პასუხს ქირიდან მიღებული შემოსავლის დაბეგვრაზე. უძრავი ქონების გადასახადი ეკისრება მეიჯარეს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდებიან."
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
            "text": "ხელშეკრულების ხელმოწერისას/ფართის მიღებისას მოიჯარე იხდის: ა) პირველი თვის საიჯარო ქირას — {{first_month_rent}} {{currency}}; ბ) საგარანტიო დეპოზიტს 4.1 პუნქტის მიხედვით{{commercial_last_month_clause}}."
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
            "text": "მოიჯარე ვალდებულია: ა) გამოიყენოს ფართი მხოლოდ 2.1 პუნქტის მიზნით; ბ) დაიცვას სანიტარული, უსაფრთხოების, ხანძარსაწინააღმდეგო ნორმები და შენობის შინაგანაწესი; გ) გაუფრთხილდეს ფართსა და ინვენტარს, არ დაუშვას მათი გაუარესება ბუნებრივი ცვეთის გარდა; დ) დროულად გადაიხადოს ქირა, დეპოზიტი, კომუნალური და სხვა ამ ხელშეკრულებით დაკისრებული გადასახდელები; ე) დაუყოვნებლივ შეატყობინოს მეიჯარეს ავარიის, არსებითი გაუმართაობის ან მესამე პირის მიერ უფლების წაყენების შესახებ; ვ) არ დააზიანოს მეზობელი ფართები; სრულად აგებს პასუხს საკუთარი ბრალით გამოწვეულ ზიანზე, მათ შორის გაჟონვაზე, ხანძარზე და მესამე პირთა მოთხოვნებზე; ზ) ხელშეკრულების ვადის გასვლის ან შეწყვეტისას დააბრუნოს ფართი სუფთა, გამოსაყენებლად ვარგის მდგომარეობაში, გასაღებების სრული რაოდენობით, ბუნებრივი ცვეთის გათვალისწინებით, თუ 7.4 პუნქტით სხვა რამე არ არის გათვალისწინებული; თ) არ შეცვალოს საკეტი და არ დაამზადოს გასაღების დამატებითი ასლი მეიჯარის წინასწარი წერილობითი თანხმობის გარეშე; ნებადართული გამოცვლისას ახალი გასაღების ასლი გადაეცემა მეიჯარესაც."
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
        "title": "7. რემონტი, მოგება-გადაკეთება და გაუმჯობესება",
        "clauses": [
          {
            "id": "7.1",
            "text": "ფართის მიმდინარე შეკეთებასა და მოვლა-პატრონობას უზრუნველყოფს მოიჯარე საკუთარი ხარჯით. კაპიტალური რემონტი (შენობის კონსტრუქცია ან ძირითადი კომუნიკაციები, მოიჯარის ბრალის გარეშე) მეიჯარის ვალდებულებაა."
          },
          {
            "id": "7.2",
            "text": "მოიჯარეს უფლება აქვს განახორციელოს სარემონტო, გადაკეთების ან მოგების სამუშაოები მხოლოდ მეიჯარის წინასწარი წერილობითი თანხმობით. თანხმობა არ ათავისუფლებს მოიჯარეს ნებართვების, პროექტისა და უსაფრთხოების ნორმების დაცვისაგან."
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
            "text": "მოიჯარე ვალდებულია იჯარის მთელი ვადის განმავლობაში ჰქონდეს მოქმედი სამოქალაქო პასუხისმგებლობის დაზღვევა არანაკლებ {{commercial.liability_insurance_amount}} {{currency}} ლიმიტით და, თუ საქმიანობა ამას მოითხოვს, ქონების/საქონლის დაზღვევა. მეიჯარის მოთხოვნისას მოიჯარე წარადგენს პოლისის ასლს {{commercial.insurance_proof_days}} სამუშაო დღეში."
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
            "text": "მეიჯარე უფლებამოსილია ხელშეკრულება დაუყოვნებლივ, წერილობითი შეტყობინებით შეწყვიტოს, თუ მოიჯარე: ა) ქირას ან სხვა არსებით გადასახდელს არ იხდის {{commercial.nonpayment_days}} კალენდარულ დღეზე მეტი ვადით; ბ) ფართს იყენებს არამიზნობრივად ან 2.1 პუნქტის დარღვევით; გ) არღვევს 2.5 პუნქტს (ქვეიჯარა/დათმობა); დ) ფართში ახორციელებს უკანონო საქმიანობას; ე) არსებითად აზიანებს ფართს ან უარს ამბობს ზიანის აღმოფხვრაზე."
          },
          {
            "id": "11.2",
            "text": "მეიჯარე უფლებამოსილია ხელშეკრულება შეწყვიტოს წერილობითი გაფრთხილებისა და გამოსასწორებლად მიცემული {{commercial.cure_days}} კალენდარული დღის უშედეგოდ გასვლის შემდეგ, თუ მოიჯარე: ა) არღვევს შინაგანაწესს, სანიტარულ ან ხანძარსაწინააღმდეგო ნორმებს; ბ) არ წარადგენს 8.2 პუნქტით გათვალისწინებულ დაზღვევას; გ) სხვაგვარად არსებითად არღვევს ხელშეკრულებას."
          },
          {
            "id": "11.3",
            "text": "მოიჯარე უფლებამოსილია ხელშეკრულება წერილობითი შეტყობინებით შეწყვიტოს, თუ: ა) ფართი შეთანხმებული მიზნით სარგებლობისთვის უვარგისი გახდა მეიჯარის ბრალით ან ისეთი მიზეზით, რომელიც მოიჯარეს არ ეკისრება; ბ) მეიჯარე არსებითად ზღუდავს ფართით სარგებლობას; გ) მეიჯარე, წერილობითი შეტყობინების შემდეგ, გონივრულ ვადაში არ აღმოფხვრის ისეთ ავარიას ან ნაკლს, რომელიც შეუძლებელს ხდის ნორმალურ კომერციულ სარგებლობას."
          },
          {
            "id": "11.4",
            "text": "11.1 და 11.2 პუნქტებით შეწყვეტისას მოიჯარე ვალდებულია ფართი გაათავისუფლოს შეტყობინებიდან {{commercial.vacate_days}} კალენდარული დღის ვადაში, გადაიხადოს ფაქტობრივი სარგებლობის ქირა და კომუნალური გადასახადები და დააბრუნოს გასაღებები."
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
            "text": "ხელშეკრულება ექვემდებარება რეგისტრაციას საჯარო რეესტრის ეროვნულ სააგენტოში (თუ ვადა აღემატება 1 წელს). სარეგისტრაციო ხარჯს ფარავს {{clause_12_6_cost_bearer}}. რეგისტრაციის გარეშეც ხელშეკრულება ძალაშია მხარეებს შორის."
          },
          {
            "id": "15.7",
            "text": "ხელშეკრულების განუყოფელი ნაწილია: დანართი №1 (მიღება-ჩაბარების აქტი), დანართი №2 (ინვენტარის ნუსხა){{commercial_included_annex_3_mention}}."
          },
          {
            "id": "15.8",
            "text": "ხელშეკრულება შედგენილია ქართულ ენაზე, თანაბარი იურიდიული ძალის მქონე 2 (ორ) ასლად, თითო ასლი — თითოეული მხარისათვის."
          }
        ]
      },
      {
        "id": "signatures",
        "type": "commercial_signatures"
      }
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
            "text": "2.1 პუნქტში მითითებული თანხა {{tax_condition}}. თითოეული მხარე თავად აგებს პასუხს საკუთარ საგადასახადო ვალდებულებაზე საქართველოს საგადასახადო კოდექსის შესაბამისად."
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
            "text": "მყიდველი 2.1 პუნქტის თანხას სრულად იხდის ხელშეკრულების ხელმოწერისას / ავტომობილის მიღება-ჩაბარებამდე."
          },
          {
            "id": "2.6",
            "condition": "vehicle.payment_advance",
            "text": "მყიდველი ხელმოწერისას იხდის ავანსს {{advance_amount}} {{currency}} ოდენობით. ნაშთი {{remainder_amount}} {{currency}} იხდება არაუგვიანეს {{remainder_date}}-ისა, ავტომობილის ფაქტობრივ გადაცემამდე ან მხარეთა შეთანხმებით — მომსახურების სააგენტოში რეგისტრაციისას. ავანსი ითვლება ფასის ნაწილად. თუ ნასყიდობა არ შედგა მყიდველის ბრალით, გამყიდველს უფლება აქვს ავანსი დაიტოვოს პირგასამტეხლოს სახით 8.3 პუნქტის ჭერის ფარგლებში. თუ ნასყიდობა არ შედგა გამყიდველის ბრალით, გამყიდველი ავანსს აბრუნებს სრულად 3 (სამი) სამუშაო დღეში და დამატებით იხდის იმავე ოდენობის პირგასამტეხლოს, თუ მხარეები წერილობით სხვა რამეზე არ შეთანხმდნენ."
          },
          {
            "id": "2.7",
            "condition": "vehicle.payment_installment",
            "text": "ფასი იხდება დანართი №3-ის გრაფიკით. სრული გადახდამდე საკუთრების უფლება რჩება გამყიდველს (საკუთრების უფლების დათქმა), თუნდაც ავტომობილი მყიდველს სარგებლობაში გადაეცეს. მყიდველს არა აქვს უფლება ავტომობილი გასცეს, დაგირავოს ან სხვაგვარად დატვირთოს სრული გადახდამდე. ერთი შენატანის {{installment_grace_days}} კალენდარულ დღეზე მეტი ვადით გადაუხდელობისას გამყიდველს უფლება აქვს ხელშეკრულება შეწყვიტოს, მოითხოვოს ავტომობილის დაბრუნება და დაკავებული შენატანებიდან დაიფაროს ცვეთა, ზიანი და პირგასამტეხლო, ხოლო ნაშთი დაუბრუნოს მყიდველს წერილობითი გაანგარიშებით."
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
            "text": "მყიდველმა ავტომობილი ხელშეკრულების დადებამდე დაათვალიერა, გაეცნო რეგისტრაციის მოწმობას, საიდენტიფიკაციო ნომერს, გარბენს და კომპლექტაციას. საცდელი გზა: {{test_drive_desc}}. დამოუკიდებელი ტექნიკური შემოწმება: {{inspection_desc}}."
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
            "text": "ავტომობილი იყიდება არსებული მდგომარეობით („როგორც არის“). გამყიდველი არ იძლევა დამატებით გარანტიას რესურსზე, მომავალ შეკეთებაზე ან კომერციულ ვარგისიანობაზე. ეს პუნქტი არ ათავისუფლებს გამყიდველს პასუხისმგებლობისაგან განზრახ დამალულ ნაკლზე, გარბენის გაყალბებაზე, სამართლებრივ ტვირთზე და 4.1 პუნქტის გარანტიების დარღვევაზე."
          },
          {
            "id": "3.6",
            "condition": "vehicle.warranty_limited",
            "text": "გამყიდველი {{warranty_days}} კალენდარული დღის ან {{warranty_km}} კმ-ის განმავლობაში (რომელიც უფრო ადრე დადგება) პასუხს აგებს ძრავის, გადაცემათა კოლოფისა და {{warranty_units}} ფარულ არსებით ნაკლზე, რომელიც არსებობდა გადაცემისას და რომელიც მყიდველმა გონივრული დათვალიერებით ვერ აღმოაჩინა. გარანტია არ ვრცელდება ხარჯვად ნაწილებზე, არასწორ ექსპლუატაციაზე, ავარიაზე გადაცემის შემდეგ და მყიდველის ჩარევაზე."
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
            "text": "თუ 4.1 პუნქტი არასწორი აღმოჩნდება, მყიდველს უფლება აქვს მოსთხოვოს ხელშეკრულების მოშლა და გადახდილი თანხის სრული დაბრუნება, ან ფასის შემცირება, ან ტვირთის/ნაკლის აღმოფხვრა გამყიდველის ხარჯით, აგრეთვე მიყენებული ზიანის ანაზღაურება."
          },
          {
            "id": "4.3",
            "text": "გამყიდველი ვალდებულია სრული ანგარიშსწორებამდე და რეგისტრაციამდე არ დატვირთოს ავტომობილი ახალი უფლებით, არ გასცეს იგი სხვაზე და არ შეცვალოს სარეგისტრაციო მონაცემები მყიდველის საზიანოდ."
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
            "text": "თუ გამყიდველი რეგისტრაციაზე პირადად ვერ გამოცხადდება, იგი გასცემს წერილობით მინდობილობას (დანართი №3) მხოლოდ რეგისტრაციის მოქმედებისთვის. მინდობილობა არ ანიჭებს მყიდველს ავტომობილის ხელახალი გასხვისების უფლებას, სანამ საკუთრება 5.3 პუნქტით არ გადავა."
          },
          {
            "id": "6.5",
            "text": "რეგისტრაციის შეუძლებლობა გამყიდველის სფეროს გარემოებით (ყადაღა, გირავნობა, მონაცემთა შეუსაბამობა, ძებნა) ითვლება 4.1 პუნქტის დარღვევად და მყიდველს 4.2 პუნქტის უფლებებს ანიჭებს."
          },
          {
            "id": "6.6",
            "text": "მყიდველის მიერ 6.1 პუნქტის ვადის დარღვევა, თუ გამყიდველმა თავისი ვალდებულება შეასრულა, არ აბრუნებს საკუთრებას გამყიდველზე და არ აჩერებს ფასის გადახდის ვალდებულებას, მაგრამ მყიდველი იხდის პირგასამტეხლოს 8.3 პუნქტით."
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
            "text": "გამყიდველი ვალდებულია: ა) გადასცეს ავტომობილი 1.1 პუნქტით იდენტიფიცირებული, 3.3–3.7 და 4.1 პუნქტების შესაბამისად; ბ) გადასცეს რეგისტრაციის მოწმობის დედანი, ყველა გასაღები/პულტი და დანართი №2-ის კომპლექტაცია; გ) თანამშრომლობდეს რეგისტრაციაზე და აღმოფხვრას საკუთარი სფეროს დაბრკოლება; დ) გადაცემამდე წარმოშობილი ჯარიმები და დავალიანება თავად დაფაროს ან მყიდველს აუნაზღაუროს; ე) არ გამოიყენოს ავტომობილის დუბლიკატი გასაღები, სიგნალიზაცია ან თვალთვალი გადაცემის შემდეგ 5.5 პუნქტის საწინააღმდეგოდ."
          },
          {
            "id": "7.2",
            "text": "მყიდველი ვალდებულია: ა) გადაიხადოს ფასი მე-2 მუხლის შესაბამისად; ბ) მიიღოს ავტომობილი შეთანხმებულ დროსა და ადგილზე; გ) დაარეგისტრიროს ავტომობილი 6.1 პუნქტის ვადაში; დ) გადაცემის შემდეგ წარმოშობილი ჯარიმები, დაზღვევა, ინსპექტირება და ექსპლუატაციის ხარჯი თავად დაფაროს; ე) განვადებისას ავტომობილი გაუფრთხილდეს, არ გაასხვისოს და გამყიდველს მოთხოვნისას მისცეს დათვალიერების შესაძლებლობა გონივრულ დროს."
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
            "text": "თუ გადაცემის შემდეგ აღმოჩნდება, რომ გარბენი გაყალბებულია ან საიდენტიფიკაციო ნომერი/ძრავის ნომერი არ ემთხვევა დოკუმენტებს, ეს არსებით დარღვევად ითვლება და მყიდველს 4.2 პუნქტის უფლებები აქვს დამატებითი მტკიცების ტვირთის გარეშე, გარდა გამყიდველის მიერ საწინააღმდეგოს დამტკიცებისა."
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
            "text": "მყიდველს უფლება აქვს ხელშეკრულება წერილობით მოშალოს, თუ: ა) გამყიდველი არ გადასცემს ავტომობილს 5 (ხუთ) კალენდარულ დღეზე მეტი ვადით; ბ) რეგისტრაცია შეუძლებელია 4.1 პუნქტის დარღვევის გამო; გ) გამოვლინდა განზრახ დამალული არსებითი ნაკლი, გარბენის გაყალბება ან სამართლებრივი ტვირთი; დ) ავტომობილი არსებითად განსხვავდება 1.1 პუნქტის იდენტიფიკაციისგან."
          },
          {
            "id": "9.2",
            "text": "გამყიდველს უფლება აქვს ხელშეკრულება წერილობით მოშალოს, თუ: ა) მყიდველი არ იხდის ფასს ან ნაშთს 5 (ხუთ) კალენდარულ დღეზე მეტი ვადით; ბ) მყიდველი უარს ამბობს მიღებაზე საპატიო მიზეზის გარეშე; გ) ირღვევა 2.7 პუნქტი (განვადება)."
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
            "text": "დავა წყდება მოლაპარაკებით. შეთანხმების მიუღწევლობისას დავას განიხილავს საქართველოს საერთო სასამართლო {{city}}-ის მიხედვით."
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
            "text": "ხელშეკრულება შედგენილია ქართულ ენაზე, თანაბარი იურიდიული ძალის მქონე 2 (ორ) ასლად, თითო ასლი — თითოეული მხარისათვის."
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
    "sections": []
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
    "sections": []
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
            "text": "დასაქმებულს ეძლევა ანაზღაურებადი შვებულება წელიწადში არანაკლებ {{paid_vacation_days}} (ოცდაოთხი) სამუშაო დღის ოდენობით. შვებულების მოთხოვნის უფლება დასაქმებულს წარმოეშობა მუშაობის დაწყებიდან 11 (თერთმეტი) თვის შემდეგ, მხარეთა შეთანხმებით კი — ამ ვადამდეც."
          },
          {
            "id": "5.2",
            "text": "დასაქმებულს უფლება აქვს ისარგებლოს ანაზღაურების გარეშე შვებულებით წელიწადში არანაკლებ {{unpaid_vacation_days}} (თხუთმეტი) კალენდარული დღის ოდენობით."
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
            "text": "ნებისმიერი ინტელექტუალური საკუთრების ობიექტი (საავტორო უფლებები, პროგრამული კოდი, დიზაინი, ტექსტები, სავაჭრო ნიშნები, გამოგონებები, მონაცემთა ბაზები), რომელიც შექმნილია დასაქმებულის მიერ სამსახურებრივი მოვალეობის შესრულებისას (სამსახურებრივი ნაწარმოები), შექმნის მომენტიდან სრულად და ექსკლუზიურად გადადის დამსაქმებლის საკუთრებაში დამატებითი საზღაურის გარეშე."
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
            "text": "ხელშეკრულების შეწყვეტის საფუძვლები განისაზღვრება საქართველოს ორგანული კანონის „საქართველოს შრომის კოდექსის“ 37-ე მუხლის შესაბამისად."
          },
          {
            "id": "11.2",
            "text": "დამსაქმებლის ინიციატივით ხელშეკრულების შეწყვეტისას (შრომის კოდექსის 38-ე მუხლი) დამსაქმებელი აფრთხილებს დასაქმებულს არანაკლებ 30 კალენდარული დღით ადრე და უხდის კომპენსაციას არანაკლებ 1 თვის შრომის ანაზღაურების ოდენობით, ან აფრთხილებს არანაკლებ 3 კალენდარული დღით ადრე და უხდის კომპენსაციას არანაკლებ 2 თვის შრომის ანაზღაურების ოდენობით."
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
            "text": "ამ ხელშეკრულებიდან გამომდინარე ნებისმიერი დავა წყდება მხარეთა შორის მოლაპარაკებისა და შემათანხმებელი პროცედურების გზით, ხოლო შეთანხმების მიუღწევლობისას — თბილისის საქალაქო სასამართლოს მიერ საქართველოს მოქმედი კანონმდებლობის შესაბამისად."
          },
          {
            "id": "12.2",
            "text": "ხელშეკრულებაში ნებისმიერი ცვლილება და დამატება იურიდიულ ძალას იძენს მხოლოდ წერილობითი ფორმით, ორივე მხარის მიერ ხელმოწერის შემთხვევაში."
          },
          {
            "id": "12.3",
            "text": "ხელშეკრულება შედგენილია თანაბარი იურიდიული ძალის მქონე 2 (ორ) იდენტურ ეგზემპლარად ქართულ ენაზე, თითო-თითო ეგზემპლარი გადაეცემა თითოეულ მხარეს."
          }
        ]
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
            "text": "Payments shall be made in national currency (GEL) at the official NBG exchange rate on payment date."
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
            "text": "The Employee is entitled to paid annual leave of not less than {{paid_vacation_days}} (twenty-four) working days per year. Right to leave arises after 11 months of work, or earlier by mutual agreement."
          },
          {
            "id": "5.2",
            "text": "The Employee is entitled to unpaid leave of not less than {{unpaid_vacation_days}} (fifteen) calendar days per year."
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
            "text": "The Employee agrees not to disclose trade secrets, financial, technical or confidential information during employment and for {{confidentiality_duration}} years thereafter."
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
            "text": "All intellectual property objects (copyrights, software code, designs, texts, trademarks, inventions, databases) created in the course of employment belong exclusively and fully to the Employer upon creation without additional remuneration."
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
            "text": "Grounds for termination are determined in accordance with Article 37 of the Labor Code of Georgia."
          },
          {
            "id": "11.2",
            "text": "Upon termination on Employer's initiative (Article 38), Employer shall provide at least 30 calendar days notice + 1 month severance pay, OR at least 3 calendar days notice + 2 months severance pay."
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
            "text": "Disputes shall be resolved through negotiations; unsettled disputes shall be submitted to the Tbilisi City Court under Georgian law."
          },
          {
            "id": "12.2",
            "text": "Amendments are valid only in written form signed by both Parties."
          },
          {
            "id": "12.3",
            "text": "This Agreement is executed in 2 (two) counterparts in Georgian/English having equal legal effect, one for each Party."
          }
        ]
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
            "text": "Место работы и формат: {{workplace_desc}} (адрес: {{workplace_address}}). В случае производственной необходимости Работодатель вправе направлять Работника в служебные командировки."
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
            "text": "Сверхурочной признается работа сверх нормальной продолжительности по соглашению сторон. Сверхурочная работа оплачивается в повышенном размере (не менее +30% к часовой ставке) или компенсируется дополнительным временем отдыха."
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
            "text": "Расчеты производятся в национальной валюте (лари) по официальному курсу Национального банка Грузии на день выплаты."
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
            "text": "Работнику предоставляется оплачиваемый ежегодный отпуск продолжительностью не менее {{paid_vacation_days}} (двадцать четыре) рабочих дней в год. Право на отпуск возникает через 11 месяцев работы."
          },
          {
            "id": "5.2",
            "text": "Работник имеет право на отпуск без сохранения заработной платы продолжительностью не менее {{unpaid_vacation_days}} (пятнадцать) календарных дней в год."
          },
          {
            "id": "5.3",
            "text": "Отпуска по временной нетрудоспособности, беременности и родам предоставляются и оплачиваются согласно законодательству Грузии."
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
            "text": "Работодатель обязан: а) обеспечивать безопасные условия труда; б) своевременно выплачивать заработную плату; в) предоставлять необходимые ресурсы и технику; г) защищать персональные данные."
          },
          {
            "id": "6.2",
            "text": "Работник обязан: а) добросовестно и лично выполнять обязанности; б) соблюдать трудовую дисциплину и правила безопасности; в) бережно относиться к имуществу и деловой репутации Работодателя."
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
            "text": "Работник обязуется не разглашать коммерческую, финансовую и служебную тайну в течение срока договора и {{confidentiality_duration}} лет после его прекращения."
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
            "text": "Все объекты интеллектуальной собственности (программный код, тексты, дизайн, базы данных), созданные Работником при исполнении трудовых обязанностей, принадлежат исключительно Работодателю с момента создания без дополнительной оплаты."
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
            "text": "Оборудование, компьютерная техника и имущество, переданные Работнику, фиксируются в Приложении №2 (Акт приёма-передачи)."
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
            "text": "Основания прекращения трудового договора определяются статьей 37 Трудового кодекса Грузии."
          },
          {
            "id": "11.2",
            "text": "При расторжении по инициативе Работодателя (ст. 38) предоставляется письменное уведомление не менее чем за 30 дней + 1 месяц выходного пособия, либо за 3 дня + 2 месяца пособия."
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
            "text": "Споры разрешаются путем переговоров, а при недостижении согласия — Тбилисским городским судом согласно законодательству Грузии."
          },
          {
            "id": "12.2",
            "text": "Любые изменения имеют силу только в письменной форме за подписью обеих сторон."
          },
          {
            "id": "12.3",
            "text": "Договор составлен в 2 (двух) экземплярах одинаковой юридической силы, по одному для каждой из Сторон."
          }
        ]
      }
    ]
  }
};

export const DOCUMENT_TEMPLATES = {
  residential_lease: TEMPLATES,
  commercial_lease: COMMERCIAL_TEMPLATES,
  vehicle_sale: VEHICLE_TEMPLATES,
  employment_contract: EMPLOYMENT_TEMPLATES
};

export function getActiveTemplate(docType = 'residential_lease', lang = 'ka') {
  const bundle = DOCUMENT_TEMPLATES[docType] || DOCUMENT_TEMPLATES['residential_lease'];
  return bundle[lang] || bundle['ka'];
}

