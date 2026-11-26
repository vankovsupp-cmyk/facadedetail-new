/* ==========================================================================
   FAÇADE DETAIL (ФАСАД ДЕТАЙЛ ЕООД) — Core Interactive Logic & Bilingual i18n
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Optional GitHub Pages Form Endpoint Configuration (Web3Forms or Formspree).
   * Leave endpoint empty to run in zero-backend instant confirmation + mailto mode.
   * Example Web3Forms:
   *   endpoint: 'https://api.web3forms.com/submit',
   *   accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY'
   * Example Formspree:
   *   endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
   *   accessKey: ''
   */
  const FORM_CONFIG = {
    endpoint: '',
    accessKey: '',
    recipientEmail: 'office@facadedetail.com'
  };

  /* ------------------------------------------------------------------------
     BILINGUAL DICTIONARY (BG default / EN)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    bg: {
      metaTitle: 'Façade Detail | Инженерно фасадно проектиране и сградни обвивки — София',
      'brand.sub': 'ФАСАД ДЕТАЙЛ ЕООД',
      'nav.services': 'Услуги',
      'nav.projects': 'Проекти',
      'nav.about': 'За нас',
      'nav.contact': 'Контакти',
      'nav.cta': 'Запитване за проект',

      'hero.eyebrow': 'FAÇADE ENGINEERING & BUILDING ENVELOPES • SOFIA',
      'hero.title': 'Инженерна прецизност за емблематични фасади.',
      'hero.subtitle': 'Проектиране, оптимизация и технически консултации за сложни сградни обвивки, окачени и вентилируеми фасади — от архитектурната идея до детайла на строителната площадка.',
      'hero.ctaPrimary': 'Заяви консултация',
      'hero.ctaSecondary': 'Разгледай проектите',
      'hero.specTag': 'ENVELOPE TELEMETRY',
      'hero.specStdLabel': 'СТАНДАРТИ',
      'hero.specSysLabel': 'СИСТЕМИ',
      'hero.specSysVal': 'Окачени & Вентилируеми',
      'hero.specLocLabel': 'СТУДИО СОФИЯ',

      'metrics.m1': 'Ключови обекта',
      'metrics.m2': 'Основана в София',
      'metrics.m3': 'От идеен проект до монтаж',
      'metrics.m4': 'Компромиси с енергийната ефективност',

      'services.kicker': 'ИНЖЕНЕРНИ ВЪЗМОЖНОСТИ',
      'services.title': 'Какво правим',
      'services.lead': 'Превръщаме смелата архитектурна визия в технически безупречна, енергийно ефективна и икономически обоснована сградна обвивка.',
      'services.s1.title': 'Фасадно проектиране и детайли',
      'services.s1.desc': 'Разработка на работни чертежи, възли и монтажни детайли за окачени, структурни и вентилируеми фасади.',
      'services.s1.meta': 'Работни чертежи • Статика • Възли',
      'services.s2.title': 'Value Engineering и оптимизация',
      'services.s2.desc': 'Анализ на проектната документация за намаляване на разходите за материали и монтаж без компромис във визията.',
      'services.s2.meta': 'Оптимизация на растер • Бюджет • Срокове',
      'services.s3.title': 'Консултации за архитекти и инвеститори',
      'services.s3.desc': 'Избор на профилни системи, стъклопакети, топлоизолация, акустика и слънцезащита.',
      'services.s3.meta': 'Стъклопакети • Акустика • Топлотехника',
      'services.s4.title': 'Контрол на качеството и технически надзор',
      'services.s4.desc': 'Проследяване на изпълнението на обекта и проверка на съответствието с проекта.',
      'services.s4.meta': 'Одит на монтаж • Херметичност • Приемане',

      'projects.kicker': 'ПОРТФОЛИО • 2018–2026',
      'projects.title': 'Реализирани проекти',
      'projects.lead': 'Подбрани обществени, офис, индустриални и жилищни сгради, за които екипът ни разработи фасадния инженеринг и ключовите детайли.',
      'projects.filterAll': 'Всички',
      'projects.filterCommercial': 'Обществени и офис',
      'projects.filterIndustrial': 'Индустриални',
      'projects.filterResidential': 'Жилищни',
      'projects.showing': 'ПОКАЗАНИ:',
      'projects.specsBtn': 'Детайли / Specs',

      'about.kicker': 'СТУДИО ЗА ФАСАДЕН ИНЖЕНЕРИНГ',
      'about.title': 'За Façade Detail',
      'about.lead': 'ФАСАД ДЕТАЙЛ ЕООД е специализиран инженерен и консултантски екип в София, посветен изцяло на проектирането на сградни обвивки.',
      'about.body': 'Ние сме мостът между смелата архитектурна концепция и прецизното строително изпълнение. Работим рамо до рамо с водещи архитектурни бюра, инвеститори и главни изпълнители, за да гарантираме, че всеки детайл — от структурния възел до топлинния мост и водоплътността — е решен на чертожната маса, преди да стигне до обекта.',
      'about.p1Title': 'Независима инженерна експертиза',
      'about.p1Desc': 'Обективен избор на системни доставчици и стъкла спрямо конкретния бюджет и климат.',
      'about.p2Title': 'Детайли, готови за строителната площадка',
      'about.p2Desc': 'Пълна координация между конструкция, инсталации и фасадна обвивка без скрити конфликти.',

      'process.kicker': 'РАБОТЕН ПРОЦЕС // 3 ЕТАПА',
      'process.title': 'Как работим с вашия екип',
      'process.s1.title': 'Анализ на архитектурния проект',
      'process.s1.desc': 'Преглед на архитектурната концепция, ветровите и термични натоварвания, акустичните изисквания и бюджетната рамка на инвеститора.',
      'process.s1.tag': 'ИЗХОД: ТЕХНИЧЕСКИ ОДИТ & КОНЦЕПЦИЯ',
      'process.s2.title': 'Инженерно проектиране и 3D/CAD детайли',
      'process.s2.desc': 'Изготвяне на пълна работна документация, 2D/3D възли, статически проверки, термотехнически анализи и спецификации на профили и стъкла.',
      'process.s2.tag': 'ИЗХОД: РАБОТЕН ПРОЕКТ & ВЪЗЛИ 1:5',
      'process.s3.title': 'Подкрепа при търг и изпълнение',
      'process.s3.desc': 'Техническа оценка на оферти от подизпълнители, Value Engineering, преглед на цехови чертежи и контрол на монтажа на строителната площадка.',
      'process.s3.tag': 'ИЗХОД: QA НАДЗОР & ПРИЕМАНЕ',

      'contact.kicker': 'ДИРЕКТНА ВРЪЗКА С ИНЖЕНЕРЕН ЕКИП',
      'contact.title': 'Започнете вашия проект с прецизност',
      'contact.lead': 'Изпратете ни кратко описание или линк към чертежи. Ще се свържем с вас до 24 работни часа с първоначален инженерен коментар.',
      'contact.phoneLabel': 'ТЕЛЕФОН',
      'contact.phoneHint': 'Пон – Пет, 09:00 – 18:00 EET',
      'contact.emailLabel': 'ИМЕЙЛ',
      'contact.emailHint': 'Чертежи, DWG / PDF / BIM документация',
      'contact.officeLabel': 'ОФИС',
      'contact.officeValue': 'ул. „Персенк“ 1, кв. Лозенец, София',
      'contact.noteTitle': 'ФИРМЕНА ИНФОРМАЦИЯ',
      'contact.noteBody': 'ФАСАД ДЕТАЙЛ ЕООД • Инженерно проектиране и технически консултации за сградни обвивки в България и Европа.',

      'form.title': 'Изпрати запитване за обект',
      'form.responseTag': 'ОТГОВОР ДО 24 Ч.',
      'form.nameLabel': 'Име / Фирма *',
      'form.namePlaceholder': 'арх. Иван Петров / Студио ...',
      'form.emailLabel': 'Имейл *',
      'form.emailPlaceholder': 'name@company.com',
      'form.phoneLabel': 'Телефон',
      'form.phonePlaceholder': '+359 888 ...',
      'form.typeLabel': 'Тип обект *',
      'form.typeCommercial': 'Обществена / Офис сграда',
      'form.typeIndustrial': 'Индустриална / Търговска сграда',
      'form.typeResidential': 'Жилищна сграда / Частна резиденция',
      'form.typeOptimization': 'Value Engineering / Реконструкция',
      'form.messageLabel': 'Описание / Линк към чертежи *',
      'form.messagePlaceholder': 'Локация, ориентировъчна фасадна площ (m²), етап на проекта или линк към DWG / PDF документация...',
      'form.submit': 'Изпрати запитване',
      'form.submitting': 'Изпращане...',
      'form.directMail': 'или директно по имейл →',
      'form.errRequired': 'Моля, попълнете задължителните полета (Име, валиден Имейл и Описание).',
      'form.confirmBadge': 'ЗАПИТВАНЕТО Е ПРИЕТО',
      'form.confirmTitle': 'Благодарим за запитването!',
      'form.confirmBody': 'Вашето запитване е подготвено. Натиснете бутона по-долу за директно изпращане към office@facadedetail.com или се обадете на +359 885 605 971.',
      'form.confirmSentBody': 'Запитването ви беше изпратено успешно до екипа на Façade Detail. Ще се свържем с вас до 24 работни часа.',
      'form.confirmMailBtn': 'Изпрати по имейл',
      'form.confirmReset': 'Ново запитване',

      'modal.highlightsTitle': 'КЛЮЧОВИ ИНЖЕНЕРНИ АКЦЕНТИ',
      'modal.requestSimilar': 'Запитване за подобен обект',
      'modal.specSystem': 'Фасадна система',
      'modal.specLocation': 'Локация',
      'modal.specScope': 'Обхват на работа',
      'modal.specFocus': 'Инженерен фокус',

      'footer.desc': 'Инженерна прецизност в проектирането на сградни обвивки, окачени и вентилируеми фасади.',
      'footer.navTitle': 'НАВИГАЦИЯ',
      'footer.contactTitle': 'КОНТАКТИ',
      'footer.top': 'НАГОРЕ ↑'
    },

    en: {
      metaTitle: 'Façade Detail | Architectural Façade Engineering & Building Envelopes — Sofia',
      'brand.sub': 'FAÇADE DETAIL EOOD',
      'nav.services': 'Services',
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.cta': 'Request Quote',

      'hero.eyebrow': 'FAÇADE ENGINEERING & BUILDING ENVELOPES • SOFIA',
      'hero.title': 'Façade Engineering Done Right.',
      'hero.subtitle': 'Engineering, value optimization, and technical consulting for complex building envelopes, curtain walls, and ventilated façades — from architectural concept to on-site installation detail.',
      'hero.ctaPrimary': 'Request Consultation',
      'hero.ctaSecondary': 'Explore Projects',
      'hero.specTag': 'ENVELOPE TELEMETRY',
      'hero.specStdLabel': 'STANDARDS',
      'hero.specSysLabel': 'SYSTEMS',
      'hero.specSysVal': 'Curtain Wall & Ventilated',
      'hero.specLocLabel': 'SOFIA STUDIO',

      'metrics.m1': 'Landmark Projects',
      'metrics.m2': 'Founded in Sofia',
      'metrics.m3': 'Concept to Installation',
      'metrics.m4': 'Compromises on Energy Efficiency',

      'services.kicker': 'ENGINEERING CAPABILITIES',
      'services.title': 'Engineering Capabilities',
      'services.lead': 'Translating bold architectural vision into technically sound, thermally efficient, and cost-optimized building envelopes.',
      'services.s1.title': 'Façade Engineering & Detailing',
      'services.s1.desc': 'Production of shop drawings, structural nodes, and installation details for curtain wall, structural glazing, and ventilated façades.',
      'services.s1.meta': 'Shop Drawings • Statics • 1:5 Nodes',
      'services.s2.title': 'Value Engineering & Optimization',
      'services.s2.desc': 'In-depth review of project documentation to reduce material and installation costs without compromising architectural intent.',
      'services.s2.meta': 'Grid Optimization • Budget • Lead Time',
      'services.s3.title': 'Architect & Investor Consulting',
      'services.s3.desc': 'Specification of profile systems, insulating glass units, thermal insulation, acoustic performance, and solar shading.',
      'services.s3.meta': 'Glazing Units • Acoustics • Thermal Physics',
      'services.s4.title': 'Quality Control & Site Supervision',
      'services.s4.desc': 'On-site execution monitoring and strict verification of compliance with engineered drawings and tolerances.',
      'services.s4.meta': 'Site Audits • Airtightness • Handover',

      'projects.kicker': 'SELECTED WORKS • 2018–2026',
      'projects.title': 'Featured Projects',
      'projects.lead': 'A curated portfolio of landmark public, Class A office, industrial, and residential building envelopes engineered by our team.',
      'projects.filterAll': 'All',
      'projects.filterCommercial': 'Commercial & Public',
      'projects.filterIndustrial': 'Industrial',
      'projects.filterResidential': 'Residential',
      'projects.showing': 'SHOWING:',
      'projects.specsBtn': 'Details / Specs',

      'about.kicker': 'FAÇADE ENGINEERING STUDIO',
      'about.title': 'About Façade Detail',
      'about.lead': 'FAÇADE DETAIL EOOD is a specialized Sofia-based engineering and consulting studio dedicated exclusively to building envelopes.',
      'about.body': 'We bridge the gap between ambitious architectural design and constructible on-site execution. Collaborating closely with architects, developers, and general contractors, we resolve every structural anchor, thermal bridge, and waterproofing node on the drawing board before fabrication begins.',
      'about.p1Title': 'Independent Engineering Expertise',
      'about.p1Desc': 'Unbiased selection of system suppliers and glazing assemblies tailored to budget, wind loads, and climate.',
      'about.p2Title': 'Site-Ready Construction Detailing',
      'about.p2Desc': 'Seamless coordination between structure, MEP interfaces, and façade envelope with zero field clashes.',

      'process.kicker': 'COLLABORATION WORKFLOW // 3 STAGES',
      'process.title': 'How We Partner With Your Team',
      'process.s1.title': 'Architectural Project Analysis',
      'process.s1.desc': 'Comprehensive review of architectural intent, wind & thermal loads, acoustic targets, and project budget constraints.',
      'process.s1.tag': 'OUTPUT: TECHNICAL AUDIT & CONCEPT',
      'process.s2.title': 'Engineering Design & 3D/CAD Detailing',
      'process.s2.desc': 'Full engineering package, 2D/3D interface nodes, structural calculations, thermal modeling, and system specifications.',
      'process.s2.tag': 'OUTPUT: WORKING DRAWINGS & 1:5 NODES',
      'process.s3.title': 'Tender & Construction Support',
      'process.s3.desc': 'Technical evaluation of subcontractor bids, Value Engineering, fabrication drawing reviews, and on-site installation supervision.',
      'process.s3.tag': 'OUTPUT: QA SUPERVISION & SIGN-OFF',

      'contact.kicker': 'DIRECT ACCESS TO OUR ENGINEERS',
      'contact.title': 'Start Your Project With Precision',
      'contact.lead': 'Share a brief description or a link to your architectural drawings. Our engineering team responds within 24 business hours.',
      'contact.phoneLabel': 'PHONE',
      'contact.phoneHint': 'Mon – Fri, 09:00 – 18:00 EET',
      'contact.emailLabel': 'EMAIL',
      'contact.emailHint': 'Drawings, DWG / PDF / BIM packages',
      'contact.officeLabel': 'OFFICE',
      'contact.officeValue': '1 Persenk Str., Lozenets, Sofia, Bulgaria',
      'contact.noteTitle': 'STUDIO ENTITY',
      'contact.noteBody': 'FAÇADE DETAIL EOOD • Building envelope engineering and technical consulting across Bulgaria and Europe.',

      'form.title': 'Submit Project Inquiry',
      'form.responseTag': '24H RESPONSE',
      'form.nameLabel': 'Name / Company *',
      'form.namePlaceholder': 'Arch. John Smith / Studio ...',
      'form.emailLabel': 'Email *',
      'form.emailPlaceholder': 'name@company.com',
      'form.phoneLabel': 'Phone',
      'form.phonePlaceholder': '+359 888 ...',
      'form.typeLabel': 'Building Type *',
      'form.typeCommercial': 'Public / Class A Office Building',
      'form.typeIndustrial': 'Industrial / Commercial Complex',
      'form.typeResidential': 'Residential Building / Private Villa',
      'form.typeOptimization': 'Value Engineering / Renovation',
      'form.messageLabel': 'Project Description / Link to Drawings *',
      'form.messagePlaceholder': 'Location, estimated façade area (m²), project stage, or link to DWG / PDF drawings...',
      'form.submit': 'Send Inquiry',
      'form.submitting': 'Sending...',
      'form.directMail': 'or email us directly →',
      'form.errRequired': 'Please fill in all required fields (Name, valid Email, and Project Description).',
      'form.confirmBadge': 'INQUIRY READY',
      'form.confirmTitle': 'Thank you for your inquiry!',
      'form.confirmBody': 'Your project brief has been validated. Click below to send it directly to office@facadedetail.com or reach our engineers by phone.',
      'form.confirmSentBody': 'Your inquiry has been delivered to the Façade Detail engineering team. We will reply within 24 business hours.',
      'form.confirmMailBtn': 'Send via Email Client',
      'form.confirmReset': 'New Inquiry',

      'modal.highlightsTitle': 'KEY ENGINEERING HIGHLIGHTS',
      'modal.requestSimilar': 'Request Quote for Similar Project',
      'modal.specSystem': 'Envelope System',
      'modal.specLocation': 'Location',
      'modal.specScope': 'Scope of Work',
      'modal.specFocus': 'Engineering Focus',

      'footer.desc': 'Engineering precision for architectural building envelopes, curtain walls, and ventilated façades.',
      'footer.navTitle': 'NAVIGATION',
      'footer.contactTitle': 'CONTACT',
      'footer.top': 'BACK TO TOP ↑'
    }
  };

  /* ------------------------------------------------------------------------
     ALL 11 ORIGINAL PROJECTS FROM FACADEDETAIL.COM (LOCAL ASSETS + EXACT TITLES)
     Note: Original project titles remain identical in both BG and EN modes.
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'grafix',
      code: 'PRJ-01',
      title: 'GrafiX',
      category: 'commercial',
      image: 'assets/projects/grafix-01.jpg',
      gallery: [
        'assets/projects/grafix-01.jpg',
        'assets/projects/grafix-02-cad.jpg',
        'assets/projects/grafix-03-cad.jpg'
      ],
      gradient: 'linear-gradient(135deg, #171E2B 0%, #0E131D 60%, #26201A 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Офис сграда клас А, София',
        summary: 'Вентилируема каменна фасада с дълбоки обемни рамки, остъклени офисни модули и панорамна стъклена надстройка.',
        description: 'Цялостен фасаден инженеринг и CAD детайли за бизнес сграда GrafiX в София. Архитектурната обвивка комбинира релефни каменни фасадни пиластри, високоефективни остъклени прозоречни модули, двойно висок входен атриум и остъклена окачена фасада на последните нива.',
        system: 'Вентилируема каменна & Окачена фасада',
        location: 'София, България',
        scope: 'Фасаден инженеринг & Работни CAD възли',
        focus: 'Модулен растер & Енергийна ефективност',
        highlights: [
          'Детайлна разработка на 2D/3D CAD възли за връзките между каменната облицовка и алуминиевото остъкляване',
          'Оптимизация на модулния растер и носещата подконструкция за прецизни фуги по цялата фасада',
          'Термотехнически и акустични решения за комфортна офис среда клас А'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'Class A Office Building, Sofia',
        summary: 'Ventilated stone façade with deep sculpted reveals, high-performance office glazing, and a glazed penthouse volume.',
        description: 'Complete façade engineering and CAD node detailing for GrafiX in Sofia. The building envelope combines sculpted ventilated stone pilasters, recessed thermally broken office glazing, a double-height glazed lobby, and a sleek curtain-wall crown.',
        system: 'Ventilated Stone & Glazed Curtain Wall',
        location: 'Sofia, Bulgaria',
        scope: 'Façade Engineering & Working CAD Details',
        focus: 'Modular Grid & Class A Energy Performance',
        highlights: [
          'Comprehensive 2D/3D CAD interface detailing uniting ventilated stone cladding with aluminum glazing',
          'Rationalized sub-frame and joint alignment across deeply articulated elevation bays',
          'High-selectivity glazing specification delivering Class A thermal and acoustic comfort'
        ]
      }
    },
    {
      id: 'profish',
      code: 'PRJ-02',
      title: 'ProFish',
      category: 'industrial',
      image: 'assets/projects/profish-01.jpg',
      gallery: [
        'assets/projects/profish-01.jpg',
        'assets/projects/profish-02.jpg'
      ],
      gradient: 'linear-gradient(135deg, #18202A 0%, #0D1118 58%, #281F17 100%)',
      bg: {
        categoryLabel: 'Индустриални',
        tag: 'Индустриална и търговска сграда',
        summary: 'Индивидуална метална вентилируема облицовка с характерна геометрична текстура, топлоизолирани панели и остъклен портал.',
        description: 'Разработка на работни детайли и монтажни възли за индустриално-търговската база ProFish. Фасадното решение обединява специфична люсповидна метална вентилируема обшивка, енергийно ефективна топлоизолация и висок остъклен входен обем.',
        system: 'Метална вентилируема фасада & Остъкляване',
        location: 'България',
        scope: 'Работни чертежи & Детайли за обшивка',
        focus: 'Индивидуална обшивка & Термична непрекъснатост',
        highlights: [
          'Прецизни сглобки и ъглови обшивъчни детайли за индивидуалните метални фасадни елементи',
          'Надеждна водоплътност и топлоизолация без термомостове около прозорци и товарни портали',
          'Оптимизирана подконструкция за бърз и технологичен монтаж на обекта'
        ]
      },
      en: {
        categoryLabel: 'Industrial',
        tag: 'Industrial & Commercial Facility',
        summary: 'Bespoke textured metal rainscreen cladding, thermally insulated envelope panels, and a glazed entrance pavilion.',
        description: 'Working drawings and interface node engineering for the ProFish industrial and commercial facility. The design integrates custom scale-patterned metal ventilated cladding with insulated wall assemblies and a double-height glazed front.',
        system: 'Custom Metal Rainscreen & Insulated Envelope',
        location: 'Bulgaria',
        scope: 'Shop Drawings & Cladding Node Detailing',
        focus: 'Bespoke Metalwork & Thermal Continuity',
        highlights: [
          'Precision corner and aperture flashings tailored to custom-patterned metal cladding modules',
          'Thermal-bridge-free transitions between insulated panels, glazed frames, and loading bays',
          'Constructible sub-frame detailing engineered for fast, clean on-site erection'
        ]
      }
    },
    {
      id: 'fraxinus',
      code: 'PRJ-03',
      title: 'Fraxinus',
      category: 'commercial',
      image: 'assets/projects/fraxinus-01.jpg',
      gallery: [
        'assets/projects/fraxinus-01.jpg',
        'assets/projects/fraxinus-02.jpg',
        'assets/projects/fraxinus-03.jpg',
        'assets/projects/fraxinus-04.jpg',
        'assets/projects/fraxinus-05.jpg'
      ],
      gradient: 'linear-gradient(135deg, #1C2330 0%, #0E121B 58%, #2C2218 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Бизнес сграда и атриум, София',
        summary: 'Огъната структурна стъклена фасада със скулптурни хоризонтални ленти и вътрешен озеленен атриум.',
        description: 'Инженерно решение за модерна бизнес сграда с динамична флуидна геометрия. Проектирани са детайлите за огънатите остъклени ъгли, триизмерните междуетажни декоративни ленти и вътрешните окачени фасади към озеленения атриум.',
        system: 'Огъната окачена фасада & Композитни ленти',
        location: 'София, България',
        scope: '3D Геометрия, Възли & Спецификация',
        focus: 'Радиална геометрия & Структурно остъкляване',
        highlights: [
          'Геометрична рационализация на радиалните остъклени ъгли и вълнообразните междуетажни пояси',
          'Скрито анкериране на облицовъчните елементи към основната конструкция на сградата',
          'Координация на външната сградна обвивка с остъклените фасади на вътрешния атриум'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'Modern Office Building & Atrium, Sofia',
        summary: 'Curved structural glass curtain wall accented by sculptural horizontal ribbons and a landscaped inner atrium.',
        description: 'Façade engineering for a contemporary office complex defined by fluid architectural ribbons and curved glazed corners. Our work covered curved curtain-wall geometry, custom 3D spandrel cladding, and full-height interior atrium glazing.',
        system: 'Curved Curtain Wall & Sculpted Spandrel Cladding',
        location: 'Sofia, Bulgaria',
        scope: '3D Geometry, Interface Nodes & Specification',
        focus: 'Curved Glazing & Architectural Continuity',
        highlights: [
          'Geometric rationalization of curved glazed corners and sculpted white spandrel ribbons',
          'Concealed primary and secondary bracketry maintaining clean shadow lines',
          'Integrated detailing across exterior elevations and the landscaped central courtyard atrium'
        ]
      }
    },
    {
      id: 'euromaster',
      code: 'PRJ-04',
      title: 'Euromaster',
      category: 'industrial',
      image: 'assets/projects/euromaster-02.jpg',
      gallery: [
        'assets/projects/euromaster-02.jpg',
        'assets/projects/euromaster-01.jpg',
        'assets/projects/euromaster-03.jpg'
      ],
      gradient: 'linear-gradient(135deg, #161E29 0%, #0C1017 58%, #261E15 100%)',
      bg: {
        categoryLabel: 'Индустриални',
        tag: 'Търговско-сервизен и шоурум комплекс',
        summary: 'Вторична перфорирана метална фасада с диагонална графична структура, корпоративен шоурум и входна козирка.',
        description: 'Техническо проектиране и инженеринг за търговско-сервизния комплекс на Euromaster. Впечатляващата перфорирана алуминиева обвивка с диагонални акцентни профили е изцяло проектирана и координирана до монтажен детайл на обекта.',
        system: 'Перфорирана метална фасада & Витринно остъкляване',
        location: 'България',
        scope: 'Фасаден инженеринг, Подконструкция & Надзор',
        focus: 'Перфорирана обвивка & Корпоративна визия',
        highlights: [
          'Инженерни детайли и статика за широкоплощната перфорирана метална фасадна решетка',
          'Прецизно позициониране на диагоналните акцентни ленти и корпоративните бранд елементи',
          'Координация между шоурум витрините, входната козирка и основната топлоизолирана обвивка'
        ]
      },
      en: {
        categoryLabel: 'Industrial',
        tag: 'Commercial Showroom & Service Complex',
        summary: 'Perforated metal secondary façade with diagonal architectural framing, glazed showroom, and entrance canopy.',
        description: 'Technical engineering and construction detailing for the Euromaster commercial and showroom complex. The signature perforated metal rainscreen and intersecting diagonal structural ribs were engineered down to on-site installation tolerances.',
        system: 'Perforated Metal Screen & Showroom Glazing',
        location: 'Bulgaria',
        scope: 'Façade Engineering, Sub-frame & Site Support',
        focus: 'Perforated Envelope & Brand Precision',
        highlights: [
          'Structural sub-frame engineering for the expansive perforated metal façade screen',
          'Exact geometric coordination of intersecting diagonal accent bands and corporate signage',
          'Clean interface detailing between glazed showroom fronts, canopy steelwork, and insulated walls'
        ]
      }
    },
    {
      id: 'burgas-congress-center',
      code: 'PRJ-05',
      title: 'Burgas Congress Center',
      category: 'commercial',
      image: 'assets/projects/burgas-01.jpg',
      gallery: [
        'assets/projects/burgas-01.jpg',
        'assets/projects/burgas-02.jpg'
      ],
      gradient: 'linear-gradient(135deg, #162231 0%, #0D141F 55%, #2B2118 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Емблематична обществена сграда, Пристанище Бургас',
        summary: 'Монументална крайбрежна обществена сграда с параметрична геометрична обшивка и високи остъклени фоайета.',
        description: 'Инженерно проектиране на сградната обвивка за Конгресен център – Бургас на морската гара. Разработени са конструктивните и монтажни решения за триъгълната перфорирана декоративна фасада, високите стъклени фоайета и антикорозионната защита за морска среда.',
        system: 'Параметрична вентилируема обшивка & Окачена фасада',
        location: 'Бургас, България',
        scope: 'Фасаден инженеринг & Работни възли',
        focus: 'Морски климат & Параметрична геометрия',
        highlights: [
          'Антикорозионна спецификация на профили, панели и крепежи за директно крайбрежно изложение',
          'Прецизни монтажни възли за характерната геометрична перфорирана фасадна решетка',
          'Статически и соларни решения за многоетажните остъклени пространства с морска панорама'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'Landmark Public Building, Port of Burgas',
        summary: 'Monumental coastal convention center featuring a parametric geometric façade screen and double-height glazing.',
        description: 'Building envelope engineering for the Burgas Congress Center at the Port of Burgas. Our team developed structural and installation details for the triangular perforated façade screen, tall glazed foyers, and marine-grade durability assemblies.',
        system: 'Parametric Rainscreen & Curtain Wall Glazing',
        location: 'Burgas, Bulgaria',
        scope: 'Façade Engineering & Working Details',
        focus: 'Marine Climate & Parametric Geometry',
        highlights: [
          'Marine-grade anti-corrosion specifications for aluminum extrusions, cladding, and anchors',
          'Precision fabrication geometry for the signature triangular perforated entrance screen',
          'High-wind-load structural and solar control glazing for full-height sea-facing foyers'
        ]
      }
    },
    {
      id: 'private-house-suhata-reka',
      code: 'PRJ-06',
      title: 'Private House "Suhata Reka"',
      category: 'residential',
      image: 'assets/projects/suhata-reka-01.jpg',
      gallery: [
        'assets/projects/suhata-reka-01.jpg',
        'assets/projects/suhata-reka-05.jpg',
        'assets/projects/suhata-reka-02.jpg',
        'assets/projects/suhata-reka-03.jpg',
        'assets/projects/suhata-reka-04-cad.jpg'
      ],
      gradient: 'linear-gradient(135deg, #1B222E 0%, #0E121A 58%, #2E2318 100%)',
      bg: {
        categoryLabel: 'Жилищни',
        tag: 'Частна резиденция, София',
        summary: 'Скулптурна 3D параметрична дървена фасада, наклонени плътни панели и пълно 2D/3D CAD проектиране до монтаж.',
        description: 'Бутиков 3D фасаден инженеринг за частна къща в кв. „Сухата река“, София. Разработихме цялостната пространствена геометрия, металната носеща подконструкция и 2D/3D производствени чертежи за огънатата дървена ламелна обвивка и наклонените композитни плоскости.',
        system: '3D Параметрична дървена & Вентилируема облицовка',
        location: 'София, България',
        scope: '3D Моделиране, 2D CAD Чертежи & Монтаж',
        focus: 'Параметрична геометрия & Изпълнимост',
        highlights: [
          'Пълно 3D параметрично моделиране на двойно извитите дървени ламели и криволинейните срезове',
          'Изработка на точни 2D производствени и монтажни чертежи за металната подконструкция',
          'Реална реализация на строителната площадка с точност до милиметър спрямо 3D модела'
        ]
      },
      en: {
        categoryLabel: 'Residential',
        tag: 'Private Residence, Sofia',
        summary: 'Sculpted 3D parametric timber louver façade, angular solid cladding, and full 2D/3D CAD-to-site execution.',
        description: 'Boutique 3D façade engineering for a private residence in Sofia. We engineered the complete spatial geometry, steel sub-structure, and 2D/3D fabrication drawings for the twisted timber slat surfaces and sharp angular solid panels.',
        system: '3D Parametric Timber & Ventilated Panel Cladding',
        location: 'Sofia, Bulgaria',
        scope: '3D Modeling, 2D Fabrication CAD & Site Support',
        focus: 'Parametric Geometry & Buildability',
        highlights: [
          'Full 3D parametric modeling of double-curved timber slats and sculpted panel intersections',
          'Detailed 2D shop and assembly drawings translating complex surfaces into steel sub-frames',
          'Seamless on-site execution matching the engineered 3D model to millimeter tolerances'
        ]
      }
    },
    {
      id: 'project-cherni-vrah',
      code: 'PRJ-07',
      title: 'Project Cherni Vrah',
      category: 'commercial',
      image: 'assets/projects/cherni-vrah-01.jpg',
      gallery: [
        'assets/projects/cherni-vrah-01.jpg',
        'assets/projects/cherni-vrah-02.jpg',
        'assets/projects/cherni-vrah-03.jpg'
      ],
      gradient: 'linear-gradient(135deg, #17202C 0%, #0D1119 58%, #282017 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Многофункционална сграда, бул. Черни връх, София',
        summary: 'Комбинирана каменна и дървесна вентилируема фасада, тъмни обемни рамки, остъклен партер и акустично остъкляване.',
        description: 'Фасаден инженеринг за съвременна многофункционална сграда на бул. „Черни връх“ в София. Проектът съчетава естествен камък, дървесна вентилируема облицовка на горните етажи, конзолни тъмни рамки около лоджиите и високошумоизолиращо остъкляване.',
        system: 'Вентилируема каменна/HPL фасада & Акустични дограми',
        location: 'бул. Черни връх, София',
        scope: 'Работен проект, Възли & Акустика',
        focus: 'Шумоизолация & Комбинирани материали',
        highlights: [
          'Детайлно съчетаване на каменна облицовка, дървесни панели и антрацитни метални обкантявания',
          'Акустични стъклопакети с висок индекс Rw за комфорт над оживения столичен булевард',
          'Координация на търговските витрини на партера със стъклените парапети и горните тераси'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'Mixed-Use Building, Cherni Vrah Blvd, Sofia',
        summary: 'Combined stone and wood-tone ventilated façade, deep dark-framed loggias, retail glazing, and acoustic windows.',
        description: 'Building envelope engineering for a contemporary mixed-use building on Cherni Vrah Blvd in Sofia. The design unites natural stone rainscreen, warm upper-level timber cladding, bold cantilevered dark frames, and acoustic glazing.',
        system: 'Stone & Timber-Tone Rainscreen + Acoustic Glazing',
        location: 'Cherni Vrah Blvd, Sofia',
        scope: 'Working Design, Material Nodes & Acoustics',
        focus: 'Urban Acoustic Attenuation & Multi-Material Nodes',
        highlights: [
          'Precision transitions linking ventilated stone, warm timber-look cladding, and dark framing',
          'High-Rw acoustic glazing packages shielding interiors from boulevard traffic noise',
          'Coordinated detailing across ground-floor retail curtain walls and upper glass balustrades'
        ]
      }
    },
    {
      id: 'residential-building-sofia',
      code: 'PRJ-08',
      title: 'Residential Building, Sofia',
      category: 'residential',
      image: 'assets/projects/residential-sofia-01.jpg',
      gallery: [
        'assets/projects/residential-sofia-01.jpg',
        'assets/projects/residential-sofia-02.jpg',
        'assets/projects/residential-sofia-03.jpg',
        'assets/projects/residential-sofia-04.jpg'
      ],
      gradient: 'linear-gradient(135deg, #19212E 0%, #0E121B 58%, #2B2117 100%)',
      bg: {
        categoryLabel: 'Жилищни',
        tag: 'Бутикова жилищна сграда, София',
        summary: 'Вентилируема каменна фасада с фини хоризонтални профили, декоративна бронзова решетка и конзолен покривен корниз.',
        description: 'Инженерно проектиране на фасадната обвивка за луксозна жилищна сграда в София. Отличава се с прецизно разкроена светла каменна облицовка, високи френски прозорци със стъклени парапети, декоративна метална ажурна решетка и изразителен конзолен корниз.',
        system: 'Вентилируема каменна фасада & Декоративна решетка',
        location: 'София, България',
        scope: 'Фасадни детайли, Статика & Надзор',
        focus: 'Бутикова прецизност & Нискоенергиен стандарт',
        highlights: [
          'Скрит монтаж на каменните плочи с контрастни метални междуетажни разделителни профили',
          'Инженерна разработка на вертикалната декоративна бронзова решетка и нейното анкериране',
          'Херметичен монтаж на френските прозорци и вградените стъклени парапети без термомостове'
        ]
      },
      en: {
        categoryLabel: 'Residential',
        tag: 'Boutique Residential Building, Sofia',
        summary: 'Ventilated limestone façade with crisp horizontal reveals, decorative bronze lattice screen, and cantilevered roof.',
        description: 'Building envelope engineering for a boutique residential building in Sofia. Characterized by precision-jointed light stone rainscreen cladding, full-height French windows with flush glass balustrades, an ornate vertical bronze screen, and a bold roof canopy.',
        system: 'Ventilated Stone Rainscreen & Decorative Screen',
        location: 'Sofia, Bulgaria',
        scope: 'Envelope Detailing, Statics & Supervision',
        focus: 'Boutique Detailing & Energy Efficiency',
        highlights: [
          'Concealed-anchor stone cladding articulated with crisp horizontal shadow-line metal trims',
          'Custom structural detailing for the full-height geometric bronze accent lattice screen',
          'Airtight installation nodes for tall French windows and integrated glass balustrades'
        ]
      }
    },
    {
      id: 'civic-building-plovdiv',
      code: 'PRJ-09',
      title: 'Civic building, Plovdiv',
      category: 'commercial',
      image: 'assets/projects/civic-plovdiv-01.jpg',
      gallery: [
        'assets/projects/civic-plovdiv-01.jpg',
        'assets/projects/civic-plovdiv-02.jpg',
        'assets/projects/civic-plovdiv-03-night.jpg'
      ],
      gradient: 'linear-gradient(135deg, #18212E 0%, #0D121A 58%, #2C2217 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Обществена и музейна сграда, Пловдив',
        summary: 'Емблематична обществена сградна обвивка с конзолни обеми, стъклени павилиони и панорамна асансьорна кула.',
        description: 'Фасаден инженеринг за знакова обществена и културна сграда в историческия център на Пловдив (Епископската базилика на Филипопол). Проектът съчетава високопрозрачни структурни остъклявания, прецизна двутонална вентилируема облицовка и остъклена панорамна асансьорна шахта.',
        system: 'Структурно остъкляване & Вентилируема облицовка',
        location: 'Пловдив, България',
        scope: 'Фасаден инженеринг & Специализирани възли',
        focus: 'Културно наследство & Музеен микроклимат',
        highlights: [
          'Специализирани стъклопакети с UV защита и контрол на климата за експозиционни зали',
          'Прецизни детайли за конзолните остъклени обеми, стъклените парапети и панорамния асансьор',
          'Хармонична интеграция на съвременна вентилируема обвивка в историческа градска среда'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'Landmark Civic & Cultural Building, Plovdiv',
        summary: 'Flagship civic museum envelope with cantilevered volumes, structural glass pavilions, and a panoramic glass lift.',
        description: 'Façade engineering for a landmark civic and cultural building in central Plovdiv (Bishop’s Basilica of Philippopolis). The envelope unites museum-grade structural glazing, crisp two-tone ventilated cladding, and a freestanding glass elevator shaft.',
        system: 'Structural Glazing & Architectural Rainscreen',
        location: 'Plovdiv, Bulgaria',
        scope: 'Façade Engineering & Specialized Node Details',
        focus: 'Heritage Preservation & Museum Microclimate',
        highlights: [
          'UV-filtering, climate-stabilizing glazing assemblies protecting archaeological exhibitions',
          'Custom structural detailing for cantilevered glazed canopies, balustrades, and glass lift shaft',
          'Refined contemporary ventilated cladding harmonized with Plovdiv’s historic urban fabric'
        ]
      }
    },
    {
      id: 'office-building-sofia',
      code: 'PRJ-10',
      title: 'Office building, Sofia',
      category: 'commercial',
      image: 'assets/projects/office-sofia-01.jpg',
      gallery: [
        'assets/projects/office-sofia-01.jpg'
      ],
      gradient: 'linear-gradient(135deg, #19212D 0%, #0E131C 58%, #2B2117 100%)',
      bg: {
        categoryLabel: 'Обществени и офис',
        tag: 'Висока офис сграда, София',
        summary: 'Строга модулна каменна решетка с тъмни междуетажни пана и непрекъсната вертикална стъклена окачена фасада.',
        description: 'Инженерно проектиране на висока офис фасада в София с класическа европейска тектоника. Модулната вентилируема каменна решетка се комбинира с прецизни тъмни подпрозоречни пана и висок вертикален стъклен акцент по цялата височина на сградата.',
        system: 'Модулна каменна фасада & Висока окачена фасада',
        location: 'София, България',
        scope: 'Фасаден инженеринг & Оптимизация на растер',
        focus: 'Високо строителство & Ветрова статика',
        highlights: [
          'Статически изчисления и анкерни решения за високоетажно ветрово натоварване',
          'Абсолютна геометрична линейност на каменната решетка и вградените тъмни спандрел пана',
          'Интеграция на противопожарни междуетажни прегради по цялата височина на окачената фасада'
        ]
      },
      en: {
        categoryLabel: 'Commercial & Public',
        tag: 'High-Rise Office Building, Sofia',
        summary: 'Crisp modular stone façade grid with dark recessed spandrels and a full-height vertical glass curtain-wall bay.',
        description: 'Façade engineering for a high-rise office building in Sofia showcasing timeless European architectural tectonics. A disciplined modular ventilated stone grid meets dark recessed spandrel panels and a soaring vertical glass curtain-wall spine.',
        system: 'Modular Stone Rainscreen & High-Rise Curtain Wall',
        location: 'Sofia, Bulgaria',
        scope: 'Façade Engineering & Grid Optimization',
        focus: 'High-Rise Wind Statics & Alignment',
        highlights: [
          'High-elevation wind-load calculations and precision adjustable slab-edge anchor systems',
          'Exact joint alignment across the stone frame grid, glazing mullions, and dark spandrel panels',
          'Engineered floor-to-floor fire-stopping and thermal insulation continuity throughout the tower'
        ]
      }
    },
    {
      id: 'warehouse-building-sofia',
      code: 'PRJ-11',
      title: 'Warehouse building, Sofia',
      category: 'industrial',
      image: 'assets/projects/warehouse-sofia-01.jpg',
      gallery: [
        'assets/projects/warehouse-sofia-01.jpg',
        'assets/projects/warehouse-sofia-02.jpg',
        'assets/projects/warehouse-sofia-03.jpg'
      ],
      gradient: 'linear-gradient(135deg, #171F2A 0%, #0D1118 58%, #261E16 100%)',
      bg: {
        categoryLabel: 'Индустриални',
        tag: 'Логистична и складова сграда, София',
        summary: 'Модерна индустриална обвивка с геометрични фасадни пана, лентови прозорци и остъклена стълбищна кула.',
        description: 'Фасаден инженеринг за съвременна складова и логистична сграда в София. Съчетава графична композиция от модулни фасадни панели, непрекъснато лентово остъкляване, структурна остъклена стълбищна кула и покривни жалузийни паравани.',
        system: 'Индустриални панели, Лентови прозорци & Окачена фасада',
        location: 'София, България',
        scope: 'Работни чертежи, Възли & Value Engineering',
        focus: 'Индустриална естетика & Термоизолация',
        highlights: [
          'Чисти преходи между окачената стъклена стълбищна кула, лентовите прозорци и плътните панели',
          'Прецизно детайлиране на товарните рампи, входния портал и покривните технически ламели',
          'Икономически оптимизирана сградна обвивка с висока енергийна ефективност и лесна поддръжка'
        ]
      },
      en: {
        categoryLabel: 'Industrial',
        tag: 'Modern Logistics & Warehouse Facility, Sofia',
        summary: 'Contemporary industrial envelope with multi-tone geometric panels, continuous ribbon glazing, and a glass stair tower.',
        description: 'Façade engineering for a modern warehouse and logistics facility in Sofia. Combines a graphic multi-tone panel composition, continuous horizontal ribbon windows, a full-height glazed stair atrium, and rooftop architectural louver screens.',
        system: 'Industrial Cladding, Ribbon Glazing & Curtain Wall',
        location: 'Sofia, Bulgaria',
        scope: 'Working Drawings, Nodes & Value Engineering',
        focus: 'Industrial Aesthetics & Thermal Efficiency',
        highlights: [
          'Clean weather-tight interfaces linking the glazed stair atrium, ribbon glazing, and wall panels',
          'Precision detailing around loading dock surrounds, entrance canopy, and roof louver screens',
          'Cost-optimized industrial envelope delivering high thermal performance and low maintenance'
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     APPLICATION STATE
     ------------------------------------------------------------------------ */
  let currentLang = 'bg';
  let activeFilter = 'all';
  let activeModalIndex = -1;

  try {
    const saved = localStorage.getItem('fd_lang');
    if (saved === 'bg' || saved === 'en') {
      currentLang = saved;
    }
  } catch (_) {
    // Ignore storage access errors in restricted environments
  }

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const heroParallax = document.getElementById('hero-parallax');
  const cadCoords = document.getElementById('cad-coords');
  const langBtns = document.querySelectorAll('.lang-btn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectsGrid = document.getElementById('projects-grid');
  const visibleCountEl = document.getElementById('visible-projects-count');

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer [data-scroll-quote]');

  const modal = document.getElementById('project-modal');
  const modalCode = document.getElementById('modal-code');
  const modalImg = document.getElementById('modal-img');
  const modalMedia = document.getElementById('modal-media');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalCategory = document.getElementById('modal-category');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalSpecs = document.getElementById('modal-specs');
  const modalHighlightsList = document.getElementById('modal-highlights-list');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalPrevBtn = document.getElementById('modal-prev');
  const modalNextBtn = document.getElementById('modal-next');
  const modalQuoteBtn = document.getElementById('modal-quote-btn');

  const quoteForm = document.getElementById('quote-form');
  const formError = document.getElementById('form-error');
  const formSubmitBtn = document.getElementById('form-submit-btn');
  const formConfirmation = document.getElementById('form-confirmation');
  const confirmationText = document.getElementById('confirmation-text');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const confirmationMailto = document.getElementById('confirmation-mailto');
  const confirmationReset = document.getElementById('confirmation-reset');
  const inputName = document.getElementById('input-name');
  const inputEmail = document.getElementById('input-email');
  const inputPhone = document.getElementById('input-phone');
  const inputType = document.getElementById('input-type');
  const inputMessage = document.getElementById('input-message');

  const backToTopBtn = document.getElementById('back-to-top');

  /* ------------------------------------------------------------------------
     TRANSLATION ENGINE (INSTANT ZERO-RELOAD BG / EN)
     ------------------------------------------------------------------------ */
  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.bg[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'bg';
    document.documentElement.lang = currentLang;
    document.title = t('metaTitle');

    try {
      localStorage.setItem('fd_lang', currentLang);
    } catch (_) {}

    langBtns.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (TRANSLATIONS[currentLang][key] !== undefined) {
        el.textContent = TRANSLATIONS[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (TRANSLATIONS[currentLang][key] !== undefined) {
        el.setAttribute('placeholder', TRANSLATIONS[currentLang][key]);
      }
    });

    renderProjects();

    if (activeModalIndex >= 0 && !modal.hidden) {
      populateModal(activeModalIndex);
    }
  }

  /* ------------------------------------------------------------------------
     PROJECTS GRID RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  function getFilteredProjects() {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }

  function formatTwoDigits(n) {
    return String(n).padStart(2, '0');
  }

  function renderProjects() {
    const filtered = getFilteredProjects();
    if (visibleCountEl) {
      visibleCountEl.textContent = `${formatTwoDigits(filtered.length)} / ${formatTwoDigits(PROJECTS.length)}`;
    }

    projectsGrid.innerHTML = '';

    filtered.forEach((project, idx) => {
      const data = project[currentLang];
      const globalIndex = PROJECTS.indexOf(project);

      const card = document.createElement('article');
      card.className = 'project-card';
      card.style.animationDelay = `${idx * 45}ms`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${project.title} — ${t('projects.specsBtn')}`);

      card.innerHTML = `
        <div class="project-media" style="background: ${project.gradient};">
          <img src="${project.image}" alt="${escapeHtml(project.title)}" loading="lazy" decoding="async">
          <div class="project-media-gradient"></div>
          <div class="project-badges">
            <span class="project-code mono">${project.code}</span>
            <span class="project-cat-pill mono">${escapeHtml(data.categoryLabel)}</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-tag mono">${escapeHtml(data.tag)}</div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(data.summary)}</p>
          <div class="project-footer">
            <span class="project-system mono">${escapeHtml(data.system)}</span>
            <span class="project-spec-btn">${escapeHtml(t('projects.specsBtn'))} →</span>
          </div>
        </div>
      `;

      // Graceful fallback if external image ever fails offline
      const img = card.querySelector('img');
      img.addEventListener('error', () => {
        img.style.display = 'none';
      });

      card.addEventListener('click', () => openProjectModal(globalIndex));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(globalIndex);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     PROJECT DETAIL MODAL / DRAWER
     ------------------------------------------------------------------------ */
  function populateModal(index) {
    const project = PROJECTS[index];
    if (!project) return;
    const data = project[currentLang];
    const gallery = project.gallery && project.gallery.length ? project.gallery : [project.image];

    modalCode.textContent = `${project.code} // ${currentLang === 'bg' ? 'ТЕХНИЧЕСКА СПЕЦИФИКАЦИЯ' : 'TECHNICAL SPECS'}`;
    modalMedia.style.background = project.gradient;
    modalImg.style.display = 'block';
    modalImg.src = gallery[0];
    modalImg.alt = project.title;
    modalImg.onerror = () => {
      modalImg.style.display = 'none';
    };

    if (modalThumbs) {
      modalThumbs.innerHTML = '';
      if (gallery.length > 1) {
        gallery.forEach((imgPath, i) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = `modal-thumb${i === 0 ? ' is-active' : ''}`;
          thumbBtn.setAttribute('aria-label', `${project.title} — ${i + 1} / ${gallery.length}`);
          thumbBtn.innerHTML = `<img src="${imgPath}" alt="" loading="lazy">`;
          thumbBtn.addEventListener('click', () => {
            modalImg.style.display = 'block';
            modalImg.src = imgPath;
            modalThumbs.querySelectorAll('.modal-thumb').forEach((b) => b.classList.remove('is-active'));
            thumbBtn.classList.add('is-active');
          });
          modalThumbs.appendChild(thumbBtn);
        });
      }
    }

    modalCategory.textContent = data.categoryLabel;
    modalTag.textContent = data.tag;
    modalTitle.textContent = project.title;
    modalDesc.textContent = data.description;

    modalSpecs.innerHTML = `
      <div class="modal-spec-cell">
        <span class="modal-spec-label">${escapeHtml(t('modal.specSystem'))}</span>
        <span class="modal-spec-val">${escapeHtml(data.system)}</span>
      </div>
      <div class="modal-spec-cell">
        <span class="modal-spec-label">${escapeHtml(t('modal.specLocation'))}</span>
        <span class="modal-spec-val">${escapeHtml(data.location)}</span>
      </div>
      <div class="modal-spec-cell">
        <span class="modal-spec-label">${escapeHtml(t('modal.specScope'))}</span>
        <span class="modal-spec-val">${escapeHtml(data.scope)}</span>
      </div>
      <div class="modal-spec-cell">
        <span class="modal-spec-label">${escapeHtml(t('modal.specFocus'))}</span>
        <span class="modal-spec-val">${escapeHtml(data.focus)}</span>
      </div>
    `;

    modalHighlightsList.innerHTML = data.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
  }

  function openProjectModal(index) {
    activeModalIndex = index;
    populateModal(index);
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
    });
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      if (!modal.classList.contains('is-open')) {
        modal.hidden = true;
      }
    }, 260);
  }

  function stepModal(delta) {
    const nextIndex = (activeModalIndex + delta + PROJECTS.length) % PROJECTS.length;
    activeModalIndex = nextIndex;
    populateModal(nextIndex);
  }

  /* ------------------------------------------------------------------------
     MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE MICRO-INTERACTIONS (PARALLAX, CAD COORDS, CARD SHEEN, REVEALS)
     ------------------------------------------------------------------------ */
  function initScrollAndParallax() {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || window.pageYOffset;
        header.classList.toggle('is-scrolled', y > 24);

        if (heroParallax && y < window.innerHeight * 1.25) {
          heroParallax.style.transform = `scale(1.05) translate3d(0, ${Math.round(y * 0.16)}px, 0)`;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Live CAD coordinates in Hero telemetry panel
    const heroSection = document.getElementById('hero');
    if (heroSection && cadCoords) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const relX = Math.max(0, Math.round(e.clientX - rect.left));
        const relY = Math.max(0, Math.round(e.clientY - rect.top));
        cadCoords.textContent = `X: ${String(relX).padStart(4, '0')} • Y: ${String(relY).padStart(4, '0')}`;
      });
    }

    // Subtle blueprint radial sheen on service cards
    document.querySelectorAll('.service-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    // Smooth scroll reveals
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Highlight active section in navbar
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     CONTACT / QUOTE FORM (Web3Forms / Formspree Ready + Mailto Fallback)
     ------------------------------------------------------------------------ */
  function buildMailtoUrl({ name, email, phone, typeLabel, message }) {
    const subject = currentLang === 'bg'
      ? `Запитване за проект (${typeLabel}) — ${name}`
      : `Project Inquiry (${typeLabel}) — ${name}`;

    const bodyLines = [
      currentLang === 'bg' ? 'Запитване от сайта на Façade Detail:' : 'Inquiry via Façade Detail Website:',
      '',
      `${currentLang === 'bg' ? 'Име / Фирма' : 'Name / Company'}: ${name}`,
      `${currentLang === 'bg' ? 'Имейл' : 'Email'}: ${email}`,
      `${currentLang === 'bg' ? 'Телефон' : 'Phone'}: ${phone || '—'}`,
      `${currentLang === 'bg' ? 'Тип обект' : 'Building Type'}: ${typeLabel}`,
      '',
      `${currentLang === 'bg' ? 'Описание / Чертежи' : 'Description / Drawings'}:`,
      message
    ];

    return `mailto:${FORM_CONFIG.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    formError.textContent = '';

    const name = inputName.value.trim();
    const email = inputEmail.value.trim();
    const phone = inputPhone.value.trim();
    const typeValue = inputType.value;
    const typeLabel = inputType.options[inputType.selectedIndex]?.textContent || typeValue;
    const message = inputMessage.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !emailRegex.test(email) || !message) {
      formError.textContent = t('form.errRequired');
      if (!name) inputName.focus();
      else if (!emailRegex.test(email)) inputEmail.focus();
      else inputMessage.focus();
      return;
    }

    const payload = { name, email, phone, typeLabel, message };
    const mailtoHref = buildMailtoUrl(payload);
    let sentViaApi = false;

    if (FORM_CONFIG.endpoint) {
      const submitSpan = formSubmitBtn.querySelector('span');
      const originalLabel = submitSpan.textContent;
      formSubmitBtn.disabled = true;
      submitSpan.textContent = t('form.submitting');

      try {
        const body = {
          name,
          email,
          phone,
          project_type: typeLabel,
          message,
          subject: `Façade Detail Inquiry: ${name}`
        };
        if (FORM_CONFIG.accessKey) {
          body.access_key = FORM_CONFIG.accessKey;
        }

        const res = await fetch(FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        if (res.ok) {
          sentViaApi = true;
        }
      } catch (_) {
        sentViaApi = false;
      } finally {
        formSubmitBtn.disabled = false;
        submitSpan.textContent = originalLabel;
      }
    }

    // Show clean instant confirmation state with mailto fallback
    confirmationText.textContent = sentViaApi ? t('form.confirmSentBody') : t('form.confirmBody');
    confirmationSummary.textContent = [
      `CLIENT:  ${name}`,
      `EMAIL:   ${email}`,
      `PHONE:   ${phone || '—'}`,
      `TYPE:    ${typeLabel}`,
      `BRIEF:   ${message}`
    ].join('\n');

    confirmationMailto.setAttribute('href', mailtoHref);
    quoteForm.hidden = true;
    formConfirmation.hidden = false;
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS & INITIALIZATION
     ------------------------------------------------------------------------ */
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang);
      }
    });
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      filterTabs.forEach((item) => {
        const isCurrent = item === tab;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-selected', String(isCurrent));
      });
      renderProjects();
    });
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('is-open');
    setMobileMenu(!isOpen);
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // Scroll to quote form & focus first field
  document.querySelectorAll('[data-scroll-quote]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setTimeout(() => {
        if (!quoteForm.hidden && inputName) {
          inputName.focus({ preventScroll: true });
        }
      }, 650);
    });
  });

  // Modal controls
  modalCloseBtn.addEventListener('click', closeProjectModal);
  modalPrevBtn.addEventListener('click', () => stepModal(-1));
  modalNextBtn.addEventListener('click', () => stepModal(1));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') stepModal(-1);
    if (e.key === 'ArrowRight') stepModal(1);
  });

  modalQuoteBtn.addEventListener('click', () => {
    const project = PROJECTS[activeModalIndex];
    closeProjectModal();

    if (project) {
      if (quoteForm.hidden) {
        formConfirmation.hidden = true;
        quoteForm.hidden = false;
      }
      if (['commercial', 'industrial', 'residential'].includes(project.category)) {
        inputType.value = project.category;
      }
      const refTitle = project.title;
      const prefix = currentLang === 'bg'
        ? `Референтен проект: ${refTitle}\n`
        : `Reference project: ${refTitle}\n`;
      if (!inputMessage.value.trim()) {
        inputMessage.value = prefix;
      }
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputName.focus({ preventScroll: true }), 600);
    }
  });

  // Form events
  quoteForm.addEventListener('submit', handleFormSubmit);
  confirmationReset.addEventListener('click', () => {
    quoteForm.reset();
    formError.textContent = '';
    formConfirmation.hidden = true;
    quoteForm.hidden = false;
    inputName.focus();
  });

  // Back to top
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Boot
  applyLanguage(currentLang);
  initScrollAndParallax();
})();
