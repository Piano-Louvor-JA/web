export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Prossimamente',
    cancel: 'Annulla',
    apply: 'Applica',
    on: 'Attivo',
    off: 'Disattivo'
  },
  community: {
    edits: {
      title: 'Le mie modifiche',
      empty: 'Non hai ancora modificato alcun canto del catalogo.',
      musicLabel: 'Canto #{id}',
      publish: 'Pubblica correzione',
      delete: 'Elimina',
      published: 'Correzione pubblicata — in attesa del consiglio.',
      publishFailed: 'Impossibile pubblicare: {error}',
      statusPublished: 'Pubblicata',
      statusDraft: 'Bozza'
    }
  },
  nav: {
    main: 'Navigazione principale',
    home: 'Home',
    albums: 'Centro multimediale',
    liturgy: 'Liturgia',
    bible: 'Bibbia',
    community: 'Comunità',
    utilities: 'Utilità',
    settings: 'Impostazioni'
  },
  popupCount: {
    label: 'Schermi',
    tooltip: 'Seleziona gli schermi di proiezione'
  },
  monitors: {
    selectScreens: 'Seleziona schermi',
    hint: 'Seleziona i monitor sui quali proiettare la risorsa.',
    screenLabel: 'Schermo {index}',
    selectedCount: '{count} selezionati'
  },
  popupControls: {
    closeAll: 'Chiudi tutti gli schermi',
    openScreens: 'Apri schermi di proiezione',
    clearScreen: 'Cancella schermo di proiezione'
  },
  eula: {
    title: 'Contratto di licenza software',
    intro: 'Prima di continuare, leggi e accetta i termini della licenza software.',
    accept: 'Accetto i termini',
    decline: 'Non accetto',
    scrollHint: "Scorri verso il basso per leggere l'intero testo",
    version: 'Versione',
    fullTextA11y: 'Testo completo della licenza',
    confirmTitle: 'Sei sicuro?',
    confirmMessage: "Se non accetti i termini, non potrai utilizzare l'applicazione.",
    confirmYes: 'Sì, rifiuta',
    confirmNo: 'Indietro',
    exitMessage: "Non hai accettato i termini EULA. L'applicazione non può continuare."
  },
  mobile: {
    desktopOnly: {
      title: 'Solo desktop',
      description: "Questa funzione è disponibile solo nella versione desktop dell'app.",
      actionLabel: 'Torna alla home',
      dismiss: 'Chiudi',
      hint: "Alcune funzioni di proiezione richiedono l'app desktop."
    },
    projection: {
      desktopOnly: {
        title: 'Solo desktop',
        description: 'La proiezione è disponibile solo nella versione desktop di Louvor JA.',
        actionLabel: 'Torna alla home',
        dismiss: 'Chiudi',
        hint: "Usa l'app desktop per proiettare."
      }
    }
  },
  uiZoom: {
    label: 'Zoom pagina',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci'
  },
  countdown: {
    title: 'Conto alla rovescia',
    backToUtilities: 'Torna alle utilità',
    mode: 'Modalità',
    modeHint: 'Alterna tra modalità standard e Scuola del Sabato',
    modeSabbath: 'Scuola del Sabato',
    config: 'Impostazioni conto alla rovescia',
    personalize: 'Personalizza',
    projecting: 'In proiezione',
    start: 'Avvia',
    pause: 'Pausa',
    reset: 'Reimposta',
    save: 'Salva',
    addMinute: '+1 min',
    subMinute: '-1 min',
    addFiveMinutes: '+5 min',
    subFiveMinutes: '-5 min',
    sabbathSchedule: 'Programma Scuola del Sabato',
    sabbathScheduleHint: "Imposta l'ora di fine (obbligatoria) e facoltativamente l'ora di inizio",
    scheduleEndOnly: 'Solo fine',
    scheduleStartEnd: 'Inizio e fine'
  },
  sync: {
    downloadQueue: {
      title: 'Download',
      clearFinished: 'Cancella completati',
      retry: 'Riprova',
      cancel: 'Annulla'
    }
  },
  palcoCloud: {
    idle: 'In attesa di contenuti…',
    onlineHint: "Video online: apri nel popup dell'operatore (la TV non riproduce link di pagina).",
    audioLocal: 'Audio locale',
    videoLocal: 'Video locale',
    openPopupSuffix: "apri nel popup dell'operatore",
    notProjectable: 'Contenuto non proiettabile su questo schermo',

    audioUnavailable: "non disponibile per TV via browser (file solo sul computer dell'operatore)."
  },
  fallbacks: {
    noTitle: 'Senza titolo',
    confirmDeleteCollection: 'Eliminare la raccolta "{name}" e TUTTI i suoi brani?',
    confirmDeleteMusic: 'Eliminare il brano "{name}"?',

    slidesLjaMissing: "'slides.lja' non trovato nel file .slja"
  },
  operator: {
    escapeTitle: 'Terminare la proiezione?',
    escapeMessage: "C'è una proiezione attiva. Terminare ora?",
    escapeConfirm: 'Termina'
  },
  languages: {
    ptBR: 'Portoghese',
    en: 'Inglese',
    es: 'Spagnolo',
    ru: 'Russo',
    uk: 'Ucraino',
    fr: 'Francese',
    ja: 'Giapponese',
    ko: 'Coreano',
    zh: 'Cinese',
    tr: 'Turco',
    ar: 'Arabo',
    hi: 'Hindi',
    it: 'Italiano',
    nl: 'Olandese',
    pl: 'Polacco',
  },
}
