import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 768, height: 900 }, serviceWorkers: 'block' })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('eula_accepted_v1', 'true')
    localStorage.setItem('language', 'pt-BR')
  })
  await page.route('**/*', (route) => {
    const host = new URL(route.request().url()).hostname
    if (host === 'localhost' || host === '127.0.0.1') return route.continue()
    return route.fulfill({ json: [] })
  })
})

test('link direto no celular redireciona para a Home com o aviso', async ({ page }) => {
  test.slow() // Inclui o primeiro carregamento, a captura e a segunda navegação completa.
  await page.goto('/liturgy', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(new URL('/', page.url()).href)
  await expect(page.locator('.home-view')).toBeVisible()

  const warning = page.getByRole('dialog', { name: 'Disponível apenas no desktop' })
  await expect(warning).toBeVisible()
  await expect(warning).toHaveAccessibleDescription(/esta funcionalidade/i)
  await test
    .info()
    .attach('aviso-mobile-768px', { body: await page.screenshot(), contentType: 'image/png' })
  await warning.getByRole('button', { name: 'Dispensar' }).click()
  await expect(warning).toHaveCount(0)
  await expect(page.locator('.home-view')).toBeVisible()

  await page.goto('/liturgy', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(new URL('/', page.url()).href)
  await expect(warning).toBeVisible()
})

test('voltar ao início fecha o aviso e a próxima tentativa continua protegida', async ({
  page
}) => {
  await page.goto('/utilities')
  const warning = page.getByRole('dialog', { name: 'Disponível apenas no desktop' })
  await warning.getByRole('button', { name: 'Voltar ao início' }).click()
  await expect(warning).toHaveCount(0)
  await expect(page.locator('.home-view')).toBeVisible()
  await page.goto('/utilities')
  await expect(warning).toBeVisible()
})

test('no celular, Configurações Gerais abre sem o aviso', async ({ page }) => {
  await page.goto('/settings/general')
  await expect(page.locator('.general-settings')).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'Disponível apenas no desktop' })).toHaveCount(0)
})

test('acima de 768 px o link abre a Liturgia diretamente', async ({ page }) => {
  await page.setViewportSize({ width: 769, height: 900 })
  await page.goto('/liturgy')
  await expect(page.locator('.liturgy-view')).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'Disponível apenas no desktop' })).toHaveCount(0)
})

test('dispensa no desktop não silencia o próximo aviso no celular na mesma aba', async ({
  page
}) => {
  await page.goto('/liturgy', { waitUntil: 'domcontentloaded' })
  const warning = page.getByRole('dialog', { name: 'Disponível apenas no desktop' })
  await expect(warning).toBeVisible()
  await page.setViewportSize({ width: 1000, height: 900 })
  await warning.getByRole('button', { name: 'Dispensar' }).click()
  await page.goto('/liturgy', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.liturgy-view')).toBeVisible()

  await page.setViewportSize({ width: 768, height: 900 })
  await expect(page).toHaveURL(new URL('/', page.url()).href)
  await expect(warning).toBeVisible()
  await page.setViewportSize({ width: 1000, height: 900 })
  await expect(warning).toHaveCount(0)
})

test('link legado de Mídia volta à Home no celular e abre Aparência no desktop', async ({
  page
}) => {
  await page.goto('/settings/media?origem=menu#visual')
  await expect(page).toHaveURL(new URL('/', page.url()).href)
  await expect(page.getByRole('dialog', { name: 'Disponível apenas no desktop' })).toBeVisible()
  await page.setViewportSize({ width: 769, height: 900 })
  await page.goto('/settings/media?origem=menu#visual')
  await expect(page).toHaveURL(/\/settings\/appearance\?origem=menu#visual$/)
})
