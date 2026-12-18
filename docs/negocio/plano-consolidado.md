# Plano consolidado · Wong Cabinets & Closets

Versão 1.1 · 10/12/2026 · documento de **contexto**. Números e regras oficiais ficam em `docs/negocio/plano-negocio.md`; se os dois discordarem, vale o plano-negocio.

---

## 1. Quem é o negócio

- **Dono:** Lp, sozinho, em Orlando (FL). Sabe mecânica e TI básica; não é programador. Fala português; atende em inglês e português.
- **Tempo:** 8 h por semana no começo, sem oficina. Vai começar a produzir na garagem e crescer.
- **Estudo em paralelo:** plano de estudo em marcenaria de 24 semanas (bloco A: prateleiras, wire shelving, armários de garagem de kit; bloco B: closets reach-in; bloco C depois: oficina e corte de chapas). Os estágios do negócio seguem a mesma ordem: só vende o que já praticou.
- **Perfil ainda a confirmar:** nível de experiência, ferramentas que tem, orçamento inicial, veículo, garagem (ver perguntas na seção 13 do plano-negocio).

## 2. Visão

Em 2 anos, ser a marcenaria bilíngue de referência em Orlando para **organizar garagem e closet**, com preço justo, prazo cumprido e resposta rápida, e com um sistema simples (planilha + app no celular) que aguenta de 5 a 500+ leads por mês.

## 3. Mercado em Orlando (resumo)

| Tipo de concorrente | Exemplos | Preço | Onde a Wong entra |
|---|---|---|---|
| Faz-tudo por app | TaskRabbit, Thumbtack, autônomos | $20–$50/h; a partir de ~$40/h | Mais caro, mas com especialidade, garantia e atendimento em português |
| Grandes empresas de closet | Closet Factory, California Closets, Inspired Closets | só por orçamento; o mercado fala em $140–$240/ft para sistemas de parede | Mais barato e mais rápido para reach-in e garagem; contato direto com quem faz |
| Lojas (kit pronto) | Home Depot, Lowe's, IKEA | só o produto | A Wong instala o kit (Estágio 0) e depois oferece o sob medida |

Fontes e datas: ver seção 15 do plano-negocio. Público forte: famílias de casas com garagem, brasileiros e latinos em Orlando e Kissimmee, quem acabou de se mudar, investidores de casas de aluguel por temporada [E].

## 4. Posicionamento e mensagem

- **Promessa:** "Garage and closet storage, built to fit. We answer fast, in English or Portuguese."
- **Prova:** fotos de antes e depois, avaliações reais no Google (nunca inventar depoimento), preço com faixa clara já no 1º contato.
- **Não fazemos:** elétrica, hidráulica, obra em paredes.

## 5. Canais de lead (em ordem de custo)

1. **Indicação** e pós-venda (follow-up de 30 dias e 12 meses).
2. **Google Business Profile** (grátis): fotos toda semana, pedir avaliação 2 dias depois de cada serviço.
3. **Nextdoor e grupos de Facebook** de bairros e de brasileiros em Orlando (grátis, postar com cuidado e sem spam).
4. **Google Form bilíngue** com link na bio, cartão e posts; alimenta o CRM.
5. **Thumbtack / Angi** só no Estágio 2 em diante, se o custo por lead fechar a conta (testar com orçamento pequeno e medir pelo indicador 1).
6. Anúncios pagos: só no Estágio 3, com o Painel mostrando receita por origem.

## 6. Como o sistema ajuda (ligação com as fases do app)

| Necessidade do negócio | Onde fica no sistema | Fase |
|---|---|---|
| Preços e regras editáveis | Abas Preços e Regras, tela Configurações | 1 |
| Orçar rápido e igual sempre | Calculadora (`lib/preco.js`) com a tabela do plano | 2 |
| Não perder lead nem follow-up | Form, telas Hoje, Funil, Novo, Lead; e-mail das 7h | 4 |
| Medir certo na visita | Ficha de medição com fotos | 5 |
| Proposta bilíngue com avisos | Proposta e termo em PDF | 6 |
| Saber se está dando lucro | Financeiro, cronômetro, Painel com os 6 indicadores | 7 |
| Responder mensagens e criar posts com ajuda | Ponte com o Claude (copiar/colar JSON) | 8 |
| Cortar chapas com menos perda | Corte visual | 9 |

Mínimo usável: Fases 1, 2, 3, 4 e 6. O resto quando o volume pedir.

## 7. Plano dos primeiros 12 meses [E]

| Período | Foco do negócio | Meta | Foco do sistema |
|---|---|---|---|
| Mês 1 | Abrir o básico: Gmail do negócio, Google Business Profile, Form, cartão de visita, confirmar licença, BTR e seguro [A] | 1º serviço pago | Fases 1–2 |
| Meses 2–3 | Estágio 0: montagem, TV, kits de closet e garagem | 6+ serviços/mês, 10 avaliações | Fases 3–4 |
| Meses 3–6 | Estágio 1: prateleiras e estantes de garagem feitas em casa | 1º produto próprio vendido; receita/h ≥ $55 | Fase 6 |
| Meses 6–9 | Estágio 2: 1º armário de garagem e 1º closet reach-in | orçado × real com desvio ≤ 10% | Fases 5 e 7 |
| Meses 9–12 | Ajustar preço pelos números; decidir se sobe para 15–20 h/sem | 2–3 projetos sob medida/mês | Fase 8 |

## 8. Dinheiro para começar [E]

| Item | Faixa |
|---|---|
| Ferramentas Estágio 0 | $500–$800 |
| Seguro de responsabilidade civil | ~$98/mês (média Flórida) |
| Business Tax Receipt (condado + cidade) e zoneamento | a confirmar [A] |
| Cartões de visita, adesivo do carro | $50–$150 |
| Sistema (planilha, app, Form) | $0 |

As ferramentas dos Estágios 1 e 2 saem da caixa de reinvestimento (15% do lucro bruto), não do bolso.

## 9. Riscos e como reduzir

| Risco | Como reduzir |
|---|---|
| Projeto de garagem completo passar de $2.500 | Alerta automático na proposta; confirmar licença antes; nunca dividir o projeto |
| Fazer serviço que precisa de licença | Seção 12 do plano-negocio; confirmar com advogado/DBPR antes; recusar elétrica e hidráulica |
| Errar orçamento de projeto sob medida | Começar pelos padrões da tabela; cronômetro e orçado × real em todo projeto; ajustar horas da tabela todo mês |
| Mais leads do que horas | Subir preço, filtrar por raio e tamanho, lista de espera; só depois aumentar horas |
| Acidente na garagem | EPI, curso básico de segurança, não trabalhar cansado à noite com serra |
| Reclamação de vizinho/HOA | Checar regras antes do Estágio 1; horário de barulho |
| Imposto errado | Separar 25% desde o 1º pagamento; contador antes do Estágio 1 |
| Calote | Sinal de 50% antes de comprar material; 50% antes de sair da instalação |

## 10. Decisões tomadas

- Arquitetura do sistema: planilha Google "Wong CRM", app Apps Script "somente eu", clasp, lógica em JS puro testada com Node, ponte com Claude por copiar/colar. Tudo gratuito.
- Pagamento 50/50, validade de 15 dias, os 6 indicadores e os follow-ups seguem o plano-negocio.
- Crescimento em estágios, sem pular, financiado pela caixa de reinvestimento.

## 11. Pendências

- Lp responder as perguntas da seção 13 do plano-negocio.
- Confirmar com contador: percentuais de imposto e regra de sales tax para material e para armário fabricado em casa.
- Confirmar com advogado/DBPR/condado: o que pode fazer sem licença, BTR, uso da garagem, contrato-modelo.
- Conferir na loja os preços de chapa (compensado 3/4", melamina 3/4", 1/4") e atualizar a aba Preços.
