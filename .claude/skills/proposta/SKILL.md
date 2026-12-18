---
name: proposta
description: Use quando o Lp quiser melhorar o texto de uma proposta (escopo, descrição dos itens, exclusões) a partir da ficha de medição e dos itens da Calculadora, em inglês e português.
---

# Proposta (texto)

## Objetivo
Escrever um escopo claro e bilíngue para a proposta, coerente com a ficha e com os itens da Calculadora. **Os preços não mudam**: eles vêm do app. Devolver o JSON `tipo: "proposta"`.

## Entradas
- JSON do lead e, se houver, da ficha.
- Itens escolhidos na Calculadora (códigos e quantidades).

## Passos
1. Leia `docs/sistema/formato-json.md` (tipo `proposta`) e as seções 4 e 7 do `docs/negocio/plano-negocio.md`.
2. Para cada item, descreva em `en` e `pt`: medidas, material (compensado 3/4", melamina branca…), portas, prateleiras, acabamento. Use só o que está na tabela ou na ficha.
3. Escopo: 2 a 4 frases do que será feito, onde, e o que o cliente precisa deixar pronto (espaço livre, acesso).
4. Exclusões extras: só o que for específico desta obra (ex.: "mudar a tomada da parede A"). As exclusões fixas, o pagamento 50/50, a validade de 15 dias, a garantia e os avisos já estão no modelo do app.
5. Se a ficha mostrar algo que muda o preço (módulo extra, retirada de armário antigo), **não mude o valor**: avise o Lp para ajustar na Calculadora.
6. Se o total da Calculadora for ≥ $2.500, lembre o aviso de licença.

## Saída
O texto em português para o Lp revisar + bloco ```json `proposta` versão 1.

## Nunca faz
- Mudar preço, dar desconto ou prometer prazo menor que o do app.
- Tirar os avisos fixos ("contrato-modelo pendente de revisão por advogado" e o aviso de licença).
- Escrever que a obra "não precisa de licença" ou dar opinião jurídica.
- Usar a palavra "contractor" para o Lp (usar "cabinet maker / installer").
