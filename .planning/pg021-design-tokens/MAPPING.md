# PG-021 — Mapping por plataforma (RF-02) — Fase 0

> Catálogo canônico: `packages/shared/tokens/tokens.json` v1.0.0 (frozen SPEC PG-021 v1.1.0, sha256 `4db2e4ed4ce5dea600f91fde20e3e650eae1e9514624d18b9dfa1fc8b56fba81`).
> Artefatos gerados (versionados, EM-1): `packages/shared/generated/tokens.{ts,dart,scss}` — regenerar: `npm run tokens:generate`; verificação: `npm run tokens:check` (CI: job `tokens-sync`).

## Como ler

Cada linha mapeia o token canônico (JSON) → arquivo-fonte de cada frente. **Estado**: VERIFIED = valor idêntico ao catálogo; PARTIAL = mapeado com divergência documentada; N/A = não aplicável. A Fase 0 **não altera nenhum arquivo-fonte** — o mapping documenta o estado atual (canonização, EM-9).

## Cor

| Token canônico | web (`--ds-*`) | app (`--ds-*`) | apk (Dart) | site (SCSS) | Estado |
|---|---|---|---|---|---|
| `colors.dark.*` (background/surface/surfaceCard/…) | `src/design-system/tokens/colors.ts` → `src/styles/base.css` `:root` → injetado por `composables/useThemeManager.ts` | `src/design-system/tokens/colors.ts` (idêntico ao web) | `lib/app/theme/app_colors.dart` (`EtherealLumensColors`) | `app/assets/css/main.scss` camada 2 `--site-*` (dark default) | VERIFIED (web↔app↔catálogo; site valores equivalentes com nomes próprios) |
| `colors.light.*` | idem (`[data-mode="light"]`) | idem | `lib/app/theme/app_colors.dart` (`LuminousClarityColors`) | `html[data-theme='light']` override | VERIFIED |
| `colors.brand.*` (primary #2196f3, primarySoft #9ecaff, secondary #78d6d2, brandYellow #F8C800) | `tokens/colors.ts` + `base.css` `--ds-color-*` | idem | `app_colors.dart` + `app_theme.dart` | `--brand-*` camada 1 (fixa) | VERIFIED |
| `site.accent*` (accent/accentHover/accentSoft/accentTextLight #b45e2f) | N/A | N/A | N/A | camada 3 `--site-accent*` | VERIFIED (extensão local do site, variação AA documentada) |

## Acentos (EM-2 — união dos 10 do apk ⊇ 4 do web/app)

| Acento | web/app (`themes/accents.ts`) | apk (`lib/app/theme/app_accents.dart`) | Estado |
|---|---|---|---|
| apricot, orange (default), teal, emerald | ativos (4 atuais, valores idênticos ao apk) | ativos | VERIFIED |
| azure, sky, coral, rose, violet, slate | NÃO expostos na UI do web/app (apk ⊇ web) | ativos | PARTIAL — web/app expõem 4; a união canônica tem 10; adoção por frente = Fase 1+ (PR por componente C7) |
| `accentsLegacy` (azure/teal/apricot/orange/emerald saturados) | backup no código (`accentsLegacy`) | N/A | VERIFIED (legacy backup documentado no catálogo) |
| acento personalizado (`customAccent`) | N/A | N/A | app-only: `piano-app/src/design-system/themes/accents.ts` (`CustomAccentDefinition`) — extensão local documentada (EM-2) |

## Spacing / Radius / Blur / zIndex / Breakpoints

| Grupo | web | app | apk | site | Estado |
|---|---|---|---|---|---|
| `spacing` (grade 8px) | `tokens/spacing.ts` | idem web | `app_spacing.dart` | N/A (site sem spacing tokenizado — R-08) | VERIFIED |
| `radius` (assimetria TL+BR: `8px 0 8px 0`…) | `tokens/radius.ts` + `base.css --ds-radius-*` | idem | `app_radius.dart` | `radiusSite` variante simples (`--piano-radius-*` 8/12/20/9999) | VERIFIED (web/app/apk) · PARTIAL (site = variante local documentada) |
| `blur` + `glass` (intensidade 0–100, default 60) | `tokens/blur.ts` | idem + mesmos helpers | `app_blur.dart` | N/A | VERIFIED |
| `zIndex` (base…toast 0–70) | `tokens/zIndex.ts` | idem | implícito no Material | N/A | VERIFIED (web/app) |
| `breakpoints` (sm 600 / md 960 / lg 1280 / xl 1920) | `tokens/breakpoints.ts` (Vuetify 4) | N/A (janelas desktop) | N/A (MediaQuery) | N/A (CSS próprio) | VERIFIED (web) · N/A documentado (D-04) |

## Motion

| Perfil | web | app | apk | Estado |
|---|---|---|---|---|
| dynamic (280ms) / soft (450ms, default) / mist (520ms) | `themes/interactions.ts` | idem | `app_animations.dart` | VERIFIED |
| `none` (0ms) | N/A | extensão local do app | N/A | PARTIAL — app-only, documentado (D-05) |

## Tipografia (EM-7 — zero mudança)

| Item | web | app | apk | site | Estado |
|---|---|---|---|---|---|
| Fonte Plus Jakarta Sans | `@fontsource-variable/plus-jakarta-sans` + `--ds-font-family` (base.css) | idem web | `GoogleFonts.plusJakartaSans` (app_theme.dart) | CSS `font-family` no body (main.scss) | VERIFIED (D-11) |
| Escala/weights/line-height | só DOCUMENTADO no catálogo (`typography.scale`) | idem | idem | idem | DOCUMENTADO — normatizar só em redesign (EM-7) |

## Aliases legados `--piano-*` (EM-8)

Camada 3 do `main.scss` do site (~465 usos em 26 arquivos): `--piano-*` → apontam hoje para `--site-*`/`--brand-*`. Tratamento: **camada legada mapeada** (RF-02), depreciação versionada conforme `MIGRATION-PLAN.md`. O artefato SCSS gerado (`tokens.scss`) NÃO substitui o main.scss na Fase 0 — é o alvo canônico para adoção incremental.
