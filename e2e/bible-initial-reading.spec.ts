import { expect, test } from '@playwright/test'

test.use({ serviceWorkers: 'block' })

test('abre Gênesis 1 e restaura a leitura escolhida após recarregar', async ({ context, page }) => {
  const catalog: Record<string, unknown> = {
    pt_bible_book: [
      { id_bible_book: 1, book_number: 1, name: 'Gênesis', abbreviation: 'Gn', chapters: 50 },
      { id_bible_book: 2, book_number: 2, name: 'Êxodo', abbreviation: 'Ex', chapters: 40 },
    ],
    pt_bible_version: [{ id_bible_version: 1, name: 'Almeida', abbreviation: 'ARA' }],
    bible_1_1_1: { '1': 'Versículo de teste de Gênesis.' },
    bible_1_2_3: { '1': 'Versículo de teste de Êxodo.' },
  }
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return route.continue()
    const file = url.pathname.split('/').pop() ?? ''
    return route.fulfill({ json: catalog[file] ?? [] })
  })
  await page.addInitScript(() => {
    localStorage.setItem('eula_accepted_v1', 'true')
    localStorage.setItem('language', 'pt-BR')
  })

  await page.goto('/bible')
  await expect(page.getByRole('heading', { name: 'Gênesis 1', exact: true })).toBeVisible()
  await expect(page.getByText('Versículo de teste de Gênesis.', { exact: true })).toBeVisible()

  await page.locator('#bible-book-2').click()
  await page.locator('#bible-chapter-3').click()
  await expect(page.getByRole('heading', { name: 'Êxodo 3', exact: true })).toBeVisible()
  await page.reload()

  await expect(page.getByRole('heading', { name: 'Êxodo 3', exact: true })).toBeVisible()
  await expect(page.getByText('Versículo de teste de Êxodo.', { exact: true })).toBeVisible()
})
