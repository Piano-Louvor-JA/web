// @vitest-environment jsdom
import { mount, flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'

import ptBR from '@locales/pt-BR'
import en from '@locales/en'
import es from '@locales/es'

// --- Mocks (devem vir ANTES do import do componente) ---

vi.mock('@plugins/i18n', () => ({
  // espelha o SUPPORTED_LOCALES real do web (15 locales, EN incluso na lista
  // de suporte da UI i18n — o seletor filtra EN por não haver conteúdo)
  SUPPORTED_LOCALES: [
    'pt-BR',
    'en',
    'es',
    'fr',
    'hi',
    'it',
    'ja',
    'ko',
    'nl',
    'pl',
    'ru',
    'tr',
    'uk',
    'zh',
    'ar'
  ]
}))

const mockSetUserPreference = vi.fn()
vi.mock('@shared/services/user-preferences', () => ({
  setUserPreference: (...args: unknown[]) => mockSetUserPreference(...args)
}))

// Importar DEPOIS dos mocks
import UiLanguageSelector from '../UiLanguageSelector.vue'

function makeI18n(locale: string) {
  return createI18n({
    legacy: false,
    locale,
    messages: { 'pt-BR': ptBR, en, es }
  })
}

function mountSelector(locale: string) {
  return mount(UiLanguageSelector, {
    global: { plugins: [makeI18n(locale)] },
    attachTo: document.body
  })
}

beforeEach(() => {
  mockSetUserPreference.mockClear()
})

describe('UiLanguageSelector', () => {
  it('toggle mostra o idioma ativo transliterado (PT ativo → Português (Brasil))', () => {
    const w = mountSelector('pt-BR')
    expect(w.find('[data-testid="ui-lang-toggle"]').text()).toContain('Português (Brasil)')
    w.unmount()
  })

  it('ES ativo mostra o toggle em espanhol (Español) — nomes conforme locale ativo', () => {
    const w = mountSelector('es')
    expect(w.find('[data-testid="ui-lang-toggle"]').text()).toContain('Español')
    w.unmount()
  })

  it('menu abre com opções transliteradas no idioma ativo (PT → Espanhol,Francês...)', async () => {
    const w = mountSelector('pt-BR')
    await w.find('[data-testid="ui-lang-toggle"]').trigger('click')
    const menu = w.find('[data-testid="ui-lang-menu"]')
    expect(menu.exists()).toBe(true)
    const texts = menu.text()
    expect(texts).toContain('Espanhol')
    expect(texts).toContain('Francês')
    // ativo destacado
    expect(w.find('[data-testid="ui-lang-pt-BR"]').classes()).toContain('is-active')
    w.unmount()
  })

  it('EN fica fora do menu (sem conteúdo na API) — paridade com o GeneralView', async () => {
    const w = mountSelector('pt-BR')
    await w.find('[data-testid="ui-lang-toggle"]').trigger('click')
    expect(w.find('[data-testid="ui-lang-en"]').exists()).toBe(false)
    w.unmount()
  })

  it('clicar em Espanhol troca o locale, persiste e fecha o menu', async () => {
    const w = mountSelector('pt-BR')
    await w.find('[data-testid="ui-lang-toggle"]').trigger('click')
    await w.find('[data-testid="ui-lang-es"]').trigger('click')
    await flushPromises()
    const i18n = w.vm.$i18n as { locale: unknown }
    expect((i18n.locale as { value?: unknown }).value ?? i18n.locale).toBe('es')
    expect(mockSetUserPreference).toHaveBeenCalledWith('language', 'es')
    expect(w.find('[data-testid="ui-lang-menu"]').exists()).toBe(false)
    // nomes re-renderizam no novo idioma ativo
    expect(w.find('[data-testid="ui-lang-toggle"]').text()).toContain('Español')
    w.unmount()
  })

  it('locale não suportado no seletor cai no fallback pt-BR no toggle', () => {
    const w = mountSelector('en')
    // EN ativo: locale cai no fallback pt-BR, mas o LABEL é transliterado
    // no idioma ativo (paridade site: EN vê "Portuguese")
    expect(w.find('[data-testid="ui-lang-toggle"]').text()).toContain('Portuguese')
    w.unmount()
  })

  it('clique fora fecha o menu sem trocar idioma', async () => {
    const w = mountSelector('pt-BR')
    await w.find('[data-testid="ui-lang-toggle"]').trigger('click')
    expect(w.find('[data-testid="ui-lang-menu"]').exists()).toBe(true)
    document.body.click()
    await flushPromises()
    expect(w.find('[data-testid="ui-lang-menu"]').exists()).toBe(false)
    expect(mockSetUserPreference).not.toHaveBeenCalled()
    w.unmount()
  })

  it('aria-expanded reflete o estado do menu', async () => {
    const w = mountSelector('pt-BR')
    const btn = w.find('[data-testid="ui-lang-toggle"]')
    expect(btn.attributes('aria-expanded')).toBe('false')
    await btn.trigger('click')
    expect(btn.attributes('aria-expanded')).toBe('true')
    w.unmount()
  })
})
