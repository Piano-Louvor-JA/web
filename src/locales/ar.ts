// AR locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'قريبًا',
    cancel: 'إلغاء',
    apply: 'تطبيق',
    on: 'مُفعَّل',
    off: 'مُعطَّل'
  },
  community: {
    edits: {
      title: 'تعديلاتي',
      empty: 'لم تقم بعد بتعديل أي ترنيمة من الفهرس.',
      musicLabel: 'ترنيمة #{id}',
      publish: 'نشر التصحيح',
      delete: 'حذف',
      published: 'تم نشر التصحيح — بانتظار المجلس.',
      publishFailed: 'تعذّر النشر: {error}',
      statusPublished: 'منشورة',
      statusDraft: 'مسودة'
    }
  },
  nav: {
    main: 'التنقل الرئيسي',
    home: 'الرئيسية',
    albums: 'مركز الوسائط',
    liturgy: 'الطقوس',
    bible: 'الكتاب المقدس',
    community: 'المجتمع',
    utilities: 'الأدوات',
    settings: 'الإعدادات'
  },
  popupCount: {
    label: 'الشاشات',
    tooltip: 'اختيار شاشات العرض'
  },
  monitors: {
    selectScreens: 'اختيار الشاشات',
    hint: 'حدّد الشاشات التي يُعرض عليها الميزة. عدد الشاشات المتاحة يأتي من الإعدادات ← العرض والشاشات.',
    screenLabel: 'شاشة {index}',
    selectedCount: 'تم اختيار {count}'
  },
  popupControls: {
    closeAll: 'إغلاق كل الشاشات',
    openScreens: 'فتح شاشات العرض',
    clearScreen: 'تفريغ شاشة العرض'
  },
  eula: {
    title: 'اتفاقية ترخيص استخدام البرنامج',
    intro:
      'قبل المتابعة، اقرأ ووافق على شروط اتفاقية ترخيص الاستخدام (EULA) لتطبيق LouvorJA - PIANO.',
    accept: 'أوافق على الشروط',
    decline: 'لا أوافق',
    scrollHint: 'مرّر للأسفل لقراءة الاتفاقية كاملة',
    version: 'الإصدار',
    fullTextA11y: 'النص الكامل للترخيص',
    confirmTitle: 'هل أنت متأكد؟',
    confirmMessage: 'إن لم توافق على الشروط فلن تستطيع استخدام التطبيق. هل تريد الرفض فعلًا؟',
    confirmYes: 'نعم، أرفض',
    confirmNo: 'رجوع',
    exitMessage: 'لم توافق على شروط EULA. لا يمكن استخدام التطبيق. يمكنك إغلاق هذه الصفحة.'
  },
  mobile: {
    desktopOnly: {
      title: 'متاح على سطح المكتب فقط',
      description: 'هذه الميزة متاحة فقط في نسخة سطح المكتب من Louvor JA.',
      actionLabel: 'العودة إلى الرئيسية',
      dismiss: 'تجاهل',
      hint: 'استخدم تطبيق سطح المكتب للوصول إلى هذه الميزة.'
    },
    projection: {
      desktopOnly: {
        title: 'متاح على سطح المكتب فقط',
        description: 'العرض متاح فقط في نسخة سطح المكتب من Louvor JA.',
        actionLabel: 'العودة إلى الرئيسية',
        dismiss: 'تجاهل',
        hint: 'استخدم تطبيق سطح المكتب للعرض.'
      }
    }
  },
  uiZoom: {
    label: 'تكبير الواجهة',
    zoomIn: 'زيادة التكبير',
    zoomOut: 'تقليل التكبير'
  },
  countdown: {
    title: 'العدّاد',
    backToUtilities: 'العودة إلى الأدوات',
    mode: 'الوضع',
    modeHint: 'التبديل بين الوضع العادي ووضع مدرسة السبت',
    modeSabbath: 'مدرسة السبت',
    config: 'إعدادات العدّاد',
    personalize: 'تخصيص',
    projecting: 'قيد العرض',
    start: 'بدء',
    pause: 'إيقاف مؤقت',
    reset: 'إعادة ضبط',
    save: 'حفظ',
    addMinute: '+1 دقيقة',
    subMinute: '-1 دقيقة',
    addFiveMinutes: '+5 دقائق',
    subFiveMinutes: '-5 دقائق',
    sabbathSchedule: 'جدول مدرسة السبت',
    sabbathScheduleHint: 'حدّد وقت الانتهاء (إلزامي) ووقت البدء اختياريًا',
    scheduleEndOnly: 'الانتهاء فقط',
    scheduleStartEnd: 'البدء والانتهاء'
  },
  sync: {
    downloadQueue: {
      title: 'التنزيلات',
      clearFinished: 'مسح المكتملة',
      retry: 'إعادة المحاولة',
      cancel: 'إلغاء'
    }
  },
  palcoCloud: {
    idle: 'في انتظار المحتوى…',
    onlineHint: 'فيديو عبر الإنترنت: افتحه في نافذة المشغل (التلفاز لا يشغّل روابط الصفحات).',
    audioLocal: 'صوت محلي',
    videoLocal: 'فيديو محلي',
    openPopupSuffix: 'افتحه في نافذة المشغل',
    notProjectable: 'محتوى غير قابل للعرض على هذه الشاشة',

    audioUnavailable: 'غير متوفر للتلفاز عبر المتصفح (الملف على حاسوب المشغل فقط).'
  },
  fallbacks: {
    noTitle: 'بدون عنوان',
    confirmDeleteCollection: 'حذف المجموعة "{name}" وجميع أغانيها؟',
    confirmDeleteMusic: 'حذف الأغنية "{name}"؟',

    slidesLjaMissing: "لم يتم العثور على 'slides.lja' في ملف .slja"
  },
  operator: {
    escapeTitle: 'إنهاء العرض؟',
    escapeMessage: 'يوجد عرض نشط. هل تريد الإنهاء الآن؟',
    escapeConfirm: 'إنهاء'
  },
  languages: {
    ptBR: 'البرتغالية',
    en: 'الإنجليزية',
    es: 'الإسبانية',
    ru: 'الروسية',
    uk: 'الأوكرانية',
    fr: 'الفرنسية',
    ja: 'اليابانية',
    ko: 'الكورية',
    zh: 'الصينية',
    tr: 'التركية',
    ar: 'العربية',
    hi: 'الهندية',
    it: 'الإيطالية',
    nl: 'الهولندية',
    pl: 'البولندية',
  },
}
