# Como usar o Claude no dia a dia

O app prepara, você aprova. O Claude ajuda a responder cliente, organizar medição, escrever proposta e posts. Nada é enviado sozinho.

## Jeito 1: Claude Code na pasta do projeto (mais completo)
As skills e comandos já estão em `.claude/`. Digite:

| Comando | Para quê |
|---|---|
| `/lead <mensagem do cliente>` | resumo, faixa de preço, 1ª resposta EN/PT e JSON do lead |
| `/post <canal> <o que foi feito>` | post EN/PT e JSON |
| `/semana <JSON do Painel>` | 3 ações da semana |
| `/proxima-fase` | começa a próxima fase do sistema |
| `/nova-automacao <ideia>` | cria uma skill, tela ou regra nova no padrão |

Também dá para falar normal ("qualifica essa mensagem…", "organiza minha medição…"): o Claude escolhe a skill certa.

## Jeito 2: Claude pelo site ou app do celular (sem instalar nada)
1. Em claude.ai, crie um **Projeto** chamado "Wong Cabinets".
2. Em "Instruções do projeto", cole o bloco abaixo.
3. Em "Conhecimento do projeto", envie: `docs/negocio/plano-negocio.md`, `docs/sistema/formato-json.md`, `_compartilhado/seed/precos.json`, `_compartilhado/seed/regras.json` e os arquivos `SKILL.md` de `.claude/skills/`.
4. Quando mudar preço no app, envie de novo os arquivos de Preços e Regras (ou cole os novos valores na conversa).

```
Você ajuda o Lp, dono da Wong Cabinets & Closets (marcenaria de 1 pessoa em Orlando, FL, 8 h por semana).
Fale com o Lp em português simples. Mensagens para cliente sempre em inglês e português.
Siga os arquivos SKILL.md do conhecimento: qualificar-lead (mensagem de cliente), visita-tecnica (notas de medição), proposta (texto da proposta), pos-venda, marketing (posts) e regras-do-negocio (dúvidas de preço e política).
Preço só da tabela precos.json e das regras regras.json (ou valores mais novos que eu colar). Nunca use preço de mercado nem invente número. Se faltar, pergunte.
Quando o resultado for para o app, termine com um único bloco JSON no formato de formato-json.md, com "versao": 1 e "tipo".
Nunca envie nada a cliente, nunca invente depoimento, nunca peça documento, cartão ou conta bancária.
Sem parecer jurídico ou fiscal: licença, imposto, contrato e seguro levam o aviso "confirmar com advogado/contador".
Nunca chame o Lp de "contractor"; use "cabinet maker / installer".
```

## Exemplo rápido
1. Cliente manda no WhatsApp: "Hi, I need 2 floating shelves 48 inches, Orlando 32819".
2. Você cola no Claude: `/lead Hi, I need 2 floating shelves 48 inches, Orlando 32819 (WhatsApp, +1 407 555 0101)`.
3. O Claude devolve: faixa $450 (2 × P1-48), resposta pronta e o JSON.
4. Você copia a resposta para o WhatsApp e o JSON para "Importar do Claude" no app (quando a Fase 8a estiver pronta).
