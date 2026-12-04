import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LiturgyDayTabs from '@modules/liturgy/components/LiturgyDayTabs.vue'

// i18n agora detecta o idioma do navegador na primeira visita (en-US no jsdom);
// este teste valida as traduções REAIS em pt-BR — fixa a preferência ANTES do
// import dinâmico (imports estáticos são hoisted acima do setItem).
describe('Storybook: plugins de apresentação', () => {
  it('renderiza a história de dias com traduções reais sem iniciar a aplicação', async () => {
    localStorage.setItem('user_data', JSON.stringify({ language: 'pt-BR' }))
    const { installStorybookPlugins } = await import('../../../.storybook/setup')
    const wrapper = mount(LiturgyDayTabs, {
      props: { selectedDay: 'saturday' },
      global: { plugins: [{ install: installStorybookPlugins }] },
    })
    expect(wrapper.text()).toContain('Sáb')
    expect(wrapper.text()).not.toContain('liturgy.')
    wrapper.unmount()
  })
})
