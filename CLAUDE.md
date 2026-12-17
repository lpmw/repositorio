# Wong Cabinets & Closets · sistema

Marcenaria de 1 pessoa (Lp) em Orlando, FL. Lp fala português, não é programador: explique simples.
Onde estamos e o que falta: `ONDE-ESTAMOS.md` (atualize no fim de cada fase).
Prompt completo: `docs/claude/prompt-sistema.md`. Números e regras do negócio: `docs/negocio/plano-negocio.md` (vale sobre `docs/negocio/plano-consolidado.md`).

## Arquitetura (não mudar sem perguntar ao Lp)
- Dados: planilha Google "Wong CRM" (abas Regras, Preços, Log…). No modo local: `dev/dados-locais.json`.
- App: Apps Script HtmlService, acesso "somente eu", publicado com clasp a partir de `app/`.
- Lógica pura em `app/lib/*.js`, testada com Node, roda igual no Apps Script.
- Ponte com o Claude: copiar/colar JSON com `versao` e `tipo`. Nada de API paga. Tudo gratuito.

## Regras de código
- `app/lib/`: só funções globais; termina com `if (typeof module !== 'undefined') module.exports = {...}`. Sem require/import.
- Depois de mudar `app/lib/`, rode `node dev/gerar-ui-lib.js` (a tela usa a cópia `app/ui/lib.html`).
- `app/server/`: funções públicas devolvem `{ok:true,...}` ou `{ok:false, erro}`; use `protegido_()` de `app/server/comum.js` (erro vai para a aba Log). Função terminada em `_` é privada.
- Salvar uma tela inteira numa chamada só (ex.: `salvarPrecoTudo`): no Google cada chamada leva ~1 s. Confira tudo antes de gravar.
- Servidor acessa dados só por `armazem()` (`lerTabela`, `gravarLinha`, `registrarLog`).
- Tela chama o servidor só por `api.chamar('funcao', ...args)`; nunca `google.script.run` direto.
- Nada de preço ou regra fixo no código: tudo vem de Regras/Preços. Se faltar número no plano, pergunte ao Lp. Nunca use valor de mercado.
- Fuso America/New_York; datas ISO; telefone +1XXXXXXXXXX; dinheiro com 2 casas.
- Números digitados (`lerNumero`): separador seguido de 3 dígitos é milhar ("1,450" = 1450), com 1-2 é decimal; "0,125" é decimal.
- Links externos com `target="_blank"` (o app roda dentro de um quadro do Google).
- Tela: botões ≥ 48 px, português, confirmação antes de apagar, Desfazer quando der.

## Princípios
- A IA prepara, o Lp aprova: nada é enviado a cliente sozinho (wa.me ou rascunho de e-mail).
- Cliente: só nome, telefone, e-mail, endereço da obra. Nunca documento, cartão, conta. Nada de credencial no Git ou no chat.
- Sem parecer jurídico/contábil: avisos "[A] confirmar com profissional".

## Comandos
- `node tests/rodar.js`: todos os testes (rode antes de cada commit).
- `node dev/servidor-previa.js`: prévia local em http://localhost:8080 (e no celular pela Wi-Fi).
- `node dev/gerar-ui-lib.js`: atualiza `app/ui/lib.html`.
- `node dev/gerar-pagina-navegador.js`: gera `saidas/app-navegador.html` (app inteiro num arquivo, dados no navegador) para publicar como página de teste.
- Apagar `dev/dados-locais.json` volta os dados para o seed.

## Mapa
- `_compartilhado/seed/` Regras, Preços e Mensagens iniciais (seção 14 do plano) · `_compartilhado/modelos/` textos EN/PT
- `app/appsscript.json` · `app/lib/` lógica pura · `app/server/` funções do servidor · `app/ui/` telas (HTML)
- Funções extras em Mais → Ferramentas: ver `docs/sistema/funcoes-novas.md`
- `dev/` modo local (servidor-previa, armazem-local, carregar-app, dados-ficticios) · `tests/` testes Node
- `.claude/skills/` (6 skills) e `.claude/commands/` (/lead, /post, /semana, /proxima-fase, /nova-automacao) · `saidas/` rascunhos (fora do Git)
- `docs/claude/prompts-fases.md` prompt de cada fase (ordem nova) · `docs/sistema/formato-json.md` ponte com o Claude · `docs/claude/usar-claude.md` guia do Lp

## Como trabalhar
- Uma fase por vez; esperar o "ok" do Lp no começo e no fim de cada fase.
- Fim de fase: testes passando, prévia/versão de teste, roteiro do que tocar no celular, pendências, `ONDE-ESTAMOS.md` atualizado, commit num branch.
- Tudo privado por padrão: repositório, páginas de teste (Artifacts) e documentos. Nunca compartilhar sem o Lp pedir.
- Pedir confirmação antes de apagar arquivos, commit no master, push, PR, clasp push/deploy.

## Fases
1 Base local ✅ · 2 Calculadora · 3 Ligação com o Google · 4 CRM · 5 Ficha · 6 Proposta · 7 Financeiro/Painel · 8 Ponte Claude · 9 Corte · 10 Fábrica. Mínimo usável: 1, 2, 3, 4, 6.
