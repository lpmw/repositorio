# Onde estamos · Wong Cabinets & Closets

Atualizado em 17/12/2026. Uma página só: leia esta antes de qualquer outra.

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

## O que depende de você
| Bloqueia | O que |
|---|---|
| Calculadora | Aprovar os números base: $65/h (S e P), $75/h (G e C), visita mínima $125, 15 milhas grátis e $1,45/milha extra, raio 30 mi, consumíveis 10%, margem de material 25% |
| Calculadora | Conferir na loja o preço das chapas (3/4", melamina, 1/4") e marcar "Confirmei" na tela |
| Painel (indicador 4) | Tirar ou não o dinheiro do deslocamento da "receita por hora" |
| Google | Criar o Gmail do negócio (o passo a passo vem na fase) |
| Google | Como publicar: Controle Remoto no seu PC (recomendado) ou colar um pacote no site do Apps Script |
| CRM | Bairro de base (para o raio de 30 mi) e dias/horários das suas 8 h por semana |
| Ferramentas | Confirmar folga da faixa rápida (20%) e as opções Básica −20% / Premium +30%; revisar os 2 textos novos de pós-venda |
| Mais tarde | Link de avaliação do Google, quando criar o perfil do negócio |

## Decisões já tomadas
- Arquitetura: planilha Google "Wong CRM" + app Apps Script "somente eu" + clasp + testes Node + copiar/colar JSON com o Claude. Tudo gratuito.
- Preço arredondado a $5 por item; taxa por tipo de produto (S e P $65, G e C $75), ainda como estimativa.
- "1,450" = 1450 (separador com 3 dígitos depois é milhar).
- Visual novo (cores da marca, modo escuro automático) e Ferramentas extras (faixa rápida, 3 opções, pós-venda, rota do dia, cópia de segurança).
- Ordem das fases da revisão de 13/12 (CRM dividido em 4a e 4b, ponte com o Claude antecipada).
- **Tudo privado por padrão:** repositório, páginas de teste e documentos.

## Onde fica cada coisa
- `docs/negocio/` planos e números do negócio (`plano-negocio.md` vale sobre `plano-consolidado.md`)
- `docs/sistema/` como o app funciona (`formato-json.md`, `funcoes-novas.md`)
- `docs/claude/` prompts e guia (`prompt-sistema.md`, `prompts-fases.md`, `usar-claude.md`)
- `app/` o app · `tests/` testes · `dev/` modo local · `_compartilhado/seed/` números iniciais
- Como abrir o app no PC: `README.md`
