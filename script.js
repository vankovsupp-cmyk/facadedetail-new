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
     ALL 8 REAL COMPANY PROJECTS (BILINGUAL + VERIFIED UNSPLASH PHOTOGRAPHY)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'burgas-congress-center',
      code: 'PRJ-01',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #162231 0%, #0D141F 55%, #2B2118 100%)',
      bg: {
        title: 'Бургас Конгрес Център',
        categoryLabel: 'Обществени и офис',
        tag: 'Емблематична обществена сграда, Бургас',
        summary: 'Сложна остъклена окачена фасада и емблематична архитектурна обвивка в крайбрежна зона с високи ветрови натоварвания.',
        description: 'Инженерно проектиране на комплексна сградна обвивка за знаков обществен и конгресен център в Бургас. Разработени са детайлни конструктивни възли за едроформатни остъклени зони, устойчиви на морски климат, корозия и екстремни ветрови натоварвания.',
        system: 'Структурна окачена фасада & Сградна обвивка',
        location: 'Бургас, България',
        scope: 'Фасаден инженеринг & Работни възли',
        focus: 'Ветрова устойчивост & Морски климат',
        highlights: [
          'Антикорозионна спецификация на алуминиеви профили и крепежни елементи за крайбрежна среда',
          'Прецизно решаване на геометрично сложни преходи между остъклени и плътни фасадни равнини',
          'Оптимизация на соларния фактор (g-value) за комфорт в големи обществени зали'
        ]
      },
      en: {
        title: 'Burgas Congress Center',
        categoryLabel: 'Commercial & Public',
        tag: 'Landmark Public Building, Burgas',
        summary: 'Complex glazed curtain wall and signature architectural envelope engineered for coastal wind loads.',
        description: 'Comprehensive building envelope engineering for Burgas’s flagship public and congress facility. Our team developed precision structural nodes and large-format glazing assemblies engineered for marine exposure, high wind pressures, and long-term architectural clarity.',
        system: 'Glazed Curtain Wall & Architectural Envelope',
        location: 'Burgas, Bulgaria',
        scope: 'Façade Engineering & Working Details',
        focus: 'Coastal Wind Loads & Durability',
        highlights: [
          'Marine-grade corrosion protection strategy for aluminum mullions and structural anchors',
          'Custom 3D interface detailing between complex glazed geometries and solid cladding zones',
          'High-selectivity glazing specification balancing daylighting and solar heat gain'
        ]
      }
    },
    {
      id: 'grafix',
      code: 'PRJ-02',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #171E2B 0%, #0E131D 60%, #26201A 100%)',
      bg: {
        title: 'GrafiX',
        categoryLabel: 'Обществени и офис',
        tag: 'Офис сграда клас А, София',
        summary: 'Високоефективна стъклена и алуминиева фасадна система с фокус върху енергийната ефективност и акустиката.',
        description: 'Цялостен фасаден инженеринг и оптимизация за модерна офис сграда клас А в София. Системата комбинира високоселективни тройни стъклопакети, прецизен модулен растер и интегрирани елементи за слънцезащита.',
        system: 'Окачена алуминиева & Стъклена фасада',
        location: 'София, България',
        scope: 'Проектиране, Value Engineering & Детайли',
        focus: 'Енергийна ефективност клас А',
        highlights: [
          'Оптимизиран модулен растер за минимизиране на технологичните отпадъци от стъкло и профили',
          'Високи топлотехнически показатели (Ucw) и шумоизолация за комфортна работна среда',
          'Пълна координация на фасадните анкери със стоманобетонната конструкция'
        ]
      },
      en: {
        title: 'GrafiX',
        categoryLabel: 'Commercial & Public',
        tag: 'Class A Office Building, Sofia',
        summary: 'High-performance glass and aluminum façade system engineered for Class A energy efficiency and acoustics.',
        description: 'End-to-end façade engineering and optimization for a contemporary Class A office building in Sofia. The envelope combines high-selectivity triple insulating glass units, crisp modular rhythm, and thermally broken aluminum mullions.',
        system: 'High-Performance Glass & Aluminum Curtain Wall',
        location: 'Sofia, Bulgaria',
        scope: 'Engineering, Value Optimization & Nodes',
        focus: 'Class A Thermal & Acoustic Envelope',
        highlights: [
          'Rationalized façade module grid reducing glass and extrusion off-cuts during fabrication',
          'Low thermal transmittance (Ucw) and enhanced urban acoustic attenuation',
          'Tight slab-edge anchor coordination and perimeter fire-stop detailing'
        ]
      }
    },
    {
      id: 'profish',
      code: 'PRJ-03',
      category: 'industrial',
      image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #18202A 0%, #0D1118 58%, #281F17 100%)',
      bg: {
        title: 'ProFish',
        categoryLabel: 'Индустриални',
        tag: 'Индустриална и търговска сграда',
        summary: 'Топлоизолирани сандвич панели и прецизни детайли за вентилируема фасадна обвивка.',
        description: 'Разработка на работни детайли и възли за съвременна индустриална и търговска сграда. Проектът съчетава високоизолационни сандвич панели с архитектурна вентилируема обшивка в административната зона, елиминирайки топлинните мостове.',
        system: 'Сандвич панели & Вентилируема фасада',
        location: 'България',
        scope: 'Работни чертежи & Топлотехнически възли',
        focus: 'Термична непрекъснатост & Монтажна скорост',
        highlights: [
          'Прецизни сглобки и обшивъчни детайли между сандвич панели, витрини и вентилируема облицовка',
          'Елиминиране на кондензационни рискове и топлинни мостове при технологични зони',
          'Технологични детайли за ускорен и чист монтаж на строителната площадка'
        ]
      },
      en: {
        title: 'ProFish',
        categoryLabel: 'Industrial',
        tag: 'Industrial & Commercial Facility',
        summary: 'Insulated sandwich panels and precision ventilated façade detailing for industrial performance.',
        description: 'Working drawings and technical node detailing for a modern industrial and commercial complex. The solution pairs high-R insulated sandwich panels with an architectural ventilated rainscreen across the front-of-house elevations.',
        system: 'Insulated Sandwich Panels & Ventilated Cladding',
        location: 'Bulgaria',
        scope: 'Shop Drawings & Thermal Interface Detailing',
        focus: 'Thermal Continuity & Fast Erection',
        highlights: [
          'Watertight flashings and clean transitions between sandwich panels, glazing, and rainscreen',
          'Zero-condensation detailing across temperature-controlled operational zones',
          'Constructible sub-frame geometry engineered for rapid on-site assembly'
        ]
      }
    },
    {
      id: 'fraxinus',
      code: 'PRJ-04',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #1C2330 0%, #0E121B 58%, #2C2218 100%)',
      bg: {
        title: 'Fraxinus',
        categoryLabel: 'Обществени и офис',
        tag: 'Модерна сградна обвивка',
        summary: 'Индивидуални детайли за архитектурна облицовка и високопрецизно остъкляване.',
        description: 'Инженерно решение за съвременна сградна обвивка с изразителна геометрия. Екипът ни разработи индивидуална подконструкция и скрити монтажни възли за облицовъчните панели и фасадните остъклявания.',
        system: 'Индивидуална облицовка & Остъкляване',
        location: 'България',
        scope: 'Индивидуални 3D възли & Спецификация',
        focus: 'Архитектурна геометрия & Скрит монтаж',
        highlights: [
          'Проектиране на скрити носещи подконструкции, запазващи чистите линии на архитектурата',
          'Контрол на линейните температурни разширения и фугите между разнородни материали',
          'Интеграция на отводняване и вентилационни отвори без визуално нарушаване на фасадата'
        ]
      },
      en: {
        title: 'Fraxinus',
        categoryLabel: 'Commercial & Public',
        tag: 'Modern Building Envelope',
        summary: 'Custom architectural cladding and bespoke glazing interface details with concealed fixings.',
        description: 'Tailored building envelope engineering for a distinctive contemporary structure. We engineered custom sub-frames and concealed mounting assemblies uniting bespoke architectural cladding with crisp flush glazing.',
        system: 'Custom Architectural Cladding & Glazing',
        location: 'Bulgaria',
        scope: 'Bespoke 3D Detailing & System Specification',
        focus: 'Clean Geometry & Concealed Fixings',
        highlights: [
          'Concealed sub-frame engineering preserving crisp shadow gaps and architectural lines',
          'Thermal expansion joints calculated across multi-material façade transitions',
          'Hidden drainage and ventilation paths integrated seamlessly into the cladding rhythm'
        ]
      }
    },
    {
      id: 'euromaster',
      code: 'PRJ-05',
      category: 'industrial',
      image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #161E29 0%, #0C1017 58%, #261E15 100%)',
      bg: {
        title: 'Euromaster',
        categoryLabel: 'Индустриални',
        tag: 'Търговско-сервизен комплекс',
        summary: 'Корпоративен фасаден инженеринг и енергийно ефективна термична обвивка.',
        description: 'Техническо проектиране и Value Engineering за корпоративен търговско-сервизен комплекс. Решенията отговарят на строгите стандарти за корпоративна идентичност, висока износоустойчивост и ниски експлоатационни разходи.',
        system: 'Корпоративна композитна & Стъклена фасада',
        location: 'България',
        scope: 'Фасаден инженеринг & Оптимизация',
        focus: 'Корпоративен стандарт & Енергоспестяване',
        highlights: [
          'Точно съответствие с корпоративния бранд гайд чрез прецизни касетъчни обшивки и витрини',
          'Оптимизирана топлоизолационна обвивка, намаляваща разходите за отопление и охлаждане',
          'Надеждни детайли около сервизни портали, козирки и зони с интензивен трафик'
        ]
      },
      en: {
        title: 'Euromaster',
        categoryLabel: 'Industrial',
        tag: 'Commercial & Service Complex',
        summary: 'Corporate façade engineering and high-durability thermal building envelope.',
        description: 'Technical engineering and Value Engineering for a corporate commercial-service complex. The façade assembly delivers strict brand precision, heavy-duty durability, and lowered operational energy consumption.',
        system: 'Corporate Composite Cladding & Showroom Glazing',
        location: 'Bulgaria',
        scope: 'Façade Engineering & Value Optimization',
        focus: 'Brand Precision & Thermal Efficiency',
        highlights: [
          'Exact alignment with corporate identity using precision cassette cladding and wide-span glazing',
          'Thermally optimized envelope lowering HVAC loads across showroom and service bays',
          'Reinforced detailing around high-traffic service portals and entrance canopies'
        ]
      }
    },
    {
      id: 'suhata-reka',
      code: 'PRJ-06',
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #1B222E 0%, #0E121A 58%, #2E2318 100%)',
      bg: {
        title: 'Частна къща „Сухата река“',
        categoryLabel: 'Жилищни',
        tag: 'Частна резиденция, София',
        summary: 'Минималистично едроформатно остъкляване и индивидуални фасадни възли без видими рамки.',
        description: 'Бутиков фасаден инженеринг за частна резиденция в София. Акцентът е поставен върху ултратънки плъзгащи системи със скрити прагове, ъглово структурно остъкляване и безпроблемна връзка между интериора и двора.',
        system: 'Минималистични плъзгащи системи & Едроформатни стъкла',
        location: 'София, България',
        scope: 'Индивидуални възли & Технически консултации',
        focus: 'Скрити прагове & Максимална прозрачност',
        highlights: [
          'Интегрирани скрити прагове и линейно отводняване на нивото на готовия под',
          'Статически и термични изчисления за едроформатни тройни стъклопакети с висока маса',
          'Безшевно съчетаване на алуминиеви дограми, топлоизолация и декоративна фасадна облицовка'
        ]
      },
      en: {
        title: 'Private House "Suhata Reka"',
        categoryLabel: 'Residential',
        tag: 'Private Residence, Sofia',
        summary: 'Minimalist large-format glazing and bespoke frameless façade nodes.',
        description: 'Boutique façade engineering for a luxury private residence in Sofia. Centered on ultra-slim sliding glass systems with flush recessed tracks, structural corner glazing, and seamless indoor-outdoor continuity.',
        system: 'Minimalist Sliding Systems & Large-Format Glazing',
        location: 'Sofia, Bulgaria',
        scope: 'Bespoke Detailing & Technical Advisory',
        focus: 'Flush Thresholds & Maximum Transparency',
        highlights: [
          'Zero-threshold recessed floor tracks with integrated linear slot drainage',
          'Structural and thermal engineering for oversized triple-glazed architectural units',
          'Seamless detailing between minimal frames, insulation layers, and natural cladding'
        ]
      }
    },
    {
      id: 'cherni-vrah',
      code: 'PRJ-07',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #17202C 0%, #0D1119 58%, #282017 100%)',
      bg: {
        title: 'Проект „Черни връх“',
        categoryLabel: 'Обществени и офис',
        tag: 'Многофункционална сграда, бул. Черни връх',
        summary: 'Градска вентилируема фасада и акустично остъкляване на ключов столичен булевард.',
        description: 'Фасаден инженеринг за съвременна многофункционална сграда на бул. „Черни връх“ в София. Проектът решава предизвикателствата на интензивния градски шум чрез специализирани акустични стъклопакети и вентилируема фасадна система.',
        system: 'Вентилируема фасада & Акустично остъкляване',
        location: 'бул. Черни връх, София',
        scope: 'Работен проект, Акустика & Контрол',
        focus: 'Шумоизолация & Градска устойчивост',
        highlights: [
          'Акустично остъкляване с висок индекс Rw за тишина и комфорт над натоварен булевард',
          'Координация на търговски партер с витринни окачени фасади и горни вентилируеми нива',
          'Противопожарни бариери във вентилируемата кухина по най-високи европейски норми'
        ]
      },
      en: {
        title: 'Project Cherni Vrah',
        categoryLabel: 'Commercial & Public',
        tag: 'Mixed-Use Building, Cherni Vrah Blvd',
        summary: 'Urban ventilated façade and high-attenuation acoustic glazing on a prime Sofia boulevard.',
        description: 'Building envelope engineering for a contemporary mixed-use development on Cherni Vrah Blvd in Sofia. Engineered specifically to mitigate heavy urban traffic noise through acoustic laminated glazing and a refined ventilated rainscreen.',
        system: 'Ventilated Façade & Acoustic Glazing',
        location: 'Cherni Vrah Blvd, Sofia',
        scope: 'Working Design, Acoustics & QA Review',
        focus: 'Acoustic Attenuation & Urban Envelope',
        highlights: [
          'High-Rw acoustic laminated glazing packages shielding interiors from boulevard traffic',
          'Coordinated detailing across double-height retail glazing and upper ventilated elevations',
          'Engineered ventilated cavity fire-barriers compliant with European safety standards'
        ]
      }
    },
    {
      id: 'residential-sofia',
      code: 'PRJ-08',
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      gradient: 'linear-gradient(135deg, #19212E 0%, #0E121B 58%, #2B2117 100%)',
      bg: {
        title: 'Жилищна сграда, София',
        categoryLabel: 'Жилищни',
        tag: 'Жилищна сграда, София',
        summary: 'Енергийно ефективна жилищна сградна обвивка с прецизни монтажни възли и слънцезащита.',
        description: 'Инженерно проектиране и консултации за модерна жилищна сграда в София. Фокусът е върху дълготрайността на фасадната система, елиминирането на термомостове по балкони и лоджии и безупречния монтаж на дограмите.',
        system: 'Енергийно ефективна жилищна обвивка',
        location: 'София, България',
        scope: 'Фасадни детайли & Технически надзор',
        focus: 'Нискоенергиен стандарт & Дълготрайност',
        highlights: [
          'Прецизни детайли за монтаж на дограма в зоната на топлоизолацията с паронепропускливи ленти',
          'Хидроизолационни и отводнителни възли по тераси, парапети и фасадни отвори',
          'Балансирано съотношение между остъклена площ, естествена светлина и топлинни загуби'
        ]
      },
      en: {
        title: 'Residential Building, Sofia',
        categoryLabel: 'Residential',
        tag: 'Residential Building, Sofia',
        summary: 'Energy-efficient residential building envelope with airtight window interfaces and thermal detailing.',
        description: 'Building envelope engineering and technical consulting for a contemporary residential building in Sofia. Focused on long-term façade durability, thermal-bridge elimination across balconies, and airtight window installation details.',
        system: 'Energy-Efficient Residential Envelope',
        location: 'Sofia, Bulgaria',
        scope: 'Envelope Detailing & Site Supervision',
        focus: 'Low-Energy Living & Long-Term Durability',
        highlights: [
          'Airtight 3-layer sealing tapes and thermally broken window mounting in the insulation plane',
          'Precision waterproofing and drainage details at terraces, balustrades, and sills',
          'Balanced window-to-wall ratio optimizing daylight comfort and winter heat retention'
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
      card.setAttribute('aria-label', `${data.title} — ${t('projects.specsBtn')}`);

      card.innerHTML = `
        <div class="project-media" style="background: ${project.gradient};">
          <img src="${project.image}" alt="${escapeHtml(data.title)}" loading="lazy" decoding="async">
          <div class="project-media-gradient"></div>
          <div class="project-badges">
            <span class="project-code mono">${project.code}</span>
            <span class="project-cat-pill mono">${escapeHtml(data.categoryLabel)}</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-tag mono">${escapeHtml(data.tag)}</div>
          <h3 class="project-title">${escapeHtml(data.title)}</h3>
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

    modalCode.textContent = `${project.code} // ${currentLang === 'bg' ? 'ТЕХНИЧЕСКА СПЕЦИФИКАЦИЯ' : 'TECHNICAL SPECS'}`;
    modalMedia.style.background = project.gradient;
    modalImg.style.display = 'block';
    modalImg.src = project.image;
    modalImg.alt = data.title;
    modalImg.onerror = () => {
      modalImg.style.display = 'none';
    };

    modalCategory.textContent = data.categoryLabel;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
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
      const refTitle = project[currentLang].title;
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
