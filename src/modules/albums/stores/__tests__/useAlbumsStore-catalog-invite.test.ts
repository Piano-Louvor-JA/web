import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

/** Locale reativo simulado (o store lê i18n.global.locale — ref real p/ watch). */
vi.mock('@plugins/i18n', async () => {
  const { ref } = await import('vue')
  const locale = ref('pt-BR')
  return { i18n: { global: { locale } } }
})

vi.mock('@shared/services/remote-catalog', () => ({
  CatalogNotFoundError: class CatalogNotFoundError extends Error {},
  readOrFetchCatalogJson: vi.fn()
}))

vi.mock('../../services/album-catalog', async () => {
  const { CatalogNotFoundError } = await import('@shared/services/remote-catalog')
  return {
    loadAlbumCategories: vi.fn(async (opts?: { lang?: string; previewLang?: string }) => {
      const lang = opts?.lang ?? opts?.previewLang
      if (lang === 'ru') throw new CatalogNotFoundError('ru_categories')
      return [{ id: 1, name: 'Categorias PT', collections: [] }]
    }),
    loadAlbumMusicIndex: vi.fn(async () => []),
    findCollectionById: vi.fn()
  }
})

vi.mock('../../services/album-music-search', () => ({
  loadAlbumMusicIndex: vi.fn(async () => []),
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

describe('useAlbumsStore — convite de catálogo (paridade APK #218)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    setLocale('pt-BR')
  })

  it('404 no catálogo do idioma → estado de convite, NÃO catalogFailed', async () => {
    setLocale('ru')
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    expect(store.catalogInvite).toBe(true)
    expect(store.lastErrorKey).toBeNull()
    expect(store.isLoadingCatalog).toBe(false)
  })

  it('preview em português carrega categorias pt sem virar erro', async () => {
    setLocale('ru')
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    await store.loadCatalogPreview()
    expect(store.previewCategories.length).toBeGreaterThan(0)
    expect(store.lastErrorKey).toBeNull()
  })

  it('verEmPortugues troca só o catálogo (preview transitório) + rehidrata', async () => {
    setLocale('ru')
    const store = useAlbumsStore()
    await store.hydrateCatalog()
    await store.verEmPortugues()
    expect(store.catalogInvite).toBe(false)
    expect(store.categories.length).toBeGreaterThan(0)
    // preview é transitório: não grava nada em localStorage (AC-6)
    expect(localStorage.getItem('catalog_lang_override')).toBeNull()
  })
})
