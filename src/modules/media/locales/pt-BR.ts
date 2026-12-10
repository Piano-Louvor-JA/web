export default {
  media: {
    hotkeys: {
      help: 'Atalhos do player',
      previous: '← — Slide anterior',
      next: '→ — Próximo slide',
      toggle: 'Espaço — Reproduzir / pausar',
      editing: 'Os atalhos ficam disponíveis fora dos campos de edição e controles.'
    },
    publishRules: {
      title: 'Regras da Comunidade',
      visibleToAll: 'Coletâneas públicas aparecem para toda a rede PIANO.',
      displayName: 'Seu nome de exibição aparece como autor — seu email nunca é exposto.',
      readOnlyCopy: 'Outros usuários podem salvar uma cópia; sua original não é alterada.',
      moderation:
        'Antes de ficar pública, sua coletânea passa pela curadoria. Conteúdo inadequado pode ser reportado e removido depois.',
      ranking: 'Os +10 pts só entram no ranking depois da aprovação da curadoria.',
      showRules: 'Ver regras da comunidade',
      gotIt: 'Entendi',
      linkLabel: 'Regras da comunidade'
    },
    visibility: {
      label: 'Privacidade',
      private: 'Privada',
      public: 'Pública',
      privateHint: 'Somente você vê esta coletânea.',
      publicHint: 'Enviada para curadoria; após aprovação, fica visível na rede.'
    },
    editor: {
      bgUpload: 'Enviar imagem de fundo',
      bgAllBtn: 'Usar esta imagem em todas as frases',
      bgMultiBtn: 'Várias imagens (uma por frase)',
      bgSaved: 'Background salvo',
      bgUploadFailed: 'Falha ao salvar o background',
      bgMultiExcess: '{n} imagem(ns) ignorada(s) — mais imagens que frases',
      bgLocal: 'Imagem local',
      bgRemove: 'Remover imagem de fundo',
    },
    slja: {
      uploadTitle: 'Subir "{name}" pra sua conta?',
      uploadMessage:
        'O arquivo sobe uma única vez pra sua conta (nunca duplica). Se preferir, fica salvo só neste dispositivo.',
      uploadConfirm: 'Subir pra conta',
      uploadCancel: 'Só neste dispositivo',
      uploadDeclined:
        '"{name}" não foi enviado — salvo neste dispositivo; disponível pela liturgia.',
      importedExisting: 'Importado: {name} (já existia na sua conta — sem duplicar)'
    },
    title: 'Player',
    empty: 'Nenhuma música em reprodução. Abra uma faixa pelos álbuns ou pela liturgia.',
    play: 'Reproduzir',
    pause: 'Pausar',
    project: 'Projetar Conteúdo',
    audioOnTv: 'Tocar som na TV',
    audioOnTvOff: 'Som no computador',
    clearProjection: 'Ocultar conteúdo',
    maximize: 'Abrir player',
    minimize: 'Minimizar',
    close: 'Fechar',
    seek: 'Posição da faixa',
    volume: 'Volume',
    audioType: 'Tipo de áudio',
    fullscreen: 'Tela cheia',
    previousSlide: 'Anterior',
    nextSlide: 'Próxima',
    returnNext: 'Próximo',
    slideOf: 'Slide {current} de {total}',
    coverSlide: 'Capa / título',
    playlist: 'Lista de slides',
    projectionHotkeyHint: 'ESC encerra a projeção  ·  Ctrl+Alt+P alterna com a tela do operador',
    ondemandDownload: 'Download sob demanda',
    ondemandPreplay: 'Aguarde — baixando a música...',
    ondemandDownloadSuccess: 'Download sob demanda realizado com sucesso!',
    dismiss: 'Dispensar',
    closeConfirmTitle: 'Deseja fechar essa música?',
    closeConfirmYes: 'Sim',
    closeConfirmNo: 'Não',
    actions: {
      sung: 'Cantado',
      instrumental: 'Playback',
      slides: 'Sem áudio',
      lyric: 'Letra',
      downloadOffline: 'Baixar mídia',
      removeOffline: 'Remover mídia',
      cancelDownload: 'Cancelar download',
      downloaded: 'Baixado',
      downloading: 'Baixando…',
      thisTrack: 'esta faixa',
      removeConfirmTitle: 'Remover mídia',
      removeConfirmText:
        'Tem certeza que deseja remover a mídia de "{name}"? Isso irá apagar os arquivos do seu computador.',
      removeConfirmYes: 'Remover',
      removeConfirmNo: 'Cancelar'
    },
    modes: {
      sung: 'Cantado',
      instrumental: 'Playback',
      noAudio: 'Sem áudio'
    },
    messages: {
      trackMissing: 'Não foi possível carregar esta música no catálogo local.',
      audioMissing: 'Esta faixa não possui áudio disponível para o modo selecionado.',
      notDownloaded:
        'Essa coletânea ainda não foi baixada. Baixe-a na Central de Mídia para usar offline.',
      slidesOnlyNotDownloaded:
        'Áudio indisponível (coletânea não baixada). Projetando apenas os slides.',
      slidesOnlyNoAudio: 'Áudio indisponível para esta faixa. Projetando apenas os slides.',
      playbackFailed: 'Não foi possível iniciar a reprodução do áudio.'
    }
  }
}
