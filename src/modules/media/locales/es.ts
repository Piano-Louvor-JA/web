export default {
  media: {
    hotkeys: {
      help: 'Atajos del reproductor',
      previous: '← — Diapositiva anterior',
      next: '→ — Diapositiva siguiente',
      toggle: 'Espacio — Reproducir / pausar',
      editing: 'Los atajos están disponibles fuera de los campos de edición y controles.'
    },
    publishRules: {
      title: 'Reglas de la Comunidad',
      visibleToAll: 'Las colecciones públicas aparecen para toda la red PIANO.',
      displayName: 'Tu nombre de pantalla aparece como autor — tu email nunca se expone.',
      readOnlyCopy: 'Otros usuarios pueden guardar una copia; tu original no se cambia.',
      moderation:
        'Antes de volverse pública, tu colección pasa por curaduría. El contenido inadecuado puede ser reportado y retirado después.',
      ranking: 'Los +10 pts solo entran en el ranking tras la aprobación de la curaduría.',
      showRules: 'Ver reglas de la comunidad',
      gotIt: 'Entendido',
      linkLabel: 'Reglas de la comunidad'
    },
    visibility: {
      label: 'Privacidad',
      private: 'Privada',
      public: 'Pública',
      privateHint: 'Solo tú ves esta colección.',
      publicHint: 'Enviada a curaduría; visible en la red tras la aprobación.'
    },
    editor: {
      bgUpload: 'Subir imagen de fondo',
      bgAllBtn: 'Usar esta imagen en todas las frases',
      bgMultiBtn: 'Varias imágenes (una por frase)',
      bgSaved: 'Fondo guardado',
      bgUploadFailed: 'Error al guardar el fondo',
      bgMultiExcess: '{n} imagen(es) ignorada(s) — más imágenes que frases',
      bgLocal: 'Imagen local',
      bgRemove: 'Quitar imagen de fondo',
    },
    slja: {
      uploadTitle: '¿Subir "{name}" a tu cuenta?',
      uploadMessage:
        'El archivo se sube a tu cuenta una sola vez (nunca se duplica). Si prefieres, queda guardado solo en este dispositivo.',
      uploadConfirm: 'Subir a la cuenta',
      uploadCancel: 'Solo en este dispositivo',
      uploadDeclined:
        '"{name}" no se subió — guardado en este dispositivo; disponible desde la liturgia.',
      importedExisting: 'Importado: {name} (ya existía en tu cuenta — sin duplicar)'
    },
    title: 'Reproductor',
    empty: 'No hay ninguna canción en reproducción. Abra una pista desde álbumes o liturgia.',
    play: 'Reproducir',
    pause: 'Pausar',
    project: 'Proyectar contenido',
    audioOnTv: 'Reproducir sonido en la TV',
    audioOnTvOff: 'Sonido en la computadora',
    clearProjection: 'Ocultar contenido',
    maximize: 'Abrir reproductor',
    minimize: 'Minimizar',
    close: 'Cerrar',
    seek: 'Posición de la pista',
    volume: 'Volumen',
    audioType: 'Tipo de audio',
    fullscreen: 'Pantalla completa',
    previousSlide: 'Anterior',
    nextSlide: 'Siguiente',
    returnNext: 'Siguiente',
    slideOf: 'Diapositiva {current} de {total}',
    coverSlide: 'Portada / título',
    playlist: 'Lista de diapositivas',
    projectionHotkeyHint:
      'ESC cierra la proyección  ·  Ctrl+Alt+P alterna con la pantalla del operador',
    ondemandDownload: 'Descarga bajo demanda',
    ondemandPreplay: 'Espera — descargando la canción...',
    ondemandDownloadSuccess: '¡Descarga bajo demanda completada con éxito!',
    dismiss: 'Descartar',
    closeConfirmTitle: '¿Desea cerrar esta canción?',
    closeConfirmYes: 'Sí',
    closeConfirmNo: 'No',
    actions: {
      sung: 'Cantado',
      instrumental: 'Pista',
      slides: 'Sin audio',
      lyric: 'Letra',
      downloadOffline: 'Descargar medios',
      removeOffline: 'Eliminar medios',
      cancelDownload: 'Cancelar descarga',
      downloaded: 'Descargado',
      downloading: 'Descargando…',
      thisTrack: 'esta pista',
      removeConfirmTitle: 'Eliminar medios',
      removeConfirmText:
        '¿Está seguro de que desea eliminar los medios de "{name}"? Esto borrará los archivos de su computadora.',
      removeConfirmYes: 'Eliminar',
      removeConfirmNo: 'Cancelar'
    },
    modes: {
      sung: 'Cantado',
      instrumental: 'Pista',
      noAudio: 'Sin audio'
    },
    messages: {
      trackMissing: 'No se pudo cargar esta canción en el catálogo local.',
      audioMissing: 'Esta pista no tiene audio disponible para el modo seleccionado.',
      notDownloaded:
        'Esta colección aún no ha sido descargada. Descárguela desde el Centro de Medios para usar sin conexión.',
      slidesOnlyNotDownloaded:
        'Audio no disponible (colección no descargada). Proyectando solo diapositivas.',
      slidesOnlyNoAudio: 'Audio no disponible para esta pista. Proyectando solo diapositivas.',
      playbackFailed: 'No se pudo iniciar la reproducción del audio.'
    }
  }
}
