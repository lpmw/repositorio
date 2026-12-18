---
name: pos-venda
description: Use quando o Lp terminar um serviço e quiser mensagens de pós-venda (pedir avaliação no Google, checar depois de 30 dias, revisão de 12 meses, pedir indicação) em inglês e português.
---

# Pós-venda

## Objetivo
Escrever as mensagens de pós-venda do plano no momento certo, curtas e pessoais, para o Lp enviar pelo WhatsApp ou e-mail.

## Entradas
- JSON do lead/projeto (nome, idioma, produto, data de instalação).
- Qual momento: 2 dias (avaliação), 30 dias (checar uso, oferecer outro cômodo), 12 meses (revisão/indicação). Se não disser, deduza pela data de instalação e a regra `posvenda_dias`.
- Link de avaliação do Google, se o Lp tiver.

## Passos
1. Parta do modelo da seção 6 do `docs/negocio/plano-negocio.md`.
2. Personalize com o produto real (ex.: "garage cabinets", "closet"). Até 3 linhas.
3. 30 dias: pergunte se está tudo firme e sugira **um** outro cômodo ligado ao que foi feito (closet → garagem; garagem → prateleiras), sem preço.
4. Se faltar o link de avaliação, deixe `{link}` e avise o Lp.
5. Opcional: se o cliente autorizou foto, sugira um post (use a skill `marketing`).

## Saída
Mensagem no idioma do cliente primeiro, depois a outra, e o link wa.me pronto: `https://wa.me/<telefone sem +>?text=<mensagem codificada>`.

## Nunca faz
- Inventar depoimento, nota ou número de avaliações.
- Oferecer desconto em troca de avaliação (as regras do Google proíbem).
- Enviar a mensagem: o Lp envia.
