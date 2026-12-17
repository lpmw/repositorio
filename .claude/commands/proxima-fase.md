---
description: Começa a próxima fase do sistema seguindo docs/claude/prompts-fases.md, uma por vez
argument-hint: [número da fase, opcional]
---
1. Leia `CLAUDE.md`, `docs/claude/prompt-sistema.md` e `docs/claude/prompts-fases.md`.
2. Descubra a próxima fase: a primeira da ordem em `docs/claude/prompts-fases.md` que ainda não está marcada como pronta no `CLAUDE.md` (ou a fase $ARGUMENTS, se eu disse).
3. Antes de mexer em código, mostre em até 15 linhas: o que vai entrar, o "pronto quando", horas minhas e suas, dúvidas que bloqueiam. Espere meu "ok".
4. Depois do "ok", siga o prompt daquela fase. No fim: `node tests/rodar.js`, `node dev/gerar-pagina-navegador.js`, roteiro do que tocar no celular, pendências, commit num branch. Espere meu "ok" de novo.
