import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { breakpoints } from '@design-system/tokens/breakpoints'
import { exitPopupModule, isPopupModuleOpen, openPopupModule } from '@shared/services/popup-windows'
import {
  getPopupRoute,
  isCloudDestinationRoute,
  type PopupRoutableModule
} from '@shared/services/popup-routing'

import { resolveNext, type QueueItem } from '../services/media-queue'
import {
  attachMediaAudioListeners,
  detachMediaAudioListeners,
  fadeInMediaAudio,
  fadeOutMediaAudio,
  fadeVolumeMediaAudio,
  formatMediaClock,
  getMediaAudioElement,
  pauseMediaAudio,
  playMediaAudio,
  resolveMusicAudioUrl,
  resolveSlideImageUrl,
  stopAllMediaAudio,
  switchMediaAudioElement
} from '../services/media-audio'
import { resolveAlbumSubtitle } from '../services/media-catalog'
import { resolveMediaTrack } from '../services/custom-catalog'
import { clearMediaRuntime, publishMediaRuntime } from '../services/media-runtime'
import {
  buildMediaSlides,
  buildSlideTimesSec,
  lyricPreviewSnippet,
  resolveSlideIndexForTime,
  stripHtmlBreaks
} from '../services/media-slides'
import type {
  MediaOpenParams,
  MediaOpenResult,
  MediaPlaybackMode,
  MediaPlayerStatus,
  MediaProjectionRuntime,
  MediaSession
} from '../types/media'
import { DEFAULT_MEDIA_PROJECTION } from '../types/media'
import { readEffectiveStageSettings } from '@modules/settings/services/stage-settings-runtime'
import { resolveBackgroundImage } from '@modules/settings/types/stage-settings'
import { publishToStageRelay } from '@shared/services/palco-cloud-bridge'
/** Alinha com Vuetify `smAndDown` (width < md): sem projeção no mobile. */
function isMobileOperatorViewport(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia(`(max-width: ${breakpoints.md - 1}px)`).matches
}

export const useMediaStore = defineStore('media', () => {
  const session = ref<MediaSession | null>(null)
  const queue = ref<QueueItem[]>([])
  const queueIndex = ref(-1)
  const status = ref<MediaPlayerStatus>('idle')
  const lastErrorKey = ref<string | null>(null)
  const minimized = ref(true)
  const isProjecting = ref(false)
  // WT-5: destino TV cloud é independente do popup — projeção ativa na TV
  // mesmo com popup fechado (paridade app). 'parar' na UI desliga o destino
  // que estiver ativo; a TV recebe idle explícito.
  const isTvProjecting = ref(false)
  const showPlaylist = ref(true)
  const closeConfirmOpen = ref(false)
  const reopening = ref(false)
  const lastOpenParams = ref<MediaOpenParams | null>(null)

  const slideIndex = ref(0)
  const currentTimeSec = ref(0)
  const durationSec = ref(0)
  const volume = ref(1)
  const resolvedSlideImageUrl = ref<string | null>(null)
  /** Progresso do download sob demanda (null = barra inativa). */
  const ondemandDownloadPercent = ref<number | null>(null)
  /** Mantém a mensagem visível até fechar o player. */
  const ondemandNoticeVisible = ref(false)
  /** Download sob demanda concluído com sucesso nesta sessão. */
  const ondemandDownloadDone = ref(false)
  /** Nota: o texto do patch foi truncado devido ao limite. O restante será continuado no próximo chamada. */

  let projectionWatchTimer: ReturnType<typeof setInterval> | null = null
  let boundAudioElement: HTMLAudioElement | null = null
  let playPauseSeq = 0
  const ondemandGen = 0
  const ondemandAbort = false
  let ondemandNoticeMusicId: number | null = null
  let audioHandlers: {
    onTimeUpdate: () => void
    onLoadedMetadata: () => void
    onPlay: () => void
    onPause: () => void
    onEnded: () => void
    onError: () => void
  } | null = null

  const hasSession = computed(() => session.value != null)
  const isPlaying = computed(() => status.value === 'playing')
  const isPaused = computed(() => status.value === 'paused')
  const hasAudio = computed(() => Boolean(session.value?.audioUrl))

  const currentSlide = computed(() => {
    const slides = session.value?.slides ?? []
    return slides[slideIndex.value] ?? null
  })

  const previewSnippet = computed(() => {
    const lyric = currentSlide.value?.lyric ?? ''
    if (lyric.trim()) return lyricPreviewSnippet(lyric)
    return session.value?.title ?? ''
  })

  const previewReference = computed(() => {
    const track = session.value
    if (!track) return ''
    const parts = [track.title]
    if (track.subtitle) parts.push(track.subtitle)
    return parts.join(' · ')
  })

  const progressRatio = computed(() => {
    if (durationSec.value <= 0) return 0
    return Math.min(1, Math.max(0, currentTimeSec.value / durationSec.value))
  })

  /** Progresso da frase atual até o início da próxima frase. */
  const slideProgressRatio = computed(() => {
    if (!hasAudio.value || !session.value) return 0

    const times = session.value.slideTimesSec
    const start = times[slideIndex.value] ?? 0
    let end = durationSec.value

    // Ignora marcas repetidas (ex.: capa e primeira frase em 00:00).
    for (let index = slideIndex.value + 1; index < times.length; index += 1) {
      const candidate = times[index] ?? 0
      if (candidate > start) {
        end = candidate
        break
      }
    }

    if (end <= start) return 0
    return Math.min(1, Math.max(0, (currentTimeSec.value - start) / (end - start)))
  })

  const currentTimeLabel = computed(() => formatMediaClock(currentTimeSec.value))
  const durationLabel = computed(() => formatMediaClock(durationSec.value))

  const slideCount = computed(() => session.value?.slides.length ?? 0)

  function stopProjectionWatch() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('louvorja:projection-reapplied', onProjectionReapplied)
      document.removeEventListener('visibilitychange', onVisibilityRecheck)
    }
    if (!projectionWatchTimer) return
    clearInterval(projectionWatchTimer)
    projectionWatchTimer = null
  }

  function onProjectionReapplied(event: Event) {
    const detail = (event as CustomEvent<{ moduleId?: string; open?: boolean }>).detail
    if (detail?.moduleId !== 'media') return
    if (detail.open) {
      isProjecting.value = true
      if (!projectionWatchTimer) startProjectionWatch()
      publishProjectionState()
      return
    }
    isProjecting.value = false
    stopProjectionWatch()
    publishProjectionState()
  }

  function onVisibilityRecheck(): void {
    // Operador voltou de minimize/aba de fundo: reavalia com timers vivos.
    if (typeof document !== 'undefined' && document.hidden) return
    if (!isProjecting.value) return
    if (isPopupModuleOpen('media')) {
      // Popup sobreviveu ao minimize (Windows às vezes mantém filhas): só
      // garante o runtime fresco no relay — TV não pode ficar presa.
      publishProjectionState()
      return
    }
    // Popup morreu de fato durante o oculto: o próximo tick do watch (que
    // agora roda com a janela visível) cuida do reopen/teardown normal.
  }

  function startProjectionWatch() {
    stopProjectionWatch()
    if (typeof window !== 'undefined') {
      window.addEventListener('louvorja:projection-reapplied', onProjectionReapplied)
      document.addEventListener('visibilitychange', onVisibilityRecheck)
    }
    projectionWatchTimer = setInterval(() => {
      // Janela do operador oculta (minimizada/aba de fundo): browsers throttam
      // setInterval e o estado da popup fica ilegível — decidir teardown aqui
      // derrubava a projeção ao minimizar (bug do culto 06/09). Adia a decisão
      // pro visibilitychange, que reavalia no instante em que o operador volta.
      if (typeof document !== 'undefined' && document.hidden) return
      if (!isPopupModuleOpen('media')) {
        // WT-5/WT-6A: 'Só TV (nuvem)' e `palco:N` (receiver PWA) não têm popup — não é 'parado'
        try {
          if (isCloudDestinationRoute('media')) return
        } catch {
          /* routing indisponível */
        }
        // If we are supposed to be projecting (not minimized by user) and popup closed unexpectedly,
        // attempt to reopen it to keep the projection alive.
        if (isProjecting.value && !minimized.value && !reopening.value) {
          reopening.value = true
          // Try to reopen with the same parameters as the last open.
          const params = lastOpenParams.value
          if (params) {
            openPopupModule('media')
              .then((opened) => {
                if (opened) {
                  // Successfully reopened; restore projection state.
                  isProjecting.value = true
                  startProjectionWatch() // restart interval with fresh timer
                  publishProjectionState()
                }
                reopening.value = false
              })
              .catch(() => {
                reopening.value = false
              })
          } else {
            // No params stored; fall back to hiding projection.
            isProjecting.value = false
            stopProjectionWatch()
          }
        } else {
          // Either we are minimizing, or not projecting, or already reopening — just hide.
          isProjecting.value = false
          stopProjectionWatch()
        }
      }
    }, 400)
  }

  function buildRuntime(): MediaProjectionRuntime {
    // WT-5: TV é destino independente do popup — conteúdo selecionado projeta
    // na TV (qualquer rota) enquanto houver sessão. Parar = clearProjection,
    // que publica runtime inativo explícito (não é o buildRuntime que decide).
    const slide = currentSlide.value
    if (!session.value || !slide) {
      return { ...DEFAULT_MEDIA_PROJECTION, active: false }
    }

    return {
      active: true,
      title: session.value.title,
      subtitle: session.value.subtitle,
      lyric: stripHtmlBreaks(slide.lyric),
      imageUrl: resolvedSlideImageUrl.value ?? slide.imageUrl,
      imagePosition: slide.imagePosition,
      isCover: slide.isCover,
      slideIndex: slideIndex.value,
      slideCount: session.value.slides.length,
      isRepeated: slide.isRepeated === true,
      isPause: slide.isPause === true,
      auxLyric: slide.auxLyric ?? ''
    }
  }

  function publishProjectionState() {
    publishMediaRuntime(buildRuntime())
  }

  async function refreshResolvedSlideImage() {
    const slide = currentSlide.value
    if (!slide?.imageUrl) {
      resolvedSlideImageUrl.value = null
      publishProjectionState()
      return
    }
    resolvedSlideImageUrl.value = await resolveSlideImageUrl(slide.imageUrl)
    publishProjectionState()
  }

  function cancelOndemandDownload() {
    ondemandDownloadPercent.value = null
    ondemandNoticeVisible.value = false
    ondemandDownloadDone.value = false
    ondemandNoticeMusicId = null
  }

  async function startOndemandDownload(_musicId: number) {
    // NOSONAR
    // Web: streaming direto da API — sem download sob demanda.
  }

  async function maybeStartOndemandDownload(_musicId: number) {
    // NOSONAR
    // Web: streaming direto da API — sem download sob demanda.
  }

  function unbindAudio() {
    if (!audioHandlers || !boundAudioElement) {
      audioHandlers = null
      boundAudioElement = null
      return
    }
    try {
      detachMediaAudioListeners(boundAudioElement, audioHandlers)
    } catch {
      // Audio API pode não existir em SSR
    }
    audioHandlers = null
    boundAudioElement = null
  }

  function bindAudio() {
    unbindAudio()
    const audio = getMediaAudioElement()
    boundAudioElement = audio

    audioHandlers = {
      onTimeUpdate: () => {
        currentTimeSec.value = audio.currentTime
        const times = session.value?.slideTimesSec ?? []
        if (times.length > 0 && hasAudio.value) {
          const nextIndex = resolveSlideIndexForTime(times, audio.currentTime)
          if (nextIndex !== slideIndex.value) {
            slideIndex.value = nextIndex
            void refreshResolvedSlideImage()
          }
        }
      },
      onLoadedMetadata: () => {
        durationSec.value = Number.isFinite(audio.duration) ? audio.duration : 0
      },
      onPlay: () => {
        status.value = 'playing'
      },
      onPause: () => {
        if (status.value === 'loading') return
        status.value = session.value ? 'paused' : 'idle'
      },
      onEnded: () => {
        const item = resolveNext({ items: queue.value, index: queueIndex.value })
        if (item) {
          void playQueueItem(item)
          return
        }
        status.value = 'paused'
        currentTimeSec.value = durationSec.value
        close()
      },
      onError: () => {
        status.value = 'error'
        lastErrorKey.value = 'media.messages.playbackFailed'
      }
    }

    attachMediaAudioListeners(audio, audioHandlers)
  }

  function pickSourceUrl(
    // NOSONAR
    mode: MediaPlaybackMode,
    audioUrl: string | null,
    instrumentalUrl: string | null
  ): string | null {
    if (mode === 'no_audio') return null
    if (mode === 'instrumental') return instrumentalUrl ?? audioUrl
    return audioUrl ?? instrumentalUrl
  }

  async function open(params: MediaOpenParams): Promise<MediaOpenResult> {
    // NOSONAR
    const musicId = params.musicId
    if (!Number.isFinite(musicId) || musicId <= 0) {
      return { ok: false, messageKey: 'media.messages.trackMissing' }
    }

    // Store params for potential popup reopen
    lastOpenParams.value = params

    const requestedMode: MediaPlaybackMode = params.mode ?? 'audio'

    queue.value = []
    queueIndex.value = -1

    // Mesma faixa: troca de modo sem reset (legado Media.open + isSameSong).
    if (session.value?.musicId === musicId) {
      minimized.value = params.minimized ?? minimized.value
      if (session.value.mode === requestedMode) {
        // Reabrir o mesmo modo: garante volume audível e retomada.
        if (requestedMode !== 'no_audio' && session.value.audioUrl) {
          try {
            const audio = getMediaAudioElement()
            if (audio.volume <= 0) {
              audio.volume = volume.value
            }
            if (audio.paused) {
              const played = await playMediaAudio(audio)
              status.value = played ? 'playing' : 'paused'
            } else {
              status.value = 'playing'
            }
          } catch {
            // ignore
          }
        }
        if (params.project) {
          await startProjection()
        }
        return { ok: true }
      }

      const result = await switchMode(requestedMode)
      if (params.project) {
        await startProjection()
      }
      return result
    }

    status.value = 'loading'
    lastErrorKey.value = null

    const track = await resolveMediaTrack(musicId)
    if (!track) {
      status.value = 'error'
      lastErrorKey.value = 'media.messages.trackMissing'
      return { ok: false, messageKey: 'media.messages.trackMissing' }
    }

    let mode: MediaPlaybackMode = requestedMode
    let playbackUrl = ''
    let warningKey: string | undefined

    if (mode !== 'no_audio') {
      const catalogAudio = pickSourceUrl(mode, track.audioUrl, track.instrumentalUrl)
      const resolved = await resolveMusicAudioUrl(catalogAudio)
      if (resolved.ok) {
        playbackUrl = resolved.url
      } else {
        // Sem path de áudio no catálogo: segue só com slides.
        mode = 'no_audio'
        warningKey = 'media.messages.slidesOnlyNoAudio'
      }
    }

    const slides = buildMediaSlides(track)
    const slideTimesSec = buildSlideTimesSec(slides, mode)
    const albumId = params.albumId ?? null
    const subtitle = resolveAlbumSubtitle(track, albumId)

    unbindAudio()
    try {
      stopAllMediaAudio()
    } catch {
      // ignore
    }
    // WT-5: hino anterior sai do receiver da TV
    mirrorAudioToTv('stop')

    session.value = {
      musicId,
      albumId,
      mode,
      title: track.name,
      subtitle,
      coverUrl: track.coverUrl,
      audioUrl: playbackUrl,
      hasInstrumental: Boolean(track.instrumentalUrl?.trim()),
      slides,
      slideTimesSec
    }

    showPlaylist.value = !isMobileOperatorViewport()
    slideIndex.value = 0
    currentTimeSec.value = 0
    durationSec.value = 0
    minimized.value = params.minimized ?? false

    if (playbackUrl) {
      bindAudio()
      const audio = getMediaAudioElement()
      audio.volume = volume.value
      audio.src = playbackUrl
      audio.load()

      // PUBLICA PROJEÇÃO ANTES DO PLAY — a letra/capa chega na tela junto ou antes do som
      await refreshResolvedSlideImage()
      publishProjectionState()

      // Sincronia projeção↔áudio: espera o bg + letra renderizarem no receiver
      // antes do primeiro som. O receiver (popup/TV/PWA) baixa o bg por conta
      // própria — pre-carregamos a imagem aqui (aquece cache HTTP compartilhado
      // com a popup same-origin) e damos um settle curto para a renderização.
      const bgToWarm = resolvedSlideImageUrl.value ?? track.coverUrl ?? null
      if (bgToWarm) {
        try {
          await new Promise<void>((resolve) => {
            const img = new Image()
            img.onload = () => resolve()
            img.onerror = () => resolve() // bg falhou: não trava o play
            img.src = bgToWarm
            setTimeout(resolve, 3000) // teto: nunca segurar o som mais que isso
          })
        } catch {
          /* nunca bloquear o play por causa do preload */
        }
      }
      await new Promise((r) => setTimeout(r, 400)) // settle de renderização no receiver

      const played = await playMediaAudio(audio)
      status.value = played ? 'playing' : 'paused'
      if (!played) {
        warningKey = warningKey ?? 'media.messages.playbackFailed'
      }
    } else {
      status.value = 'ready'
      await refreshResolvedSlideImage()
      publishProjectionState()
    }

    void maybeStartOndemandDownload(musicId)

    if (!isMobileOperatorViewport() && (params.project || !minimized.value)) {
      await startProjection()
    }

    return { ok: true, warningKey }
  }

  // WT-5 áudio: espelha o estado do player pro receiver TV (case 'audio').
  // Áudio toca na TV pelo próprio receiver (url do streaming do catálogo).
  // MP3 segue o padrão do app (palco-session.audioRouted): sem capa do hino,
  // bg do escopo liturgy; fallback final é o bg-fallback.png do receiver.
  function mirrorAudioToTv(action: 'play' | 'pause' | 'stop', positionMs?: number): void {
    try {
      const sendAudio = (
        window as unknown as { __palcoRelayAudio?: (a: Record<string, unknown>) => void }
      ).__palcoRelayAudio
      if (!sendAudio) return
      const ses = session.value
      let background: string | undefined = resolvedSlideImageUrl.value ?? undefined
      if (!background) {
        try {
          const st = readEffectiveStageSettings('liturgy')
          background = resolveBackgroundImage(st.backgroundImage) ?? undefined
        } catch {
          /* settings indisponíveis — receiver usa fallback */
        }
      }
      sendAudio({
        action,
        positionMs,
        url: ses?.audioUrl ?? undefined,
        title: ses?.title ?? undefined,
        subtitle: ses?.subtitle ?? undefined,
        cover: background,
        background
      })
    } catch {
      /* TV fora — áudio local segue */
    }
  }

  async function play(): Promise<void> {
    if (!session.value?.audioUrl) return
    const seq = ++playPauseSeq
    const audio = getMediaAudioElement()

    // Sem áudio: retoma o fluxo mudo, sem fade audível.
    if (session.value.mode === 'no_audio') {
      audio.volume = 0
      const played = await playMediaAudio(audio)
      if (seq !== playPauseSeq) return
      status.value = played ? 'playing' : 'paused'
      return
    }

    const played = await fadeInMediaAudio(audio, volume.value)
    if (seq !== playPauseSeq) return
    status.value = played ? 'playing' : 'paused'
    if (played) mirrorAudioToTv('play', Math.round(audio.currentTime * 1000))
  }

  async function pause(): Promise<void> {
    if (!session.value?.audioUrl) return
    const seq = ++playPauseSeq
    const audio = getMediaAudioElement()
    status.value = 'paused'

    // Sem áudio / já mudo: pausa direta.
    if (session.value.mode === 'no_audio' || audio.volume <= 0) {
      pauseMediaAudio(audio)
      return
    }

    await fadeVolumeMediaAudio(audio, 0)
    if (seq !== playPauseSeq) return
    pauseMediaAudio(audio)
    mirrorAudioToTv('pause', Math.round(audio.currentTime * 1000))
  }

  async function togglePlay(): Promise<void> {
    if (isPlaying.value) await pause()
    else await play()
  }

  function seekTo(seconds: number): void {
    if (!session.value?.audioUrl) return
    const audio = getMediaAudioElement()
    const clamped = Math.min(
      Math.max(0, seconds),
      Number.isFinite(audio.duration) ? audio.duration : seconds
    )
    audio.currentTime = clamped
    currentTimeSec.value = clamped
    if (isPlaying.value) mirrorAudioToTv('play', Math.round(clamped * 1000))
  }

  function seekRatio(ratio: number): void {
    if (durationSec.value <= 0) return
    seekTo(durationSec.value * Math.min(1, Math.max(0, ratio)))
  }

  async function goToSlide(index: number): Promise<void> {
    const slides = session.value?.slides ?? []
    if (slides.length === 0) return

    const next = Math.min(Math.max(0, index), slides.length - 1)
    slideIndex.value = next

    const times = session.value?.slideTimesSec ?? []
    if (hasAudio.value && times.length > next) {
      seekTo(times[next] ?? 0)
    }

    await refreshResolvedSlideImage()
  }

  // ===== Fila (paridade app PR #131) =====

  async function playQueueItem(item: QueueItem, mode?: MediaPlaybackMode): Promise<void> {
    const target = mode ?? session.value?.mode ?? 'audio'
    const currentQueue = queue.value
    const currentIndex = queueIndex.value
    await open({
      musicId: item.musicId,
      mode: target,
      albumId: item.albumId,
      project: undefined
    })
    if (queue.value.length === 0 && currentQueue.length > 0) {
      queue.value = currentQueue
      queueIndex.value = currentIndex
    }
    queueIndex.value = queue.value.findIndex((q) => q.musicId === item.musicId)
  }

  async function playQueue(
    items: QueueItem[],
    startIndex = 0,
    mode?: MediaPlaybackMode
  ): Promise<void> {
    queue.value = items
    const first = items[startIndex]
    if (!first) return
    await playQueueItem(first, mode)
  }

  function nextTrack(): void {
    const item = resolveNext({ items: queue.value, index: queueIndex.value })
    if (item) void playQueueItem(item)
  }

  function jumpToQueue(index: number): void {
    const item = queue.value[index]
    if (item) void playQueueItem(item)
  }

  function hasQueue(): boolean {
    return queue.value.length > 1
  }

  function clearQueue(): void {
    queue.value = []
    queueIndex.value = -1
  }

  async function nextSlide(): Promise<void> {
    await goToSlide(slideIndex.value + 1)
  }

  async function previousSlide(): Promise<void> {
    await goToSlide(slideIndex.value - 1)
  }

  function setVolume(value: number): void {
    volume.value = Math.min(1, Math.max(0, value))
    // Em Sem áudio o elemento permanece mudo; só guarda a preferência.
    if (session.value?.mode === 'no_audio') return
    try {
      getMediaAudioElement().volume = volume.value
    } catch {
      // ignore
    }
  }

  function minimize(): void {
    minimized.value = true
  }

  function maximize(): void {
    minimized.value = false
  }

  function togglePlaylist(): void {
    showPlaylist.value = !showPlaylist.value
  }

  function setPlaylistOpen(value: boolean): void {
    showPlaylist.value = value
  }

  function requestClose(): void {
    closeConfirmOpen.value = true
  }

  function cancelClose(): void {
    closeConfirmOpen.value = false
  }

  async function switchMode(mode: MediaPlaybackMode): Promise<MediaOpenResult> {
    // NOSONAR
    if (!session.value) {
      return { ok: false, messageKey: 'media.messages.trackMissing' }
    }
    if (session.value.mode === mode) return { ok: true }

    const current = session.value
    const wasPlaying = status.value === 'playing'
    const savedSlide = slideIndex.value

    let savedTime = currentTimeSec.value
    if (current.audioUrl) {
      try {
        const live = getMediaAudioElement().currentTime
        if (Number.isFinite(live)) savedTime = live
      } catch {
        // ignore
      }
    } else {
      savedTime = current.slideTimesSec[savedSlide] ?? 0
    }

    status.value = 'loading'
    lastErrorKey.value = null

    const track = await resolveMediaTrack(current.musicId)
    if (!track) {
      status.value = 'error'
      lastErrorKey.value = 'media.messages.trackMissing'
      return { ok: false, messageKey: 'media.messages.trackMissing' }
    }

    const hasInstrumental = Boolean(track.instrumentalUrl?.trim())

    // Sem áudio: só silencia (fade) e mantém o fluxo de tempo/slides.
    if (mode === 'no_audio') {
      const slideTimesSec = buildSlideTimesSec(current.slides, 'no_audio')
      session.value = {
        ...current,
        mode: 'no_audio',
        audioUrl: current.audioUrl,
        hasInstrumental,
        slideTimesSec
      }

      if (current.audioUrl) {
        try {
          const audio = getMediaAudioElement()
          if (audio.volume > 0) {
            await fadeVolumeMediaAudio(audio, 0)
          } else {
            audio.volume = 0
          }
          status.value = audio.paused ? 'paused' : 'playing'
        } catch {
          status.value = wasPlaying ? 'playing' : 'paused'
        }
      } else {
        currentTimeSec.value = savedTime
        durationSec.value = 0
        slideIndex.value = savedSlide
        status.value = 'ready'
      }

      await refreshResolvedSlideImage()
      publishProjectionState()
      return { ok: true }
    }

    let nextMode: MediaPlaybackMode = mode
    let playbackUrl = ''
    let warningKey: string | undefined

    const catalogAudio = pickSourceUrl(nextMode, track.audioUrl, track.instrumentalUrl)
    const resolved = await resolveMusicAudioUrl(catalogAudio)
    if (resolved.ok) {
      playbackUrl = resolved.url
    } else {
      nextMode = 'no_audio'
      warningKey = 'media.messages.slidesOnlyNoAudio'
    }

    const slideTimesSec = buildSlideTimesSec(current.slides, nextMode)

    // Mesma fonte já carregada (ex.: sair de Sem áudio): só restaura o volume.
    if (playbackUrl && current.audioUrl === playbackUrl && current.mode === 'no_audio') {
      session.value = {
        ...current,
        mode: nextMode,
        audioUrl: playbackUrl,
        hasInstrumental,
        slideTimesSec
      }

      try {
        const audio = getMediaAudioElement()
        const shouldPlay = wasPlaying || !audio.paused
        if (shouldPlay) {
          if (audio.paused) {
            const played = await fadeInMediaAudio(audio, volume.value)
            status.value = played ? 'playing' : 'paused'
            if (!played) {
              warningKey = warningKey ?? 'media.messages.playbackFailed'
            }
          } else {
            await fadeVolumeMediaAudio(audio, volume.value)
            status.value = 'playing'
          }
        } else {
          audio.volume = volume.value
          status.value = 'paused'
        }
      } catch {
        status.value = wasPlaying ? 'playing' : 'paused'
      }

      await refreshResolvedSlideImage()
      publishProjectionState()
      return { ok: true, warningKey }
    }

    session.value = {
      ...current,
      mode: nextMode,
      audioUrl: playbackUrl,
      hasInstrumental,
      slideTimesSec
    }

    if (playbackUrl) {
      if (current.audioUrl) {
        try {
          const outgoing = getMediaAudioElement()
          unbindAudio()
          if (wasPlaying && !outgoing.paused && outgoing.volume > 0) {
            // Crossfade legado: fade-out no elemento atual enquanto o outro carrega.
            void fadeOutMediaAudio(outgoing)
          } else if (!outgoing.paused && outgoing.volume <= 0) {
            // Já estava silenciado (Sem áudio): só pausa o elemento antigo.
            pauseMediaAudio(outgoing)
          } else {
            pauseMediaAudio(outgoing)
          }
          switchMediaAudioElement()
        } catch {
          // ignore
        }
      }

      bindAudio()
      const audio = getMediaAudioElement()
      audio.volume = wasPlaying ? 0 : volume.value
      audio.src = playbackUrl
      audio.load()

      await new Promise<void>((resolve) => {
        if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
          resolve()
          return
        }
        const done = () => resolve()
        audio.addEventListener('loadedmetadata', done, { once: true })
        audio.addEventListener('error', done, { once: true })
      })

      durationSec.value = Number.isFinite(audio.duration) ? audio.duration : 0
      const clamped = Math.min(
        Math.max(0, savedTime),
        durationSec.value > 0 ? durationSec.value : savedTime
      )
      audio.currentTime = clamped
      currentTimeSec.value = clamped
      slideIndex.value = resolveSlideIndexForTime(slideTimesSec, clamped)

      if (wasPlaying) {
        const played = await fadeInMediaAudio(audio, volume.value)
        status.value = played ? 'playing' : 'paused'
        if (!played) {
          audio.volume = volume.value
          warningKey = warningKey ?? 'media.messages.playbackFailed'
        }
      } else {
        audio.volume = volume.value
        status.value = 'paused'
      }
    } else {
      unbindAudio()
      try {
        const audio = getMediaAudioElement()
        if (wasPlaying && !audio.paused && audio.volume > 0) {
          await fadeVolumeMediaAudio(audio, 0)
        }
        stopAllMediaAudio()
      } catch {
        // ignore
      }
      currentTimeSec.value = savedTime
      durationSec.value = 0
      slideIndex.value = savedSlide
      status.value = 'ready'
    }

    await refreshResolvedSlideImage()
    publishProjectionState()
    void maybeStartOndemandDownload(current.musicId)

    return { ok: true, warningKey }
  }

  async function startProjection(): Promise<boolean> {
    if (isMobileOperatorViewport()) return false
    if (!session.value) return false
    const opened = await openPopupModule('media')
    // rota 'Só TV (nuvem)': openPopupModule não abre popup mas retorna true
    isProjecting.value = opened
    if (opened) {
      // popup abriu de fato? senão é TV-only
      isTvProjecting.value = !isPopupModuleOpen('media')
      startProjectionWatch()
      publishProjectionState()
    }
    return opened
  }

  function clearProjection(): void {
    void exitPopupModule()
    isProjecting.value = false
    stopProjectionWatch()
    // WT-5: TV é destino independente — parar projeção tem que MANDAR idle
    // pro relay, senão o runtime republica o conteúdo (hino ficava preso na
    // TV mesmo com o botão desligado). Runtime inativo explícito:
    isTvProjecting.value = false
    publishMediaRuntime({ ...DEFAULT_MEDIA_PROJECTION, active: false })
  }

  /** Para SÓ a TV (popup continua) — botão dedicado futuro / rota tv. */
  function stopTvProjection(): void {
    isTvProjecting.value = false
    publishMediaRuntime(buildRuntime())
  }

  async function toggleProjection(): Promise<void> {
    if (isProjecting.value) {
      clearProjection()
      return
    }
    await startProjection()
  }

  function close(): void {
    closeConfirmOpen.value = false
    cancelOndemandDownload()
    unbindAudio()
    try {
      stopAllMediaAudio()
    } catch {
      // ignore
    }

    if (isProjecting.value) {
      clearProjection()
    } else {
      clearMediaRuntime()
    }

    session.value = null
    status.value = 'idle'
    lastErrorKey.value = null
    slideIndex.value = 0
    currentTimeSec.value = 0
    durationSec.value = 0
    resolvedSlideImageUrl.value = null
    minimized.value = true
    showPlaylist.value = true
  }

  function clearError(): void {
    lastErrorKey.value = null
  }

  function syncProjectionFlag(): void {
    isProjecting.value = isPopupModuleOpen('media')
    if (isProjecting.value) startProjectionWatch()
    publishProjectionState()
  }

  const hasInstrumental = computed(() => Boolean(session.value?.hasInstrumental))
  const playbackMode = computed(() => session.value?.mode ?? 'audio')

  return {
    session,
    status,
    lastErrorKey,
    minimized,
    isProjecting,
    showPlaylist,
    closeConfirmOpen,
    slideIndex,
    currentTimeSec,
    durationSec,
    volume,
    resolvedSlideImageUrl,
    ondemandDownloadPercent,
    ondemandNoticeVisible,
    ondemandDownloadDone,
    hasSession,
    isPlaying,
    isPaused,
    hasAudio,
    hasInstrumental,
    playbackMode,
    currentSlide,
    previewSnippet,
    previewReference,
    progressRatio,
    slideProgressRatio,
    currentTimeLabel,
    durationLabel,
    slideCount,
    open,
    play,
    pause,
    togglePlay,
    seekTo,
    seekRatio,
    goToSlide,
    nextSlide,
    previousSlide,
    queue,
    queueIndex,
    playQueue,
    playQueueItem,
    nextTrack,
    jumpToQueue,
    hasQueue,
    clearQueue,
    setVolume,
    minimize,
    maximize,
    togglePlaylist,
    setPlaylistOpen,
    requestClose,
    cancelClose,
    switchMode,
    startProjection,
    clearProjection,
    toggleProjection,
    close,
    clearError,
    syncProjectionFlag,
    publishProjectionState
  }
})
