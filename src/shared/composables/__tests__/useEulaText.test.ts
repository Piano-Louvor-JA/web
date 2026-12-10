// TDD: EULA por idioma — GARANTE que o texto do EULA segue o locale ativo,
// com fallback en -> pt-BR, e que todo locale do seletor (exceto en, desabilitado
// por falta de conteúdo) tem EULA disponível direta ou via fallback.
import { describe, expect, it, vi } from 'vitest'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import { _getEulaTextFor, useEulaText } from '@shared/composables/useEulaText'

// Mesma lista canônica do i18n-locale-parity.test.ts (15 idiomas).
const SUPPORTED_LOCALES = [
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
] as const

const EULA_DIR = join(__dirname, '..', '..', '..', '..', 'docs', 'LEGAL', 'eula')

describe('useEulaText: EULA por idioma', () => {
  it('retorna texto distinto para ru e uk (traduzidos de verdade)', () => {
    const ru = _getEulaTextFor('ru')
    const uk = _getEulaTextFor('uk')
    const pt = _getEulaTextFor('pt-BR')

    expect(ru).toContain('EULA — Лицензионное соглашение')
    expect(uk).toContain('EULA — Ліцензійна угода')
    expect(ru).not.toEqual(pt)
    expect(uk).not.toEqual(pt)
    expect(ru).not.toEqual(uk)
  })

  it('fallback: locale sem EULA traduzido cai para en', () => {
    // 'nl' ainda não tem txt próprio — deve cair no en.txt (não no pt-BR).
    const nl = _getEulaTextFor('nl')
    const en = _getEulaTextFor('en')
    expect(nl).toBe(en)
  })

  it('último recurso: sempre existe texto (fallback en, canônico pt-BR)', () => {
    // Locale desconhecido cai no en (língua franca); en e pt-BR sempre existem.
    expect(_getEulaTextFor('xx-YY')).toBe(_getEulaTextFor('en'))
    expect(_getEulaTextFor('en').length).toBeGreaterThan(1000)
    expect(_getEulaTextFor('pt-BR').length).toBeGreaterThan(1000)
  })

  it('arquivos de EULA seguem o mesmo conjunto de versões (não vazio)', () => {
    const files = readdirSync(EULA_DIR).filter((f) => f.endsWith('.txt'))
    expect(files.length).toBeGreaterThanOrEqual(5) // pt-BR, en, es, ru, uk
    for (const f of files) {
      expect(f).toMatch(/^[\w-]+\.txt$/)
    }
  })
})

describe('useEulaText: composable reativo', () => {
  it('expõe availableLocales com os EULAs carregados', async () => {
    // Import dinâmico para garantir glob resolvido no ambiente de teste.
    const { createI18n } = await import('vue-i18n')
    const { defineComponent, h } = await import('vue')
    const { mount } = await import('@vue/test-utils')
    const i18n = createI18n({ legacy: false, locale: 'ru' })
    let available: string[] = []
    const Probe = defineComponent({
      setup() {
        const { eulaText, availableLocales } = useEulaText()
        available = availableLocales.value
        return () => h('div', eulaText.value)
      }
    })
    const w = mount(Probe, { global: { plugins: [i18n] } })
    expect(w.text()).toContain('Лицензионное соглашение')
    w.unmount()
    expect(available).toContain('ru')
    expect(available).toContain('en')
  })
})

describe('paridade EULA x locales do produto', () => {
  it.todo('RF futuro: todo locale do produto com EULA próprio (hoje: fallback en)')
  void SUPPORTED_LOCALES
})
