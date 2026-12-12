// TR locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Yakında',
    cancel: 'İptal',
    apply: 'Uygula',
    on: 'Açık',
    off: 'Kapalı'
  },
  community: {
    edits: {
      title: 'Düzenlemelerim',
      empty: 'Katalogda henüz bir ilahi düzenlemediniz.',
      musicLabel: 'İlahi #{id}',
      publish: 'Düzeltmeyi yayınla',
      delete: 'Sil',
      published: 'Düzeltme yayınlandı — konsey onayı bekleniyor.',
      publishFailed: 'Yayınlanamadı: {error}',
      statusPublished: 'Yayınlandı',
      statusDraft: 'Taslak'
    }
  },
  nav: {
    main: 'Ana gezinme',
    home: 'Başlangıç',
    albums: 'Medya merkezi',
    liturgy: 'İbadet programı',
    bible: 'İncil',
    community: 'Topluluk',
    utilities: 'Araçlar',
    settings: 'Ayarlar'
  },
  popupCount: {
    label: 'Ekranlar',
    tooltip: 'Projeksiyon ekranlarını seç'
  },
  monitors: {
    selectScreens: 'Ekranları seç',
    hint: "Özelliğin yansıtılacağı ekranları işaretleyin. Kullanılabilir sayı Ayarlar → Projeksiyon ve Ekranlar'dan belirlenir.",
    screenLabel: 'Ekran {index}',
    selectedCount: '{count} seçildi'
  },
  popupControls: {
    closeAll: 'Tüm ekranları kapat',
    openScreens: 'Projeksiyon ekranlarını aç',
    clearScreen: 'Projeksiyon ekranını temizle'
  },
  eula: {
    title: 'Yazılım Lisans Sözleşmesi',
    intro:
      'Devam etmeden önce LouvorJA - PIANO yazılım lisans sözleşmesini (EULA) okuyup kabul edin.',
    accept: 'Şartları kabul ediyorum',
    decline: 'Kabul etmiyorum',
    scrollHint: 'Tüm sözleşmeyi okumak için aşağı kaydırın',
    version: 'Sürüm',
    fullTextA11y: 'Tüm lisans metni',
    confirmTitle: 'Emin misiniz?',
    confirmMessage:
      'Şartları kabul etmezseniz uygulamayı kullanamazsınız. Gerçekten reddetmek istiyor musunuz?',
    confirmYes: 'Evet, reddet',
    confirmNo: 'Geri',
    exitMessage:
      'EULA şartlarını kabul etmediniz. Uygulama kullanılamaz. Bu sayfayı kapatabilirsiniz.'
  },
  mobile: {
    desktopOnly: {
      title: 'Yalnızca masaüstünde',
      description: 'Bu özellik yalnızca Louvor JA masaüstü sürümünde mevcuttur.',
      actionLabel: 'Ana sayfaya dön',
      dismiss: 'Kapat',
      hint: 'Bu özelliğe erişmek için masaüstü uygulamasını kullanın.'
    },
    projection: {
      desktopOnly: {
        title: 'Yalnızca masaüstünde',
        description: 'Projeksiyon yalnızca Louvor JA masaüstü sürümünde mevcuttur.',
        actionLabel: 'Ana sayfaya dön',
        dismiss: 'Kapat',
        hint: 'Projeksiyon için masaüstü uygulamasını kullanın.'
      }
    }
  },
  uiZoom: {
    label: 'Arayüz yakınlaştırma',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır'
  },
  countdown: {
    title: 'Sayaç',
    backToUtilities: 'Araçlara dön',
    mode: 'Mod',
    modeHint: 'Standart mod ile Sebt Okulu arasında geçiş',
    modeSabbath: 'Sebt Okulu',
    config: 'Sayaç ayarları',
    personalize: 'Özelleştir',
    projecting: 'Projeksiyon sürüyor',
    start: 'Başlat',
    pause: 'Duraklat',
    reset: 'Sıfırla',
    save: 'Kaydet',
    addMinute: '+1 dk',
    subMinute: '-1 dk',
    addFiveMinutes: '+5 dk',
    subFiveMinutes: '-5 dk',
    sabbathSchedule: 'Sebt Okulu Programı',
    sabbathScheduleHint: 'Bitiş saatini (zorunlu) ve isteğe bağlı başlangıç saatini ayarlayın',
    scheduleEndOnly: 'Yalnızca bitiş',
    scheduleStartEnd: 'Başlangıç ve bitiş'
  },
  sync: {
    downloadQueue: {
      title: 'İndir',
      clearFinished: 'Tamamlananları temizle',
      retry: 'Tekrar dene',
      cancel: 'İptal'
    }
  },
  palcoCloud: {
    idle: 'İçerik bekleniyor…',
    onlineHint: 'Çevrimiçi video: operatör penceresinde açın (TV sayfa bağlantılarını oynatmaz).',
    audioLocal: 'Yerel ses',
    videoLocal: 'Yerel video',
    openPopupSuffix: 'operatör penceresinde açın',
    notProjectable: 'Bu ekranda yansıtılabilir içerik yok',

    audioUnavailable:
      'TV için tarayıcı üzerinden kullanılamaz (dosya yalnızca operatör bilgisayarında).'
  },
  fallbacks: {
    noTitle: 'Başlıksız',
    confirmDeleteCollection: '"{name}" derlemesini ve TÜM şarkılarını silmek istiyor musunuz?',
    confirmDeleteMusic: '"{name}" şarkısını silmek istiyor musunuz?',

    slidesLjaMissing: "'slides.lja' .slja dosyasında bulunamadı"
  },
  operator: {
    escapeTitle: 'Projeksiyon sonlandırılsın mı?',
    escapeMessage: 'Aktif bir projeksiyon var. Şimdi sonlandırılsın mı?',
    escapeConfirm: 'Sonlandır'
  },
  languages: {
    ptBR: 'Portekizce',
    en: 'İngilizce',
    es: 'İspanyolca',
    ru: 'Rusça',
    uk: 'Ukraynaca',
    fr: 'Fransızca',
    ja: 'Japonca',
    ko: 'Korece',
    zh: 'Çince',
    tr: 'Türkçe',
    ar: 'Arapça',
    hi: 'Hintçe',
    it: 'İtalyanca',
    nl: 'Felemenkçe',
    pl: 'Lehçe',
  },
}
