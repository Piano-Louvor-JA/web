// Audit de paridade: TODOS os domínios de locale (shared + módulos),
// chaves por locale vs pt-BR. Node>=23 (type stripping).
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const roots = [
  'src/locales',
  ...readdirSync('src/modules')
    .filter((m) => existsSync(join('src/modules', m, 'locales', 'pt-BR.ts')))
    .map((m) => `src/modules/${m}/locales`)
]

function flat(o, p = '') {
  return Object.entries(o).flatMap(([k, v]) =>
    typeof v === 'object' && v && !Array.isArray(v) ? flat(v, p + k + '.') : [p + k]
  )
}

let totalMissing = 0
for (const root of roots) {
  const files = readdirSync(root).filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  const ref = new Set(
    flat((await import(join(import.meta.dirname, '..', root, 'pt-BR.ts'))).default)
  )
  const line = [
    root.replace('src/modules/', '').replace('src/locales', 'shared').padEnd(22),
    `${ref.size}k`
  ]
  for (const f of files) {
    if (f === 'pt-BR.ts') continue
    const keys = flat((await import(join(import.meta.dirname, '..', root, f))).default)
    const missing = [...ref].filter((k) => !keys.includes(k))
    totalMissing += missing.length
    line.push(`${f.replace('.ts', '')}:${missing.length ? missing.length + 'F' : 'ok'}`)
  }
  console.log(line.join(' '))
}
console.log(`\nTOTAL chaves faltando: ${totalMissing}`)
