# Prompts prontos para cada fase

Como usar: abra o Claude Code na pasta do projeto e digite `/proxima-fase` (ou cole o bloco da fase).
Uma fase por vez. O Claude mostra o plano, espera seu "ok", faz, e espera o "ok" de novo.

A ordem abaixo segue a revisão de 13/12/2026 (`/mnt/project-files/revisao/revisao-e-plano.md`, seção 4): primeiro o que você usa toda semana (responder lead rápido e dar preço certo).

Regras que valem para todas: as de `CLAUDE.md`. No fim de cada fase: `node tests/rodar.js`, `node dev/gerar-pagina-navegador.js` (página de teste), roteiro do que tocar no celular, pendências e commit num branch. Marque a fase como ✅ no `CLAUDE.md`.

| Ordem | Fase | Horas suas | Horas do Claude |
|---|---|---|---|
| 0 | Ajustes | 0 | 1 |
| 1 | 2 · Calculadora | 0,5 | 4–6 |
| 2 | 3 · Google | 2–3 | 4–6 |
| 3 | 4a · CRM básico | 1 | 8–10 |
| 4 | 8a · Ponte mínima com o Claude | 0,5 | 3–4 |
| 5 | 4b · Automações | 1 | 4–6 |
| 6 | 6 · Proposta | 1 | 6–8 |
| 7 | 7 · Financeiro e Painel | 1 | 8–10 |
| 8 | 5 · Ficha de medição | 0,5 | 4–6 |
| 9 | 8b · Resto da ponte | 0,5 | 4–6 |
| 10 | 9 · Corte (só com garagem equipada) | 0,5 | 8–10 |
| 11 | 10 · Fábrica (opcional) | — | 3–4 |

Mínimo usável = ordens 0 a 6 (~6–7 h suas, ~30–40 h do Claude).

---

## Ordem 0 · Ajustes
Já feito: item 1 (lerNumero com milhar, testado, 13/12) e item 3 (docs alinhados, 17/12). Falta só o 2.
```
Fase de Ajustes. Leia CLAUDE.md e a seção 3 da revisão.
1. lerNumero (app/lib/validacao.js): um só separador seguido de exatamente 3 dígitos é milhar ("1.180", "1,180", "$1,210" = 1180, 1210); 1 ou 2 dígitos depois é decimal ("1,45" = 1.45). Testes para os 6 casos.
2. Campo de %: valor entre 0 e 1 mostra "Você quis dizer 10%?" antes de salvar.
3. Alinhar os docs: 10 fases em todo lugar; o prompt cita dev/carregar-app.js + dev/armazem-local.js (não gas-falso.js).
Pronto quando: testes novos passam e a página de teste aceita 1.180 como $1.180,00.
```

## Ordem 1 · Fase 2 · Calculadora
```
Fase 2 (Calculadora). Leia a seção 3 e 4 do docs/negocio/plano-negocio.md e o seed.
- app/lib/preco.js, funções puras: precoItem(codigo, qtd, medidas, regras, precos), deslocamento(milhas, regras), totalVisita(itens, milhas, regras, precos) aplicando minimo_visita por visita (não por item), arredondar para cima a múltiplo de $5 por item, preço fixo de S1 e S5, regras de medida de G (acima de 36" = 2 módulos) e C (acima de 6 ft soma C+ por ft; acima de 10 ft = projeto especial), alerta_valor_contrato.
- Testes reproduzindo a tabela 4.1 e 4.2 inteira (P1 $185, P2 $590, G3 $1.275, C1 $1.200 etc.; valores de 18/12) e casos: 0 milhas, 22 milhas, 31 milhas (fora do raio), quantidade 0.
- Tela Calculadora em Mais: escolher código, medidas, milhas; mostra materiais, horas, custo, preço, margem, receita/h, mínimo e deslocamento com a conta aberta; marca "estimativa".
- Botão "Copiar preço para WhatsApp" com texto EN/PT (modelo 1ª resposta da seção 6).
Pronto quando: os testes batem com a tabela do plano e a página de teste mostra os mesmos números.
```

## Ordem 2 · Fase 3 · Ligação com o Google
```
Fase 3 (Google). Leia a revisão, itens 3.3, 3.4 e 3.5.
- Passo a passo para eu criar o Gmail do negócio (eu faço todos os logins).
- Publicar com clasp pelo Controle Remoto no meu PC (eu só faço o login do Google na minha tela). Plano B: pacote para colar em script.google.com.
- Planilha "Wong CRM" criada a partir de _compartilhado/seed, abas Regras, Preços, Leads, Log, com validações.
- armazem() do Google com LockService e gravação só da linha.
- Deployments fixos "teste" e "produção", acesso "somente eu". README com "voltar versão".
- README: usar um perfil do Chrome só com a conta do negócio (app "somente eu" falha com várias contas logadas).
Pronto quando: abro o app de teste no celular, edito um preço e ele aparece na planilha; a prévia local continua funcionando.
```

## Ordem 3 · Fase 4a · CRM básico
```
Fase 4a (CRM básico). Telas Novo (< 30 s, aviso de repetido), Lead (dados, histórico, próxima ação, valores), Funil (colunas da seção 6; "Mover para…" no celular, arrastar só no PC; filtros origem/idioma/produto; busca nome/telefone) e Hoje (follow-ups do dia, sem resposta > 4 h em vermelho, botões WhatsApp/ligar/mapa).
- app/lib/funil.js (etapas, transições, motivo de perda obrigatório) e app/lib/duplicados.js (telefone normalizado +1 ou e-mail), com testes.
- Mensagens wa.me com os modelos EN/PT da seção 6 (em _compartilhado/modelos).
Pronto quando: 10 leads fictícios passam pelo funil inteiro e 1 repetido é juntado no histórico.
```

## Ordem 4 · Fase 8a · Ponte mínima com o Claude
```
Fase 8a. O formato está em docs/sistema/formato-json.md e a skill em .claude/skills/qualificar-lead.
- Botão "Copiar para o Claude" no Lead (JSON tipo lead).
- Tela "Importar do Claude": colar JSON, conferir versao, tipo e campos (recusa campo desconhecido dizendo qual), mostrar a prévia do que muda, salvar só quando eu confirmo; passar pela regra de repetidos.
- app/lib/ponte.js com validarBloco(json) e testes com os exemplos de docs/sistema/formato-json.md.
Pronto quando: 5 mensagens de exemplo (EN e PT) viram leads sem erro e 1 JSON com campo desconhecido é recusado.
```

## Ordem 5 · Fase 4b · Automações
```
Fase 4b. Google Form bilíngue ligado à aba Leads (onFormSubmit: id, validação, repetidos, temperatura, follow-up "1ª resposta"); gatilho diário às 7h America/New_York (follow-ups 3/7/10 dias da proposta, 2/30/365 dias da entrega, arquivar parado há 10 dias, e-mail de resumo só para mim); visita marcada vira evento no Calendar com endereço e checklist; backup semanal da planilha (últimas 8 cópias). Respeitar cotas de conta Gmail comum; erros na aba Log.
Pronto quando: 5 leads pelo Form entram certo e o e-mail das 7h chega certo por 3 dias.
```

## Ordem 6 · Fase 6 · Proposta
```
Fase 6. Proposta bilíngue a partir de um modelo Google Docs: itens e valores da Calculadora, escopo (pode vir do JSON proposta), exclusões fixas da seção 7, pagamento 50/50 (100% no fim até $300), validade 15 dias, garantia, avisos fixos ("contrato-modelo pendente de revisão por advogado" e aviso de licença), alerta se ≥ $2.500. PDF na pasta do projeto no Drive, link para eu enviar, termo de aceite de instalação. O lead muda para "proposta enviada" e ganha os follow-ups.
Pronto quando: um lead de exemplo gera proposta com os mesmos valores da Calculadora e os avisos.
```

## Ordem 7 · Fase 7 · Financeiro e Painel
```
Fase 7. Despesa com foto do recibo; cronômetro por projeto (iniciar/pausar/encerrar, deslocamento separado, continua certo se eu fechar o app); orçado × real; separação 25/10/15/50 sobre lucro bruto (recebido − material − deslocamento). Painel com os 6 indicadores da seção 8 (receita por hora sem o deslocamento no numerador: aprovado em 18/12), funil com conversão, receita por mês, filtro de período, gráficos em SVG próprio, botão "Copiar para o Claude" (JSON painel, para /semana). app/lib/indicadores.js com testes.
Pronto quando: 2 projetos fictícios fecham com orçado × real e indicadores corretos.
```

## Ordem 8 · Fase 5 · Ficha de medição
```
Fase 5. Formulário de visita no celular (checklist da seção 5), fotos salvas no Drive na pasta do projeto, lista do que faltou medir; aceita o JSON ficha da skill visita-tecnica. Medidas em polegadas, aceitando 10'2" e 96 1/2.
Pronto quando: uma visita fictícia feita no celular gera ficha completa com as lacunas apontadas.
```

## Ordem 9 · Fase 8b · Resto da ponte
```
Fase 8b. As skills visita-tecnica, proposta, pos-venda, marketing e regras-do-negocio e os comandos /post e /semana já existem em .claude/. Ligar ao app: importar ficha, proposta e post (este só guarda o rascunho para eu publicar); botão "Copiar resumo do Painel". Revisar as skills com exemplos reais que eu colar.
Pronto quando: um exemplo de cada tipo passa pelo "Importar do Claude".
```

## Ordem 10 · Fase 9 · Corte (só quando eu avisar que tenho garagem)
```
Fase 9. app/lib/corte.js com heurística guillotine, chapas 48"×96", kerf 1/8", refilo 1/2", respeito ao veio; importar CSV de peças (OpenCutList ou Mozaik); plano por chapa em SVG, metragem de fita por cor, pedido de compra, etiquetas para imprimir. Testes: peça maior que a chapa, rotação proibida, quantidade zero.
Pronto quando: o G3 do plano (lista de peças na seção 4.2) gera plano desenhado, fita, pedido e etiquetas, com a perda informada.
```

## Ordem 11 · Fase 10 · Fábrica (opcional)
```
Fase 10. O comando /nova-automacao já existe. Testar criando uma skill nova de exemplo pedida por mim e ajustar o comando onde ele errar.
```
