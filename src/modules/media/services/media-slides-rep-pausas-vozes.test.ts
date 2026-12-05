import { describe, expect, it } from 'vitest'

/**
 * SPEC v1.0.0 — RF-1 (destaque de repetição alternante), RF-2 (pausas),
 * RF-3 (aux_lyric / vozes). Paridade com piano-app (mesma regra).
 * (Fora de __tests__/ para rodar no vite8/oxc local — ver sessão 04/12.)
 */
import type { MediaTrackRecord } from '../types/media'

import { buildMediaSlides, buildSlideTimesSec, hasDistinctSlideTimes } from './media-slides'

const track = (over: Partial<MediaTrackRecord> = {}): MediaTrackRecord =>
  ({
    id: 1,
    name: 'Faixa',
    durationLabel: '3:00',
    audioUrl: null,
    instrumentalUrl: null,
    coverUrl: null,
    coverPosition: null,
    albums: [],
    categories: [],
    lyrics: [],
    ...over,
  }) as never as MediaTrackRecord

const line = (
  order: number,
  lyric: string,
  over: {
    time?: string
    showSlide?: boolean
    auxLyric?: string | null
  } = {},
) => ({
  order,
  lyric,
  showSlide: over.showSlide ?? true,
  time: over.time ?? '00:10',
  instrumentalTime: over.time ?? '00:10',
  imageUrl: null,
  imagePosition: null,
  isCover: false,
  auxLyric: over.auxLyric ?? null,
})

describe('RF-1 — destaque de repetição (regra alternante Delphi)', () => {
  it('A,A,B,B,B -> [false,true,false,true,false]', () => {
    const slides = buildMediaSlides(
      track({
        lyrics: [
          line(1, 'Sou de Jesus'),
          line(2, 'Sou de Jesus'),
          line(3, 'Outra'),
          line(4, 'Outra'),
          line(5, 'Outra'),
        ],
      }),
    )
    expect(slides.slice(1).map((s) => s.isRepeated)).toEqual([false, true, false, true, false])
  })

  it('comparação com trim; A,B,A nada repetido', () => {
    const slides = buildMediaSlides(
      track({ lyrics: [line(1, 'Refrão'), line(2, '  Refrão  '), line(3, 'A')] }),
    )
    expect(slides[1]!.isRepeated).toBe(false)
    expect(slides[2]!.isRepeated).toBe(true)
    expect(slides[3]!.isRepeated).toBe(false)
  })
})

describe('RF-2 — pausas', () => {
  it('vazio + showSlide + time>0 vira pausa; ghost time 0 descartado; showSlide false descartado', () => {
    const slides = buildMediaSlides(
      track({
        lyrics: [
          line(1, 'uma', { time: '00:10' }),
          line(2, '', { time: '00:20' }),
          line(3, '', { time: '00:00:00' }),
          line(4, '', { showSlide: false, time: '00:15' }),
          line(5, 'duas', { time: '00:30' }),
        ],
      }),
    )
    expect(slides).toHaveLength(4) // capa + uma + pausa + duas
    expect(slides[2]!.isPause).toBe(true)
    expect(slides[2]!.lyric).toBe('')
    expect(slides.every((s) => s.isPause === true || s.lyric !== '' || s.isCover)).toBe(true)
  })

  it('pausa não quebra hasDistinctSlideTimes nem vira repetido', () => {
    const slides = buildMediaSlides(
      track({
        lyrics: [
          line(1, 'A', { time: '00:10' }),
          line(2, '', { time: '00:20' }),
          line(3, 'B', { time: '00:30' }),
        ],
      }),
    )
    const times = buildSlideTimesSec(slides, 'audio')
    expect(times).toEqual([0, 10, 20, 30]) // capa 0 + tempos crescentes com pausa
    expect(slides[3]!.isRepeated).toBe(false)
  })
})

describe('RF-3 — auxLyric', () => {
  it('auxLyric atravessa o build (não-nulo preservado, null mantido)', () => {
    const slides = buildMediaSlides(
      track({
        lyrics: [line(1, 'Sou de Jesus', { auxLyric: 'HOMENS:' }), line(2, 'Outra')],
      }),
    )
    expect(slides[1]!.auxLyric).toBe('HOMENS:')
    expect(slides[2]!.auxLyric).toBeNull()
  })
})
