export default {
  app: {
    name: 'Louvor JA',
    nameLouvor: 'Louvor',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Em breve',
    cancel: 'Cancelar',
    apply: 'Aplicar',
    on: 'Ligado',
    off: 'Desligado'
  },
  community: {
    edits: {
      title: 'Minhas Edições',
      empty: 'Você ainda não editou nenhuma música do catálogo.',
      musicLabel: 'Música #{id}',
      publish: 'Publicar correção',
      delete: 'Excluir',
      published: 'Correção publicada — aguardando o concilio.',
      publishFailed: 'Não foi possível publicar: {error}',
      statusPublished: 'Publicada',
      statusDraft: 'Rascunho'
    }
  },
  nav: {
    main: 'Navegação principal',
    home: 'Início',
    albums: 'Central de Mídia',
    liturgy: 'Liturgia',
    bible: 'Bíblia',
    community: 'Comunidade',
    utilities: 'Utilitários',
    settings: 'Configurações'
  },
  popupCount: {
    label: 'Telas',
    tooltip: 'Selecionar telas de projeção'
  },
  monitors: {
    selectScreens: 'Selecionar telas',
    hint: 'Marque as telas onde o recurso deve ser projetado. A quantidade disponível vem de Configurações → Projeção & Telas.',
    screenLabel: 'Tela {index}',
    selectedCount: '{count} selecionada(s)'
  },
  popupControls: {
    closeAll: 'Fechar todas as telas',
    openScreens: 'Abrir telas de projeção',
    clearScreen: 'Limpar tela de projeção'
  },
  eula: {
    title: 'Licença de Uso do Software',
    intro:
      'Antes de continuar, leia e aceite os termos da licença de uso (EULA) do LouvorJA - PIANO.',
    accept: 'Aceito os termos',
    decline: 'Não aceito',
    scrollHint: 'Role para baixo para ler todo o termo',
    version: 'Versão',
    fullTextA11y: 'Texto completo da licença',
    confirmTitle: 'Tem certeza?',
    confirmMessage:
      'Se você não aceitar os termos, não poderá utilizar o aplicativo. Deseja realmente recusar?',
    confirmYes: 'Sim, recusar',
    confirmNo: 'Voltar',
    exitMessage:
      'Você não aceitou os termos do EULA. O aplicativo não pode ser utilizado. Você pode fechar esta página.'
  },
  mobile: {
    desktopOnly: {
      title: 'Disponível apenas no desktop',
      description: 'Esta funcionalidade está disponível somente na versão desktop do Louvor JA.',
      actionLabel: 'Voltar ao início',
      dismiss: 'Dispensar',
      hint: 'Use o aplicativo desktop para acessar este recurso.'
    },
    projection: {
      desktopOnly: {
        title: 'Disponível apenas no desktop',
        description: 'A projeção está disponível somente na versão desktop do Louvor JA.',
        actionLabel: 'Voltar ao início',
        dismiss: 'Dispensar',
        hint: 'Use o aplicativo desktop para projetar.'
      }
    }
  },
  uiZoom: {
    label: 'Zoom da interface',
    zoomIn: 'Aumentar zoom',
    zoomOut: 'Diminuir zoom'
  },
  countdown: {
    title: 'Contador',
    backToUtilities: 'Voltar para Utilitários',
    mode: 'Modo',
    modeHint: 'Alterna entre modo padrão e Escola Sabatina',
    modeSabbath: 'Escola Sabatina',
    config: 'Configurações do contador',
    personalize: 'Personalizar',
    projecting: 'Projetando',
    start: 'Iniciar',
    pause: 'Pausar',
    reset: 'Reiniciar',
    save: 'Salvar',
    addMinute: '+1 min',
    subMinute: '-1 min',
    addFiveMinutes: '+5 min',
    subFiveMinutes: '-5 min',
    sabbathSchedule: 'Agendamento Escola Sabatina',
    sabbathScheduleHint: 'Defina o horário de término (obrigatório) e opcionalmente o de início',
    scheduleEndOnly: 'Apenas término',
    scheduleStartEnd: 'Início e término'
  },
  sync: {
    downloadQueue: {
      title: 'Downloads',
      clearFinished: 'Limpar concluídos',
      retry: 'Tentar de novo',
      cancel: 'Cancelar'
    }
  },
  palcoCloud: {
    idle: 'Aguardando conteúdo…',
    onlineHint: 'Vídeo online: abra no popup do operador (TV não reproduz links de página).',
    audioLocal: 'Áudio local',
    videoLocal: 'Vídeo local',
    openPopupSuffix: 'abra no popup do operador',
    notProjectable: 'Conteúdo não projetável nesta tela',

    audioUnavailable: 'indisponível para TV via browser (arquivo só no computador do operador).'
  },
  fallbacks: {
    noTitle: 'Sem título',
    confirmDeleteCollection: 'Excluir a coletânea "{name}" e TODAS as suas músicas?',
    confirmDeleteMusic: 'Excluir a música "{name}"?',

    slidesLjaMissing: "Slides 'slides.lja' não encontrados no arquivo .slja"
  },
  operator: {
    escapeTitle: 'Encerrar projeção?',
    escapeMessage: 'Há uma projeção ativa. Encerrar agora?',
    escapeConfirm: 'Encerrar'
  },
  languages: {
    ptBR: 'Português (Brasil)',
    en: 'Inglês',
    es: 'Espanhol',
    ru: 'Russo',
    uk: 'Ucraniano',
    fr: 'Francês',
    ja: 'Japonês',
    ko: 'Coreano',
    zh: 'Chinês',
    tr: 'Turco',
    ar: 'Árabe',
    hi: 'Híndi',
    it: 'Italiano',
    nl: 'Holandês',
    pl: 'Polonês',
  },
}
