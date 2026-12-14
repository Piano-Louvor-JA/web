import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

/**
 * PG-021 — Instrumento de a11y (EM-3/RF-10): axe-playwright nas rotas críticas
 * do web. Roda no CI como job NÃO-BLOQUEANTE (continue-on-error: true — burn-in
 * R-05); promover a error só após burn-in, por decisão documentada.
 *
 * Rotas críticas (matriz §4: C1 shell, C5 Bíblia, C6 Liturgia, C7 Settings).
 */
const ROUTES = [
  { name: 'home', path: '/' }, // C1 shell/navegação
  { name: 'bible', path: '/bible' }, // C5
  { name: 'liturgy', path: '/liturgy' }, // C6
  { name: 'settings-appearance', path: '/settings/appearance' } // C7
]

test.describe('A11y — axe nas rotas críticas (PG-021)', () => {
  for (const route of ROUTES) {
    test(`sem violações críticas: ${route.name} (${route.path})`, async ({ page }) => {
      // EULA aceito para não bloquear a renderização
      await page.addInitScript(() => {
        localStorage.setItem('eula_accepted_v1', 'true')
      })
      await page.goto(route.path)
      await page.waitForLoadState('networkidle')

      const results = await new AxeBuilder({ page })
        // WCAG 2.2 AA (EM-4): tags de regras wcag2a/wcag2aa/wcag21a/wcag21aa + best-practice
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze()

      const critical = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      )
      if (results.violations.length > 0) {
        // Visibilidade no log do CI mesmo quando o job é não-bloqueante
        console.log(
          `[a11y:${route.name}] ${results.violations.length} violação(ões) — ` +
            results.violations.map((v) => `${v.id}(${v.impact}) x${v.nodes.length}`).join(', ')
        )
      }
      expect(
        critical,
        `violações critical/serious em ${route.path}: ${critical.map((v) => v.id).join(', ')}`
      ).toHaveLength(0)
    })
  }
})
