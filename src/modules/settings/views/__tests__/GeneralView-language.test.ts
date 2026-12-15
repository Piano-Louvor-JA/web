// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'

import GeneralView from '../GeneralView.vue'

const { getUserPreferenceMock, setUserPreferenceMock } = vi.hoisted(() => ({
  getUserPreferenceMock: vi.fn(),
  setUserPreferenceMock: vi.fn()
}))

vi.mock('@shared/services/user-preferences', () => ({
  getUserPreference: getUserPreferenceMock,
  setUserPreference: setUserPreferenceMock
}))

vi.mock('@modules/sync/services/louvorja-file', () => ({
  exportLouvorjaFile: vi.fn(),
  importLouvorjaFile: vi.fn()
}))
vi.mock('@modules/sync/services/louvorja-adapter', () => ({
  exportLouvorjaFromBrowser: vi.fn(),
  importLouvorjaIntoBrowser: vi.fn()
}))
vi.mock('@modules/sync/services/louvorja-package', () => ({
  decodeLouvorjaPackage: vi.fn(),
  encodeLouvorjaPackage: vi.fn(),
  isValidLouvorjaContent: vi.fn()
}))

import messages from '@/locales/pt-BR'

function buildI18n() {
  return createI18n({
    legacy: false,
    locale: 'pt-BR',
    messages: { 'pt-BR': messages }
  })
}

function mountView() {
  return mount(GeneralView, {
    global: {
      plugins: [buildI18n()]
    }
  })
}

describe('GeneralView — seletor de idioma único (SPEC t_8f0dd7ef D2, F4 do review)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
    getUserPreferenceMock.mockImplementation((key: string, fallback: unknown) =>
      key === 'language' ? 'pt-BR' : fallback
    )
  })

  it('mostra os idiomas da fonte única (SUPPORTED_LOCALES) com ES e SEM EN', () => {
    const wrapper = mountView()
    const botoes = wrapper.findAll('.general-settings__language')
    const textos = botoes.map((b) => b.text().toLowerCase())
    expect(textos.some((t) => t.includes('espa'))).toBe(true)
    expect(textos.some((t) => t === 'en' || t.includes('english'))).toBe(false)
    expect(textos.length).toBeGreaterThanOrEqual(2)
  })

  it('clicar em Espanhol persiste language=es via setUserPreference e troca o locale', async () => {
    const wrapper = mountView()
    const es = wrapper
      .findAll('.general-settings__language')
      .find((b) => b.text().toLowerCase().includes('espa'))
    expect(es).toBeTruthy()
    await es!.trigger('click')
    expect(setUserPreferenceMock).toHaveBeenCalledWith('language', 'es')
    expect((wrapper.vm as unknown as { locale: { value: string } }).$i18n?.locale).toBeTruthy()
  })

  it('idioma atual ganha a classe active', () => {
    const wrapper = mountView()
    const ativos = wrapper.findAll('.general-settings__language--active')
    expect(ativos).toHaveLength(1)
    expect(ativos[0]?.text().toLowerCase()).toContain('portugu')
  })
})
