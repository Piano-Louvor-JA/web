import { resolveRemoteFileUrl } from '@modules/media/services/media-audio'

export type LiturgiaLogo = {
  id: string
  title: string
  fileName: string
  remotePath: string
}

/**
 * Mesma estrutura da API: /file/modulos/liturgia/logos/<arquivo> (SPEC v1.2.0 D2/D3).
 * Só o MANIFESTO vive no código (paridade literal com o app); as imagens são servidas
 * pela API e NUNCA entram no bundle/repo (L7). Logo novo = release + upload do arquivo.
 */
const BASE = 'modulos/liturgia/logos'

const logo = (id: string, title: string, ext = 'png'): LiturgiaLogo => ({
  id,
  title,
  fileName: `${id}.${ext}`,
  remotePath: `${BASE}/${id}.${ext}`
})

export const LITURGIA_LOGOS: LiturgiaLogo[] = [
  logo('escola-sabatina', 'Escola Sabatina'),
  logo('culto-divino', 'Culto Divino'),
  logo('ministerio-jovem', 'Ministério Jovem'),
  logo('ministerio-crianca', 'Ministério da Criança'),
  logo('ministerio-musica', 'Ministério de Música'),
  logo('ministerio-mulher', 'Ministério da Mulher'),
  logo('desbravadores', 'Desbravadores'),
  logo('aventureiros', 'Aventureiros')
]

export function findLiturgiaLogo(id: string | undefined | null): LiturgiaLogo | undefined {
  if (!id) return undefined
  return LITURGIA_LOGOS.find((l) => l.id === id)
}

/** Web/PWA (D9): direto da API de arquivos (cache HTTP do navegador), sem fila de download. */
export function liturgiaLogoRemoteSrc(logo: LiturgiaLogo): string {
  return resolveRemoteFileUrl(logo.remotePath)
}
