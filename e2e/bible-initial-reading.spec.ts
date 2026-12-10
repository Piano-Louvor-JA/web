import { expect, test } from '@playwright/test'

test.use({ serviceWorkers: 'block' })

test.beforeEach(async ({ context, page }) => {
  const catalog: Record<string, unknown> = {
    pt_bible_book: [
      { id_bible_book: 1, book_number: 1, name: 'Gênesis', abbreviation: 'Gn', chapters: 50 },
      { id_bible_book: 2, book_number: 2, name: 'Êxodo', abbreviation: 'Ex', chapters: 40 },
      {
        id_bible_book: 22,
        book_number: 22,
        name: 'Cântico dos Cânticos',
        abbreviation: 'Ct',
        chapters: 8
      }
    ],
    pt_bible_version: [{ id_bible_version: 1, name: 'Almeida', abbreviation: 'ARA' }],
    bible_1_1_1: { '1': 'Versículo de teste de Gênesis.' },
    bible_1_2_3: { '1': 'Versículo de teste de Êxodo.' },
    bible_1_22_1: { '1': 'Primeiro versículo.', '2': 'Segundo versículo.' }
  }
  await context.route('**/*', (route) => {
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
})

test('abre Gênesis 1 e restaura a leitura escolhida após recarregar', async ({ page }) => {
  await expect(page.getByText('Versículo de teste de Gênesis.', { exact: true })).toBeVisible()

  await page.locator('#bible-book-2').click()
  await page.locator('#bible-chapter-3').click()
  await expect(page.getByRole('heading', { name: 'Êxodo 3', exact: true })).toBeVisible()
  await page.reload()

  await expect(page.getByRole('heading', { name: 'Êxodo 3', exact: true })).toBeVisible()
  await expect(page.getByText('Versículo de teste de Êxodo.', { exact: true })).toBeVisible()
})

test('mantém título e controles juntos e só quebra a busca quando falta espaço', async ({
  page
}) => {
  await page.locator('#bible-book-22').click()
  await page.locator('#bible-chapter-1').click()
  const header = page.locator('.bible-reader__header')
  await expect(header.getByRole('heading')).toHaveText('Cântico dos Cânticos 1')
  await page.evaluate(() => document.fonts.ready)

  for (const width of [1600, 961, 600, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await header.screenshot({ path: test.info().outputPath(`cabecalho-${width}.png`) })
    const layout = await header.evaluate((element) => {
      const heading = element.querySelector('h2')
      const input = element.querySelector('input')
      if (!heading || !input) throw new Error('Título ou busca ausente no cabeçalho')
      const title = heading.getBoundingClientRect()
      const search = input.getBoundingClientRect()
      const buttons = Array.from(element.querySelectorAll('button'))
        .map((button) => button.getBoundingClientRect())
        .filter((rect) => rect.width > 0)
      const center = title.top + title.height / 2
      return {
        aligned: buttons.every(
          (rect) => rect.top <= center && rect.bottom >= center && rect.left >= title.right
        ),
        buttonCount: buttons.length,
        titleClipped: heading.scrollWidth > heading.clientWidth,
        searchBelow: search.top >= title.bottom,
        overflow: element.scrollWidth > element.clientWidth
      }
    })
    expect.soft(layout, `cabeçalho a ${width}px`).toEqual({
      aligned: true,
      buttonCount: width > 768 ? 4 : 3,
      titleClipped: false,
      searchBelow: width === 320 || width === 961,
      overflow: false
    })
  }
})
