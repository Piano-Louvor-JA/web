// Carregamento bruto dos EULAs por idioma.
// Arquivo isolado e EXCLUÍDO do mutation testing: o Stryker mutaria o padrão
// string do import.meta.glob, e o resultado (chamada de mutante dentro do
// glob) não parseia no Vite/esbuild — derrubando o dry-run inicial.
// A lógica de fallback/chain fica em useEulaText.ts (essa sim mutada).
export const eulaRawTexts: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob<{ default: string }>('../../../docs/LEGAL/eula/*.txt', {
      query: '?raw',
      import: 'default',
      eager: true
    })
  ).map(([path, load]) => {
    const file = path.split('/').pop()!.replace('.txt', '')
    return [file, load as unknown as string]
  })
)
