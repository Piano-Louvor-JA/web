// TDD: detecção de idioma do SO/navegador na primeira visita.
// Reproduz o caso real: Ubuntu em inglês/russo abrindo o app em pt-BR
// porque loadSavedLocale() retornava 'pt-BR' hardcoded.
import { describe, expect, it } from 'vitest'

import { detectBrowserLocale } from '@plugins/i18n'

const SUPPORTED = [
  'pt-BR',
  'en',
  'es',
  'fr',
  'ru',
  'uk',
  'ja',
  'ko',
  'zh',
  'tr',
  'ar',
  'hi',
  'it',
  'nl',
  'pl'
]

describe('detectBrowserLocale', () => {
  it('match exato preserva o casing canônico do suportado', () => {
    expect(detectBrowserLocale(['pt-br'], SUPPORTED)).toBe('pt-BR')
    expect(detectBrowserLocale(['RU'], SUPPORTED)).toBe('ru')
  })

  it('match por prefixo: ru-UA -> ru, en-US -> en', () => {
    expect(detectBrowserLocale(['ru-UA', 'en'], SUPPORTED)).toBe('ru')
    expect(detectBrowserLocale(['en-US'], SUPPORTED)).toBe('en')
  })

  it('percorre a lista em ordem de preferência do usuário', () => {
    expect(detectBrowserLocale(['xx-YY', 'uk-UA'], SUPPORTED)).toBe('uk')
  })

  it('ignora undefined/strings vazias', () => {
    expect(detectBrowserLocale([undefined, '', 'es-AR'], SUPPORTED)).toBe('es')
  })

  it('retorna null quando nada casa (caller aplica fallback pt-BR)', () => {
    expect(detectBrowserLocale(['xx-YY', 'zz'], SUPPORTED)).toBeNull()
    expect(detectBrowserLocale([], SUPPORTED)).toBeNull()
  })
})
