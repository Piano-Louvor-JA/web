#!/usr/bin/env node
/**
 * PG-021 Fase 0 — verificação de sincronização catálogo↔artefatos (EM-1/RF-10).
 * Usado pelo CI: sai 1 se os artefatos versionados divergem do catálogo JSON.
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const r = spawnSync(process.execPath, [path.join(root, 'generate-tokens.mjs'), '--check'], {
  stdio: 'inherit'
})
process.exit(r.status ?? 1)
