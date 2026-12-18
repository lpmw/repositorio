# Plano de negócio · Wong Cabinets & Closets

Versão 1.1 · 10/12/2026 · fonte principal do sistema (se discordar do plano-consolidado, vale este)

> **Como ler os números.** Todo valor deste plano é **estimativa** até o Lp confirmar. Cada número traz uma marca:
> - **[F1]…[F12]**: veio de uma fonte de mercado (lista no fim).
> - **[E]**: estimativa própria, sem fonte de preço; confirmar na loja ou no primeiro serviço.
> - **[A]**: a confirmar com profissional (contador, advogado, seguradora, prefeitura).
>
> O sistema guarda estes números nas abas **Preços** e **Regras** e o Lp pode editar. Nada fica fixo no código.

---

## 1. Resumo

- Marcenaria de 1 pessoa (Lp) em Orlando, FL, começando com **8 h por semana**.
- Começa **sem oficina** (Estágio 0: instalação e montagem), passa a **produzir na garagem** (Estágios 1 e 2) e cresce até ter ajudante e oficina (Estágios 3 e 4).
- Produtos: prateleiras, armários de garagem, closets reach-in, e serviços de entrada.
- Clientes em inglês e português. Diferencial: atendimento bilíngue, resposta rápida, preço entre o "faz-tudo" e as grandes empresas de closet.
- Meta de crescimento: aguentar de 5 a 500+ leads por mês sem trocar de sistema; o que limita no começo são as **horas do Lp**, não os leads.

## 2. Estágios de crescimento

| Estágio | Quando | Horas/sem | O que vende | Onde trabalha | Para subir de estágio (gatilho) |
|---|---|---|---|---|---|
| **0 · Sem oficina** | meses 1–3 | 8 | Serviços de entrada (seção 4.1) | Na casa do cliente | 3 meses seguidos com ≥ 6 serviços/mês, ≥ 10 avaliações com nota ≥ 4,8 e ≥ $1.000 na caixa de reinvestimento [E] |
| **1 · Garagem básica** | meses 3–8 | 8–10 | Estágio 0 + prateleiras e estantes de garagem (P1–P3) | Garagem de casa (corte simples) + cliente | Fila de pedidos ≥ 2 semanas e ≥ $2.500 de reinvestimento [E] |
| **2 · Garagem equipada** | meses 6–18 | 10–15 | Armários de garagem (G1–G3) e closets reach-in (C1) | Garagem com serra de bancada ou trilho | Fila ≥ 3 semanas por 2 meses e ≥ 30 leads/mês; decidir se aumenta as horas [E] |
| **3 · Meio período forte** | meses 12–24 | 20–30 | Tudo acima, projetos maiores | Garagem organizada; corte visual (Fase 9 do sistema) | Receita estável ≥ 3 meses que pague um espaço; licenças revistas com advogado [A] |
| **4 · Oficina** | 24+ meses | 40+ | Linha completa, equipe | Espaço comercial | — |

Regras de cada estágio:
- **Não pular estágio.** Cada um paga as ferramentas do próximo (seção 11).
- **Capacidade manda.** Com 8 h/sem são cerca de 32 h/mês: dá para 6 a 10 serviços pequenos **ou** 2 a 3 projetos de closet/armário por mês. Se os leads passarem disso, primeiro **sobe o preço e filtra**, depois aumenta horas.
- Volume de leads esperado por estágio [E]: E0 5–15/mês · E1 10–30 · E2 20–50 · E3 50–150 · E4 150–500+.

## 3. Como o preço é calculado (fórmula da Calculadora)

```
custo_material   = materiais × (1 + consumíveis)
preço_base       = custo_material × (1 + margem_material) + horas × taxa_hora
deslocamento     = max(0, milhas_ida − milhas_grátis) × valor_milha
subtotal_visita  = soma dos preço_base de todos os itens da mesma visita
preço_final      = arredondar_para_cima_5( max(subtotal_visita, mínimo_visita) ) + deslocamento
lucro_bruto      = preço_final − custo_material − deslocamento
receita_por_hora = (preço_final − custo_material) ÷ (horas + horas_deslocamento)
```

Regras da fórmula:
- O **mínimo de visita vale para a visita inteira**, não para cada item (3 prateleiras S4 = $120 → cobra $125).
- O deslocamento é cobrado **uma vez por visita**. Projeto com produção + instalação conta só a visita de instalação (a de medição segue a seção 5).
- Material entra **com o imposto pago na loja** (o custo real da nota).
- Cada item da tabela abaixo já é um preço_base arredondado; a Calculadora refaz a conta quando o Lp muda medida, material ou horas.
- Proposta com total **≥ $2.500** mostra alerta (ver seção 12). Nunca dividir um mesmo projeto em propostas menores.

| Parâmetro (aba Regras) | Valor | Marca |
|---|---|---|
| Consumíveis (lixa, cola, parafusos, broca gasta) | 10% sobre materiais | [E] |
| Margem sobre material | 25% | [E] |
| Taxa hora Estágios 0 e 1 | $65/h | [E] base: faz-tudo em Orlando de $20–$50/h em app [F1], a partir de $40/h no TaskRabbit [F2]; empreiteiro cobra ~$136/h [F3] |
| Taxa hora Estágios 2+ (produção sob medida) | $75/h | [E] mesmas fontes |
| Mínimo de visita | $125 (cobre até ~1,5 h) | [E] guia de faz-tudo em Orlando: serviço típico $97–$983 [F4] |
| Frações de hora | 15 min | [E] |
| Milhas grátis (só ida) | 15 mi | [E] |
| Valor por milha extra (só ida) | $1,45 (= ida e volta a 72,5¢) | [F5] taxa IRS 2026 de 72,5¢/mi |
| Raio máximo de atendimento | 30 mi da casa do Lp | [E] |
| Arredondamento | para cima, múltiplo de $5 | [E] |

"Margem" nas tabelas abaixo = (preço − custo de material) ÷ preço. Ela **inclui o pagamento do Lp**, por isso parece alta. O número que mostra se vale a pena é a **receita por hora real**.

## 4. Tabela de preços

### 4.1 Serviços de entrada (Estágio 0, sem oficina)

Cliente compra o produto; o Lp leva ferramenta e mão de obra. Taxa $65/h. Toda visita respeita o mínimo de $125.

| Código | Serviço | Horas | Preço | Referência de mercado |
|---|---|---|---|---|
| S1 | Visita mínima (até 1,5 h) | 1,5 | $125 | [E] [F4] |
| S2 | Hora adicional (frações de 15 min) | 1 | $65 | [F1] [F2] [F3] |
| S3 | Montar móvel de caixa: pequeno / médio / grande | 1 / 2 / 3 | $65 / $130 / $195 | [E] |
| S4 | Instalar prateleira comprada pelo cliente (cada) | 0,6 | $40 | [E]; prateleiras em Orlando $96–$971 por serviço [F6] |
| S5 | Pendurar TV até 65" (suporte do cliente, tomada existente, sem fiação na parede) | 1,5 | $120 | média nacional $100–$130 [F7] |
| S6 | Instalar kit de closet (aramado ou laminado) até 8 ft | 4 | $260 | [E]; instalação de reach-in em Orlando ~5 h [F3] |
| S7 | Instalar armário de garagem pronto (kit), por módulo | 1,5 | $100 | $100–$300 por armário [F8] |
| S8 | Ajuste de portas, dobradiças e gavetas | por hora | $65/h | [E] |

Preço = horas × $65, arredondado a $5, **exceto S1 e S5, que são preço fixo** (S5 segue o mercado [F7], acima de 1,5 h × $65).

Material comprado pelo Lp para o serviço: entra pela fórmula da seção 3 (custo + 10% + 25%).

### 4.2 Produtos feitos na garagem (Estágios 1 e 2)

Medidas padrão; a Calculadora ajusta por medida. Materiais = preço de loja **[E] a confirmar em Home Depot/Lowe's** (as páginas de produto não mostraram preço na pesquisa).

| Código | Produto | Materiais | Custo material (+10%) | Horas | Taxa | Preço | Margem | Receita/h |
|---|---|---|---|---|---|---|---|---|
| P1-24 | Prateleira flutuante 24"×10"×1,5" com suporte oculto | $30 | $33,00 | 1,75 | $65 | **$155** | 79% | $70 |
| P1 | Prateleira flutuante 36"×10"×1,5" com suporte oculto | $40 | $44,00 | 2,0 | $65 | **$185** | 76% | $71 |
| P1-48 | Prateleira flutuante 48"×10"×1,5" com suporte oculto | $55 | $60,50 | 2,25 | $65 | **$225** | 73% | $73 |
| P2 | Estante de garagem 8 ft × 24" × 4 níveis (2×4 + compensado) | $190 | $209,00 | 5,0 | $65 | **$590** | 65% | $76 |
| P3 | Par de prateleiras simples 48" com mão-francesa | $45 | $49,50 | 1,5 | $65 | **$160** | 69% | $74 |
| G1 | Armário de garagem base 36"L×24"P×34"A, 2 portas | $210 | $231,00 | 7,0 | $75 | **$815** | 72% | $83 |
| G2 | Armário de garagem suspenso 36"L×12"P×30"A, 2 portas | $130 | $143,00 | 5,0 | $75 | **$555** | 74% | $82 |
| G3 | Armário de garagem alto 36"L×24"P×84"A, 2 portas, 4 prateleiras | $310 | $341,00 | 10,0 | $75 | **$1.180** | 71% | $84 |
| C1 | Closet reach-in 6 ft (torre central 24", 2 cabideiros, prateleira superior) em melamina branca 3/4" | $280 | $308,00 | 11,0 | $75 | **$1.210** | 75% | $82 |
| C+ | Cada ft a mais de closet | $40 | $44,00 | 1,5 | $75 | **$170** | 74% | $84 |
| C+ | Gaveta extra (corrediça telescópica) | $35 | $38,50 | 1,25 | $75 | **$145** | 73% | $85 |

Regras de medida:
- **Armários G1–G3:** largura de 24" a 36" usa o mesmo preço; acima de 36" vira 2 módulos. Profundidade e altura diferentes do padrão: a Calculadora recalcula material e o Lp confirma as horas.
- **Closet C1:** até 6 ft usa o preço de C1; acima, soma C+ por ft (arredondar para cima ao ft inteiro). Máximo 10 ft para reach-in; acima disso é projeto especial, orçado à parte.
- **Retirada de closet ou armário antigo:** $65/h, estimar 1 h por 6 ft [E].

Comparação com o mercado:
- Closet: sistemas de parede custam $140–$240 por ft linear e reach-in $500–$2.500 [F9]; instalação de reach-in em Orlando $1.068–$2.135 [F3]. C1 sai a ~$202/ft: no meio da faixa.
- Armário de garagem: $500–$2.500 por armário instalado [F8]. G1–G3 ficam na parte de baixo/meio.
- Grandes concorrentes de closet em Orlando: Closet Factory, California Closets, Inspired Closets [F10] (preço só por orçamento).

Detalhe do material (para a Calculadora e para o Corte):

- **G3 armário alto (peça de teste da Fase 9):** 3 chapas compensado 3/4" 4×8 (~$65 cada [E]), 1 chapa 1/4" para fundo (~$35 [E]), 4 dobradiças ($20), 2 puxadores ($10), fita de borda ($15), verniz/poliuretano ($25), parafusos ($10). Peças: 2 laterais 23¼"×84", 1 base e 1 topo 34½"×23¼", 4 prateleiras 34⅜"×22", 1 fundo 35¼"×83¼" (1/4"), 2 portas 17⅞"×83", 1 rodapé 34½"×4". Veio vertical nas laterais e portas.
- **G1 base:** 2 chapas 3/4" ($130), dobradiças ($20), puxadores ($10), fita ($10), acabamento ($20), parafusos ($10), pés niveladores ($10).
- **G2 suspenso:** 1,5 chapa 3/4" e fundo 1/4" (~$100), ferragens e acabamento (~$30).
- **C1 closet:** 4 chapas melamina branca 3/4" (~$55 cada [E]), fita ($15), varões e suportes ($25), trilho/parafusos ($20).
- **P2 estante:** ~14 caibros 2×4×8 (~$5 cada [E]), 3 chapas 23/32" (~$35 cada [E]), parafusos ($15).

Limite de valor por contrato: ver seção 12 (aviso de licença). Conjuntos grandes (ex.: G1+G2+G3 juntos) podem passar de $2.500.

## 5. Visita técnica e orçamento

- **Pré-orçamento** por WhatsApp/foto: faixa de preço pela tabela, sem visita.
- **Visita de medição** para produtos sob medida (G e C): **grátis** dentro do raio quando o pré-orçamento passa de $800; senão **$75, abatido** se fechar [E].
- Ficha de medição: larguras, alturas, profundidades, rodapé, tomadas, interruptores, encanamento, esquadro e prumo, acesso, piso, fotos.
- Proposta enviada em até **48 h** depois da visita [E].

## 6. Funil e follow-ups

Etapas: novo → qualificado → pré-orçamento → visita marcada → proposta enviada → fechado/sinal pago → em produção → instalado → pós-venda · perdido (com motivo).

Motivos de perda: preço · prazo · fora do raio · fora do escopo (elétrica, hidráulica, obra) · sem resposta · escolheu concorrente · outro.

| Momento | Ação | Mensagem (EN/PT) |
|---|---|---|
| Lead entra | 1ª resposta | meta **< 1 h** em horário comercial, máximo 4 h (passou de 4 h fica vermelho no app) |
| Sem resposta do cliente | lembrete | 2 dias depois |
| Proposta enviada | follow-up | 3, 7 e 10 dias depois |
| Parado 10 dias sem resposta | arquivar | mensagem de "porta aberta" |
| Instalado | pedir avaliação | 2 dias depois (Google) |
| Pós-venda | checar uso, oferecer outro cômodo | 30 dias |
| Aniversário | revisão/indicação | 12 meses |

Temperatura inicial: **quente** (tem medida/foto e quer em até 30 dias), **morno** (até 90 dias), **frio** (só pesquisando) [E].

### Modelos de mensagem (base para `_compartilhado/modelos`)

| Uso | Inglês | Português |
|---|---|---|
| 1ª resposta | Hi {nome}, this is {Lp} from Wong Cabinets & Closets. Thanks for reaching out! Could you send a photo and rough measurements of the space? Projects like this usually run {faixa}. | Oi {nome}, aqui é o {Lp} da Wong Cabinets & Closets. Obrigado pelo contato! Pode mandar uma foto e as medidas aproximadas do espaço? Um projeto assim costuma ficar em {faixa}. |
| Follow-up da proposta (3/7/10 dias) | Hi {nome}, just checking if you had a chance to look at the proposal. Happy to adjust anything. It's valid until {validade}. | Oi {nome}, conseguiu ver a proposta? Posso ajustar o que precisar. Ela vale até {validade}. |
| Pedir avaliação (2 dias) | Hi {nome}, hope you're enjoying the new {produto}! If you have a minute, a Google review helps a lot: {link} | Oi {nome}, espero que esteja gostando do novo {produto}! Se puder, uma avaliação no Google ajuda muito: {link} |
| Porta aberta (arquivar) | No problem, {nome}. Whenever you're ready, just message me here. | Sem problema, {nome}. Quando quiser, é só me chamar aqui. |

O Lp revisa e envia cada mensagem; nada sai sozinho.

## 7. Condições comerciais

- **Pagamento 50/50:** 50% de sinal no aceite (compra de material e reserva da data), 50% no dia da instalação, antes de sair. Serviços do Estágio 0 abaixo de $300: 100% no fim do serviço [E].
- Formas: Zelle, transferência, cheque; cartão com taxa repassada ou embutida [A] (confirmar regra de repasse de taxa).
- **Validade da proposta: 15 dias.** Depois disso o preço de material pode mudar.
- **Prazo:** informado na proposta; produção de 1 a 3 semanas depois do sinal no Estágio 2 [E].
- **Garantia [E][A]:**
  - Produtos feitos pelo Lp (P, G, C): **1 ano** de mão de obra (montagem, prateleira cedendo, porta desalinhada).
  - Instalação de produto do cliente (S3–S7): **90 dias** sobre a instalação.
  - Ferragens: garantia do fabricante.
  - Não cobre: mau uso, peso acima do informado, umidade/infiltração, mudança feita por terceiros.
- **Exclusões (sempre na proposta):** elétrica, hidráulica, paredes (drywall, reboco, reforço estrutural), pintura de paredes, retirada de closet ou armário antigo (cobrada à parte por hora), descarte de entulho que não seja do próprio serviço, mover móveis pesados, licenças e aprovação de condomínio/HOA.
- Termo de aceite de instalação assinado no fim.
- **Escopo fechado:** o que não está escrito na proposta não está incluído. Mudança depois do aceite só por escrito, com novo preço e novo prazo.
- **Produção só com sinal pago.** Produto sob medida não pode ser devolvido depois que a produção começa. Se o cliente cancelar, o sinal cobre o material já comprado e as horas já feitas [A] (confirmar a redação com advogado).
- Avisos fixos: "contrato-modelo pendente de revisão por advogado" e aviso de licença (seção 12).

## 8. Os 6 indicadores (Painel)

| # | Indicador | Como calcula | Meta inicial [E] |
|---|---|---|---|
| 1 | Leads por origem | contagem por origem (Google, Nextdoor, Facebook, indicação, Form, Thumbtack, outro) no período | saber qual origem dá venda, não só lead |
| 2 | Tempo da 1ª resposta | mediana entre entrada do lead e 1º contato | < 1 h; nunca > 4 h |
| 3 | Taxa de fechamento | fechados ÷ (fechados + perdidos) de quem recebeu proposta | 30–40% |
| 4 | Receita por hora real | (receita − material) ÷ horas reais (serviço + deslocamento) | ≥ $55/h no E0, ≥ $65/h no E2 |
| 5 | Orçado × real | (horas reais − orçadas) ÷ orçadas, e o mesmo para material | desvio ≤ 10% |
| 6 | Avaliações | quantidade e nota média no Google | ≥ 4,8; 1 avaliação a cada 2 serviços |

Revisão: toda semana olhar 2 e 4; todo mês olhar todos e ajustar preço se 4 ou 5 saírem da meta.

## 9. Separação do dinheiro (cada pagamento recebido)

Calcular sobre o **lucro bruto** (recebido − material − deslocamento):

| Destino | % | Marca |
|---|---|---|
| Imposto (federal + autônomo) | 25% | [A] confirmar com contador; a Flórida não tem imposto de renda estadual, mas há imposto federal e "self-employment tax" |
| Reserva (meses fracos, garantia) | 10% | [E] até juntar 3 meses de custos fixos |
| Reinvestimento (ferramentas do próximo estágio, marketing) | 15% | [E] |
| Pagamento do Lp | 50% | [E] |

Imposto sobre vendas: alíquota em Orange County/Orlando de 6,5% (6% estado + 0,5% condado) [F11]. Para obras de melhoria do imóvel, a regra geral é o marceneiro pagar o imposto na compra do material e não cobrar do cliente; quem fabrica armário para instalar pode dever "use tax" sobre o custo de fabricação [F12]. **Tudo isso a confirmar com contador [A]** antes do 1º serviço do Estágio 1.

Custos fixos estimados por mês [E]: seguro de responsabilidade civil ~$98/mês (média Flórida para faz-tudo) [F13]; telefone/internet já existentes; Google Workspace não é necessário (Gmail grátis); combustível entra no deslocamento.

## 10. Raio de atendimento e agenda

- Base: casa do Lp em Orlando. Raio máximo 30 mi; acima disso só projeto ≥ $1.500 com deslocamento cobrado [E].
- 15 mi de ida incluídas; acima, $1,45 por milha de ida.
- Blocos de trabalho sugeridos com 8 h/sem: 1 bloco de 4 h no sábado + 2 blocos de 2 h em dias úteis à noite (orçamentos, compras, follow-ups) [E]. O Lp ajusta.

## 11. Ferramentas da garagem por estágio

Preços em faixa **[E]** (estimativa, confirmar na loja; comprar usado quando possível). Comprar só com o dinheiro da caixa de reinvestimento.

| Estágio | Ferramentas | Faixa total [E] |
|---|---|---|
| 0 | Parafusadeira/furadeira de impacto (kit 2 baterias), nível a laser, nível 48", detector de viga, trena, jogo de brocas e bits, buchas e parafusos sortidos, escada, caixa de ferramentas, lona de proteção de piso | $500–$800 |
| 1 | Serra circular + régua guia, serra de esquadria (meia-esquadria), lixadeira orbital, gabarito de parafuso oculto (pocket hole), 6–8 grampos, aspirador de oficina, cavaletes e bancada dobrável, EPI (óculos, protetor auricular, máscara) | $800–$1.500 |
| 2 | Serra de bancada portátil **ou** serra de trilho, tupia (router) com brocas básicas, gabarito de furação 32 mm, gabarito de dobradiça de caneco, aplicador de fita de borda (ferro), carrinho para chapas | $1.200–$2.500 |
| 3 | Coletor de pó, bancada de montagem fixa, coladeira de borda manual, estoque mínimo de chapas, reboque ou van | $2.000–$6.000 |
| 4 | Oficina: CNC ou seccionadora, equipe | a planejar |

Lista detalhada com modelo, preço e fornecedores de Orlando: `docs/doc-antigo-aproveitado.md` (vinda do documento antigo do Lp).

Antes de usar a garagem como oficina: checar regras do condomínio/HOA, barulho e horário, e "home occupation" da prefeitura/condado [A].

## 12. Avisos de licença e imposto (Flórida)

Não é parecer jurídico. **Confirmar com advogado, DBPR e o condado antes de cada tipo de serviço.**

- A lei estadual 489.103(9) fala de isenção para trabalho "casual, menor ou sem importância" com valor total (mão de obra + material) **abaixo de $2.500**, mas **não vale** se o trabalho for parte de uma obra maior, se o contrato for dividido para ficar abaixo do valor, ou se a pessoa **se anunciar como "contractor"** [F14]. Se e como isso se aplica ao Lp, confirmar [A].
- Guias de mercado listam instalação de armário "usando ligações existentes", pendurar prateleira e TV (sem fiação permanente) e acabamento de carpintaria como serviços comuns sem licença estadual, abaixo do limite e sem tocar em profissão licenciada [F15]. Confirmar [A].
- Nunca fazer elétrica nem hidráulica. Nos anúncios usar "cabinet maker / installer", não "contractor" [A].
- Orange County e a cidade de Orlando pedem **Business Tax Receipt** (licença local de funcionamento); negócio em casa passa por aprovação de zoneamento [F16]. Confirmar taxas e se a atividade em garagem é permitida [A].
- Seguro de responsabilidade civil recomendado antes do 1º serviço [F13] [A].
- Imposto sobre vendas e de renda: ver seção 9 [A].
- Contrato-modelo pendente de revisão por advogado [A].

Regras para o sistema (aba Regras):
- `alerta_valor_contrato` = $2.500: proposta igual ou acima mostra aviso "confirmar licença antes de fechar".
- `aviso_licenca` e `aviso_contrato` aparecem em toda proposta.

## 13. Perguntas abertas para o Lp

1. Experiência prática em marcenaria e montagem (nunca fez / já fez em casa / já trabalhou).
2. Ferramentas que já tem. (Já tem o combo DeWalt DCK225D2 com 2 baterias; falta saber o resto.)
3. Orçamento inicial para ferramentas e seguro.
4. Veículo (carro, SUV, picape?) e se cabe chapa 4×8.
5. Garagem: tamanho, tomada 220 V, HOA.
6. Bairro de base (para o raio) e dias/horários das 8 h.
7. Vai abrir LLC? Já tem seguro?
8. As taxas de $65/$75 por hora e o mínimo de $125 parecem certos para você?

## 14. Valores iniciais para o seed (abas Preços e Regras)

Resumo do que o sistema carrega na Fase 1. Tudo editável; marca `estimativa = sim` até o Lp confirmar.

**Regras:** consumiveis 0,10 · margem_material 0,25 · taxa_hora_e0_e1 65 · taxa_hora_e2 75 · minimo_visita 125 · fracao_hora 0,25 · milhas_gratis 15 · valor_milha 1,45 · raio_max_mi 30 · arredondar 5 · validade_dias 15 · sinal_pct 0,50 · pagamento_integral_ate 300 · visita_medicao 75 · visita_gratis_acima 800 · alerta_valor_contrato 2500 · imposto_pct 0,25 (a confirmar) · reserva_pct 0,10 · reinvest_pct 0,15 · resposta_meta_h 1 · resposta_max_h 4 · followup_proposta_dias 3,7,10 · posvenda_dias 2,30,365 · arquivar_dias 10 · garantia_produto_meses 12 · garantia_instalacao_dias 90 · sales_tax_pct 0,065 (a confirmar).

**Preços:** códigos S1–S8, P1-24, P1, P1-48, P2, P3, G1, G2, G3, C1, C+ft, C+gaveta, com materiais, horas e taxa das tabelas da seção 4.

## 15. Fontes (consultadas em 10/12/2026)

- [F1] MeetAHandyman, Orlando, $20–$50/h (jan/2026): https://meetahandyman.com/cost/usa/fl/orlando
- [F2] TaskRabbit Orlando, instalação de prateleira a partir de ~$40/h: https://taskrabbit.com/locations/orlando/shelf-mounting
- [F3] ContractorPlus, instalar reach-in em Orlando, $1.068–$2.135, mão de obra $136/h, ~5 h (dez/2026): https://contractorplus.app/resources/construction-costs/install-reach-in-closet/orlando-fl
- [F4] HomeYou, faz-tudo em Orlando, serviço típico $97–$983 (nov/2026): https://www.homeyou.com/fl/handyman-orlando-costs
- [F5] IRS, taxa de milha 2026, 72,5¢: https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents
- [F6] HomeYou, prateleiras em Orlando $96–$971 (set/2026): https://www.homeyou.com/fl/shelves-orlando-costs
- [F7] Thumbtack, montagem de TV, média nacional $100–$130: https://www.thumbtack.com/fl/orlando/tv-wall-mount-install
- [F8] Angi, armários de garagem, instalação $100–$300 por armário, total $500–$2.500 por armário: https://angi.com/articles/how-much-do-garage-storage-systems-cost.htm
- [F9] Bob Vila, closet $140–$240/ft (parede), reach-in $500–$2.500 (2022, valores antigos): https://www.bobvila.com/articles/custom-closet-cost/
- [F10] Concorrentes em Orlando: https://www.closetfactory.com/locations/orlando · https://www.locations.californiaclosets.com/fl/orlando · https://www.inspiredclosets.com/locations/orlando/reach-in-closet/
- [F11] Sales Tax Handbook, Orange County 6,5%: https://www.salestaxhandbook.com/florida/rates/orange-county
- [F12] Florida Sales Tax (blog jurídico, jun/2026), contratos de melhoria de imóvel: https://www.floridasalestax.com/florida-tax-law-blog/2026/june/florida-sales-tax-comprehensive-guide-constructi/
- [F13] Insureon, responsabilidade civil para faz-tudo na Flórida, média $98/mês: https://www.insureon.com/construction-contracting-business-insurance/handyman-services/florida
- [F14] Lei da Flórida 489.103: https://m.flsenate.gov/statutes/489.103
- [F15] Housecall Pro, licença de faz-tudo na Flórida: https://www.housecallpro.com/licensing/handyman/florida/
- [F16] Orange County, Business Tax Receipt: https://ocfl.net/PermitsLicenses/Permits/BTR.aspx · Cidade de Orlando: https://www.orlando.gov/btr
