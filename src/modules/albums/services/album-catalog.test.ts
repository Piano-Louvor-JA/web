import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@shared/services/remote-catalog', () => ({
  readOrFetchCatalogJson: vi.fn()
}))

import { findCollectionById, loadAlbumCategories } from './album-catalog'
import type { AlbumCategory } from '../types/albums'
import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'

const readOrFetch = vi.mocked(readOrFetchCatalogJson)

const HYMNAL = [{ id_music: 1 }, { id_music: 2 }, { id_music: 3 }]

function mockCatalog({
  hymnal = HYMNAL,
  hymnal1996,
  categories
}: {
  hymnal?: unknown[] | null
  hymnal1996?: unknown[] | null
  categories?: unknown[] | null
} = {}) {
  readOrFetch.mockImplementation(async (filename: string, strict404?: boolean) => {
    if (filename.endsWith('_hymnal_1996')) return hymnal1996 ?? null
    if (filename.endsWith('_hymnal')) return hymnal
    if (filename.endsWith('_categories')) {
      if (categories === null && strict404) {
        const err = new Error('404')
        ;(err as { statusCode?: number }).statusCode = 404
        throw err
      }
      return categories ?? null
    }
    return null
  })
}

describe('loadAlbumCategories (SPEC t_8f0dd7ef D1.1 — lang explícito)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('carrega hinários do idioma passado (es_hymnal, es_categories)', async () => {
    mockCatalog({
      categories: [
        {
          id_category: 12,
          name: 'Álbumes',
          albums: [{ id_album: 9037, name: 'JA 2027 - Somos la Iglesia', subtitle: 'Single' }]
        }
      ]
    })
    const cats = await loadAlbumCategories({ lang: 'es' })
    expect(readOrFetch).toHaveBeenCalledWith('es_hymnal', false)
    expect(readOrFetch).toHaveBeenCalledWith('es_categories', true)
    expect(cats[0]?.id).toBe('hymnals')
    expect(cats[0]?.collections[0]?.trackCount).toBe(3)
    expect(cats[1]?.name).toBe('Álbumes')
    expect(cats[1]?.collections[0]?.name).toBe('JA 2027 - Somos la Iglesia')
  })

  it('previewLang isolado também seleciona o idioma do catálogo', async () => {
    mockCatalog({ categories: [] })
    await loadAlbumCategories({ previewLang: 'pt' })
    expect(readOrFetch).toHaveBeenCalledWith('pt_hymnal', false)
    expect(readOrFetch).toHaveBeenCalledWith('pt_categories', true)
  })

  it('sem opts usa o locale salvo (user_data.language)', async () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'es' }))
    mockCatalog({ categories: [] })
    await loadAlbumCategories()
    expect(readOrFetch).toHaveBeenCalledWith('es_categories', true)
  })

  it('hinário 1996 vira segunda coletânea quando existe', async () => {
    mockCatalog({
      hymnal1996: [{ id_music: 1 }],
      categories: []
    })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    expect(cats[0]?.collections.map((c) => c.id)).toEqual(['hymnal', 'hymnal_1996'])
    expect(cats[0]?.collections[1]?.trackCount).toBe(1)
  })

  it('sem hinários e sem categorias → []', async () => {
    mockCatalog({ hymnal: null, categories: [] })
    expect(await loadAlbumCategories({ lang: 'pt' })).toEqual([])
  })

  it('cover de hinário aponta para covers/ do host de arquivos', async () => {
    mockCatalog({ categories: [] })
    const [cats] = await loadAlbumCategories({ lang: 'pt' })
    expect(cats.collections[0]?.coverUrl).toContain('covers/hinario_novo.jpeg')
  })

  it('categoria sem albums é pulada; albums excluídos (712, 629) filtrados', async () => {
    mockCatalog({
      hymnal: null,
      categories: [
        { id_category: 1, name: 'Vazia', albums: [] },
        {
          id_category: 2,
          name: 'Oficiais',
          albums: [
            { id_album: 712, name: 'Excluído 712' },
            { id_album: 629, name: 'Excluído 629' },
            { id_album: 'abc', name: 'Id inválido' },
            { id_album: 10, name: '' },
            { id_album: 11, name: 'Válido', subtitle: '  sub  ' }
          ]
        }
      ]
    })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    expect(cats).toHaveLength(1)
    expect(cats[0]?.collections.map((c) => c.name)).toEqual(['Válido'])
    expect(cats[0]?.collections[0]?.subtitle).toBe('sub')
  })

  it('cover relativa resolve contra o host de arquivos; absoluta usa como está', async () => {
    mockCatalog({
      hymnal: null,
      categories: [
        {
          id_category: 3,
          name: 'Covers',
          albums: [
            { id_album: 20, name: 'Relativa', url_image: 'covers/2027.jpg' },
            { id_album: 21, name: 'Absoluta', url_image: 'https://files.louvorja.com.br/x.jpg' }
          ]
        }
      ]
    })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    const [relativa, absoluta] = cats[0]?.collections ?? []
    expect(relativa.coverUrl).toContain('files.louvorja.com.br/covers/2027.jpg')
    expect(absoluta.coverUrl).toBe('https://files.louvorja.com.br/x.jpg')
  })

  it('sem url_image → coverUrl null', async () => {
    mockCatalog({
      hymnal: null,
      categories: [{ id_category: 4, name: 'Sem cover', albums: [{ id_album: 30, name: 'X' }] }]
    })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    expect(cats[0]?.collections[0]?.coverUrl).toBeNull()
  })

  it('categoria sem id/name usa fallbacks (primeiro id, "Coletâneas")', async () => {
    mockCatalog({
      hymnal: null,
      categories: [{ albums: [{ id_album: 40, name: 'Anon' }] }]
    })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    expect(cats[0]?.id).toBe(40)
    expect(cats[0]?.name).toBe('Coletâneas')
  })

  it('404 em {lang}_categories propaga (store decide virar convite)', async () => {
    mockCatalog({ categories: null })
    await expect(loadAlbumCategories({ lang: 'ru' })).rejects.toThrow('404')
    expect(readOrFetch).toHaveBeenCalledWith('ru_categories', true)
  })

  it('categorias retornando não-array termina com só os hinários', async () => {
    mockCatalog({ categories: undefined })
    const cats = await loadAlbumCategories({ lang: 'pt' })
    expect(cats).toHaveLength(1)
    expect(cats[0]?.id).toBe('hymnals')
  })
})

describe('findCollectionById', () => {
  const cats: AlbumCategory[] = [
    {
      id: 'hymnals',
      name: 'Hinários',
      collections: [
        {
          id: 'hymnal',
          kind: 'hymnal',
          name: 'Hinário Adventista',
          subtitle: '',
          coverUrl: null,
          trackCount: 1,
          catalogKey: 'pt_hymnal'
        },
        {
          id: 'hymnal_1996',
          kind: 'hymnal',
          name: '1996',
          subtitle: '',
          coverUrl: null,
          trackCount: 1,
          catalogKey: 'pt_hymnal_1996'
        }
      ]
    }
  ]

  it('acha por id em qualquer categoria', () => {
    expect(findCollectionById(cats, 'hymnal_1996')?.name).toBe('1996')
  })

  it('id desconhecido → null', () => {
    expect(findCollectionById(cats, 'nao-existe')).toBeNull()
  })
})
