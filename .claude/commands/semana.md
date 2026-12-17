---
description: Lê o JSON do Painel colado e sugere as 3 ações mais importantes da semana
argument-hint: [JSON do Painel]
---
Analise este bloco do Painel (formato `painel` em `docs/sistema/formato-json.md`):

$ARGUMENTS

1. Confira se tem `"versao": 1` e `"tipo": "painel"`. Se não, peça o bloco certo.
2. Compare com as metas da seção 8 do `docs/negocio/plano-negocio.md`: 1ª resposta < 1 h (nunca > 4 h), fechamento 30–40%, receita por hora ≥ $55 (Estágio 0) ou ≥ $65 (Estágio 2), orçado × real ≤ 10%, avaliações ≥ 4,8.
3. Mostre uma tabela curta: indicador, valor, meta, ok/atenção.
4. Sugira **3 ações** para a semana, em ordem de impacto, cada uma cabendo em até 1 h (o Lp tem 8 h/semana). Ex.: "responder leads antes das 9h", "pedir avaliação aos 2 clientes de dezembro", "subir hora do closet se orçado × real passar de 10% de novo".
5. Se um indicador tem pouco dado (menos de 5 leads ou 3 serviços), diga que ainda é cedo para concluir.
Nunca mude preço sozinho: só sugira e diga qual regra mudar na tela Configurações.
