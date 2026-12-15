import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@shared/services/remote-catalog', () => ({
  readOrFetchCatalogJson: vi.fn()
}))

import {
  catalogMusicLang,
  filterAlbumMusicIndex,
  loadAlbumMusicIndex,
  parseHymnalNumber
} from './album-music-search'
import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'
import type { AlbumSearchHit } from '../types/albums'

const readOrFetch = vi.mocked(readOrFetchCatalogJson)

const hit = (overrides: Partial<AlbumSearchHit> = {}): AlbumSearchHit => ({
  musicId: 42,
  name: 'Santo, Santo, Santo',
  track: 1,
  durationLabel: '',
  hasInstrumental: false,
  albumNames: 'Hinário Adventista',
  displayTitle: 'Santo, Santo, Santo',
  isHymnal: true,
  hymnalTracks: [1],
  ...overrides
})

describe('busca de hinos', () => {
  it.each(['1', '001', 'H1', 'h 1', 'HA 1', 'hino 1', 'Hino 01', 'ha12'])(
    'extrai número de %s',
    (query) => expect(parseHymnalNumber(query)).toBe(Number(query.replace(/\D/g, '')))
  )

  it.each(['0', '00', '0000', 'salmo 23', 'hino', '1x', '', 'hino 10000'])(
    'não extrai número de %s',
    (query) => expect(parseHymnalNumber(query)).toBeNull()
  )

  it('não trata número dentro de título como número de hinário', () => {
    expect(parseHymnalNumber('salmo 23')).toBeNull()
  })

  it('acha número e ignora acentos no título', () => {
    expect(filterAlbumMusicIndex([hit()], 'hino 001')).toHaveLength(1)
    expect(filterAlbumMusicIndex([hit()], 'santo santo')).toHaveLength(1)
  })

  it('query vazia não devolve nada', () => {
    expect(filterAlbumMusicIndex([hit()], '')).toEqual([])
    expect(filterAlbumMusicIndex([hit()], '   ')).toEqual([])
  })

  it('busca por álbum acha o hit', () => {
    expect(filterAlbumMusicIndex([hit()], 'hinario adventista')).toHaveLength(1)
    expect(filterAlbumMusicIndex([hit({ albumNames: 'JA 2027' })], 'ja 2027')).toHaveLength(1)
  })

  it('número do hinário: Hinário atual ordena antes do 1996 e de outros', () => {
    const atual = hit({ musicId: 1, albumNames: 'Hinário Adventista', track: 10 })
    const antigo = hit({ musicId: 2, albumNames: 'Hinário Adventista 1996', track: 10 })
    const outro = hit({ musicId: 3, albumNames: 'Cantor Cristão', track: 10 })
    const ordenado = filterAlbumMusicIndex([outro, antigo, atual], '10')
    expect(ordenado.map((h) => h.musicId)).toEqual([1, 2, 3])
  })

  it('número do hinário também casa por hymnalTracks e normaliza track', () => {
    const entrada = hit({ track: null, hymnalTracks: [77] })
    const [saida] = filterAlbumMusicIndex([entrada], '77')
    expect(saida.track).toBe(77)
    expect(saida.isHymnal).toBe(true)
  })

  it('limita resultado a 50 hits', () => {
    const muitos = Array.from({ length: 80 }, (_, i) =>
      hit({ musicId: i + 1, name: `Música ${i + 1}` })
    )
    expect(filterAlbumMusicIndex(muitos, 'musica')).toHaveLength(50)
  })

  it('normaliza acentos e pontuação na busca', () => {
    const acentuado = hit({ name: 'Vem, ó Espírito' })
    expect(filterAlbumMusicIndex([acentuado], 'vem o espirito')).toHaveLength(1)
    expect(filterAlbumMusicIndex([acentuado], 'espírito')).toHaveLength(1)
  })
})

describe('catalogMusicLang (SPEC t_8f0dd7ef D1.2 — sem override persistido)', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('usa user_data.language (es) em minúsculo e 2 letras', () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'es' }))
    expect(catalogMusicLang()).toBe('es')
  })

  it('locale completo (pt-BR) trunca para 2 letras', () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'pt-BR' }))
    expect(catalogMusicLang()).toBe('pt')
  })

  it('sem user_data → pt', () => {
    expect(catalogMusicLang()).toBe('pt')
  })

  it('user_data inválido (JSON quebrado) → pt sem lançar', () => {
    localStorage.setItem('user_data', '{invalido')
    expect(catalogMusicLang()).toBe('pt')
  })

  it('language ausente ou curta demais → pt', () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'e' }))
    expect(catalogMusicLang()).toBe('pt')
    localStorage.setItem('user_data', JSON.stringify({}))
    expect(catalogMusicLang()).toBe('pt')
  })

  it('language numérica → pt', () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 42 }))
    expect(catalogMusicLang()).toBe('pt')
  })
})

describe('loadAlbumMusicIndex', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('busca {lang}_musics quando lang é passado (SPEC D1.1)', async () => {
    readOrFetch.mockResolvedValueOnce([])
    await loadAlbumMusicIndex('es')
    expect(readOrFetch).toHaveBeenCalledWith('es_musics')
  })

  it('sem lang usa o locale salvo (es)', async () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'es' }))
    readOrFetch.mockResolvedValueOnce([])
    await loadAlbumMusicIndex()
    expect(readOrFetch).toHaveBeenCalledWith('es_musics')
  })

  it('catálogo vazio ou inválido devolve []', async () => {
    readOrFetch.mockResolvedValueOnce(null)
    expect(await loadAlbumMusicIndex('pt')).toEqual([])
    readOrFetch.mockResolvedValueOnce(undefined)
    expect(await loadAlbumMusicIndex('pt')).toEqual([])
  })

  it('mapeia row completa: hinário atual, faixa, duracao, instrumental', async () => {
    readOrFetch.mockResolvedValueOnce([
      {
        id_music: '42',
        name: 'Santo, Santo, Santo',
        track: '3',
        duration: 215,
        has_instrumental_music: '1',
        albums: [{ id_album: 1, name: 'Hinário Adventista', track: 3, type: 'hymnal' }]
      }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.musicId).toBe(42)
    expect(item.name).toBe('Santo, Santo, Santo')
    expect(item.track).toBe(3)
    expect(item.isHymnal).toBe(true)
    expect(item.hymnalTracks).toEqual([3])
    expect(item.hasInstrumental).toBe(true)
    expect(item.durationLabel).not.toBe('')
  })

  it('descarta rows inválidas (id ausente, nome vazio)', async () => {
    readOrFetch.mockResolvedValueOnce([
      { name: 'sem id' },
      { id_music: 0, name: 'zero' },
      { id_music: -1, name: 'negativo' },
      { id_music: 10, name: '   ' },
      { id_music: 10, name: 'Válido' }
    ])
    const items = await loadAlbumMusicIndex('pt')
    expect(items).toHaveLength(1)
    expect(items[0]?.name).toBe('Válido')
  })

  it('funde duplicatas do mesmo musicId: tracks união, albumNames somados', async () => {
    readOrFetch.mockResolvedValueOnce([
      {
        id_music: 7,
        name: 'Louvai',
        albums: [{ id_album: 2, name: 'Hinário Adventista', track: 7, type: 'hymnal' }]
      },
      {
        id_music: 7,
        name: 'Louvai',
        albums: [{ id_album: 3, name: 'JA 2027', track: null, type: 'album' }]
      }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.hymnalTracks).toEqual([7])
    expect(item.track).toBe(7)
    expect(item.albumNames).toContain('Hinário Adventista')
    expect(item.albumNames).toContain('JA 2027')
    expect(item.isHymnal).toBe(true)
  })

  it('prefere Hinário atual ao 1996 na faixa', async () => {
    readOrFetch.mockResolvedValueOnce([
      {
        id_music: 5,
        name: 'Maravilhoso',
        albums: [
          { id_album: 9, name: 'Hinário Adventista 1996', track: 20, type: 'hymnal_1996' },
          { id_album: 8, name: 'Hinário Adventista', track: 30, type: 'hymnal' }
        ]
      }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.track).toBe(30)
  })

  it('faixa sem hinário: track null e isHymnal false', async () => {
    readOrFetch.mockResolvedValueOnce([
      { id_music: 9, name: 'Solo', albums: [{ id_album: 4, name: 'JA 2026', track: 2 }] }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.track).toBeNull()
    expect(item.isHymnal).toBe(false)
    expect(item.albumNames).toBe('JA 2026')
  })

  it('row sem albums: albumNames default "Música", instrumental por url', async () => {
    readOrFetch.mockResolvedValueOnce([
      { id_music: 11, name: 'Solitária', url_instrumental_music: 'https://x/a.mp3' }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.albumNames).toBe('Música')
    expect(item.hasInstrumental).toBe(true)
  })

  it('hymnal detectado por albums_names com faixa do row', async () => {
    readOrFetch.mockResolvedValueOnce([
      {
        id_music: 12,
        name: 'Por nome',
        track: 15,
        albums_names: 'Hinário Adventista'
      }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.track).toBe(15)
    expect(item.isHymnal).toBe(true)
  })

  it('instrumental: aceita boolean true e número 1', async () => {
    readOrFetch.mockResolvedValueOnce([
      { id_music: 21, name: 'A', has_instrumental_music: true },
      { id_music: 22, name: 'B', has_instrumental_music: 1 }
    ])
    const items = await loadAlbumMusicIndex('pt')
    expect(items.map((i) => i.hasInstrumental)).toEqual([true, true])
  })

  it('faixa do pivot vence a do album', async () => {
    readOrFetch.mockResolvedValueOnce([
      {
        id_music: 31,
        name: 'Pivot',
        albums: [
          {
            id_album: 1,
            name: 'Hinário Adventista',
            track: 2,
            pivot: { track: 22 },
            type: 'hymnal'
          }
        ]
      }
    ])
    const [item] = await loadAlbumMusicIndex('pt')
    expect(item.track).toBe(22)
  })
})
