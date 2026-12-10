import type { MediaLyricSlide, MediaPlaybackMode, MediaTrackRecord } from '../types/media'

/** Converte `HH:MM:SS` / `MM:SS` / segundos em número de segundos. */
export function parseSlideTimeToSeconds(raw: string | null | undefined): number {
  if (raw == null) return 0
  const trimmed = raw.trim()
  if (!trimmed) return 0

  if (trimmed.includes(':')) {
    const parts = trimmed.split(':').map((part) => Number(part)) // NOSONAR
    if (parts.some((part) => !Number.isFinite(part))) return 0
    if (parts.length === 3) {
      return (parts[0] ?? 0) * 3600 + (parts[1] ?? 0) * 60 + (parts[2] ?? 0)
    }
    if (parts.length === 2) {
      return (parts[0] ?? 0) * 60 + (parts[1] ?? 0)
    }
    return 0
  }

  const asNumber = Number(trimmed)
  return Number.isFinite(asNumber) && asNumber >= 0 ? asNumber : 0
}

export function buildMediaSlides(
  track: MediaTrackRecord,
  options?: { showTitleSlide?: boolean },
): MediaLyricSlide[] {
  const showTitle = options?.showTitleSlide !== false
  const cover: MediaLyricSlide = {
    order: -1,
    lyric: showTitle ? track.name : '',
    showSlide: true,
    time: '00:00:00',
    instrumentalTime: '00:00:00',
    imageUrl: track.coverUrl,
    imagePosition: track.coverPosition,
    isCover: true,
  }

  let prevImage = track.coverUrl
  let prevPosition = track.coverPosition
  // RF-1: regra alternante do Delphi (fmMusica.pas:770-787) — texto igual ao
  // anterior imediato marca repetição alternando a cada match consecutivo.
  let prevText = ''
  let repeatedToggle = false

  const lyricSlides = track.lyrics
    .filter((slide) => slide.showSlide)
    // RF-2 (SPEC rep-pausas-vozes v1.0.0): pausas do upstream são slides de
    // texto vazio. Vazio com time real vira slide de PAUSA (só fundo, sem
    // texto e sem título); vazio com time 00:00:00 (ghost/intro) continua
    // descartado (pitfall 76 preservado: showTitle só na capa).
    .filter((slide) => {
      const text = (slide.lyric ?? '').trim()
      if (text.length > 0) return true
      return parseSlideTimeToSeconds(slide.time) > 0
    })
    .map((slide) => {
      if (slide.imageUrl) {
        prevImage = slide.imageUrl
        prevPosition = slide.imagePosition
      }
      const text = (slide.lyric ?? '').trim()
      const isPause = text.length === 0
      // Pausa não entra na comparação de repetição (texto vazio nunca repete).
      let isRepeated = false
      if (!isPause) {
        isRepeated = prevText !== '' && prevText === text && !repeatedToggle
        if (prevText === text) {
          repeatedToggle = !repeatedToggle
        } else {
          repeatedToggle = false
        }
        prevText = text
      }
      return {
        ...slide,
        imageUrl: prevImage,
        imagePosition: prevPosition,
        isCover: false,
        ...(isPause ? { isPause: true, lyric: '' } : {}),
        isRepeated,
      }
    })

  return [cover, ...lyricSlides]
}

export function buildSlideTimesSec(
  slides: MediaLyricSlide[],
  mode: MediaPlaybackMode,
): number[] {
  return slides.map((slide) =>
    parseSlideTimeToSeconds(
      mode === 'instrumental' ? slide.instrumentalTime : slide.time,
    ),
  )
}

export function resolveSlideIndexForTime(
  timesSec: number[],
  currentTimeSec: number,
): number {
  if (timesSec.length === 0) return 0

  let index = 0
  for (let i = 0; i < timesSec.length; i += 1) {
    if (currentTimeSec >= (timesSec[i] ?? 0)) {
      index = i
    } else {
      break
    }
  }
  return index
}

export function stripHtmlBreaks(lyric: string): string {
  return lyric
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[a-zA-Z][^>]*>/g, '')
    .trim()
}

export function lyricPreviewSnippet(lyric: string, maxLength = 120): string {
  const plain = stripHtmlBreaks(lyric).replace(/\s+/g, ' ').trim()
  if (plain.length <= maxLength) return plain
  return `${plain.slice(0, maxLength - 1).trimEnd()}…`
}