import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(import.meta.url))
const shared = path.resolve(root, '../..')
const catalog = JSON.parse(readFileSync(path.join(shared, 'tokens/tokens.json'), 'utf8'))

test('catálogo tem metadados de versionamento', () => {
  assert.equal(catalog.name, 'piano-louvorja-design-tokens')
  assert.match(catalog.version, /^\d+\.\d+\.\d+$/)
  assert.equal(catalog.frozenSpec, 'PG-021 v1.1.0')
})

test('paletas dark/light canônicas batem com src/design-system/tokens/colors.ts (canonização, EM-9)', () => {
  assert.equal(catalog.colors.dark.background, '#131313')
  assert.equal(catalog.colors.dark.surfaceCard, '#242424')
  assert.equal(catalog.colors.dark.onSurface, '#e5e2e1')
  assert.equal(catalog.colors.dark.outline, 'rgba(255, 255, 255, 0.05)')
  assert.equal(catalog.colors.light.background, '#f8f9ff')
  assert.equal(catalog.colors.light.surfaceElevated, '#ffffff')
  assert.equal(catalog.colors.light.onSurfaceVariant, '#43474e')
  assert.equal(catalog.colors.brand.primary, '#2196f3')
  assert.equal(catalog.colors.brand.primarySoft, '#9ecaff')
  assert.equal(catalog.colors.brand.secondary, '#78d6d2')
  assert.equal(catalog.colors.brand.brandYellow, '#F8C800')
})

test('acessos: união dos 10 do apk ⊇ 4 do web/app (EM-2), nenhuma opção removida', () => {
  const ids = catalog.accents.map((a) => a.id)
  assert.equal(ids.length, 10)
  for (const required of [
    'azure',
    'sky',
    'teal',
    'emerald',
    'apricot',
    'orange',
    'coral',
    'rose',
    'violet',
    'slate'
  ]) {
    assert.ok(ids.includes(required), `falta acento ${required}`)
  }
  // os 4 do web/app com os mesmos valores (apk ⊇ web)
  const byId = Object.fromEntries(catalog.accents.map((a) => [a.id, a]))
  assert.equal(byId.apricot.primary, '#E0A84A')
  assert.equal(byId.orange.primary, '#E0895A')
  assert.equal(byId.teal.primary, '#4DB6AC')
  assert.equal(byId.emerald.primary, '#6BAA7A')
  assert.equal(byId.orange.soft, '#F0C4A8')
  assert.equal(catalog.accentDefault, 'orange')
})

test('acento personalizado do app documentado como extensão local (EM-2)', () => {
  assert.equal(catalog.customAccent.scope, 'app-local-extension')
  assert.ok(catalog.customAccent.description.length > 10)
})

test('acessos legacy (backup accentsLegacy do web) documentados, não ativos', () => {
  assert.equal(catalog.accentsLegacy.length, 5)
  assert.equal(catalog.accentsLegacy[0].id, 'azure')
  assert.equal(catalog.accentsLegacy[3].primary, '#ea580c')
})

test('spacing/radius/blur/zIndex canônicos batem com tokens TS existentes', () => {
  assert.equal(catalog.spacing.unit, '8px')
  assert.equal(catalog.spacing['4'], '16px')
  assert.equal(catalog.spacing.marginPage, '32px')
  assert.equal(catalog.spacing.bottomNavHeight, '72px')
  assert.equal(catalog.radius.sm, '8px 0 8px 0')
  assert.equal(catalog.radius.md, '12px 0 12px 0')
  assert.equal(catalog.radius.lg, '16px 0 16px 0')
  assert.equal(catalog.radius.full, '9999px')
  assert.equal(catalog.blur.medium, '16px')
  assert.equal(catalog.blur.default, '16px')
  assert.equal(catalog.glass.defaultIntensity, 60)
  assert.equal(catalog.zIndex.modal, 60)
  assert.equal(catalog.zIndex.toast, 70)
})

test('motion: perfis dynamic/soft/mist com valores atuais (web) e none do app documentado', () => {
  const byId = Object.fromEntries(catalog.motion.profiles.map((p) => [p.id, p]))
  assert.equal(byId.dynamic.duration, '280ms')
  assert.equal(byId.dynamic.easing, 'cubic-bezier(0.34, 1.56, 0.64, 1)')
  assert.equal(byId.soft.duration, '450ms')
  assert.equal(byId.mist.duration, '520ms')
  assert.equal(catalog.motion.defaultProfile, 'soft')
  // EM-2/D-05: perfil none (0ms) é extensão do app
  assert.equal(byId.none.scope, 'app-only')
  assert.equal(byId.none.duration, '0ms')
})

test('breakpoints do web (Vuetify 4) e escopo por frente (D-04)', () => {
  assert.equal(catalog.breakpoints.sm, 600)
  assert.equal(catalog.breakpoints.md, 960)
  assert.equal(catalog.breakpoints.lg, 1280)
  assert.equal(catalog.breakpoints.xl, 1920)
  assert.equal(catalog.breakpointsScope.web, 'VERIFIED')
  assert.match(catalog.breakpointsScope.app, /^N\/A/)
  assert.match(catalog.breakpointsScope.apk, /^N\/A/)
})

test('tipografia documentada com valores ATUAIS — zero mudança (EM-7)', () => {
  assert.ok(catalog.typography.fontFamily.includes('Plus Jakarta Sans'))
  assert.equal(catalog.typography.webPackage, '@fontsource-variable/plus-jakarta-sans')
  assert.equal(catalog.typography.apkSource, 'GoogleFonts.plusJakartaSans')
  assert.equal(catalog.typography.zeroChange, true)
})

test('raio do site documentado como variante local (main.scss --piano-radius-*)', () => {
  assert.equal(catalog.radiusSite['8'], '8px')
  assert.equal(catalog.radiusSite['12'], '12px')
  assert.equal(catalog.radiusSite['20'], '20px')
  assert.equal(catalog.radiusSite.full, '9999px')
})

test('site: acento com variação AA para texto no light documentada', () => {
  assert.equal(catalog.site.accent, '#e0895a')
  assert.equal(catalog.site.accentHover, '#c9713f')
  assert.equal(catalog.site.accentTextLight, '#b45e2f')
})

test('geradores emitem artefatos idênticos aos versionados (sincronização)', async () => {
  const { generateArtifacts } = await import('../generate-tokens.mjs')
  const artifacts = generateArtifacts(catalog)
  for (const [name, content] of Object.entries(artifacts)) {
    const onDisk = readFileSync(path.join(shared, `generated/${name}`), 'utf8')
    assert.equal(content, onDisk, `artefato ${name} dessincronizado — rode generate-tokens.mjs`)
  }
})
