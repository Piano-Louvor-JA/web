// FR locale — traduções aplicadas (glossário BARRA).
export default {
  media: {
    hotkeys: {
      help: 'Raccourcis du lecteur',
      previous: '← — Diapositive précédente',
      next: '→ — Diapositive suivante',
      toggle: 'Espace — Lire / mettre en pause',
      editing: "Les raccourcis sont disponibles en dehors des champs d'édition et des commandes."
    },
    publishRules: {
      title: 'Règles de la Communauté',
      visibleToAll: 'Les collections publiques apparaissent pour tout le réseau PIANO.',
      displayName:
        "Votre nom d'affichage apparaît comme auteur — votre e-mail n'est jamais exposé.",
      readOnlyCopy:
        "D'autres utilisateurs peuvent enregistrer une copie ; votre original n'est pas modifié.",
      moderation:
        'Avant de devenir publique, votre collection passe par la curation. Un contenu inapproprié peut être signalé puis retiré.',
      ranking: "Les +10 pts n'entrent au classement qu'après l'approbation de la curation.",
      showRules: 'Voir les règles de la communauté',
      gotIt: "J'ai compris",
      linkLabel: 'Règles de la communauté'
    },
    visibility: {
      label: 'Confidentialité',
      private: 'Privée',
      public: 'Publique',
      privateHint: 'Vous seul voyez cette collection.',
      publicHint: 'Envoyée à la curation ; après approbation, elle devient visible sur le réseau.'
    },
    editor: {
      bgUpload: 'Envoyer une image de fond',
      bgAllBtn: 'Utiliser cette image pour toutes les phrases',
      bgMultiBtn: 'Plusieurs images (une par phrase)',
      bgSaved: 'Fond enregistré',
      bgUploadFailed: "Échec de l'enregistrement du fond",
      bgMultiExcess: "{n} image(s) ignorée(s) — plus d'images que de phrases",
      bgLocal: 'Image locale',
      bgRemove: 'Retirer l’image de fond'
    },
    slja: {
      uploadTitle: 'Envoyer « {name} » vers votre compte ?',
      uploadMessage:
        'Le fichier est envoyé une seule fois vers votre compte (jamais en doublon). Si vous préférez, il reste enregistré uniquement sur cet appareil.',
      uploadConfirm: 'Envoyer vers le compte',
      uploadCancel: 'Uniquement sur cet appareil',
      uploadDeclined:
        "« {name} » n'a pas été envoyé — enregistré sur cet appareil ; disponible via la liturgie.",
      importedExisting: 'Importé : {name} (existait déjà dans votre compte — sans doublon)'
    },
    title: 'Lecteur',
    empty: 'Aucun morceau en lecture. Ouvrez une piste via les albums ou la liturgie.',
    play: 'Lire',
    pause: 'Pause',
    project: 'Projeter le contenu',
    audioOnTv: 'Jouer le son sur la TV',
    audioOnTvOff: "Son sur l'ordinateur",
    clearProjection: 'Masquer le contenu',
    maximize: 'Ouvrir le lecteur',
    minimize: 'Réduire',
    close: 'Fermer',
    seek: 'Position de la piste',
    volume: 'Volume',
    audioType: "Type d'audio",
    fullscreen: 'Plein écran',
    previousSlide: 'Précédente',
    nextSlide: 'Suivante',
    returnNext: 'Suivant',
    slideOf: 'Diapositive {current} sur {total}',
    coverSlide: 'Pochette / titre',
    queue: 'File de lecture',
    playlist: 'Liste des diapositives',
    projectionHotkeyHint:
      "ÉCHAP quitte la projection  ·  Ctrl+Alt+P bascule avec l'écran de l'opérateur",
    ondemandDownload: 'Téléchargement à la demande',
    ondemandPreplay: 'Patientez — téléchargement du morceau...',
    ondemandDownloadSuccess: 'Téléchargement à la demande effectué avec succès !',
    dismiss: 'Ignorer',
    closeConfirmTitle: 'Voulez-vous fermer ce morceau ?',
    closeConfirmYes: 'Oui',
    closeConfirmNo: 'Non',
    actions: {
      sung: 'Chanté',
      instrumental: 'Lecture',
      slides: 'Sans audio',
      lyric: 'Paroles',
      downloadOffline: 'Télécharger le média',
      removeOffline: 'Retirer le média',
      cancelDownload: 'Annuler le téléchargement',
      downloaded: 'Téléchargé',
      downloading: 'Téléchargement…',
      thisTrack: 'cette piste',
      removeConfirmTitle: 'Retirer le média',
      removeConfirmText:
        'Êtes-vous sûr de vouloir retirer le média de « {name} » ? Cela supprimera les fichiers de votre ordinateur.',
      removeConfirmYes: 'Retirer',
      removeConfirmNo: 'Annuler'
    },
    modes: {
      sung: 'Chanté',
      instrumental: 'Lecture',
      noAudio: 'Sans audio'
    },
    messages: {
      trackMissing: 'Impossible de charger ce morceau depuis le catalogue local.',
      audioMissing: "Cette piste n'a pas d'audio disponible pour le mode sélectionné.",
      notDownloaded:
        "Cette collection n'a pas encore été téléchargée. Téléchargez-la dans la Central multimédia pour l'utiliser hors ligne.",
      slidesOnlyNotDownloaded:
        'Audio indisponible (collection non téléchargée). Projection des diapositives uniquement.',
      slidesOnlyNoAudio:
        'Audio indisponible pour cette piste. Projection des diapositives uniquement.',
      playbackFailed: "Impossible de démarrer la lecture de l'audio."
    },
    editorMessages: {
      officialNotFound: 'Chanson officielle introuvable',
      savedLocal: 'Correction enregistrée localement — publiez-la dans Mes Éditions (Communauté)',
      collectionCreated: 'Collection créée',
      collectionCreateFailed: 'Échec de création de la collection (API indisponible ?)',
      musicCreated: 'Chanson créée',
      musicCreateFailed: 'Échec de création de la chanson',
      hymnAddFailed: "Échec d'ajout de l'hymne",
      musicCopyFailed: 'Échec de copie de la chanson',
      coverUploadFailed: "Échec d'envoi de la couverture",
      coverSaveFailed: 'Échec de sauvegarde de la couverture',
      coverUpdated: 'Couverture mise à jour',
      coverRemoveFailed: 'Échec de suppression de la couverture',
      coverRemoved: 'Couverture supprimée',
      newVerse: 'Nouveau couplet',
      verseAdded: 'Couplet ajouté',
      verseAddFailed: "Échec d'ajout du couplet",
      verseSaved: 'Couplet enregistré',
      verseSaveFailed: "Échec d'enregistrement du couplet",
      officialLinked: 'Hymne officiel lié — paroles/audio sont gérés dans le catalogue officiel',
      musicMissing: "Cette chanson n'existe plus",
      musicLoadFailed: 'Échec de chargement de la chanson',
      apiUnavailable: 'API indisponible',
      sljaCreateFailed: 'Échec de création de la chanson depuis .slja',
      invalidSlja: 'Fichier .slja invalide',
      exported: 'Exporté avec succès',
      exportFailed: "Échec d'export .slja",
      collectionDeleteFailed: 'Échec de suppression de la collection',
      musicDeleted: 'Chanson supprimée',
      musicDeleteFailed: 'Échec de suppression de la chanson',
      deleteVerseConfirm: 'Supprimer ce couplet ?',
      verseDeleteFailed: 'Échec de suppression du couplet',
      verseDeleted: 'Couplet supprimé',
      untitled: 'Sans titre',

      importCollection: 'Imports .slja',
      exportCurrent: 'Exporter la chanson actuelle en .slja',
      showCollections: 'Afficher les recueils',
      hideCollections: 'Masquer les recueils',
      changeCollectionCover: 'Modifier la couverture du recueil',
      removeCover: 'Retirer la couverture',
      newCollectionPh: 'Nouveau recueil…',
      deleteSelectedCollection: 'Supprimer le recueil sélectionné',
      newMusicPh: 'Nouvelle chanson…',
      reuseMusicPh: 'Réutiliser une chanson existante…',
      alreadyInThisCollection: 'Déjà dans ce recueil',
      copyToCollection: 'Copier « {name} » (paroles et audio) dans ce recueil',
      addToCollection: 'Ajouter « {name} » au recueil',
      officialManaged: 'Hymne officiel (géré dans le catalogue)',
      deleteSelectedMusic: 'Supprimer la chanson sélectionnée',
      markTimingTitle: "Marquer l'instant audio actuel comme minutage de ce couplet",
      firstVerseSlide: 'Ajoutez le 1er couplet pour voir la diapositive ici',
      officialEditHint:
        'Modifiez uniquement paroles et minutage. Audio, fond, couverture et métadonnées restent officiels.',
      timing: 'Minutage',
      saveLocalSuggestion: 'Enregistrer la suggestion locale',
      lyric: 'Paroles',
      markHere: 'Marquer ici',
      deleteVerse: 'Supprimer le couplet',
      lyricPh: 'Paroles du couplet…',
      hideLyric: 'Masquer les paroles',
      showLyric: 'Afficher les paroles',
      importFailed: "Échec de l'import .slja"
    }
  }
}
