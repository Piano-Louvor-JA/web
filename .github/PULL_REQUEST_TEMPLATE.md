<!--
  PR Template — pianolouvorja/web
  Base: SEMPRE `staging` (DEPLOY.md). main só via PR de staging.
  Uma PR única quando a funcionalidade INTEIRA estiver pronta (F0..F5) — NÃO uma PR por fase.
  Commits por fase dentro da branch feat/...
-->

## 📋 Descrição
<!-- O que muda e por quê. Link para issue/spec se houver. -->

## ✅ Checklist de Qualidade (obrigatório)
- [ ] `npm run lint` passa
- [ ] `npm run type-check` passa
- [ ] `npm run build` passa
- [ ] `npm run test` passa

## 🎯 Consumidores impactados (paridade web↔app↔APK)
- [ ] Nenhum (mudança isolada)
- [ ] `pianolouvorja/app` (desktop Electron) — módulos: ____
- [ ] `pianolouvorja/apk` (Flutter) — módulos: ____
- [ ] `pianolouvorja/api` (Hono) — endpoints: ____
- [ ] Outro: ____

## 📸 Evidência visual (se UI/UX)
| Antes | Depois |
|-------|--------|
| ![antes](url) | ![depois](url) |

## 🧪 Como testar localmente
```bash
# passos para reproduzir/validar
```

---

> **Lembrete:** Paridade literal com `~/pianolouvorja/app` (F0..F5). Testes com música SACRA IASD (Athus, Vox, Arautos). Botões devem PARECER botões (borda/fundo). Fullscreen automático sem chrome/overlays.
