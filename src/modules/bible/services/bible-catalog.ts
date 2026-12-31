import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'

import type {
  BibleBook,
  BibleBookTone,
  BibleChapterVerses,
  BibleTestament,
  BibleVersion,
  CatalogBibleBookRow,
  CatalogBibleVersionRow
} from '../types/bible'

const BOOKS_FILE = 'pt_bible_book'
const VERSIONS_FILE = 'pt_bible_version'

/**
 * Prefixos com catálogo de Bíblia publicado no upstream (api-stg): 15 idiomas
 * da campanha i18n (pt/en/es + fr/ru/uk/it/nl/pl/tr/ja/ko/zh/ar/hi — versões
 * 100–112). Idioma fora da lista → null → lista vazia (sem fallback pt
 * silencioso), espelhando o desktop (app PR #625).
 */
const BIBLE_CATALOG_PREFIXES = new Set([
  'pt',
  'en',
  'es',
  'fr',
  'ru',
  'uk',
  'it',
  'nl',
  'pl',
  'tr',
  'ja',
  'ko',
  'zh',
  'ar',
  'hi'
])

/** Idioma ativo (user_data.language → prefixo de 2 letras; fallback pt). */
function currentLanguagePrefix(): string {
  try {
    const stored = localStorage.getItem('user_data')
    if (stored) {
      const prefs = JSON.parse(stored)
      if (typeof prefs.language === 'string') {
        return prefs.language.slice(0, 2).toLowerCase()
      }
    }
  } catch {
    // localStorage indisponível (SSR/test) — fallback pt
  }
  return 'pt'
}

/** Arquivo de catálogo do idioma ativo, ou null quando não há catálogo. */
function bibleCatalogFile(kind: 'book' | 'version'): string | null {
  const prefix = currentLanguagePrefix()
  if (!BIBLE_CATALOG_PREFIXES.has(prefix)) return null
  return kind === 'book' ? `${prefix}_bible_book` : `${prefix}_bible_version`
}

function mapBook(row: CatalogBibleBookRow): BibleBook {
  return {
    id: Number(row.id_bible_book),
    name: String(row.name),
    abbreviation: String(row.abbreviation),
    chapters: Number(row.chapters) || 0,
    bookNumber: Number(row.book_number) || 0,
    languageId: String(row.id_language ?? 'pt')
  }
}

function mapVersion(row: CatalogBibleVersionRow): BibleVersion {
  return {
    id: Number(row.id_bible_version),
    abbreviation: String(row.abbreviation),
    name: String(row.name),
    languageId: String(row.id_language ?? 'pt')
  }
}

export function resolveTestament(bookNumber: number): BibleTestament {
  return bookNumber <= 39 ? 'ot' : 'nt'
}

/** Tom visual do tile conforme faixas canônicas. */
export function resolveBookTone(bookNumber: number): BibleBookTone {
  // Antigo Testamento (1-39)
  if (bookNumber <= 5) return 'law' // Gênesis–Deuteronômio (Lei)
  if (bookNumber <= 17) return 'history' // Josué–Ester (Históricos)
  if (bookNumber <= 22) return 'poetry' // Jó–Cânticos (Poéticos/Sapienciais)
  if (bookNumber <= 27) return 'major-prophet' // Isaías–Daniel (Profetas Maiores)
  if (bookNumber <= 39) return 'minor-prophet' // Oséias–Malaquias (Profetas Menores)
  // Novo Testamento (40-66)
  if (bookNumber <= 43) return 'gospels' // Mateus–João (Evangelhos)
  if (bookNumber === 44) return 'acts' // Atos (Livro Histórico)
  if (bookNumber <= 57) return 'pauline' // Romanos–Hebreus (Cartas Paulinas)
  if (bookNumber <= 65) return 'general' // Tiago–Judas (Cartas Gerais)
  if (bookNumber === 66) return 'apocalyptic' // Apocalipse (Profético)
  return 'neutral'
}

export function chapterRecordKey(versionId: number, bookId: number, chapter: number): string {
  return `bible_${versionId}_${bookId}_${chapter}`
}

/**
 * O catálogo `{idioma}_bible_book` traz os livros de TODAS as versões do idioma.
 * Versões v2 (id >= 200) têm faixa própria de 100 ids a partir de 2000:
 * `2000 + (versão − 200) × 100 + (número do livro − 1)`. As demais versões do
 * idioma compartilham os livros fora dessas faixas.
 */
export const BIBLE_V2_BOOK_BASE = 2000
export const BIBLE_V2_VERSION_BASE = 200
export const BIBLE_V2_BOOK_STRIDE = 100

/** Versão v2 dona do livro, ou null quando o livro não é de faixa v2. */
export function versionIdForBook(bookId: number): number | null {
  if (!Number.isInteger(bookId) || bookId < BIBLE_V2_BOOK_BASE) return null
  return BIBLE_V2_VERSION_BASE + Math.floor((bookId - BIBLE_V2_BOOK_BASE) / BIBLE_V2_BOOK_STRIDE)
}

/** Só os livros que pertencem à versão. */
export function booksForVersion<T extends { id: number }>(
  books: readonly T[],
  versionId: number
): T[] {
  const owner = versionId >= BIBLE_V2_VERSION_BASE ? versionId : null
  return books.filter((book) => versionIdForBook(book.id) === owner)
}

export async function loadBibleBooks(): Promise<BibleBook[]> {
  const filename = bibleCatalogFile('book')
  if (!filename) return []
  const rows = await readOrFetchCatalogJson<CatalogBibleBookRow[]>(filename)
  if (!rows || !Array.isArray(rows)) return []
  return rows.map(mapBook)
}

export async function loadBibleVersions(): Promise<BibleVersion[]> {
  const filename = bibleCatalogFile('version')
  if (!filename) return []
  const rows = await readOrFetchCatalogJson<CatalogBibleVersionRow[]>(filename)
  if (!rows || !Array.isArray(rows)) return []
  return rows.map(mapVersion)
}

export async function loadChapterVerses(
  versionId: number,
  bookId: number,
  chapter: number
): Promise<BibleChapterVerses> {
  const key = chapterRecordKey(versionId, bookId, chapter)
  const verses = await readOrFetchCatalogJson<BibleChapterVerses>(key)
  if (!verses || typeof verses !== 'object') return {}
  return verses
}

/** Preferência padrão: ARA, senão a primeira versão. */
export function pickDefaultVersionId(
  versions: BibleVersion[],
  savedId: number | null
): number | null {
  if (versions.length === 0) return null

  if (savedId != null && versions.some((version) => version.id === savedId)) {
    return savedId
  }

  const ara = versions.find(
    (version) =>
      version.abbreviation.toUpperCase() === 'ARA' || version.name.toUpperCase() === 'ARA'
  )
  return ara?.id ?? versions[0].id
}
