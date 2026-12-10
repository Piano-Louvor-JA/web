import { describe, expect, it } from 'vitest'
import { resolveSlideImageUrl } from './media-audio'

describe('resolveSlideImageUrl (web#284: data: URL não pode virar URL remota)', () => {
  it('retorna data: URL na íntegra (background de estrofe local)', async () => {
    const dataUrl = 'data:image/webp;base64,QUJD'
    await expect(resolveSlideImageUrl(dataUrl)).resolves.toBe(dataUrl)
  })

  it('retorna blob: URL na íntegra (web#174, regressão)', async () => {
    const blobUrl = 'blob:https://localhost/abc-123'
    await expect(resolveSlideImageUrl(blobUrl)).resolves.toBe(blobUrl)
  })

  it('caminho remoto continua passando por resolveRemoteFileUrl', async () => {
    const url = await resolveSlideImageUrl('imagens/foo.webp')
    expect(url).not.toMatch(/^data:|^blob:/i)
    expect(url).toContain('imagens/foo.webp')
  })

  it('null/vazio → null', async () => {
    await expect(resolveSlideImageUrl(null)).resolves.toBe(null)
    await expect(resolveSlideImageUrl('  ')).resolves.toBe(null)
  })
})
