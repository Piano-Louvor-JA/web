# PG-021 — Plano de migração incremental (RF-11) + depreciação versionada de aliases (EM-8)

> Fase 0 NÃO executa migração nenhuma. Este documento fixa o processo para as Fases 1+ (PRs por componente). Regra inegociável (Rafael, RF-11/EM-9): **nenhum commit de reformat-only**; tokens migram só quando o componente for tocado por outro motivo. Zero redesign; tipografia intocada (EM-7).

## 1. Princípios

1. **Um componente por PR** (ordem §5 da SPEC: C5 Bíblia → C6 Liturgia → C2/C3 player/projeção → C7 Settings → C1/C4/C8/C9; site: C10).
2. Migração = trocar valor hardcoded (`#RRGGBB` no web ≥326; aliases `--piano-*` no site ~465) pelo token canônico **com valor idêntico** (canonização EM-9 — a troca não pode mudar nenhum pixel).
3. Commit de feature contém: código do componente + migração dos tokens DAQUELE componente + teste (vitest/axe/contraste).
4. Gate: CI `tokens-sync` (drift catálogo↔artefatos = erro bloqueante) + suítes verdes + job axe (burn-in).

## 2. Depreciação versionada dos aliases `--piano-*` (site) — EM-8

Estratégia em 3 versões, **nunca big bang**:

- **v1 (Fase 0, este PR):** aliases permanecem camada legada mapeada (já apontam para `--site-*`/`--brand-*`). Artefato canônico `packages/shared/generated/tokens.scss` versionado no repo como alvo futuro. Documentado no `MAPPING.md`.
- **v2 (Fases 1+, por componente C10):** cada página/componente do site tocado migra `--piano-*` → tokens canônicos; o alias permanece definido (compatibilidade). Teste local por página garante render idêntica (diff visual/screenshot). Contagem de usos restantes monitorada (busca `--piano-` no repo, número registrado no PR).
- **v3 (remoção):** só quando a contagem chegar a 0, em PR dedicado com aviso em release notes e janela de uma release minor de tolerância. NUNCA antes.

O mesmo padrão se aplica aos hex hardcoded do web: contagem por componente registrada no PR daquele componente; meta de zero só ao final das Fases 1+.

## 3. Acentos (EM-2)

- Catálogo canônico: 10 acentos (união). apk já ok.
- Web/app: adoção dos 6 acentos adicionais (azure, sky, coral, rose, violet, slate) acontece no PR do componente C7 (Settings/Aparência), junto da UI de seleção — não antes. `accentsLegacy` permanece backup.
- Acento personalizado do app: extensão local, documentada — sem replicação obrigatória.

## 4. Verificação por fase

| Fase | Instrumento | Bloqueante? |
|---|---|---|
| 0 (este) | `tokens-sync` (diff catálogo↔artefatos) + testes de tokens (vitest + node --test) | Sim |
| 0 (este) | `a11y` job axe-playwright nas 4 rotas críticas | **Não** (burn-in R-05; promover a error por decisão documentada após ≥2 releases estáveis sem flutuação) |
| 1+ | vitest por componente + axe na rota do componente + contagem de hardcoded no diff | Sim (por componente) |
| Contínuo | Site mantém Lighthouse a11y error-level (EM-3 — não substituído) | Sim |

## 5. Não-regressão (RF-12)

Nenhuma mudança de token pode tocar contratos WS/protocolos/formatos (`pianolouvorja-delphi-interop`, palco/receiver/sync). Verificação: diff do PR zero nesses paths — revisor confere explicitamente.
