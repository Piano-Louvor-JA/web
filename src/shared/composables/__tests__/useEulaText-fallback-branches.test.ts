import { beforeEach, describe, expect, it, vi } from 'vitest'

const eulaRawTexts: Record<string, string> = {}

vi.mock('../eula-glob', () => ({
  get eulaRawTexts() {
    return eulaRawTexts
  }
}))

describe('useEulaText fallback branches (mapa mockado)', () => {
  beforeEach(() => {
    for (const k of Object.keys(eulaRawTexts)) delete eulaRawTexts[k]
    vi.resetModules()
  })

  it('mapa vazio → _getEulaTextFor e composable devolvem vazio', async () => {
    const { createI18n } = await import('vue-i18n')
    const { defineComponent, h } = await import('vue')
    const { mount } = await import('@vue/test-utils')
    const mod = await import('../useEulaText')
    expect(mod._getEulaTextFor('en')).toBe('')
    expect(mod._getEulaTextFor('xx')).toBe('')

    const i18n = createI18n({ legacy: false, locale: 'pt-BR' })
    const Probe = defineComponent({
      setup() {
        const { eulaText, availableLocales } = mod.useEulaText()
        return () => h('div', `${eulaText.value}|${availableLocales.value.length}`)
      }
    })
    const w = mount(Probe, { global: { plugins: [i18n] } })
    expect(w.text()).toBe('|0')
    w.unmount()
  })

  it('só en no mapa → locale sem EULA usa en', async () => {
    eulaRawTexts.en = 'ONLY EN'
    const mod = await import('../useEulaText')
    expect(mod._getEulaTextFor('nl')).toBe('ONLY EN')
    expect(mod._getEulaTextFor('en')).toBe('ONLY EN')
  })

  it('composable com mapa só en preenche eulaText', async () => {
    eulaRawTexts.en = 'ONLY EN'
    const { createI18n } = await import('vue-i18n')
    const { defineComponent, h } = await import('vue')
    const { mount } = await import('@vue/test-utils')
    const mod = await import('../useEulaText')
    const i18n = createI18n({ legacy: false, locale: 'ja' })
    const Probe = defineComponent({
      setup() {
        const { eulaText, availableLocales } = mod.useEulaText()
        return () => h('div', `${eulaText.value}|${availableLocales.value.join(',')}`)
      }
    })
    const w = mount(Probe, { global: { plugins: [i18n] } })
    expect(w.text()).toContain('ONLY EN')
    expect(w.text()).toContain('en')
    w.unmount()
  })
})
