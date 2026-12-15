import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

/** Locale reativo simulado (o store lê i18n.global.locale — ref real p/ watch disparar). */
const { catalogByLang, loadAlbumCategoriesMock, loadAlbumMusicIndexMock } = vi.hoisted(() => {
  const catalogByLang: Record<
    string,
    Array<{ id: string; name: string; collections: unknown[] }>
  > = {
    pt: [{ id: 'cat-pt', name: 'Categorias PT', collections: [] }],
    es: [{ id: 'cat-es', name: 'Categorías ES', collections: [] }]
  }
  const loadAlbumCategoriesMock = vi.fn(async (opts?: { lang?: string; previewLang?: string }) => {
    const lang = opts?.lang ?? opts?.previewLang ?? 'pt'
    const data = catalogByLang[lang]
    if (!data)
      throw new (await import('@shared/services/remote-catalog')).CatalogNotFoundError(
        `${lang}_categories`
      )
    return structuredClone(data)
  })
  const loadAlbumMusicIndexMock = vi.fn(async (lang?: string) => [
    { musicId: 1, name: `Música ${lang ?? 'pt'}` }
  ])
  return { catalogByLang, loadAlbumCategoriesMock, loadAlbumMusicIndexMock }
})

vi.mock('@plugins/i18n', async () => {
  const { ref } = await import('vue')
  const locale = ref('pt-BR')
  return { i18n: { global: { locale } } }
})

vi.mock('@shared/services/remote-catalog', () => ({
  CatalogNotFoundError: class CatalogNotFoundError extends Error {},
  readOrFetchCatalogJson: vi.fn()
}))

vi.mock('../../services/album-catalog', () => ({
  loadAlbumCategories: loadAlbumCategoriesMock,
  findCollectionById: vi.fn()
}))

vi.mock('../../services/album-music-search', () => ({
  loadAlbumMusicIndex: loadAlbumMusicIndexMock,
  filterAlbumMusicIndex: vi.fn(() => []),
  catalogMusicLang: vi.fn(() => 'pt')
}))

vi.mock('../../services/album-tracks', () => ({
  filterAlbumTracks: vi.fn(() => []),
  loadAlbumLyric: vi.fn(),
  loadCollectionTracks: vi.fn(async () => [])
}))

vi.mock('@modules/media/services/custom-catalog', () => ({
  fromCustomCollectionId: vi.fn(),
  fromCustomMusicId: vi.fn(),
  isCustomCollectionId: vi.fn(() => false),
  isCustomMusicId: vi.fn(() => false),
  enrichDurations: vi.fn(async () => null),
  listCustomCollections: vi.fn(async () => []),
  listCustomMusics: vi.fn(async () => []),
  loadCustomMusicTrack: vi.fn(),
  toCustomMusicId: vi.fn(),
  customFileUrl: vi.fn()
}))

vi.mock('@modules/media/services/open-music-player', () => ({
  openMusicPlayer: vi.fn()
}))

import { i18n } from '@plugins/i18n'
import { useAlbumsStore } from '../useAlbumsStore'

/** Troca o locale do i18n mockado (ref reativo — dispara o watch do store). */
function setLocale(value: string) {
  ;(i18n.global.locale as unknown as { value: string }).value = value
}

describe('useAlbumsStore — catálogo reativo ao locale (SPEC t_8f0dd7ef, AC-1..AC-8)', () => {
  it('AC-9/F1: índice PT em voo → locale vira es → resposta PT descartada, ES carrega', async () => {
    // mocks lang-aware: pt deferido, es imediato
    const deferredPt: { resolve: (v: unknown) => void } = { resolve: () => {} }
    const ptPending = new Promise((resolve) => { deferredPt.resolve = resolve })
    loadAlbumMusicIndexMock.mockImplementation(
      async (lang?: string) => {
        if (lang === 'pt') {
          const rows = (await ptPending) as Array<{ musicId: number; name: string }>
          return [...rows, { musicId: 999, name: 'PT stale' }]
        }
        if (lang === 'es') return [{ musicId: 1, name: 'Música ES' }]
        return []
      }
    )
    const store = useAlbumsStore()
    await store.hydrateCatalog() // pt: categorias ok, índice PT fica EM VOO

    setLocale('es') // troca com PT em voo
    await vi.waitFor(() => {
      expect(store.categories[0]?.name).toBe('Categorías ES')
    })

    // resposta PT (stale) chega DEPOIS da troca — deve ser descartada
    deferredPt.resolve([])
    await new Promise((r) => setTimeout(r, 20))

    // índice carregado é ES; 'PT stale' jamais aparece
    await vi.waitFor(() => {
      expect(store.musicIndex.length).toBeGreaterThan(0)
    })
    expect(store.musicIndex.map((m) => m.name)).toEqual(['Música ES'])
    expect(store.musicIndex.some((m) => m.name === 'PT stale')).toBe(false)
    expect(store.isLoadingMusicIndex).toBe(false)

    // restaura impl padrão
    loadAlbumMusicIndexMock.mockImplementation(async () => [])
  })


  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    setLocale('pt-BR')
    localStorage.clear()
  })

  it('AC-1: trocar locale pt→es recarrega coletâneas ES sem reload de página', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    expect(store.categories[0]?.name).toBe('Categorias PT')

    setLocale('es')
    await new Promise((r) => setTimeout(r, 0)) // flush do watch
    await vi.waitFor(() => {
      expect(store.categories[0]?.name).toBe('Categorías ES')
    })
    expect(loadAlbumCategoriesMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ lang: 'es' })
    )
  })

  it('AC-2: trocar es→pt volta ao catálogo PT', async () => {
    const store = useAlbumsStore()
    setLocale('es')
    await store.hydrateCatalog()
    expect(store.categories[0]?.name).toBe('Categorías ES')

    setLocale('pt-BR')
    await vi.waitFor(() => {
      expect(store.categories[0]?.name).toBe('Categorias PT')
    })
  })

  it('AC-4: race PT→ES→PT rápido — só a resposta PT (generation token) prevalece', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()

    const deferred: Array<(v: unknown) => void> = []
    loadAlbumCategoriesMock.mockImplementationOnce(
      (opts?: { lang?: string }) =>
        new Promise((resolve) => {
          deferred.push(resolve)
          void opts
        })
    )

    setLocale('es')
    await new Promise((r) => setTimeout(r, 0))
    setLocale('pt-BR')
    await new Promise((r) => setTimeout(r, 0))

    // ES (geração antiga) resolve DEPOIS de PT (geração nova) — deve ser descartada
    const stale = structuredClone(catalogByLang.es)
    deferred[0]?.(stale)
    await new Promise((r) => setTimeout(r, 10))
    expect(store.categories[0]?.name).toBe('Categorias PT')
  })

  it('AC-6: verEmPortugues NÃO persiste override em localStorage; troca de locale vence', async () => {
    const store = useAlbumsStore()
    setLocale('es')
    await store.hydrateCatalog()
    await store.verEmPortugues()
    expect(store.categories[0]?.name).toBe('Categorias PT')
    expect(localStorage.getItem('catalog_lang_override')).toBeNull()

    // troca de locale VENCE o preview transitório (D1.2): es→pt→es
    setLocale('pt-BR')
    await vi.waitFor(() => {
      expect(store.categories[0]?.name).toBe('Categorias PT')
    })
    setLocale('es')
    await vi.waitFor(() => {
      expect(store.categories[0]?.name).toBe('Categorías ES')
    })
  })

  it('AC-8: isLoadingCatalog true entre a troca e a resolução', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()

    // Promise DEFERIDA compartilhada: watchers de stores de testes anteriores
    // (mesmo ref de locale mockado) também disparam — TODOS os chamadores de
    // lang='es' esperam a mesma promise até ela ser resolvida.
    let resolveFn: (v: unknown) => void = () => {}
    const pending = new Promise((resolve) => {
      resolveFn = resolve
    })
    let esResolved = false
    loadAlbumCategoriesMock.mockImplementation(async (opts?: { lang?: string }) => {
      if (!esResolved && opts?.lang === 'es') {
        const value = await pending
        esResolved = true
        return value as Array<{ id: string; name: string; collections: unknown[] }>
      }
      const data = catalogByLang[opts?.lang ?? 'pt']
      if (!data) {
        const { CatalogNotFoundError } = await import('@shared/services/remote-catalog')
        throw new CatalogNotFoundError(`${opts?.lang}_categories`)
      }
      return structuredClone(data)
    })
    setLocale('es')
    await new Promise((r) => setTimeout(r, 0))
    expect(store.isLoadingCatalog).toBe(true)
    resolveFn(structuredClone(catalogByLang.es))
    await vi.waitFor(() => {
      expect(store.isLoadingCatalog).toBe(false)
      expect(store.categories[0]?.name).toBe('Categorías ES')
    })
    // restaura impl padrão (o mockImplementation persiste entre testes do arquivo)
    loadAlbumCategoriesMock.mockImplementation(
      async (opts?: { lang?: string; previewLang?: string }) => {
        const lang = opts?.lang ?? opts?.previewLang ?? 'pt'
        const data = catalogByLang[lang]
        if (!data)
          throw new (await import('@shared/services/remote-catalog')).CatalogNotFoundError(
            `${lang}_categories`
          )
        return structuredClone(data)
      }
    )
  })

  it('AC-5: idioma sem catálogo (404) → convite; trocar para es remove o convite', async () => {
    const store = useAlbumsStore()
    setLocale('ja')
    await store.hydrateCatalog()
    expect(store.catalogInvite).toBe(true)

    setLocale('es')
    await vi.waitFor(() => {
      expect(store.catalogInvite).toBe(false)
      expect(store.categories[0]?.name).toBe('Categorías ES')
    })
  })
})
