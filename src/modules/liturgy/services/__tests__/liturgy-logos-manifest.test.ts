import { describe, expect, it } from 'vitest'

import { findLiturgiaLogo, LITURGIA_LOGOS, liturgiaLogoRemoteSrc } from '../liturgy-logos-manifest'

describe('liturgy-logos-manifest (SPEC v1.2.0 D3/D9)', () => {
  it('é constante não vazia, ids únicos, só png/jpg/jpeg/webp, remotePath sob modulos/liturgia/logos/', () => {
    expect(LITURGIA_LOGOS.length).toBeGreaterThan(0)
    expect(new Set(LITURGIA_LOGOS.map((l) => l.id)).size).toBe(LITURGIA_LOGOS.length)
    for (const l of LITURGIA_LOGOS) {
      expect(l.fileName).toMatch(/^[a-z0-9-]+\.(png|jpe?g|webp)$/)
      expect(l.remotePath).toBe(`modulos/liturgia/logos/${l.fileName}`)
    }
  })

  it('mesmos ids do manifesto do app (paridade literal)', () => {
    expect(LITURGIA_LOGOS.map((l) => l.id)).toEqual([
      'escola-sabatina',
      'culto-divino',
      'ministerio-jovem',
      'ministerio-crianca',
      'ministerio-musica',
      'ministerio-mulher',
      'desbravadores',
      'aventureiros'
    ])
  })

  it('findLiturgiaLogo resolve por id; desconhecido/vazio = undefined', () => {
    const first = LITURGIA_LOGOS[0]!
    expect(findLiturgiaLogo(first.id)).toBe(first)
    expect(findLiturgiaLogo('nao-existe')).toBeUndefined()
    expect(findLiturgiaLogo(undefined)).toBeUndefined()
    expect(findLiturgiaLogo('')).toBeUndefined()
  })

  it('L8/D9: src remoto aponta para {API files}/modulos/liturgia/logos/<arquivo>', () => {
    const l = LITURGIA_LOGOS[0]!
    expect(liturgiaLogoRemoteSrc(l)).toMatch(
      new RegExp(`^https?://.+/modulos/liturgia/logos/${l.fileName}$`)
    )
  })

  it('L7: nenhum arquivo de imagem no repo sob o módulo (nada embutido)', async () => {
    const { readdirSync } = await import('node:fs')
    const dir = `${process.cwd()}/src/modules/liturgy`
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]
      )
    expect(walk(dir).filter((f) => /\.(png|jpe?g|webp|gif|svg|ico)$/i.test(f))).toEqual([])
  })
})
