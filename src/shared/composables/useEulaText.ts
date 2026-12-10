import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { eulaRawTexts } from './eula-glob'

// Map locale -> texto. Fonte: eula-glob.ts (arquivo excluído do mutation —
// Stryker mutaria o padrão do import.meta.glob e o resultado não parseia no Vite).
const eulaByTexts: Record<string, string> = eulaRawTexts

/** Ordem de preferência do EULA para um locale ativo. */
function eulaLocaleChain(locale: string): string[] {
  const out: string[] = []
  for (const l of [locale, 'en', 'pt-BR']) {
    if (eulaByTexts[l] && !out.includes(l)) out.push(l)
  }
  return out
}

/**
 * Texto do EULA no idioma ativo, com fallback en -> pt-BR.
 * Reage a troca de idioma no seletor de configurações.
 */
export function useEulaText() {
  const { locale } = useI18n()

  const eulaText = computed<string>(() => {
    const chain = eulaLocaleChain(String(locale.value))
    return chain.length > 0 ? eulaByTexts[chain[0]!] : ''
  })

  /** Idiomas que possuem EULA traduzido (para gate de teste/paridade). */
  const availableLocales = computed(() => Object.keys(eulaByTexts).sort())

  return { eulaText, availableLocales }
}

/** @internal — exposto para testes inspecionarem o mapa sem mockar glob. */
export function _getEulaTextFor(locale: string): string {
  const chain = eulaLocaleChain(locale)
  return chain.length > 0 ? eulaByTexts[chain[0]!] : ''
}
