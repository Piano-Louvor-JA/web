import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { loadLiturgyBibleBooks } from '@modules/liturgy/services/liturgy-catalog'
import { createModuleHandlers } from '@modules/remote/services/module-handlers'
import { USER_PREFERENCE_KEYS } from '@shared/constants/storage-keys'
import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'
import {
  clearUserPreferences,
  getUserPreference,
  setUserPreference
} from '@shared/services/user-preferences'
import catalogFixture from '../../../../../tests/fixtures/bible/books-15-idiomas.json'
import { publishBibleSelection } from '../../services/bible-runtime'
import { useBibleStore } from '../useBibleStore'

vi.mock('@shared/services/remote-catalog', () => ({ readOrFetchCatalogJson: vi.fn() }))
vi.mock('../../services/bible-runtime', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../services/bible-runtime')>()),
  publishBibleSelection: vi.fn()
}))

/** livros: [id, número, nome, abreviação, capítulos]; versões: [id, abreviação, nome]. */
type Entry = {
  versions: [number, string, string][]
  books: [number, number, string, string, number][]
}
const CATALOG = catalogFixture as unknown as Record<string, Entry>
const VERSIONS = Object.entries(CATALOG).flatMap(([language, entry]) =>
  entry.versions.map(([id, abbreviation]) => ({ language, id, abbreviation }))
)
const CANON = Array.from({ length: 66 }, (_, index) => index + 1)

const WEBP = 100
const KJV = 201

/** Id do livro `bookNumber` na versão v2 (faixas de 100 a partir de 2000). */
const v2Id = (versionId: number, bookNumber: number) =>
  2000 + (versionId - 200) * 100 + bookNumber - 1
/** Id do livro na versão original do idioma. */
const v1Id = (language: string, bookNumber: number) =>
  CATALOG[language]!.books.find(([id, number]) => id < 2000 && number === bookNumber)![0]

const chapterRequests: string[] = []

function setLanguage(language: string) {
  setUserPreference('language', language)
}

async function openBible(language: string, versionId?: number) {
  setLanguage(language)
  if (versionId != null) setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedVersion, versionId)
  const store = useBibleStore()
  await store.bootstrap()
  return store
}

beforeEach(() => {
  setActivePinia(createPinia())
  clearUserPreferences()
  chapterRequests.length = 0
  vi.mocked(publishBibleSelection).mockClear()
  vi.mocked(readOrFetchCatalogJson).mockImplementation(async <T>(file: string) => {
    if (/^bible_\d+/.test(file)) {
      chapterRequests.push(file)
      return { '1': `${file} v1`, '2': `${file} v2` } as T
    }
    const [, language, kind] = /^(\w{2})_bible_(book|version)$/.exec(file) ?? []
    const entry = language ? CATALOG[language] : undefined
    if (!entry) return null
    return (
      kind === 'book'
        ? entry.books.map(([id_bible_book, book_number, name, abbreviation, chapters]) => ({
            id_bible_book,
            book_number,
            name,
            abbreviation,
            chapters
          }))
        : entry.versions.map(([id_bible_version, abbreviation, name]) => ({
            id_bible_version,
            abbreviation,
            name
          }))
    ) as T
  })
})

describe('livros da versão selecionada, no catálogo real dos 15 idiomas', () => {
  it('cobre os 15 idiomas', () => {
    expect(Object.keys(CATALOG)).toHaveLength(15)
  })

  it.each(VERSIONS)('$language/$abbreviation ($id): 66 livros, sem repetir', async (version) => {
    const store = await openBible(version.language, version.id)
    expect(store.selectedVersionId).toBe(version.id)

    store.setTestamentFilter('ot')
    const oldTestament = store.filteredBooks
    store.setTestamentFilter('nt')
    const shown = [...oldTestament, ...store.filteredBooks]

    expect(shown.map((book) => book.bookNumber)).toEqual(CANON)
    expect(new Set(shown.map((book) => book.name)).size).toBe(66)
    const isV2 = version.id >= 200
    const base = isV2 ? v2Id(version.id, 1) : 0
    expect(
      shown.every((book) => (isV2 ? book.id >= base && book.id < base + 100 : book.id < 2000))
    ).toBe(true)
    // Primeira visita: abre Gênesis com o id da própria versão.
    expect(chapterRequests).toEqual([`bible_${version.id}_${shown[0]!.id}_1`])
  })

  it('a busca acha o livro uma vez só', async () => {
    const store = await openBible('en', KJV)
    store.bookSearchQuery = 'genesis'
    expect(store.filteredBooks.map((book) => book.id)).toEqual([v2Id(KJV, 1)])
  })
})

describe('troca de versão', () => {
  it('mantém livro e capítulo, com o id da versão nova', async () => {
    const store = await openBible('en', WEBP)
    await store.selectBook(v1Id('en', 43))
    await store.selectChapter(3)
    await store.selectVersion(KJV)

    expect(store.selectedBook?.bookNumber).toBe(43)
    expect(store.selectedBookId).toBe(v2Id(KJV, 43))
    expect(store.selectedChapter).toBe(3)
    expect(chapterRequests.at(-1)).toBe(`bible_201_${v2Id(KJV, 43)}_3`)
    expect(getUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook)).toBe(v2Id(KJV, 43))

    await store.selectVersion(WEBP)
    expect(store.selectedBookId).toBe(v1Id('en', 43))
    expect(store.selectedChapter).toBe(3)
  })

  it('ajusta o capítulo quando o livro tem menos capítulos na versão nova', async () => {
    // Malaquias: 4 capítulos na SBL, 3 na Darby francesa (divisão hebraica).
    const store = await openBible('fr', 101)
    await store.selectBook(v1Id('fr', 39))
    await store.selectChapter(4)
    await store.selectVersion(209)

    expect(store.selectedChapter).toBe(3)
    expect(getUserPreference(USER_PREFERENCE_KEYS.bibleSelectedChapter)).toBe(3)
  })

  it('não derruba o versículo que está na tela', async () => {
    const store = await openBible('en', WEBP)
    store.isProjecting = true
    store.selectVerse(2)
    const projected = { ...store.projection }
    vi.mocked(publishBibleSelection).mockClear()

    await store.selectVersion(KJV)
    expect(store.projection).toEqual(projected)
    expect(publishBibleSelection).not.toHaveBeenCalled()

    store.selectVerse(1)
    expect(store.projection).toMatchObject({ versionId: KJV, bookId: v2Id(KJV, 1), verses: [1] })
  })

  it('ignora versão que não existe no idioma', async () => {
    const store = await openBible('en', WEBP)
    await store.selectVersion(999)
    expect(store.selectedVersionId).toBe(WEBP)
  })
})

describe('navegação entre livros', () => {
  it('do fim do Apocalipse volta ao Gênesis da mesma versão, e vice-versa', async () => {
    const store = await openBible('en', WEBP)
    await store.selectBook(v1Id('en', 66))
    await store.selectChapter(22)
    store.selectVerse(2)

    await store.goToAdjacentVerse(1)
    expect(store.selectedBookId).toBe(v1Id('en', 1))

    await store.goToAdjacentVerse(-1)
    expect(store.selectedBookId).toBe(v1Id('en', 66))
  })
})

describe('livro salvo na preferência', () => {
  it('de outra versão: abre o mesmo livro na versão selecionada', async () => {
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook, v1Id('en', 43))
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedChapter, 3)
    const store = await openBible('en', KJV)

    expect(store.selectedBookId).toBe(v2Id(KJV, 43))
    expect(chapterRequests).toEqual([`bible_201_${v2Id(KJV, 43)}_3`])
    expect(getUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook)).toBe(v2Id(KJV, 43))
  })

  it('de outro idioma, ao trocar o idioma com a Bíblia aberta: mantém o livro', async () => {
    const store = await openBible('en', KJV)
    await store.selectBook(v2Id(KJV, 43))
    await store.selectChapter(3)
    setLanguage('fr')
    await store.bootstrap()

    expect(store.selectedVersionId).toBe(101)
    expect(store.selectedBookId).toBe(v1Id('fr', 43))
    expect(store.selectedChapter).toBe(3)
  })

  it('desconhecido no idioma atual: abre Gênesis 1 em vez de pedir capítulo inexistente', async () => {
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedBook, v2Id(KJV, 43))
    setUserPreference(USER_PREFERENCE_KEYS.bibleSelectedChapter, 3)
    const store = await openBible('fr')

    expect(chapterRequests).toEqual([`bible_101_${v1Id('fr', 1)}_1`])
    expect(store.selectedBook?.bookNumber).toBe(1)
  })
})

describe('outros usos dos livros', () => {
  it('a liturgia oferece cada livro uma vez só', async () => {
    const options = await loadLiturgyBibleBooks()
    expect(options).toHaveLength(66)
    expect(new Set(options.map((book) => book.name)).size).toBe(66)
  })

  it('livro de outra versão (item salvo na liturgia) abre o equivalente da atual', async () => {
    const store = await openBible('en', KJV)
    await store.selectBook(v1Id('en', 43))
    expect(store.selectedBookId).toBe(v2Id(KJV, 43))
  })

  it('controle remoto recebe só os livros da versão e abre em outra versão', async () => {
    const store = await openBible('en', WEBP)
    // O store do web não expõe openProjection; aqui importa a seleção do livro.
    const bible = Object.assign(store, { openProjection: async () => true })
    const handlers = createModuleHandlers({ bible: bible as never })
    const snapshot = handlers.snapshot('bible') as { books: { number: number }[] }
    expect(snapshot.books.map((book) => book.number)).toEqual(CANON)

    await handlers.execute('bible', 'bible.open', {
      versionId: KJV,
      bookId: v1Id('en', 43),
      chapter: 3,
      verse: 1
    })
    expect(store.projection).toMatchObject({
      versionId: KJV,
      bookId: v2Id(KJV, 43),
      chapter: 3,
      text: expect.stringContaining(`bible_201_${v2Id(KJV, 43)}_3`)
    })
  })
})
