# @louvorja/shared — design tokens canônicos (PG-021)

Catálogo canônico neutro de design tokens do ecossistema PIANO LouvorJA, conforme a SPEC FROZEN PG-021 v1.1.0 (Emenda 1 §11).

- **Catálogo (fonte da verdade):** `tokens/tokens.json` — versionado (semver), framework-agnostic. Canoniza os valores EXISTENTES; não inventa valores (RF-01, EM-9).
- **Artefatos gerados (versionados, EM-1):**
  - `generated/tokens.ts` → web/app (TypeScript)
  - `generated/tokens.dart` → apk (Flutter — jamais importa TS)
  - `generated/tokens.scss` → site (SCSS)
- **Regenerar:** `npm run tokens:generate` (no repo web).
- **Verificar sincronização:** `npm run tokens:check` — sai 1 se artefatos divergirem do catálogo. Roda no CI (job `tokens-sync`), bloqueante.
- **Testes:** `node --test packages/shared/scripts/__tests__/tokens.test.mjs` (invariantes do catálogo + sincronização) e `src/design-system/tokens/__tests__/tokens.test.ts` (vitest no web: catálogo == tokens em uso).

Notas vinculantes:

- Acentos = união dos 10 do apk ⊇ 4 do web/app; acento personalizado do app = extensão local (EM-2).
- Tipografia só DOCUMENTADA — zero mudança (EM-7).
- Aliases `--piano-*` do site: camada legada mapeada, depreciação versionada (EM-8) — ver `.planning/pg021-design-tokens/MIGRATION-PLAN.md`.
- Mapping por plataforma: `.planning/pg021-design-tokens/MAPPING.md`.
