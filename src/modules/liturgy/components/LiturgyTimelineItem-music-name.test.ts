// @vitest-environment jsdom
// SPEC piano-liturgia-ezequias-demanda-15-12 (A5/A7 — paridade web/PWA):
// MÚSICA com título complementar mostra o complementar como nome e o nome
// da música (coletânea/hinário) em linha própria. A1–A3 não aplicam ao web:
// o componente web não exibe caminhos de arquivo local.
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'

import ptBR from '../locales/pt-BR'

vi.mock('@shared/components/MusicTrackActions.vue', () => ({
  default: { name: 'MusicTrackActions', template: '<div />' }
}))

import LiturgyTimelineItem from './LiturgyTimelineItem.vue'
import type { LiturgyItem } from '../types/liturgy'

const i18n = createI18n({ legacy: false, locale: 'pt-BR', messages: { 'pt-BR': ptBR } })

function mountItem(item: Record<string, unknown>) {
  return mount(LiturgyTimelineItem, {
    props: {
      item: item as unknown as LiturgyItem,
      index: 0,
      selected: false,
      startLabel: '10:00',
      durationLabel: '0:00'
    },
    global: { plugins: [i18n] }
  })
}

describe('LiturgyTimelineItem — SPEC liturgia v1 (A5, paridade web)', () => {
  it('MÚSICA com complementar: complementar vira o nome; nome da música em linha própria', () => {
    const wrapper = mountItem({
      id: 'm-1',
      type: 'music',
      name: '571 - Tu És Digno',
      complementaryTitle: 'Louvor da abertura',
      subtitle: 'Adoradores 5',
      durationMs: 0,
      done: false,
      musicId: 42
    })
    expect(wrapper.get('.liturgy-item__name').text()).toBe('Louvor da abertura')
    expect(wrapper.get('[data-testid="liturgy-item-music-name"]').text()).toBe('571 - Tu És Digno')
  })

  it('MÚSICA sem complementar: sem linha extra', () => {
    const wrapper = mountItem({
      id: 'm-2',
      type: 'music',
      name: '571 - Tu És Digno',
      subtitle: 'Adoradores 5',
      durationMs: 0,
      done: false,
      musicId: 42
    })
    expect(wrapper.get('.liturgy-item__name').text()).toBe('571 - Tu És Digno')
    expect(wrapper.find('[data-testid="liturgy-item-music-name"]').exists()).toBe(false)
  })

  it('outros tipos nunca ganham a linha de música', () => {
    const wrapper = mountItem({
      id: 'a-1',
      type: 'audio',
      name: 'Pregação',
      complementaryTitle: 'Estudo',
      durationMs: 0,
      done: false
    })
    expect(wrapper.get('.liturgy-item__name').text()).toContain('Pregação')
    expect(wrapper.find('[data-testid="liturgy-item-music-name"]').exists()).toBe(false)
  })

  it('A4: descrição (subtitle) preenchida aparece; vazia não gera linha', () => {
    const withDesc = mountItem({
      id: 'm-3',
      type: 'music',
      name: '571 - Tu És Digno',
      subtitle: 'Adoradores 5',
      durationMs: 0,
      done: false,
      musicId: 42
    })
    expect(withDesc.get('.liturgy-item__subtitle').text()).toBe('Adoradores 5')

    const withoutDesc = mountItem({
      id: 'm-4',
      type: 'music',
      name: '571 - Tu És Digno',
      subtitle: '',
      durationMs: 0,
      done: false,
      musicId: 42
    })
    expect(withoutDesc.find('.liturgy-item__subtitle').exists()).toBe(false)
  })
})
