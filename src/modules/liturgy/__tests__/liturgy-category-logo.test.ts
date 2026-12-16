// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import liturgyLocale from '../locales/pt-BR'
import LiturgyItemDialog from '../components/LiturgyItemDialog.vue'
import LiturgyTimelineItem from '../components/LiturgyTimelineItem.vue'
import { buildLiturgyItemFromDraft, draftFromLiturgyItem } from '../services/liturgy-item-helpers'
import { normalizeLiturgyState } from '../services/liturgy-preferences'
import { DEFAULT_LITURGY_ITEM_DRAFT } from '../types/liturgy'

const i18n = createI18n({ legacy: false, locale: 'pt-BR', messages: { 'pt-BR': liturgyLocale } })

const base = { subtitle: '', durationMs: 0, accentColor: '#FFD600', done: false }
const category = {
  ...base,
  id: 'c1',
  type: 'category',
  name: 'Escola Sabatina',
  startTime: '09:15',
  endTime: '10:15'
}
const ctx = { musicList: [], bibleBooks: [] } as unknown as Parameters<
  typeof buildLiturgyItemFromDraft
>[1]

function mountItem(item: Record<string, unknown>) {
  return mount(LiturgyTimelineItem, {
    props: { item, index: 0, selected: false, startLabel: '10:00', durationLabel: '0:00' },
    global: { plugins: [i18n] }
  })
}

describe('logo do separador (web) — render L1/L2/L3/L8', () => {
  it('L1/L8: logoId renderiza img com src da API e alt = nome', () => {
    const w = mountItem({ ...category, logoId: 'escola-sabatina' })
    const img = w.find('[data-testid="liturgy-category-logo"]')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toMatch(
      /^https?:\/\/.+\/modulos\/liturgia\/logos\/escola-sabatina\.png$/
    )
    expect(img.attributes('alt')).toBe('Escola Sabatina')
  })

  it('L1: sem logoId não renderiza nada', () => {
    expect(mountItem(category).find('[data-testid="liturgy-category-logo"]').exists()).toBe(false)
  })

  it('L2: item não-category ignora logoId', () => {
    const w = mountItem({
      ...base,
      id: 'm1',
      type: 'annotation',
      name: 'N',
      logoId: 'escola-sabatina'
    })
    expect(w.find('[data-testid="liturgy-category-logo"]').exists()).toBe(false)
  })

  it('L3: logoId desconhecido não renderiza nem quebra', () => {
    const w = mountItem({ ...category, logoId: 'nao-existe' })
    expect(w.find('[data-testid="liturgy-category-logo"]').exists()).toBe(false)
    expect(w.text()).toContain('Escola Sabatina')
  })

  it('L3: onerror oculta a imagem; título e horário seguem', async () => {
    const w = mountItem({ ...category, logoId: 'escola-sabatina' })
    await w.find('[data-testid="liturgy-category-logo"]').trigger('error')
    expect(w.find('[data-testid="liturgy-category-logo"]').exists()).toBe(false)
    expect(w.text()).toContain('Escola Sabatina')
    expect(w.find('.liturgy-item__type--range').exists()).toBe(true)
  })

  it('L3: trocar logoId depois de erro volta a exibir', async () => {
    const w = mountItem({ ...category, logoId: 'escola-sabatina' })
    await w.find('[data-testid="liturgy-category-logo"]').trigger('error')
    await w.setProps({ item: { ...category, logoId: 'culto-divino' } })
    expect(w.find('[data-testid="liturgy-category-logo"]').attributes('src')).toMatch(
      /culto-divino\.png$/
    )
  })
})

describe('logo do separador (web) — persistência L6', () => {
  const draft = {
    ...DEFAULT_LITURGY_ITEM_DRAFT,
    type: 'category' as const,
    name: 'ES',
    startTime: '09:00',
    endTime: '10:00',
    logoId: 'escola-sabatina'
  }

  it('draft→item→draft preserva logoId (category)', () => {
    const item = buildLiturgyItemFromDraft(draft, ctx)
    expect(item.logoId).toBe('escola-sabatina')
    expect(draftFromLiturgyItem(item).logoId).toBe('escola-sabatina')
  })

  it('vazio não grava logoId', () => {
    expect('logoId' in buildLiturgyItemFromDraft({ ...draft, logoId: '  ' }, ctx)).toBe(false)
  })

  it('D1/L2: tipo != category descarta logoId ao construir', () => {
    const item = buildLiturgyItemFromDraft(
      {
        ...DEFAULT_LITURGY_ITEM_DRAFT,
        type: 'annotation',
        name: 'N',
        categoryId: 'c1',
        logoId: 'escola-sabatina'
      },
      ctx
    )
    expect('logoId' in item).toBe(false)
  })

  it('salvar/carregar (normalize) preserva logoId só em category; sem campo importa sem erro', () => {
    const state = normalizeLiturgyState({
      weekdays: {
        saturday: [
          { ...category, logoId: ' escola-sabatina ' },
          {
            ...base,
            id: 'm1',
            type: 'annotation',
            name: 'N',
            categoryId: 'c1',
            logoId: 'escola-sabatina'
          },
          { ...category, id: 'c2' }
        ]
      }
    })
    expect(state.weekdays.saturday[0]!.logoId).toBe('escola-sabatina')
    expect('logoId' in state.weekdays.saturday[1]!).toBe(false)
    expect('logoId' in state.weekdays.saturday[2]!).toBe(false)
  })
})

describe('logo do separador (web) — seletor no dialog L4', () => {
  const props = {
    open: true,
    draft: { ...DEFAULT_LITURGY_ITEM_DRAFT, type: 'category' as const, name: 'ES', logoId: '' },
    isEditing: false,
    lockCategory: false,
    isValid: true,
    musicQuery: '',
    musicOptions: [],
    musicCatalogEmpty: false,
    selectedMusic: null,
    complementaryTitleSuggestions: [],
    categoryOptions: []
  }
  const mountDialog = (draft = props.draft) =>
    mount(LiturgyItemDialog, {
      props: { ...props, draft } as never,
      global: { plugins: [i18n], stubs: { Teleport: true } }
    })

  it('lista os logos do manifesto + Nenhum; escolher emite update:draft com logoId', async () => {
    const w = mountDialog()
    expect(w.find('[data-testid="category-logo-none"]').exists()).toBe(true)
    const opt = w.find('[data-testid="category-logo-option-escola-sabatina"]')
    expect(opt.exists()).toBe(true)
    await opt.trigger('click')
    const emitted = w.emitted('update:draft')!
    expect(emitted.at(-1)![0]).toMatchObject({ logoId: 'escola-sabatina' })
  })

  it('Nenhum emite logoId vazio', async () => {
    const w = mountDialog({ ...props.draft, logoId: 'escola-sabatina' })
    await w.find('[data-testid="category-logo-none"]').trigger('click')
    expect(w.emitted('update:draft')!.at(-1)![0]).toMatchObject({ logoId: '' })
  })

  it('sem botão "baixar todos" na web (D9)', () => {
    expect(mountDialog().find('[data-testid="category-logo-download-all"]').exists()).toBe(false)
  })

  it('não aparece para tipos != category', () => {
    const w = mountDialog({ ...props.draft, type: 'annotation' as never })
    expect(w.find('[data-testid="category-logo-none"]').exists()).toBe(false)
  })
})
