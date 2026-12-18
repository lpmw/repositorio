# Funções novas (13/12/2026)

Pedidas pelo Lp com "ok" antecipado. Ficam em **Mais → Ferramentas**. Tudo grátis, sem pacote novo, mesma arquitetura (lib pura + server + ui).

| Função | Fase do plano | Arquivos | O que faz |
|---|---|---|---|
| Faixa de preço rápida | 2 (Calculadora) | `lib/faixa.js`, `lib/mensagens.js` | Itens da tabela → "entre $X e $Y" (fórmula da seção 3, mínimo de visita, sem deslocamento) + 1ª resposta EN/PT num link wa.me |
| Proposta com 3 opções | 6 (Proposta) | `lib/opcoes.js` | Preço do meio = Recomendada; Básica e Premium pelas regras `opcao_basica_pct` / `opcao_premium_pct`; aviso de licença ≥ `alerta_valor_contrato` |
| Pós-venda | 4 (CRM) | `lib/posvenda.js` | Datas da regra `posvenda_dias` (2, 30, 365): pedir avaliação, checar o uso, revisão de 1 ano com indicação, cada uma com mensagem wa.me |
| Rota do dia | 4 (CRM) | `lib/rota.js` | Endereços (um por linha) → link do Google Maps com até 10 paradas, na ordem digitada |
| Cópia de segurança | 3 (Google) | `lib/copias.js`, `server/ferramentas.js` | "Fazer cópia agora" e cópia semanal (domingo 3 h, gatilho do Apps Script); guarda as `copias_manter` mais novas |

Servidor: `app/server/ferramentas.js`. Tela: `app/ui/tela-ferramentas.html`. Testes: `tests/ferramentas.test.js`.

## Dados novos
- Regras (todas em **estimativa**): `faixa_folga_pct` 20%, `opcao_basica_pct` 20%, `opcao_premium_pct` 30%, `nome_assinatura` "Lp", `link_avaliacao` "pendente", `copias_manter` 8.
- Aba **Mensagens** (`_compartilhado/seed/mensagens.json`): modelos EN/PT da seção 6 do plano + 2 textos novos (checar uso, revisão de 1 ano) e os nomes das 3 opções.
- Quem já tinha dados de teste ganha as linhas novas sozinho (`completarComSeed`), sem perder o que editou.

## Pendências para o Lp
- Confirmar os 3 números novos (folga da faixa, −20% e +30% das opções).
- Colar o link de avaliação do Google quando criar o perfil (Configurações → Regras → Funil).
- Revisar os 2 textos novos de pós-venda.
- A cópia no Drive e a cópia semanal só funcionam de verdade depois da Fase 3 (Google). No PC ficam em `dev/copias/`; no teste do navegador, no próprio navegador.
- A rota segue a ordem digitada: o link do Maps não reordena paradas sozinho.
