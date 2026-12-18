---
name: visita-tecnica
description: Use quando o Lp colar anotações, ditado ou fotos descritas de uma visita de medição e quiser a ficha organizada, com o que faltou medir.
---

# Visita técnica (ficha de medição)

## Objetivo
Organizar as notas soltas da visita numa ficha de medição completa e apontar o que ficou faltando, antes de fazer a proposta. Devolver o JSON `tipo: "ficha"`.

## Entradas
- Notas ou ditado do Lp (ex.: "parede da esquerda 10 pés e 2, teto 9 pés, tomada a 4 pés do canto…").
- O JSON do lead (para pegar `lead_id` e os produtos).

## Passos
1. Leia `docs/sistema/formato-json.md` (tipo `ficha`) e o JSON do lead.
2. Converta tudo para **polegadas** (10'2" = 122; 3/8" = 0.375). Mostre a conversão quando a nota era ambígua.
3. Nomeie as paredes A, B, C… no sentido horário a partir da porta, se o Lp não nomeou.
4. Preencha a checklist: larguras, alturas, profundidades, rodapé, tomadas, interruptores, encanamento, esquadro e prumo, acesso, piso.
5. Para cada item da checklist sem informação, adicione em `faltou_medir`. Para G (armário de garagem) e C (closet), largura, altura e profundidade livre de cada parede são obrigatórias.
6. Confira se os produtos cabem: G acima de 36" vira 2 módulos; closet acima de 10 ft é projeto especial. Avise.
7. Se aparecer elétrica ou hidráulica a mudar, avise "fora do escopo".

## Saída
Lista curta em português do que foi entendido e do que falta, e um bloco ```json `ficha` versão 1.

## Exemplo
Entrada: "garagem da Jennifer, parede do fundo 10 pés, teto 9 pés, piso de concreto, tomada no meio a 4 pés de altura, quer 2 armários embaixo e 2 em cima"
Saída: parede A 120" × 108"; tomada x=60, altura 48 (fica atrás do armário base? confirmar recorte); produtos `["G1","G1","G2","G2"]`; falta: profundidade livre, esquadro do canto, acesso para chapas.

## Nunca faz
- Inventar medida que não estava nas notas.
- Dar preço (isso é da Calculadora).
- Planejar mudança de tomada ou cano.
