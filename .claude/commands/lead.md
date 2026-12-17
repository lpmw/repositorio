---
description: Qualifica a mensagem de um cliente colada e devolve 1ª resposta EN/PT + JSON do lead
argument-hint: [mensagem do cliente]
---
Use a skill `qualificar-lead` com esta mensagem de cliente:

$ARGUMENTS

Se a mensagem veio vazia, peça para eu colar a mensagem do cliente e a origem (Nextdoor, Google, Facebook, indicação, Form, Thumbtack, outro).
Responda em português, curto: resumo, temperatura, faixa de preço, alertas, a resposta no idioma do cliente e o bloco JSON para "Importar do Claude".
