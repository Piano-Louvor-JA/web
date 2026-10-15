import {
  chapterRecordKey,
  pickDefaultVersionId,
  resolveBookTone,
  resolveTestament,
} from '@louvorja/shared/services'
import { readOrFetchCatalogJson } from '@shared/services/remote-catalog'

import type {
  BibleBook,
  BibleBookTone,
  BibleChapterVerses,
  BibleTestament,
  BibleVersion,
  CatalogBibleBookRow,
  CatalogBibleVersionRow,
} from '@louvorja/shared/types'

const BOOKS_FILE = 'pt_bible_book'
const VERSIONS_FILE = 'pt_bible_version'

function mapBook(row: CatalogBibleBookRow): BibleBook {
  return {
    id: Number(row.id_bible_book),
    name: String(row.name),
    abbreviation: String(row.abbreviation),
    chapters: Number(row.chapters) || 0,
    bookNumber: Number(row.book_number) || 0,
    languageId: String(row.id_language ?? 'pt'),
  }
}

function mapVersion(row: CatalogBibleVersionRow): BibleVersion {
  return {
    id: Number(row.id_bible_version),
    abbreviation: String(row.abbreviation),
    name: String(row.name),
    languageId: String(row.id_language ?? 'pt'),
  }
}

export {
  chapterRecordKey,
  pickDefaultVersionId,
  resolveBookTone,
  resolveTestament,
} from '@louvorja/shared/services'

export async function loadBibleBooks(): Promise<BibleBook[]> {
  const rows = await readOrFetchCatalogJson<CatalogBibleBookRow[]>(BOOKS_FILE)
  if (!rows || !Array.isArray(rows)) return []
  return rows.map(mapBook)
}

export async function loadBibleVersions(): Promise<BibleVersion[]> {
  const rows = await readOrFetchCatalogJson<CatalogBibleVersionRow[]>(VERSIONS_FILE)
  if (!rows || !Array.isArray(rows)) return []
  return rows.map(mapVersion)
}

export async function loadChapterVerses(
  versionId: number,
  bookId: number,
  chapter: number,
): Promise<BibleChapterVerses> {
  const key = chapterRecordKey(versionId, bookId, chapter)
  const verses = await readOrFetchCatalogJson<BibleChapterVerses>(key)
  if (!verses || typeof verses !== 'object') return {}
  return verses
}
