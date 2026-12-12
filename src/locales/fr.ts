// FR locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Bientôt disponible',
    cancel: 'Annuler',
    apply: 'Appliquer',
    on: 'Activé',
    off: 'Désactivé'
  },
  community: {
    edits: {
      title: 'Mes éditions',
      empty: "Vous n'avez encore édité aucun morceau du catalogue.",
      musicLabel: 'Morceau #{id}',
      publish: 'Publier la correction',
      delete: 'Supprimer',
      published: 'Correction publiée — en attente du conseil.',
      publishFailed: 'Impossible de publier : {error}',
      statusPublished: 'Publiée',
      statusDraft: 'Brouillon'
    }
  },
  nav: {
    main: 'Navigation principale',
    home: 'Accueil',
    albums: 'Centre multimédia',
    liturgy: 'Liturgie',
    bible: 'Bible',
    community: 'Communauté',
    utilities: 'Utilitaires',
    settings: 'Paramètres'
  },
  popupCount: {
    label: 'Écrans',
    tooltip: 'Sélectionner les écrans de projection'
  },
  monitors: {
    selectScreens: 'Sélectionner les écrans',
    hint: 'Cochez les écrans où la fonction doit être projetée. Le nombre disponible se règle dans Paramètres → Projection & Écrans.',
    screenLabel: 'Écran {index}',
    selectedCount: '{count} sélectionné(s)'
  },
  popupControls: {
    closeAll: 'Fermer tous les écrans',
    openScreens: 'Ouvrir les écrans de projection',
    clearScreen: "Effacer l'écran de projection"
  },
  eula: {
    title: 'Contrat de licence logicielle',
    intro:
      'Avant de continuer, lisez et acceptez les termes du contrat de licence (EULA) de LouvorJA - PIANO.',
    accept: "J'accepte les termes",
    decline: 'Je refuse',
    scrollHint: "Faites défiler pour lire l'intégralité du contrat",
    version: 'Version',
    fullTextA11y: 'Texte complet de la licence',
    confirmTitle: 'Êtes-vous sûr ?',
    confirmMessage:
      "Si vous n'acceptez pas les termes, vous ne pourrez pas utiliser l'application. Voulez-vous vraiment refuser ?",
    confirmYes: 'Oui, refuser',
    confirmNo: 'Retour',
    exitMessage:
      "Vous n'avez pas accepté les termes du EULA. L'application ne peut pas être utilisée. Vous pouvez fermer cette page."
  },
  mobile: {
    desktopOnly: {
      title: 'Disponible uniquement sur ordinateur',
      description:
        'Cette fonctionnalité est disponible uniquement dans la version ordinateur de Louvor JA.',
      actionLabel: "Retour à l'accueil",
      dismiss: 'Ignorer',
      hint: "Utilisez l'application ordinateur pour accéder à cette fonctionnalité."
    },
    projection: {
      desktopOnly: {
        title: 'Disponible uniquement sur ordinateur',
        description:
          'La projection est disponible uniquement dans la version ordinateur de Louvor JA.',
        actionLabel: "Retour à l'accueil",
        dismiss: 'Ignorer',
        hint: "Utilisez l'application ordinateur pour projeter."
      }
    }
  },
  uiZoom: {
    label: "Zoom de l'interface",
    zoomIn: 'Agrandir le zoom',
    zoomOut: 'Réduire le zoom'
  },
  countdown: {
    title: 'Compteur',
    backToUtilities: 'Retour aux Utilitaires',
    mode: 'Mode',
    modeHint: "Bascule entre le mode standard et l'École du Sabbat",
    modeSabbath: 'École du Sabbat',
    config: 'Paramètres du compteur',
    personalize: 'Personnaliser',
    projecting: 'Projection en cours',
    start: 'Démarrer',
    pause: 'Pause',
    reset: 'Réinitialiser',
    save: 'Enregistrer',
    addMinute: '+1 min',
    subMinute: '-1 min',
    addFiveMinutes: '+5 min',
    subFiveMinutes: '-5 min',
    sabbathSchedule: 'Programmation École du Sabbat',
    sabbathScheduleHint: "Définissez l'heure de fin (obligatoire) et éventuellement celle de début",
    scheduleEndOnly: 'Fin uniquement',
    scheduleStartEnd: 'Début et fin'
  },
  sync: {
    downloadQueue: {
      title: 'Téléchargements',
      clearFinished: 'Effacer les terminés',
      retry: 'Réessayer',
      cancel: 'Annuler'
    }
  },
  palcoCloud: {
    idle: 'En attente de contenu…',
    onlineHint:
      "Vidéo en ligne : ouvrez-la dans la fenêtre de l'opérateur (la TV ne lit pas les liens de page).",
    audioLocal: 'Audio local',
    videoLocal: 'Vidéo locale',
    openPopupSuffix: "ouvrez-la dans la fenêtre de l'opérateur",
    notProjectable: 'Contenu non projetable sur cet écran',

    audioUnavailable:
      "indisponible pour la TV via navigateur (fichier uniquement sur l'ordinateur de l'opérateur)."
  },
  fallbacks: {
    noTitle: 'Sans titre',
    confirmDeleteCollection: 'Supprimer la collection « {name} » et TOUTES ses chansons ?',
    confirmDeleteMusic: 'Supprimer la chanson « {name} » ?',

    slidesLjaMissing: "'slides.lja' introuvable dans le fichier .slja"
  },
  operator: {
    escapeTitle: 'Terminer la projection ?',
    escapeMessage: 'Une projection est active. Terminer maintenant ?',
    escapeConfirm: 'Terminer'
  },
  languages: {
    ptBR: 'Portugais',
    en: 'Anglais',
    es: 'Espagnol',
    ru: 'Russe',
    uk: 'Ukrainien',
    fr: 'Français',
    ja: 'Japonais',
    ko: 'Coréen',
    zh: 'Chinois',
    tr: 'Turc',
    ar: 'Arabe',
    hi: 'Hindi',
    it: 'Italien',
    nl: 'Néerlandais',
    pl: 'Polonais',
  },
}
