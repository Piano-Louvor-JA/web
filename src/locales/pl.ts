export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Wkrótce',
    cancel: 'Anuluj',
    apply: 'Zastosuj',
    on: 'Włączone',
    off: 'Wyłączone'
  },
  community: {
    edits: {
      title: 'Moje poprawki',
      empty: 'Nie edytowano jeszcze żadnej pieśni z katalogu.',
      musicLabel: 'Pieśń #{id}',
      publish: 'Opublikuj poprawkę',
      delete: 'Usuń',
      published: 'Poprawka opublikowana — oczekuje na zatwierdzenie rady.',
      publishFailed: 'Nie można opublikować: {error}',
      statusPublished: 'Opublikowano',
      statusDraft: 'Szkic'
    }
  },
  nav: {
    main: 'Nawigacja główna',
    home: 'Strona główna',
    albums: 'Centrum multimediów',
    liturgy: 'Liturgia',
    bible: 'Biblia',
    community: 'Społeczność',
    utilities: 'Narzędzia',
    settings: 'Ustawienia'
  },
  popupCount: {
    label: 'Ekrany',
    tooltip: 'Wybierz ekrany projekcji'
  },
  monitors: {
    selectScreens: 'Wybierz ekrany',
    hint: 'Zaznacz monitory, na których ma być wyświetlany materiał.',
    screenLabel: 'Ekran {index}',
    selectedCount: 'Wybrano: {count}'
  },
  popupControls: {
    closeAll: 'Zamknij wszystkie ekrany',
    openScreens: 'Otwórz ekrany projekcji',
    clearScreen: 'Wyczyść ekran projekcji'
  },
  eula: {
    title: 'Umowa licencyjna oprogramowania',
    intro:
      'Przed kontynuowaniem prosimy przeczytać i zaakceptować warunki licencji oprogramowania.',
    accept: 'Akceptuję warunki',
    decline: 'Nie akceptuję',
    scrollHint: 'Przewiń w dół, aby przeczytać całość warunków',
    version: 'Wersja',
    fullTextA11y: 'Pełny tekst licencji',
    confirmTitle: 'Czy na pewno?',
    confirmMessage: 'Bez akceptacji warunków korzystanie z aplikacji nie będzie możliwe.',
    confirmYes: 'Tak, odrzuć',
    confirmNo: 'Wstecz',
    exitMessage: 'Warunki EULA nie zostały zaakceptowane. Aplikacja nie może kontynuować.'
  },
  mobile: {
    desktopOnly: {
      title: 'Tylko na komputerze',
      description: 'Ta funkcja jest dostępna tylko w wersji komputerowej aplikacji.',
      actionLabel: 'Powrót do strony głównej',
      dismiss: 'Zamknij',
      hint: 'Niektóre funkcje projekcji wymagają aplikacji komputerowej.'
    },
    projection: {
      desktopOnly: {
        title: 'Tylko na komputerze',
        description: 'Projekcja jest dostępna tylko w komputerowej wersji Louvor JA.',
        actionLabel: 'Powrót do strony głównej',
        dismiss: 'Zamknij',
        hint: 'Użyj aplikacji komputerowej do projekcji.'
      }
    }
  },
  uiZoom: {
    label: 'Powiększenie strony',
    zoomIn: 'Powiększ',
    zoomOut: 'Pomniejsz'
  },
  countdown: {
    title: 'Odliczanie',
    backToUtilities: 'Powrót do narzędzi',
    mode: 'Tryb',
    modeHint: 'Przełącz między trybem standardowym a trybem szkoły sobotniej',
    modeSabbath: 'Szkoła sobotnia',
    config: 'Ustawienia odliczania',
    personalize: 'Dostosuj',
    projecting: 'Trwa projekcja',
    start: 'Start',
    pause: 'Pauza',
    reset: 'Resetuj',
    save: 'Zapisz',
    addMinute: '+1 min',
    subMinute: '-1 min',
    addFiveMinutes: '+5 min',
    subFiveMinutes: '-5 min',
    sabbathSchedule: 'Harmonogram szkoły sobotniej',
    sabbathScheduleHint:
      'Ustaw godzinę zakończenia (wymagane) oraz opcjonalnie godzinę rozpoczęcia',
    scheduleEndOnly: 'Tylko zakończenie',
    scheduleStartEnd: 'Początek i koniec'
  },
  sync: {
    downloadQueue: {
      title: 'Pobieranie',
      clearFinished: 'Wyczyść ukończone',
      retry: 'Spróbuj ponownie',
      cancel: 'Anuluj'
    }
  },
  palcoCloud: {
    idle: 'Oczekiwanie na treść…',
    onlineHint: 'Film online: otwórz w oknie operatora (telewizor nie odtwarza linków do stron).',
    audioLocal: 'Lokalne audio',
    videoLocal: 'Lokalne wideo',
    openPopupSuffix: 'otwórz w oknie operatora',
    notProjectable: 'Treść nie do wyświetlenia na tym ekranie',

    audioUnavailable: 'niedostępne dla TV przez przeglądarkę (plik tylko na komputerze operatora).'
  },
  fallbacks: {
    noTitle: 'Bez tytułu',
    confirmDeleteCollection: 'Usunąć kolekcję "{name}" i WSZYSTKIE jej pieśni?',
    confirmDeleteMusic: 'Usunąć pieśń "{name}"?',

    slidesLjaMissing: "Nie znaleziono 'slides.lja' w pliku .slja"
  },
  operator: {
    escapeTitle: 'Zakończyć projekcję?',
    escapeMessage: 'Trwa projekcja. Zakończyć teraz?',
    escapeConfirm: 'Zakończ'
  },
  languages: {
    ptBR: 'Portugalski',
    en: 'Angielski',
    es: 'Hiszpański',
    ru: 'Rosyjski',
    uk: 'Ukraiński',
    fr: 'Francuski',
    ja: 'Japoński',
    ko: 'Koreański',
    zh: 'Chiński',
    tr: 'Turecki',
    ar: 'Arabski',
    hi: 'Hindi',
    it: 'Włoski',
    nl: 'Niderlandzki',
    pl: 'Polski',
  },
}
