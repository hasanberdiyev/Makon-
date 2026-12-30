export interface Dictionary {
  brand: {
    name: string;
    tagline: string;
    region: string;
    sampleNotice: string;
  };
  nav: {
    home: string;
    studio: string;
    projects: string;
    services: string;
    process: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    admin: string;
  };
  meta: {
    homeTitle: string;
    homeDesc: string;
    studioTitle: string;
    studioDesc: string;
    projectsTitle: string;
    projectsDesc: string;
    servicesTitle: string;
    servicesDesc: string;
    processTitle: string;
    processDesc: string;
    contactTitle: string;
    contactDesc: string;
    adminTitle: string;
    notFoundTitle: string;
  };
  home: {
    heroKicker: string;
    heroHeadline: string;
    heroLead: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    introEyebrow: string;
    introHeading: string;
    introBody: string;
    introLink: string;
    featuredEyebrow: string;
    featuredHeading: string;
    featuredLink: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesLink: string;
    philosophyEyebrow: string;
    philosophyQuote: string;
    philosophyBody: string;
    pillars: Array<{ num: string; title: string; text: string }>;
    processEyebrow: string;
    processHeading: string;
    processLink: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
    sampleLabel: string;
  };
  studio: {
    eyebrow: string;
    heading: string;
    lead: string;
    storyHeading: string;
    storyP1: string;
    storyP2: string;
    philosophyHeading: string;
    philosophyText: string;
    valuesHeading: string;
    values: Array<{ num: string; title: string; desc: string }>;
    teamHeading: string;
    teamNote: string;
    approachHeading: string;
    approachItems: Array<{ title: string; desc: string }>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    lead: string;
    sampleBanner: string;
    filters: {
      all: string;
      residential: string;
      commercial: string;
      architecture: string;
    };
    emptyState: string;
    loadingState: string;
    errorState: string;
    retry: string;
    viewProject: string;
    areaUnit: string;
    sampleTag: string;
  };
  projectDetail: {
    backToProjects: string;
    location: string;
    category: string;
    year: string;
    area: string;
    overview: string;
    concept: string;
    materials: string;
    gallery: string;
    related: string;
    discussCta: string;
    notFound: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
    sampleDisclaimer: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    lead: string;
    deliverables: string;
    discussService: string;
    fullScopeNote: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    lead: string;
    outputLabel: string;
    steps: Array<{
      num: string;
      title: string;
      summary: string;
      details: string;
      output: string;
    }>;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectTypeLabel: string;
    projectTypes: Record<string, string>;
    areaLabel: string;
    areaPlaceholder: string;
    contactMethodLabel: string;
    contactMethods: {
      telegram: string;
      phone: string;
      email: string;
    };
    descriptionLabel: string;
    descriptionPlaceholder: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    submitAnother: string;
    errorGeneric: string;
    validation: {
      name: string;
      phone: string;
      email: string;
      description: string;
    };
    infoHeading: string;
    telegramLabel: string;
    telegramHandle: string;
    phoneInfoLabel: string;
    phonePlaceholderValue: string;
    addressLabel: string;
    addressPlaceholderValue: string;
    hoursLabel: string;
    hoursValue: string;
    mapTitle: string;
    mapNote: string;
  };
  footer: {
    statement: string;
    navigation: string;
    services: string;
    contact: string;
    rights: string;
    demoNote: string;
  };
  notFound: {
    code: string;
    heading: string;
    body: string;
    homeButton: string;
    projectsButton: string;
  };
}

export const uz: Dictionary = {
  brand: {
    name: 'MAKON',
    tagline: 'Makon. Shakl. Ma’no.',
    region: 'Toshkent · O‘zbekiston',
    sampleNotice: 'Namuna',
  },
  nav: {
    home: 'Bosh sahifa',
    studio: 'Studiya',
    projects: 'Loyihalar',
    services: 'Xizmatlar',
    process: 'Jarayon',
    contact: 'Aloqa',
    cta: 'Bog‘lanish',
    menu: 'Menyu',
    close: 'Yopish',
    admin: 'Admin',
  },
  meta: {
    homeTitle: 'MAKON — Arxitektura va interyer dizayni studiyasi',
    homeDesc: 'Biz ma’no kasb etuvchi makonlar yaratamiz. O‘zbekistonda minimalist arxitektura, interyer dizayni va to‘liq qurilish xizmatlari.',
    studioTitle: 'Studiya — MAKON',
    studioDesc: 'MAKON studiyasining falsafasi, qadriyatlari, yondashuvi va tahrirlanadigan jamoa profillari.',
    projectsTitle: 'Loyihalar — MAKON',
    projectsDesc: 'Turar-joy, tijoriy va arxitektura yo‘nalishidagi namuna loyihalar galereyasi.',
    servicesTitle: 'Xizmatlar — MAKON',
    servicesDesc: 'Interyer dizayni, arxitektura, 3D vizualizatsiya, ta’mirlash va qurilish hamda mebel stilizatsiyasi.',
    processTitle: 'Jarayon — MAKON',
    processDesc: 'Birinchi maslahatdan yakuniy topshirishgacha bo‘lgan 7 bosqichli hamkorlik jarayoni.',
    contactTitle: 'Aloqa — MAKON',
    contactDesc: 'Loyihangizni muhokama qilish uchun MAKON studiyasiga murojaat qiling.',
    adminTitle: 'Boshqaruv — MAKON',
    notFoundTitle: 'Sahifa topilmadi — MAKON',
  },
  home: {
    heroKicker: 'Arxitektura · Interyer · Qurilish',
    heroHeadline: 'Biz ma’no kasb etuvchi makonlar yaratamiz.',
    heroLead:
      'O‘zbekiston iqlimi va ruhiga mos sokin, muvozanatli arxitektura va interyer loyihalarini konsepsiyadan to‘liq amalga oshirishgacha olib boramiz.',
    heroPrimaryCta: 'Loyihalarni ko‘rish',
    heroSecondaryCta: 'Maslahat olish',
    introEyebrow: 'Studiya haqida',
    introHeading: 'Sokinlik, tabiiy yorug‘lik va aniq nisbatlar.',
    introBody:
      'MAKON — ortiqcha bezaklardan voz kechib, shakl, faktura va inson qulayligiga tayanadigan mustaqil arxitektura va qurilish studiyasi. Har bir loyiha joy xususiyati va egasining hayot tarzidan boshlanadi.',
    introLink: 'Studiya bilan tanishish',
    featuredEyebrow: 'Tanlangan ishlar',
    featuredHeading: 'Namuna loyihalar',
    featuredLink: 'Barcha loyihalar',
    servicesEyebrow: 'Yo‘nalishlar',
    servicesHeading: 'Xizmatlar',
    servicesLink: 'Barcha xizmatlar',
    philosophyEyebrow: 'Falsafa',
    philosophyQuote: 'Yaxshi arxitektura o‘zini ko‘z-ko‘z qilmaydi — u yashash uchun sokin zamin yaratadi.',
    philosophyBody:
      'Biz vaqt o‘tishi bilan eskiradigan urflarga emas, balki tabiiy tosh, yog‘och, ohakli suvoq va kun yorug‘ligining uzoq umrli uyg‘unligiga tayanamiz.',
    pillars: [
      {
        num: '01',
        title: 'Makon',
        text: 'Joyning tabiiy yorug‘ligi, shamol yo‘nalishi va kunlik harakat mantiqini birinchi o‘ringa qo‘yamiz.',
      },
      {
        num: '02',
        title: 'Shakl',
        text: 'Aniq geometriya va tinch proporsiyalar orqali vizual shovqinsiz muhit shakllantiramiz.',
      },
      {
        num: '03',
        title: 'Ma’no',
        text: 'Har bir detal texnik va estetik vazifaga ega bo‘lib, uzoq yillar davomida qiymatini yo‘qotmaydi.',
      },
    ],
    processEyebrow: 'Hamkorlik tartibi',
    processHeading: 'G‘oyadan topshirishgacha',
    processLink: 'To‘liq jarayon',
    ctaEyebrow: 'Yangi loyiha',
    ctaHeading: 'Loyihangizni birgalikda muhokama qilaylik.',
    ctaBody:
      'Yangi uy, kvartira yoki tijoriy makon haqida qisqacha ma’lumot qoldiring. Biz siz bilan qulay usulda bog‘lanib, dastlabki uchrashuvni belgilaymiz.',
    ctaButton: 'Ariza qoldirish',
    sampleLabel: 'Namuna loyiha',
  },
  studio: {
    eyebrow: 'MAKON studiyasi',
    heading: 'Arxitektura — bu vaqt, yorug‘lik va material o‘rtasidagi suhbat.',
    lead:
      'Biz O‘zbekistonda zamonaviy turar-joy va tijoriy makonlarni loyihalash, muhandislik hujjatlarini tayyorlash hamda to‘liq qurilish jarayonini bir tizimda boshqaramiz.',
    storyHeading: 'Yondashuv tarixi',
    storyP1:
      'MAKON g‘oyasi oddiy kuzatuvdan tug‘ilgan: ko‘plab chiroyli loyihalar chizmadan qurilish maydoniga o‘tishda o‘z yaxlitligini yo‘qotadi. Shuning uchun biz dizayn va amalga oshirishni ajratmasdan, bitta mas’ul jamoa sifatida ishlaymiz.',
    storyP2:
      'Mintaqamizning yorqin quyoshi, qadimiy hovli tuzilmasi va mahalliy tosh-suvoq madaniyati bizning zamonaviy minimalist tilimizga asos bo‘ladi.',
    philosophyHeading: 'Dizayn falsafasi',
    philosophyText:
      'Biz kamroq, lekin puxtaroq qarorlar qabul qilamiz. Har bir eshik tutqichi, deraza chuqurligi va yoritish chizig‘i umumiy kompozitsiyaga xizmat qiladi.',
    valuesHeading: 'Asosiy qadriyatlar',
    values: [
      {
        num: '01',
        title: 'Aniq proporsiyalar',
        desc: 'Go‘zallik qimmat bezaklarda emas, balki xona balandligi, ochiqlik va ritm muvozanatida namoyon bo‘ladi.',
      },
      {
        num: '02',
        title: 'Halol materiallar',
        desc: 'Travertin, eman, yong‘oq, ohakli suvoq va zig‘ir kabi vaqt sinovidan o‘tadigan tabiiy yuzalarni tanlaymiz.',
      },
      {
        num: '03',
        title: 'Iqlimga moslik',
        desc: 'Chuqur soyali ayvonlar, tabiiy shamollatish va issiqlikni saqlovchi yechimlar loyiha boshidan hisoblanadi.',
      },
      {
        num: '04',
        title: 'Ijro intizomi',
        desc: 'Chizmadagi har bir g‘oya aniq texnik tugun, smeta va mualliflik nazorati bilan mustahkamlanadi.',
      },
    ],
    teamHeading: 'Jamoa profillari',
    teamNote:
      'Quyidagi kartalar tahrirlanadigan namuna profillardir. Admin bo‘limi orqali haqiqiy jamoa a’zolarini kiritishingiz mumkin.',
    approachHeading: 'Ish uslubimiz',
    approachItems: [
      {
        title: 'Bitta yaxlit jarayon',
        desc: 'Arxitektor, interyer dizayner va muhandis birinchi kundan hamkorlikda ishlaydi.',
      },
      {
        title: 'Shaffof hujjatlar',
        desc: 'Har bir bosqich kelishilgan texnik albom va nazorat jadvali bilan yopiladi.',
      },
      {
        title: 'Haqiqiy namunalar',
        desc: 'Yakuniy rang va faktura qarorlari faqat real tosh, yog‘och va mato namunalari asosida qabul qilinadi.',
      },
    ],
  },
  projects: {
    eyebrow: 'Portfolio',
    heading: 'Loyihalar',
    lead: 'Turar-joy, tijoriy makonlar va zamonaviy arxitektura bo‘yicha namunaviy konsepsiyalar to‘plami.',
    sampleBanner: 'Eslatma: ko‘rsatilgan ishlar studiya estetikasini namoyish etish uchun kiritilgan namuna loyihalardir.',
    filters: {
      all: 'Barchasi',
      residential: 'Turar-joy',
      commercial: 'Tijoriy',
      architecture: 'Arxitektura',
    },
    emptyState: 'Bu toifada hozircha loyihalar mavjud emas.',
    loadingState: 'Loyihalar yuklanmoqda...',
    errorState: 'Loyihalarni yuklashda xatolik yuz berdi.',
    retry: 'Qayta urinish',
    viewProject: 'Batafsil',
    areaUnit: 'm²',
    sampleTag: 'Namuna',
  },
  projectDetail: {
    backToProjects: 'Barcha loyihalarga qaytish',
    location: 'Joylashuv',
    category: 'Toifa',
    year: 'Yil',
    area: 'Maydon',
    overview: 'Loyiha haqida',
    concept: 'Konsepsiya va yondashuv',
    materials: 'Asosiy materiallar',
    gallery: 'Galereya',
    related: 'O‘xshash loyihalar',
    discussCta: 'Shu uslubdagi loyihani muhokama qilish',
    notFound: 'So‘ralgan loyiha topilmadi.',
    closeLightbox: 'Yopish',
    prevImage: 'Oldingi rasm',
    nextImage: 'Keyingi rasm',
    sampleDisclaimer: 'Namuna loyiha — studiya uslubi va taqdimot tuzilmasini ko‘rsatish uchun.',
  },
  services: {
    eyebrow: 'Imkoniyatlarimiz',
    heading: 'Xizmatlar',
    lead: 'Birinchi eskizdan to‘liq qurilish va yakuniy mebel joylashtirishgacha bo‘lgan beshta asosiy yo‘nalish.',
    deliverables: 'Natijalar va hujjatlar',
    discussService: 'Ushbu xizmat bo‘yicha bog‘lanish',
    fullScopeNote: 'Har bir loyiha uchun ish hajmi va muddati dastlabki uchrashuvda aniqlanadi.',
  },
  process: {
    eyebrow: 'Ish jarayoni',
    heading: 'Yetti bosqichli hamkorlik',
    lead: 'Loyihani tushunarli, osoyishta va nazorat ostida olib borish uchun aniq bosqichlarga ajratilgan tizim.',
    outputLabel: 'Bosqich natijasi',
    steps: [
      {
        num: '01',
        title: 'Dastlabki maslahat',
        summary: 'Ob’yekt, maqsadlar va hamkorlik shartlari bilan tanishish.',
        details:
          'Uchrashuv yoki onlayn suhbatda sizning ehtiyojlaringiz, kutilayotgan muddat va byudjet doirasini muhokama qilamiz.',
        output: 'Hamkorlik rejasi va tijoriy taklif',
      },
      {
        num: '02',
        title: 'Brif va o‘lchovlar',
        summary: 'Batafsil texnik topshiriq tuzish va ob’yekt o‘lchovlarini olish.',
        details:
          'Xonalar, muhandislik nuqtalari va tabiiy yorug‘lik yo‘nalishi aniq qayd etiladi, barcha oilaviy yoki biznes ssenariylari yoziladi.',
        output: 'O‘lchov chizmasi va tasdiqlangan brif',
      },
      {
        num: '03',
        title: 'Konsepsiya yaratish',
        summary: 'Rejalashtirish yechimlari va umumiy me’moriy kayfiyatni shakllantirish.',
        details:
          'Bir nechta mantiqiy rejalashtirish variantlari ishlab chiqilib, materiallar va ranglar yo‘nalishi kelishiladi.',
        output: 'Tasdiqlangan reja va moodboard',
      },
      {
        num: '04',
        title: 'Dizayn va vizualizatsiya',
        summary: 'Har bir xonaning hajmi, yoritishi va fakturasini aniq ko‘rsatish.',
        details:
          'Asosiy xonalar va fasadlar uchun tabiiy yorug‘likka asoslangan fotorealistik 3D tasvirlar tayyorlanadi.',
        output: 'To‘liq 3D vizualizatsiya to‘plami',
      },
      {
        num: '05',
        title: 'Texnik hujjatlar',
        summary: 'Qurilish brigadasi uchun xatosiz ishchi chizmalar albomi.',
        details:
          'Demontaj, montaj, elektr, yoritish, santexnika, pol va shift rejalari hamda individual mebel detallari ishlab chiqiladi.',
        output: 'Ishchi chizmalar albomi va spetsifikatsiya',
      },
      {
        num: '06',
        title: 'Qurilish va nazorat',
        summary: 'Chizmalarning maydonda aniq bajarilishini muntazam kuzatish.',
        details:
          'Pudratchilar bilan texnik masalalarni yechamiz, materiallar xaridini tasdiqlaymiz va belgilangan jadvalni nazorat qilamiz.',
        output: 'Muntazam mualliflik nazorati hisobotlari',
      },
      {
        num: '07',
        title: 'Yakuniy topshirish',
        summary: 'Mebel, yoritish va dekor o‘rnatilib, tayyor makonni topshirish.',
        details:
          'Oxirgi sifat tekshiruvidan so‘ng barcha hujjatlar, kafolatlar va foydalanish bo‘yicha tavsiyalar bilan ob’yekt topshiriladi.',
        output: 'Foydalanishga tayyor makon',
      },
    ],
    ctaHeading: 'Birinchi qadamdan boshlaylikmi?',
    ctaBody: 'Dastlabki suhbatda loyihangiz hajmi va maqbul hamkorlik tartibini aniqlab beramiz.',
    ctaButton: 'Uchrashuv belgilash',
  },
  contact: {
    eyebrow: 'Aloqa',
    heading: 'Loyihangiz haqida so‘zlab bering.',
    lead: 'Yangi turar-joy, tijoriy makon yoki arxitektura loyihasi bo‘yicha murojaat qiling.',
    formTitle: 'Ariza qoldirish',
    nameLabel: 'Ismingiz',
    namePlaceholder: 'Ism va familiyangiz',
    phoneLabel: 'Telefon raqam',
    phonePlaceholder: '+998 90 000 00 00',
    emailLabel: 'Elektron pochta',
    emailPlaceholder: 'ism@example.uz',
    projectTypeLabel: 'Loyiha turi',
    projectTypes: {
      interior: 'Interyer dizayni',
      architecture: 'Arxitektura va eksteryer',
      visualization: '3D vizualizatsiya',
      construction: 'Ta’mirlash va qurilish',
      furniture: 'Mebel va stilizatsiya',
      other: 'Boshqa savol',
    },
    areaLabel: 'Taxminiy maydon (ixtiyoriy)',
    areaPlaceholder: 'Masalan, 180 m²',
    contactMethodLabel: 'Qulay aloqa usuli',
    contactMethods: {
      telegram: 'Telegram',
      phone: 'Telefon',
      email: 'Email',
    },
    descriptionLabel: 'Loyiha tavsifi',
    descriptionPlaceholder: 'Joylashuv, maqsad va taxminiy muddat haqida qisqacha yozing...',
    submitButton: 'Arizani yuborish',
    submitting: 'Yuborilmoqda...',
    successTitle: 'Arizangiz qabul qilindi',
    successBody: 'Ma’lumotlaringiz ma’lumotlar bazasida saqlandi. Tez orada tanlagan aloqa usulingiz orqali javob beramiz.',
    submitAnother: 'Yana ariza yuborish',
    errorGeneric: 'So‘rovni saqlab bo‘lmadi. Iltimos, ma’lumotlarni tekshirib qayta urinib ko‘ring.',
    validation: {
      name: 'Iltimos, kamida 2 ta harfdan iborat ism kiriting.',
      phone: 'Iltimos, amaldagi telefon raqam kiriting.',
      email: 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.',
      description: 'Loyiha haqida kamida 10 ta belgi kiriting.',
    },
    infoHeading: 'Studiya ma’lumotlari',
    telegramLabel: 'Telegram',
    telegramHandle: '@makon_studio_uz (Namuna)',
    phoneInfoLabel: 'Telefon',
    phonePlaceholderValue: '+998 (__) ___-__-__ (Namuna)',
    addressLabel: 'Manzil',
    addressPlaceholderValue: 'Toshkent sh., manzil joylashtiriladi',
    hoursLabel: 'Ish vaqti',
    hoursValue: 'Dushanba — Shanba, 10:00 – 19:00',
    mapTitle: 'Xarita joyi',
    mapNote: 'Studiya manzili tasdiqlangach, interaktiv xarita bu yerda aks ettiriladi.',
  },
  footer: {
    statement: 'Makon. Shakl. Ma’no.',
    navigation: 'Bo‘limlar',
    services: 'Xizmatlar',
    contact: 'Bog‘lanish',
    rights: 'MAKON. Barcha huquqlar himoyalangan.',
    demoNote: 'Namuna kontent · O‘zbekiston',
  },
  notFound: {
    code: '404',
    heading: 'Ushbu sahifa topilmadi.',
    body: 'Manzil o‘zgargan yoki o‘chirilgan bo‘lishi mumkin. Bosh sahifa yoki loyihalar bo‘limiga o‘ting.',
    homeButton: 'Bosh sahifa',
    projectsButton: 'Loyihalarni ko‘rish',
  },
};

export const ru: Dictionary = {
  brand: {
    name: 'MAKON',
    tagline: 'Пространство. Форма. Смысл.',
    region: 'Ташкент · Узбекистан',
    sampleNotice: 'Пример',
  },
  nav: {
    home: 'Главная',
    studio: 'Студия',
    projects: 'Проекты',
    services: 'Услуги',
    process: 'Процесс',
    contact: 'Контакты',
    cta: 'Обсудить проект',
    menu: 'Меню',
    close: 'Закрыть',
    admin: 'Админ',
  },
  meta: {
    homeTitle: 'MAKON — Студия архитектуры и дизайна интерьера',
    homeDesc: 'Мы создаём пространства со смыслом. Минималистичная архитектура, дизайн интерьера и строительство в Узбекистане.',
    studioTitle: 'Студия — MAKON',
    studioDesc: 'Философия, ценности, подход к работе и редактируемые профили команды студии MAKON.',
    projectsTitle: 'Проекты — MAKON',
    projectsDesc: 'Портфолио демонстрационных проектов в категориях жилые, коммерческие и архитектура.',
    servicesTitle: 'Услуги — MAKON',
    servicesDesc: 'Дизайн интерьера, архитектура и экстерьер, 3D-визуализация, ремонт и строительство, мебель и стилизация.',
    processTitle: 'Процесс — MAKON',
    processDesc: 'Семь понятных этапов работы от первой консультации до финальной передачи объекта.',
    contactTitle: 'Контакты — MAKON',
    contactDesc: 'Свяжитесь со студией MAKON, чтобы обсудить будущий проект в Узбекистане.',
    adminTitle: 'Управление — MAKON',
    notFoundTitle: 'Страница не найдена — MAKON',
  },
  home: {
    heroKicker: 'Архитектура · Интерьер · Строительство',
    heroHeadline: 'Мы создаём пространства со смыслом.',
    heroLead:
      'Проектируем и реализуем спокойные, выверенные интерьеры и современную архитектуру, отвечающую климату и характеру Узбекистана.',
    heroPrimaryCta: 'Смотреть проекты',
    heroSecondaryCta: 'Получить консультацию',
    introEyebrow: 'О студии',
    introHeading: 'Тишина, естественный свет и чистые пропорции.',
    introBody:
      'MAKON — независимая студия архитектуры, дизайна интерьера и реализации. Мы отказываемся от декоративной избыточности в пользу формы, тактильных материалов и долговременного комфорта.',
    introLink: 'О нашей студии',
    featuredEyebrow: 'Избранное',
    featuredHeading: 'Примеры проектов',
    featuredLink: 'Все проекты',
    servicesEyebrow: 'Направления',
    servicesHeading: 'Услуги',
    servicesLink: 'Все услуги',
    philosophyEyebrow: 'Философия',
    philosophyQuote: 'Настоящая архитектура не стремится удивить — она создаёт спокойный фон для жизни.',
    philosophyBody:
      'Мы опираемся не на мимолётные тренды, а на долговечную гармонию природного камня, дерева, известковой штукатурки и дневного света.',
    pillars: [
      {
        num: '01',
        title: 'Пространство',
        text: 'Начинаем с движения солнца, естественной вентиляции и логики повседневных сценариев.',
      },
      {
        num: '02',
        title: 'Форма',
        text: 'Выстраиваем спокойную геометрию и пропорции, свободные от визуального шума.',
      },
      {
        num: '03',
        title: 'Смысл',
        text: 'Каждая деталь выполняет конструктивную и эстетическую роль и сохраняет ценность годами.',
      },
    ],
    processEyebrow: 'Как мы работаем',
    processHeading: 'От идеи до передачи ключей',
    processLink: 'Весь процесс',
    ctaEyebrow: 'Новый проект',
    ctaHeading: 'Давайте обсудим ваше пространство.',
    ctaBody:
      'Расскажите кратко о доме, квартире или коммерческом объекте. Мы свяжемся удобным способом и согласуем первую встречу.',
    ctaButton: 'Оставить заявку',
    sampleLabel: 'Пример проекта',
  },
  studio: {
    eyebrow: 'Студия MAKON',
    heading: 'Архитектура — это диалог между временем, светом и материалом.',
    lead:
      'В Узбекистане мы объединяем проектирование, инженерную документацию и полное сопровождение строительства в единую систему.',
    storyHeading: 'История подхода',
    storyP1:
      'Идея MAKON возникла из простого наблюдения: многие сильные проекты теряют цельность на пути от чертежа к стройке. Поэтому дизайн и реализация у нас не разделены.',
    storyP2:
      'Яркое солнце региона, логика внутреннего двора и культура работы с камнем и штукатуркой формируют наш спокойный современный язык.',
    philosophyHeading: 'Философия дизайна',
    philosophyText:
      'Мы принимаем меньше, но точнее выверенных решений. От глубины оконного откоса до линии света — всё подчинено единой композиции.',
    valuesHeading: 'Ценности студии',
    values: [
      {
        num: '01',
        title: 'Выверенные пропорции',
        desc: 'Гармония рождается не из дорогого декора, а из равновесия высоты, воздуха и ритма.',
      },
      {
        num: '02',
        title: 'Честные материалы',
        desc: 'Выбираем травертин, дуб, орех, известковую штукатурку и натуральный лён.',
      },
      {
        num: '03',
        title: 'Уважение к климату',
        desc: 'Глубокие террасы, естественная тень и тепловой комфорт закладываются в самом начале.',
      },
      {
        num: '04',
        title: 'Дисциплина реализации',
        desc: 'Каждая идея закреплена техническим узлом, расчётом и регулярным авторским надзором.',
      },
    ],
    teamHeading: 'Профили команды',
    teamNote:
      'Карточки ниже являются редактируемыми примерами профилей. Настоящих специалистов можно добавить через панель администратора.',
    approachHeading: 'Наш подход',
    approachItems: [
      {
        title: 'Единый цикл',
        desc: 'Архитектор, дизайнер интерьеров и инженер работают вместе с первого дня.',
      },
      {
        title: 'Прозрачная документация',
        desc: 'Каждый этап закрывается согласованным альбомом и графиком контроля.',
      },
      {
        title: 'Живые образцы',
        desc: 'Все решения по оттенкам и фактурам принимаются только по реальным образцам материалов.',
      },
    ],
  },
  projects: {
    eyebrow: 'Портфолио',
    heading: 'Проекты',
    lead: 'Подборка демонстрационных концепций в жилой, коммерческой и архитектурной категориях.',
    sampleBanner: 'Примечание: представленные работы являются примерами проектов для демонстрации стиля студии.',
    filters: {
      all: 'Все',
      residential: 'Жилые',
      commercial: 'Коммерческие',
      architecture: 'Архитектура',
    },
    emptyState: 'В этой категории пока нет проектов.',
    loadingState: 'Загрузка проектов...',
    errorState: 'Не удалось загрузить проекты.',
    retry: 'Повторить',
    viewProject: 'Открыть',
    areaUnit: 'м²',
    sampleTag: 'Пример',
  },
  projectDetail: {
    backToProjects: 'Назад ко всем проектам',
    location: 'Локация',
    category: 'Категория',
    year: 'Год',
    area: 'Площадь',
    overview: 'О проекте',
    concept: 'Концепция и подход',
    materials: 'Основные материалы',
    gallery: 'Галерея',
    related: 'Похожие проекты',
    discussCta: 'Обсудить похожий проект',
    notFound: 'Проект не найден.',
    closeLightbox: 'Закрыть',
    prevImage: 'Предыдущее фото',
    nextImage: 'Следующее фото',
    sampleDisclaimer: 'Пример проекта — для демонстрации подачи и визуального языка студии.',
  },
  services: {
    eyebrow: 'Направления работы',
    heading: 'Услуги',
    lead: 'Пять ключевых дисциплин: от первого эскиза до полной реализации и финальной стилизации пространства.',
    deliverables: 'Состав работы',
    discussService: 'Обсудить услугу',
    fullScopeNote: 'Объём работ и сроки формируются индивидуально после первой консультации.',
  },
  process: {
    eyebrow: 'Этапы сотрудничества',
    heading: 'Семь шагов реализации',
    lead: 'Последовательный и прозрачный путь, позволяющий спокойно пройти весь процесс строительства.',
    outputLabel: 'Результат этапа',
    steps: [
      {
        num: '01',
        title: 'Первичная консультация',
        summary: 'Знакомство с объектом, задачами и форматом сотрудничества.',
        details:
          'На встрече или онлайн обсуждаем цели, ориентировочные сроки, ожидания по эстетике и бюджет.',
        output: 'План работы и коммерческое предложение',
      },
      {
        num: '02',
        title: 'Бриф и обмеры',
        summary: 'Составление технического задания и точные замеры объекта.',
        details:
          'Фиксируем геометрию помещений, инженерные выводы, стороны света и жизненные сценарии.',
        output: 'Обмерный план и утверждённый бриф',
      },
      {
        num: '03',
        title: 'Разработка концепции',
        summary: 'Поиск планировочного решения и архитектурного настроения.',
        details:
          'Предлагаем логичные варианты зонирования и формируем палитру природных материалов.',
        output: 'Утверждённая планировка и мудборд',
      },
      {
        num: '04',
        title: 'Дизайн и визуализация',
        summary: 'Проработка объёмов, фактур и сценариев освещения.',
        details:
          'Создаём реалистичные 3D-кадры всех ключевых помещений и фасадов в естественном свете.',
        output: 'Альбом 3D-визуализаций',
      },
      {
        num: '05',
        title: 'Техническая документация',
        summary: 'Полный комплект рабочих чертежей для строителей.',
        details:
          'Выполняем планы перегородок, электрики, света, сантехники, отделки и эскизы заказной мебели.',
        output: 'Рабочий альбом и спецификации',
      },
      {
        num: '06',
        title: 'Строительство и надзор',
        summary: 'Контроль точного воплощения решений на площадке.',
        details:
          'Сопровождаем подрядчиков, проверяем узлы, согласовываем выкрасы и следим за соблюдением графика.',
        output: 'Отчёты регулярного авторского надзора',
      },
      {
        num: '07',
        title: 'Финальная передача',
        summary: 'Комплектация, стилизация и приёмка готового пространства.',
        details:
          'Проводим итоговый контроль качества, расставляем мебель и свет, передаём полный пакет документации.',
        output: 'Готовое к жизни пространство',
      },
    ],
    ctaHeading: 'Начнём с первого разговора?',
    ctaBody: 'На первичной консультации мы определим оптимальный формат работы для вашего объекта.',
    ctaButton: 'Назначить встречу',
  },
  contact: {
    eyebrow: 'Контакты',
    heading: 'Расскажите о вашем проекте.',
    lead: 'Свяжитесь с нами по вопросам жилого, коммерческого или архитектурного проектирования.',
    formTitle: 'Оставить заявку',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Имя и фамилия',
    phoneLabel: 'Телефон',
    phonePlaceholder: '+998 90 000 00 00',
    emailLabel: 'Электронная почта',
    emailPlaceholder: 'name@example.uz',
    projectTypeLabel: 'Тип проекта',
    projectTypes: {
      interior: 'Дизайн интерьера',
      architecture: 'Архитектура и экстерьер',
      visualization: '3D-визуализация',
      construction: 'Ремонт и строительство',
      furniture: 'Мебель и стилизация',
      other: 'Другой запрос',
    },
    areaLabel: 'Примерная площадь (необязательно)',
    areaPlaceholder: 'Например, 180 м²',
    contactMethodLabel: 'Предпочтительный способ связи',
    contactMethods: {
      telegram: 'Telegram',
      phone: 'Телефон',
      email: 'Email',
    },
    descriptionLabel: 'Описание проекта',
    descriptionPlaceholder: 'Кратко опишите локацию, задачу и желаемые сроки...',
    submitButton: 'Отправить заявку',
    submitting: 'Отправка...',
    successTitle: 'Заявка получена',
    successBody: 'Ваше сообщение сохранено в системе. Мы свяжемся с вами выбранным способом в ближайшее время.',
    submitAnother: 'Отправить ещё одну заявку',
    errorGeneric: 'Не удалось сохранить заявку. Проверьте поля и попробуйте ещё раз.',
    validation: {
      name: 'Пожалуйста, укажите имя (минимум 2 символа).',
      phone: 'Пожалуйста, введите корректный номер телефона.',
      email: 'Пожалуйста, введите корректный адрес почты.',
      description: 'Пожалуйста, опишите проект (минимум 10 символов).',
    },
    infoHeading: 'Контакты студии',
    telegramLabel: 'Telegram',
    telegramHandle: '@makon_studio_uz (Пример)',
    phoneInfoLabel: 'Телефон',
    phonePlaceholderValue: '+998 (__) ___-__-__ (Пример)',
    addressLabel: 'Адрес',
    addressPlaceholderValue: 'г. Ташкент, адрес будет указан',
    hoursLabel: 'Часы работы',
    hoursValue: 'Понедельник — Суббота, 10:00 – 19:00',
    mapTitle: 'Интерактивная карта',
    mapNote: 'После подтверждения адреса студии здесь появится встроенная карта.',
  },
  footer: {
    statement: 'Пространство. Форма. Смысл.',
    navigation: 'Разделы',
    services: 'Услуги',
    contact: 'Связь',
    rights: 'MAKON. Все права защищены.',
    demoNote: 'Демонстрационные материалы · Узбекистан',
  },
  notFound: {
    code: '404',
    heading: 'Страница не найдена.',
    body: 'Возможно, адрес был изменён или удалён. Вернитесь на главную или перейдите к проектам.',
    homeButton: 'На главную',
    projectsButton: 'Смотреть проекты',
  },
};
