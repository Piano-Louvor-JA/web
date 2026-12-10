import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

const readOrFetchCatalogJson = vi.fn()

vi.mock('@shared/services/remote-catalog', () => ({
  CatalogNotFoundError: class CatalogNotFoundError extends Error {},
  readOrFetchCatalogJson: (...a: unknown[]) => readOrFetchCatalogJson(...(a as [string, boolean?])),
}))

vi.mock('../../services/album-music-search', () => {
  let lang = 'ru'
  return {
    catalogMusicLang: () => lang,
    setCatalogLanguage: (l: string) => {
      lang = l
    },
  }
})

vi.mock('../../services/album-catalog', async () => {
  const { CatalogNotFoundError } = await import('@shared/services/remote-catalog')
  return {
    loadAlbumCategories: vi.fn(async (opts?: { previewLang?: string }) => {
      const { catalogMusicLang } = await import('../../services/album-music-search')
      const lang = opts?.previewLang ?? catalogMusicLang()
      if (lang === 'ru') throw new CatalogNotFoundError('ru_categories')
      return [
        { id: 1, name: 'Categorias PT', collections: [] },
      ]
    }),
    loadAlbumMusicIndex: vi.fn(async () => []),
  }
})

import { useAlbumsStore } from '../useAlbumsStore'

describe('useAlbumsStore — convite de catálogo (paridade APK #218)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('404 no catálogo do idioma → estado de convite, NÃO catalogFailed', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    expect(store.catalogInvite).toBe(true)
    expect(store.lastErrorKey).toBeNull()
    expect(store.isLoadingCatalog).toBe(false)
  })

  it('preview em português carrega categorias pt sem virar erro', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    await store.loadCatalogPreview()
    expect(store.previewCategories.length).toBeGreaterThan(0)
    expect(store.lastErrorKey).toBeNull()
  })

  it('verEmPortugues troca só o catálogo: override pt + rehidrata', async () => {
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    await store.verEmPortugues()
    // override aplicado via setCatalogLanguage real (mock stateful)
    expect(store.catalogInvite).toBe(false)
    expect(store.categories.length).toBeGreaterThan(0)
  })
})
