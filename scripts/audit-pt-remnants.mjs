import fs from 'node:fs'
import { join } from 'node:path'

const root = 'src'
const LOCALES = ['ar', 'en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'nl', 'pl', 'ru', 'tr', 'uk', 'zh']

async function loadFlatten(p) {
  const mod = await import(join(import.meta.dirname, '..', p))
  const o = mod.default
  const out = {}
  ;(function flat(obj, pref = '') {
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'object' && v !== null) flat(v, pref + k + '.')
      else out[pref + k] = v
    }
  })(o)
  return out
}

const domains = [
  'shared',
  ...fs
    .readdirSync(join(root, 'modules'))
    .filter((m) => fs.existsSync(join(root, 'modules', m, 'locales', 'pt-BR.ts')))
    .map((m) => 'modules/' + m)
]

const hits = []
for (const d of domains) {
  const dir = d === 'shared' ? join(root, 'locales') : join(root, d, 'locales')
  const pt = await loadFlatten(join(dir, 'pt-BR.ts'))
  for (const loc of LOCALES.filter((l) => l !== 'pt-BR')) {
    const other = await loadFlatten(join(dir, loc + '.ts'))
    for (const [k, v] of Object.entries(other)) {
      const p = pt[k]
      if (p && v === p && !/^[—#\s\d.:-]+$/.test(v)) hits.push(`${d}\t${loc}\t${k}\t${v}`)
    }
  }
}
console.log('DOMINIOS:', domains.length, ' REMANESCENCIAS_PT:', hits.length)
hits.forEach((h) => {
  console.log(h)
})
