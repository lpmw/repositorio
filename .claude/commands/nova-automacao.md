---
description: Cria uma nova skill, tela ou regra no mesmo padrão do projeto, com teste
argument-hint: [o que você quer automatizar]
---
Quero automatizar: $ARGUMENTS

1. Leia `CLAUDE.md` e use como modelo a skill mais parecida em `.claude/skills/` (ou a tela/lib mais parecida em `app/`).
2. Diga em até 8 linhas o que vai criar (skill, comando, tela, regra ou função de `app/lib/`), onde, e quantas horas minhas por semana isso vai custar para manter. Se for mais de 1 h por semana, proponha algo mais simples. Espere meu "ok".
3. Crie seguindo o padrão:
   - Skill: `.claude/skills/<nome>/SKILL.md` com `name`, `description` (quando usar, com palavras que eu falaria), objetivo, entradas, passos, saída (JSON com `versao` e `tipo` se for importar no app), exemplo e "nunca faz".
   - Lógica: função pura em `app/lib/`, com teste em `tests/`, e `node dev/gerar-ui-lib.js`.
   - Número novo: vai para a aba Regras (seed em `_compartilhado/seed/regras.json`), nunca fixo no código.
4. Rode `node tests/rodar.js` e mostre o resultado.
