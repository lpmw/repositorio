# Onde estamos · Wong Cabinets & Closets

Atualizado em 18/12/2026. Uma página só: leia esta antes de qualquer outra.

## Agora
- **Versão oficial:** o branch `master` (a versão final de 13/12 foi juntada em 17/12). 84 testes passando.
- **Fase pronta:** 1 · Base local (app roda no seu PC e na página de teste do navegador), mais as Ferramentas extras.
- **Próximo passo:** Ordem 0 · Ajustes (falta só 1 item: avisar "Você quis dizer 10%?" quando digitar 0,10 num campo de %). Depois, Fase 2 · Calculadora.
- **Regra:** uma fase por vez. O Claude mostra o plano, espera seu "ok", faz, e espera o "ok" de novo.

## Caminho até o mínimo usável
| Ordem | Fase | Situação | Horas suas |
|---|---|---|---|
| 0 | Ajustes | quase pronta | 0 |
| 1 | 2 · Calculadora | próxima | 0,5 |
| 2 | 3 · Ligação com o Google | depende de você (ver abaixo) | 2–3 |
| 3 | 4a · CRM básico | | 1 |
| 4 | 8a · Ponte mínima com o Claude | | 0,5 |
| 5 | 4b · Automações | | 1 |
| 6 | 6 · Proposta | | 1 |

Depois: 7 Financeiro e Painel · 5 Ficha de medição · 8b resto da ponte · 9 Corte (só com garagem equipada) · 10 Fábrica (opcional). Detalhes e prompts: `docs/claude/prompts-fases.md`.

## O que depende de você (com o valor que eu recomendo)
Pesquisa e fontes: `docs/negocio/recomendacoes.md` (17/12).

| Bloqueia | O que | Recomendado |
|---|---|---|
| Calculadora | Conferir chapas na loja | Na próxima compra, ver se 3/4" bétula dá ~$85 e melamina ~$52 (com imposto) e marcar "Confirmei" na tela |
| Google | Gmail do negócio | Criar um Gmail só do negócio (ex.: wongcabinets.orlando@gmail.com, se livre) |
| CRM | Base e horários | Seu ZIP de casa · sábado 8h–14h + terça e quinta 19h–20h |
| Mais tarde | Link de avaliação do Google | Quando criar o perfil do negócio |

## Decisões já tomadas
- Arquitetura: planilha Google "Wong CRM" + app Apps Script "somente eu" + clasp + testes Node + copiar/colar JSON com o Claude. Tudo gratuito.
- Preço arredondado a $5 por item; taxa por tipo de produto (S e P $65, G e C $75), ainda como estimativa.
- "1,450" = 1450 (separador com 3 dígitos depois é milhar).
- Visual novo (cores da marca, modo escuro automático) e Ferramentas extras (faixa rápida, 3 opções, pós-venda, rota do dia, cópia de segurança).
- Ordem das fases da revisão de 13/12 (CRM dividido em 4a e 4b, ponte com o Claude antecipada).
- Publicar no Google pelo Controle Remoto no PC do Lp (ele só faz o login do Google; 17/12).
- 18/12: valores recomendados aplicados no sistema (continuam "estimativa" até você marcar Confirmei): números base mantidos; chapas com imposto 3/4" $85, melamina $52, 1/4" $45; material G1 $250, G2 $180, G3 $380, C1 $270 (preços: G1 $870, G2 $625, G3 $1.275, C1 $1.200); receita por hora sem o deslocamento; faixa 20% e opções −20%/+30% mantidas; revisão de 1 ano "sem custo".
- **Tudo privado por padrão:** repositório, páginas de teste e documentos.

## Onde fica cada coisa
- `docs/negocio/` planos e números do negócio (`plano-negocio.md` vale sobre `plano-consolidado.md`)
- `docs/sistema/` como o app funciona (`formato-json.md`, `funcoes-novas.md`)
- `docs/claude/` prompts e guia (`prompt-sistema.md`, `prompts-fases.md`, `usar-claude.md`)
- `app/` o app · `tests/` testes · `dev/` modo local · `_compartilhado/seed/` números iniciais
- Como abrir o app no PC: `README.md`
