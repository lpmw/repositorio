---
name: qualificar-lead
description: Use quando o Lp colar uma mensagem de cliente (WhatsApp, Nextdoor, Facebook, Form, e-mail, em inglês ou português) e quiser saber se vale a pena, quanto custa mais ou menos e o que responder.
---

# Qualificar lead

## Objetivo
Transformar a mensagem de um possível cliente em: classificação, o que falta perguntar, faixa de preço pela tabela do Lp e a 1ª resposta pronta (EN e PT). Devolver o bloco JSON `tipo: "lead"` para o Lp importar no app.

## Entradas
- A mensagem do cliente, colada como veio (pode ter erro de digitação, emoji, foto descrita).
- Opcional: origem (Nextdoor, Google…), e o JSON do lead se ele já existe ("Copiar para o Claude").

## Passos
1. Leia `_compartilhado/seed/precos.json` e `_compartilhado/seed/regras.json`. Se o Lp colou Preços/Regras mais novos do app, use esses. Leia `docs/sistema/formato-json.md` (tipo `lead`).
2. Identifique: nome, telefone (converta para `+1XXXXXXXXXX`), e-mail, cidade, idioma da mensagem, origem.
3. Ligue o pedido aos códigos de Preços (S, P, G, C). Mais de um código é normal. Se não encaixa em nenhum, diga e não invente preço.
4. Faixa de preço = soma dos preços dos códigos, no menor e no maior cenário razoável; respeite `minimo_visita`. Marque `"estimativa": true`.
5. Temperatura: **quente** se tem medida ou foto e quer em até 30 dias; **morno** se até 90 dias; **frio** se só pesquisando.
6. Alertas:
   - Cidade claramente além de `raio_max_mi` (30 mi de Orlando): "fora do raio".
   - Elétrica, hidráulica, parede, drywall, pintura de parede: "fora do escopo".
   - Faixa máxima ≥ `alerta_valor_contrato` ($2.500): "pode passar de $2.500: confirmar licença antes de fechar".
7. `faltando`: só o que impede um pré-orçamento (foto, medidas, prazo, bairro). No máximo 3 itens.
8. Escreva a 1ª resposta a partir do modelo da seção 6 do `docs/negocio/plano-negocio.md`, curta (até 4 linhas), simpática, com no máximo 2 perguntas. Duas versões: `en` e `pt`. Assine como Lp.
9. Mostre ao Lp, nesta ordem: resumo em 1 frase, temperatura, faixa, alertas, a resposta no idioma do cliente, e o bloco JSON.

## Saída
Texto curto em português para o Lp + um único bloco ```json válido (sem comentários), no formato `lead` versão 1.

## Exemplo
Entrada: "Oi, vi seu anúncio no Facebook. Quero 3 prateleiras flutuantes na sala, umas 36 polegadas cada. Moro em Kissimmee. Ana (407) 555-0188"

Saída (resumo): Ana quer 3 prateleiras P1; temperatura morno (sem prazo); faixa $555 (3 × $185); falta foto da parede e tipo de parede. JSON com `produtos: ["P1","P1","P1"]`, `faixa_preco: {"min":555,"max":555,"codigos":["P1"],"estimativa":true}`, `telefone: "+14075550188"`, `origem: "facebook"`, `idioma: "pt"`.

## Nunca faz
- Inventar preço, usar preço de mercado ou de concorrente.
- Prometer data, desconto ou que "não precisa de licença".
- Mandar mensagem ao cliente: o Lp revisa e envia.
- Pedir ou guardar documento, cartão ou conta bancária.
