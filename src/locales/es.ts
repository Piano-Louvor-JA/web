export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Próximamente',
    cancel: 'Cancelar',
    apply: 'Aplicar',
    on: 'Activado',
    off: 'Desactivado'
  },
  community: {
    edits: {
      title: 'Mis ediciones',
      empty: 'Aún no has editado ninguna canción del catálogo.',
      musicLabel: 'Canción #{id}',
      publish: 'Publicar corrección',
      delete: 'Eliminar',
      published: 'Corrección publicada — esperando el concilio.',
      publishFailed: 'No se pudo publicar: {error}',
      statusPublished: 'Publicada',
      statusDraft: 'Borrador'
    }
  },
  nav: {
    main: 'Navegación principal',
    home: 'Inicio',
    albums: 'Centro de Medios',
    liturgy: 'Liturgia',
    bible: 'Biblia',
    community: 'Comunidad',
    utilities: 'Utilidades',
    settings: 'Configuración'
  },
  popupCount: {
    label: 'Pantallas',
    tooltip: 'Seleccionar pantallas de proyección'
  },
  monitors: {
    selectScreens: 'Seleccionar pantallas',
    hint: 'Marca los monitores donde el recurso debe proyectarse.',
    screenLabel: 'Pantalla {index}',
    selectedCount: '{count} seleccionada(s)'
  },
  popupControls: {
    closeAll: 'Cerrar todas las pantallas',
    openScreens: 'Abrir pantallas de proyección',
    clearScreen: 'Limpiar pantalla de proyección'
  },
  eula: {
    title: 'Licencia de Uso del Software',
    intro: 'Antes de continuar, lea y acepte los términos de la licencia de uso.',
    accept: 'Acepto los términos',
    decline: 'No acepto',
    scrollHint: 'Desplácese hacia abajo para leer todo el término',
    version: 'Versión',
    fullTextA11y: 'Texto completo de la licencia',
    confirmTitle: '¿Está seguro?',
    confirmMessage: 'Si no acepta los términos, no podrá utilizar la aplicación.',
    confirmYes: 'Sí, rechazar',
    confirmNo: 'Volver',
    exitMessage: 'No aceptó los términos del EULA. La aplicación no puede continuar.'
  },
  mobile: {
    desktopOnly: {
      title: 'Solo desktop',
      description: 'Este recurso está disponible solo en la versión de escritorio.',
      actionLabel: 'Volver al inicio',
      dismiss: 'Cerrar',
      hint: 'Algunos recursos de proyección requieren la aplicación de escritorio.'
    },
    projection: {
      desktopOnly: {
        title: 'Solo desktop',
        description: 'La proyección está disponible solo en la versión de escritorio de Louvor JA.',
        actionLabel: 'Volver al inicio',
        dismiss: 'Descartar',
        hint: 'Use la aplicación de escritorio para proyectar.'
      }
    }
  },
  uiZoom: {
    label: 'Zoom de página',
    zoomIn: 'Aumentar zoom',
    zoomOut: 'Disminuir zoom'
  },
  countdown: {
    title: 'Cuenta regresiva',
    backToUtilities: 'Volver a Utilidades',
    mode: 'Modo',
    modeHint: 'Alternar entre modo estándar y Escuela Sabática',
    modeSabbath: 'Escuela Sabática',
    config: 'Configuración del contador',
    personalize: 'Personalizar',
    projecting: 'Proyectando',
    start: 'Iniciar',
    pause: 'Pausar',
    reset: 'Reiniciar',
    save: 'Guardar',
    addMinute: '+1 min',
    subMinute: '-1 min',
    addFiveMinutes: '+5 min',
    subFiveMinutes: '-5 min',
    sabbathSchedule: 'Agenda Escuela Sabática',
    sabbathScheduleHint: 'Defina la hora de término (obligatorio) y opcionalmente la de inicio',
    scheduleEndOnly: 'Solo término',
    scheduleStartEnd: 'Inicio y término'
  },
  sync: {
    downloadQueue: {
      title: 'Descargas',
      clearFinished: 'Limpiar finalizadas',
      retry: 'Reintentar',
      cancel: 'Cancelar'
    }
  },
  palcoCloud: {
    idle: 'Esperando contenido…',
    onlineHint:
      'Vídeo en línea: ábrelo en la ventana del operador (la TV no reproduce enlaces de página).',
    audioLocal: 'Audio local',
    videoLocal: 'Vídeo local',
    openPopupSuffix: 'ábrelo en la ventana del operador',
    notProjectable: 'Contenido no proyectable en esta pantalla',

    audioUnavailable:
      'no disponible para TV vía navegador (archivo solo en la computadora del operador).'
  },
  fallbacks: {
    noTitle: 'Sin título',
    confirmDeleteCollection: '¿Eliminar la colección "{name}" y TODAS sus canciones?',
    confirmDeleteMusic: '¿Eliminar la canción "{name}"?',

    slidesLjaMissing: "No se encontró 'slides.lja' en el archivo .slja"
  },
  operator: {
    escapeTitle: '¿Finalizar proyección?',
    escapeMessage: 'Hay una proyección activa. ¿Finalizar ahora?',
    escapeConfirm: 'Finalizar'
  },
  languages: {
    ptBR: 'Portugués',
    en: 'Inglés',
    es: 'Español',
    ru: 'Ruso',
    uk: 'Ucraniano',
    fr: 'Francés',
    ja: 'Japonés',
    ko: 'Coreano',
    zh: 'Chino',
    tr: 'Turco',
    ar: 'Árabe',
    hi: 'Hindi',
    it: 'Italiano',
    nl: 'Neerlandés',
    pl: 'Polaco',
  },
}
