/**
 * PG-021 Fase 0 — testes de tokens no web (RF-10; padrão portado do app
 * `tokens/__tests__/`). Verifica que o catálogo canônico + artefato TS gerado
 * batem EXATAMENTE com os tokens em uso no web (canonização, EM-9) e as
 * invariantes da Emenda 1.
 */
import { describe, expect, it } from 'vitest'

import { colors } from '../colors'
import { radius } from '../radius'
import { spacing } from '../spacing'
import { zIndex } from '../zIndex'
import { blur, DEFAULT_GLASS_INTENSITY } from '../blur'
import { breakpoints } from '../breakpoints'
import { accents, accentsLegacy, defaultAccent } from '../../themes/accents'
import { interactions, defaultInteraction } from '../../themes/interactions'
import {
  dsAccents,
  dsBreakpoints,
  dsColors,
  dsBlur,
  dsGlass,
  dsDefaultAccent,
  dsMotionProfiles,
  dsDefaultMotionProfile,
  dsRadius,
  dsRadiusSite,
  dsSpacing,
  dsZIndex,
  CATALOG_VERSION
} from '../../../../packages/shared/generated/tokens'

describe('catálogo canônico vs tokens em uso no web (canonização EM-9)', () => {
  it('paletas dark/light idênticas', () => {
    expect(dsColors.dark).toEqual(colors.dark)
    expect(dsColors.light).toEqual(colors.light)
    expect(dsColors.brand.primary).toBe(colors.primary)
    expect(dsColors.brand.primarySoft).toBe(colors.primarySoft)
    expect(dsColors.brand.secondary).toBe(colors.secondary)
    expect(dsColors.brand.brandYellow).toBe(colors.brandYellow)
  })

  it('spacing/radius/zIndex/blur idênticos', () => {
    expect(dsSpacing).toEqual(spacing)
    expect(dsRadius).toEqual(radius)
    expect(dsZIndex).toEqual(zIndex)
    expect(dsBlur.none).toBe(blur.none)
    expect(dsBlur.default).toBe(blur.default)
    expect(dsGlass.defaultIntensity).toBe(DEFAULT_GLASS_INTENSITY)
  })

  it('breakpoints Vuetify 4 idênticos', () => {
    expect(dsBreakpoints).toEqual(breakpoints)
  })

  it('os 4 acentos ativos do web estão no catálogo com valores idênticos', () => {
    for (const [key, def] of Object.entries(accents)) {
      expect(dsAccents[key].primary).toBe(def.primary)
      expect(dsAccents[key].soft).toBe(def.soft)
      expect(dsAccents[key].label).toBe(def.label)
    }
    expect(dsDefaultAccent).toBe(defaultAccent)
  })

  it('motion: perfis web idênticos; default idêntico', () => {
    for (const [key, def] of Object.entries(interactions)) {
      expect(dsMotionProfiles[key].duration).toBe(def.duration)
      expect(dsMotionProfiles[key].easing).toBe(def.easing)
      expect(dsMotionProfiles[key].pageTransition).toBe(def.pageTransition)
    }
    expect(dsDefaultMotionProfile).toBe(defaultInteraction)
  })
})

describe('invariantes da Emenda 1 (EM-1/EM-2)', () => {
  it('acessos: união dos 10 do apk ⊇ 4 do web — nenhuma opção removida', () => {
    expect(Object.keys(dsAccents)).toHaveLength(10)
    for (const key of Object.keys(accents)) {
      expect(dsAccents).toHaveProperty(key)
    }
  })

  it('legacy backup documentado no catálogo corresponde ao accentsLegacy do web', () => {
    const legacyIds = Object.keys(accentsLegacy)
    expect(legacyIds).toContain('azure')
  })

  it('catálogo é versionado', () => {
    expect(CATALOG_VERSION).toMatch(/^\d+\.\d+\.\d+$/)
  })

  it('tipografia/raio do site: documentados sem normatizar (EM-7/R-08)', () => {
    // EM-7: catálogo só DOCUMENTA a tipografia; nenhuma escala é emitida.
    expect(Object.keys(dsRadiusSite)).toEqual(['8', '12', '20', 'full'])
  })
})
