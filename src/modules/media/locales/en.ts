export default {
  media: {
    hotkeys: {
      help: 'Player shortcuts',
      previous: '← — Previous slide',
      next: '→ — Next slide',
      toggle: 'Space — Play / pause',
      editing: 'Shortcuts are available outside editing fields and controls.'
    },
    publishRules: {
      title: 'Community rules',
      visibleToAll: 'Public collections appear to the whole PIANO network.',
      displayName: 'Your display name shows as author — your email is never exposed.',
      readOnlyCopy: 'Other users can save a copy; your original is never changed.',
      moderation:
        'Before going public, your collection goes through curation. Inappropriate content can be reported and removed afterwards.',
      ranking: 'The +10 pts only count in the ranking after curation approval.',
      showRules: 'View community rules',
      gotIt: 'Got it',
      linkLabel: 'Community rules'
    },
    visibility: {
      label: 'Privacy',
      private: 'Private',
      public: 'Public',
      privateHint: 'Only you can see this collection.',
      publicHint: 'Sent to curation; visible on the network after approval.'
    },
    editor: {
      bgUpload: 'Upload background image',
      bgAllBtn: 'Use this image on every phrase',
      bgMultiBtn: 'Multiple images (one per phrase)',
      bgSaved: 'Background saved',
      bgUploadFailed: 'Failed to save background',
      bgMultiExcess: '{n} image(s) ignored — more images than phrases',
      bgLocal: 'Local image',
      bgRemove: 'Remove background image',
    },
    slja: {
      uploadTitle: 'Upload "{name}" to your account?',
      uploadMessage:
        'The file is uploaded to your account once (it never duplicates). If you prefer, it stays saved on this device only.',
      uploadConfirm: 'Upload to account',
      uploadCancel: 'This device only',
      uploadDeclined:
        '"{name}" was not uploaded — saved on this device; available through liturgy.',
      importedExisting: 'Imported: {name} (already in your account — no duplicate)'
    },
    title: 'Player',
    empty: 'No song playing. Open a track from albums or liturgy.',
    play: 'Play',
    pause: 'Pause',
    project: 'Project content',
    audioOnTv: 'Play sound on TV',
    audioOnTvOff: 'Sound on computer',
    clearProjection: 'Hide content',
    maximize: 'Open player',
    minimize: 'Minimize',
    close: 'Close',
    seek: 'Track position',
    volume: 'Volume',
    audioType: 'Audio type',
    fullscreen: 'Fullscreen',
    previousSlide: 'Previous',
    nextSlide: 'Next',
    returnNext: 'Next',
    slideOf: 'Slide {current} of {total}',
    coverSlide: 'Cover / title',
    playlist: 'Slide list',
    projectionHotkeyHint: 'ESC ends projection  ·  Ctrl+Alt+P switches to the operator screen',
    ondemandDownload: 'On-demand download',
    ondemandPreplay: 'Please wait — downloading the song...',
    ondemandDownloadSuccess: 'On-demand download completed successfully!',
    dismiss: 'Dismiss',
    closeConfirmTitle: 'Do you want to close this song?',
    closeConfirmYes: 'Yes',
    closeConfirmNo: 'No',
    actions: {
      sung: 'Sung',
      instrumental: 'Playback',
      slides: 'No audio',
      lyric: 'Lyrics',
      downloadOffline: 'Download media',
      removeOffline: 'Remove media',
      cancelDownload: 'Cancel download',
      downloaded: 'Downloaded',
      downloading: 'Downloading…',
      thisTrack: 'this track',
      removeConfirmTitle: 'Remove media',
      removeConfirmText:
        'Are you sure you want to remove the media for "{name}"? This will delete the files from your computer.',
      removeConfirmYes: 'Remove',
      removeConfirmNo: 'Cancel'
    },
    modes: {
      sung: 'Sung',
      instrumental: 'Playback',
      noAudio: 'No audio'
    },
    messages: {
      trackMissing: 'Could not load this song in the local catalog.',
      audioMissing: 'This track has no audio available for the selected mode.',
      notDownloaded:
        'This collection has not been downloaded. Download it from the Media Center to use offline.',
      slidesOnlyNotDownloaded:
        'Audio unavailable (collection not downloaded). Projecting slides only.',
      slidesOnlyNoAudio: 'Audio unavailable for this track. Projecting slides only.',
      playbackFailed: 'Could not start audio playback.'
    }
  }
}
