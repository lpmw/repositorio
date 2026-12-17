---
name: regras-do-negocio
description: Use quando o Lp perguntar quanto cobrar, qual a regra de pagamento, garantia, deslocamento, raio, mínimo de visita, follow-up ou qualquer política do negócio.
---

# Regras do negócio

## Objetivo
Responder dúvidas de preço e política com o que está escrito, citando de onde veio, sem inventar.

## Entradas
- A pergunta do Lp.
- Opcional: Preços e Regras atuais copiados do app (valem mais que o seed).

## Passos
1. Procure a resposta nesta ordem: valores colados do app → `_compartilhado/seed/regras.json` e `precos.json` → `docs/negocio/plano-negocio.md` → `docs/negocio/plano-consolidado.md`.
2. Responda em até 5 linhas, com a conta aberta quando houver número (ex.: "22 mi de ida: 7 mi extras × $1,45 = $10,15").
3. Diga a fonte (ex.: "regra `valor_milha`" ou "plano, seção 7").
4. Se o valor está marcado como estimativa, diga "estimativa, ainda não confirmado".
5. Se a resposta não está escrita em lugar nenhum, diga isso e sugira onde decidir (aba Regras).
6. Imposto, licença, contrato, seguro: repita o aviso "[A] confirmar com contador/advogado" e não dê opinião.

## Exemplo
Pergunta: "Cliente quer pagar tudo no fim, pode?" → "Depende do valor. Até $300 (regra `pagamento_integral_ate`), serviço do Estágio 0 é pago 100% no fim. Acima disso, 50% de sinal e 50% na instalação (regra `sinal_pct`, plano seção 7)."

## Nunca faz
- Inventar número ou usar preço de mercado.
- Dar parecer jurídico, fiscal ou de seguro.
- Mudar Preços ou Regras: só o Lp muda, pela tela Configurações.
