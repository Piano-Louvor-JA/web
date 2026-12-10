import { beforeEach, describe, expect, it, vi } from 'vitest'

import { loadBibleBooks, loadBibleVersions } from '../bible-catalog'

const fixtures: Record<string, unknown> = {
  pt_bible_version: [
    { id_bible_version: 2, name: 'Almeida Revista e Atualizada', abbreviation: 'ARA' }
  ],
  es_bible_version: [{ id_bible_version: 10, name: 'Reina-Valera', abbreviation: 'RV' }],
  en_bible_version: [{ id_bible_version: 100, name: 'World English Bible', abbreviation: 'WEB' }],
  fr_bible_version: [
    { id_bible_version: 101, name: 'Sainte Bible libre pour le monde', abbreviation: 'SBL' }
  ],
  pt_bible_book: [
    {
      id_bible_book: 1,
      book_number: 1,
      name: 'Gênesis',
      chapters: 50,
      abbreviation: 'Gn',
      testament: 1,
      keywords: 'genesis'
    }
  ],
  es_bible_book: [
    {
      id_bible_book: 67,
      book_number: 1,
      name: 'Génesis',
      chapters: 50,
      abbreviation: 'Gn',
      testament: 1,
      keywords: 'genesis'
    }
  ],
  en_bible_book: [
    {
      id_bible_book: 130,
      book_number: 1,
      name: 'Genesis',
      chapters: 50,
      abbreviation: 'Gn',
      testament: 1,
      keywords: 'genesis'
    }
  ],
  fr_bible_book: [
    {
      id_bible_book: 131,
      book_number: 1,
      name: 'Genèse',
      chapters: 50,
      abbreviation: 'Gn',
      testament: 1,
      keywords: 'genesis'
    }
  ]
}

vi.mock('@shared/services/remote-catalog', () => ({
  readOrFetchCatalogJson: vi.fn(async (filename: string) => fixtures[filename] ?? null)
}))

function setLanguage(language: string | null) {
  localStorage.clear()
  if (language) {
    localStorage.setItem('user_data', JSON.stringify({ language }))
  }
}

describe('bible-catalog por idioma da interface', () => {
  beforeEach(() => localStorage.clear())

  it('pt: carrega catálogo pt (ARA/Gênesis)', async () => {
    setLanguage('pt-BR')
    const versions = await loadBibleVersions()
    expect(versions[0]?.abbreviation).toBe('ARA')
    const books = await loadBibleBooks()
    expect(books[0]?.name).toBe('Gênesis')
  })

  it('es: carrega catálogo es (RV/Génesis)', async () => {
    setLanguage('es')
    const versions = await loadBibleVersions()
    expect(versions[0]?.abbreviation).toBe('RV')
    const books = await loadBibleBooks()
    expect(books[0]?.name).toBe('Génesis')
  })

  it('en e fr: catálogo próprio do idioma (não fallback pt)', async () => {
    setLanguage('en-US')
    expect((await loadBibleVersions())[0]?.abbreviation).toBe('WEB')
    expect((await loadBibleBooks())[0]?.name).toBe('Genesis')

    setLanguage('fr')
    expect((await loadBibleVersions())[0]?.abbreviation).toBe('SBL')
    expect((await loadBibleBooks())[0]?.name).toBe('Genèse')
  })

  it('idioma fora da lista (xx): lista vazia, sem fallback pt silencioso', async () => {
    setLanguage('xx-XX')
    expect(await loadBibleVersions()).toEqual([])
    expect(await loadBibleBooks()).toEqual([])
  })

  it('sem preferência salva: fallback pt', async () => {
    setLanguage(null)
    expect((await loadBibleVersions())[0]?.abbreviation).toBe('ARA')
  })
})
