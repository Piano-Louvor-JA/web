import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

// Carrega todos os EULAs traduzidos como texto bruto (eager: arquivo ~7KB
// por idioma; fallback garantido sem async no primeiro render do gate).
// Stryker não deve mutar o padrão do glob: mutá-lo quebra o parse do Vite
// (a string vira chamada de mutante dentro de import.meta.glob).
/* stryker-disable */
const eulaModules = import.meta.glob<{ default: string }>(
  '../../../docs/LEGAL/eula/*.txt',
  { query: '?raw', import: 'default', eager: true },
)
/* stryker-enable */

// Map locale -> texto. Chave = nome do arquivo sem extensão.
const eulaByTexts: Record<string, string> = {}
for (const [path, load] of Object.entries(eulaModules)) {
  const locale = path.split('/').pop()?.replace('.txt', '')
  if (locale) {
    // eager: true já resolveu o loader — o valor é o texto em si.
    eulaByTexts[locale] = (load as unknown as string) ?? ''
  }
}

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
