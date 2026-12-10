import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { USER_PREFERENCE_KEYS } from '@shared/constants/storage-keys'
import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'
import { clearUserPreferences, setUserPreference } from '@shared/services/user-preferences'
import { useBibleStore } from '../useBibleStore'

vi.mock('@shared/services/remote-catalog', () => ({ readOrFetchCatalogJson: vi.fn() }))

const catalog: Record<string, unknown> = {
  pt_bible_book: [
    { id_bible_book: 8, book_number: 43, name: 'João', abbreviation: 'Jo', chapters: 21 },
    { id_bible_book: 17, book_number: 1, name: 'Gênesis', abbreviation: 'Gn', chapters: 50 }
  ],
  pt_bible_version: [{ id_bible_version: 3, name: 'Almeida', abbreviation: 'ARA' }],
  bible_3_17_1: { '1': 'Texto de Gênesis.' },
  bible_3_8_4: { '1': 'Texto de João.' }
}

describe('leitura inicial da Bíblia', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    clearUserPreferences()
    vi.mocked(readOrFetchCatalogJson).mockImplementation(
      async <T>(file: string) => (catalog[file] as T) ?? null
    )
  })

  it('carrega os versículos de Gênesis 1 na primeira visita usando o número canônico do livro', async () => {
    const store = useBibleStore()
    await store.bootstrap()

    expect(store.chapterTitle).toBe('Gênesis 1')
    expect(store.visibleVerseEntries).toEqual([{ number: 1, text: 'Texto de Gênesis.' }])
    expect(store.selectedVerses).toEqual([])
  })

  it('restaura o último capítulo lido em vez de voltar a Gênesis', async () => {
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook, 8)
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedChapter, 4)

    const store = useBibleStore()
    await store.bootstrap()

    expect(store.chapterTitle).toBe('João 4')
    expect(store.testamentFilter).toBe('nt')
    expect(store.visibleVerseEntries).toEqual([{ number: 1, text: 'Texto de João.' }])
  })

  it('preserva o livro de quem ainda estava escolhendo um capítulo', async () => {
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook, 8)
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedChapter, null)

    const store = useBibleStore()
    await store.bootstrap()

    expect(store.selectedBookId).toBe(8)
    expect(store.selectedChapter).toBeNull()
    expect(store.showNavPanel).toBe(true)
  })
})
