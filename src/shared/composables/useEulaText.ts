import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { eulaRawTexts } from './eula-glob'

// Map locale -> texto. Fonte: eula-glob.ts (arquivo excluído do mutation —
// Stryker mutaria o padrão do import.meta.glob e o resultado não parseia no Vite).
const eulaByTexts: Record<string, string> = eulaRawTexts

/** Ordem de preferência do EULA para um locale ativo. */
function eulaLocaleChain(locale: string): string[] {
  // pt-BR é a fonte canônica — último recurso sempre disponível.
  return [locale, 'en', 'pt-BR'].filter(
    (l, i, arr) => arr.indexOf(l) === i && Boolean(eulaByTexts[l]),
  )
}

/**
 * Texto do EULA no idioma ativo, com fallback en -> pt-BR.
 * Reage a troca de idioma no seletor de configurações.
 */
export function useEulaText() {
  const { locale } = useI18n()

  const eulaText = computed<string>(() => {
    const chain = eulaLocaleChain(String(locale.value))
    return eulaByTexts[chain[0] ?? 'pt-BR'] ?? eulaByTexts['pt-BR'] ?? ''
  })

  /** Idiomas que possuem EULA traduzido (para gate de teste/paridade). */
  const availableLocales = computed(() => Object.keys(eulaByTexts).sort())

  return { eulaText, availableLocales }
}

/** @internal — exposto para testes inspecionarem o mapa sem mockar glob. */
export function _getEulaTextFor(locale: string): string {
  const chain = eulaLocaleChain(locale)
  return eulaByTexts[chain[0] ?? 'pt-BR'] ?? ''
}
