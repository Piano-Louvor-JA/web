import { afterEach, describe, expect, it, vi } from 'vitest'

import catalog from '../../../../../tests/fixtures/bible/books-15-idiomas.json'
import { loadBibleBooks, loadBibleVersions, resolveTestament } from '../bible-catalog'

/**
 * Catálogo real de livros/versões publicado pela API nos 15 idiomas.
 * livros: [id, número, nome, abreviação, capítulos]; versões: [id, abreviação, nome].
 */
type Entry = {
  versions: [number, string, string][]
  books: [number, number, string, string, number][]
}
const CATALOG = catalog as unknown as Record<string, Entry>

vi.mock('@shared/services/remote-catalog', () => ({
  readOrFetchCatalogJson: vi.fn(async (file: string) => {
    const [, prefix, kind] = /^(\w{2})_bible_(book|version)$/.exec(file) ?? []
    const entry = prefix ? CATALOG[prefix] : undefined
    if (!entry) return null
    return kind === 'book'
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
  })
}))

// Capítulos por livro no cânon de 66 livros (1189 no total).
const CANON = [
  50, 40, 27, 36, 34, 24, 21, 4, 31, 24, 22, 25, 29, 36, 10, 13, 10, 42, 150, 31, 12, 8, 66, 52, 5,
  48, 12, 14, 3, 9, 1, 4, 7, 3, 3, 3, 2, 14, 4, 28, 16, 24, 21, 28, 16, 16, 13, 6, 6, 4, 4, 5, 3, 6,
  4, 3, 1, 13, 5, 5, 3, 5, 1, 1, 1, 22
]
// Diferenças conhecidas da fonte, por id do livro. Outra diferença é erro.
const CHAPTER_EXCEPTIONS: Record<number, number> = {
  853: 4, // coreano (KOR): 1 Pedro sem o capítulo 5 na fonte eBible
  2928: 4, // francês (JND): Joel na divisão hebraica
  2938: 3 // francês (JND): Malaquias na divisão hebraica
}

const LANGUAGES = [
  ['pt-BR', 'pt'],
  ...['en', 'es', 'fr', 'ru', 'uk', 'it', 'nl', 'pl', 'tr', 'ja', 'ko', 'zh', 'ar', 'hi'].map(
    (code) => [code, code]
  )
]

afterEach(() => localStorage.clear())

describe('livros da Bíblia nos 15 idiomas', () => {
  it.each(LANGUAGES)(
    '%s: carrega o catálogo próprio, completo e na ordem',
    async (lang, prefix) => {
      localStorage.setItem('user_data', JSON.stringify({ language: lang }))
      const [books, versions] = await Promise.all([loadBibleBooks(), loadBibleVersions()])

      expect(versions.map((v) => v.id)).toEqual(CATALOG[prefix].versions.map(([id]) => id))
      // A API publica os livros por versão, em blocos de 66.
      expect(books).toHaveLength(66 * versions.length)
      for (let start = 0; start < books.length; start += 66) {
        const block = books.slice(start, start + 66)
        expect(block.map((b) => b.bookNumber)).toEqual(CANON.map((_, i) => i + 1))
        expect(block.map((b) => b.chapters)).toEqual(
          block.map((b, i) => CHAPTER_EXCEPTIONS[b.id] ?? CANON[i])
        )
        expect(new Set(block.map((b) => b.name.trim()).filter(Boolean)).size).toBe(66)
        expect(block.every((b) => b.abbreviation.trim())).toBe(true)
        expect(block.filter((b) => resolveTestament(b.bookNumber) === 'ot')).toHaveLength(39)
      }
    }
  )
})
