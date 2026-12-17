# Formato JSON da ponte com o Claude (versão 1)

O app e o Claude conversam por **copiar e colar**. Nada de API paga, nada de senha.

- **Copiar para o Claude:** o app gera um bloco JSON do lead, projeto ou painel. Você cola no Claude junto com o pedido.
- **Importar do Claude:** o Claude devolve um bloco JSON. Você cola no app, ele **confere tudo**, mostra a prévia do que vai mudar e só salva quando você confirma.

## Regras que valem para todo bloco

1. Todo bloco tem `"versao": 1` e `"tipo"` (`lead`, `ficha`, `proposta`, `post`, `painel`).
2. O app **recusa** versão desconhecida, tipo desconhecido e **campo desconhecido** (não ignora calado: mostra qual campo).
3. Campos com `?` abaixo são opcionais; os outros são obrigatórios.
4. Telefone no formato `+1XXXXXXXXXX`. Data em ISO (`2026-12-13` ou `2026-12-13T14:30:00-05:00`). Dinheiro em dólar, número com até 2 casas (`1180.00`, sem `$` nem vírgula).
5. Preço **sempre** vem dos códigos da aba Preços (S1…S8, P1…, G1…G3, C1, C+ft, C+gaveta). O Claude nunca inventa preço nem usa valor de mercado; se não achar código, deixa `faixa_preco` de fora e põe o motivo em `faltando`.
6. Texto para cliente vem em **inglês e português** (`en` e `pt`). O Lp revisa e envia; nada sai sozinho.
7. Nunca entra documento, cartão, conta bancária, senha ou token.

Listas fechadas (o app só aceita estes valores):

| Campo | Valores |
|---|---|
| `idioma` | `en`, `pt` |
| `origem` | `google`, `nextdoor`, `facebook`, `indicacao`, `form`, `thumbtack`, `outro` |
| `temperatura` | `quente` (tem medida/foto e quer em até 30 dias), `morno` (até 90 dias), `frio` (só pesquisando) |
| `etapa` | `novo`, `qualificado`, `pre_orcamento`, `visita_marcada`, `proposta_enviada`, `fechado`, `em_producao`, `instalado`, `pos_venda`, `perdido` |
| `motivo_perda` | `preco`, `prazo`, `fora_do_raio`, `fora_do_escopo`, `sem_resposta`, `concorrente`, `outro` |
| `canal` (post) | `instagram`, `facebook`, `nextdoor`, `google` |

## tipo `lead`

Gerado pela skill `qualificar-lead` (ou comando `/lead`).

| Campo | Tipo | Observação |
|---|---|---|
| `versao`, `tipo` | número, texto | `1`, `"lead"` |
| `id?` | texto | só quando atualiza um lead que já existe (vem do "Copiar para o Claude") |
| `nome` | texto | como o cliente se apresentou |
| `telefone?` | texto | `+1XXXXXXXXXX`; pelo menos telefone **ou** e-mail |
| `email?` | texto | |
| `idioma` | lista | idioma em que o cliente escreveu |
| `origem` | lista | |
| `cidade?` | texto | para checar o raio |
| `endereco_obra?` | texto | só se o cliente mandou |
| `produtos` | lista de códigos | ex.: `["G1","G2"]`; vazio se não deu para saber |
| `resumo` | texto | 1 a 2 frases em português do que o cliente quer |
| `mensagem_original` | texto | a mensagem colada, sem mudar nada |
| `temperatura` | lista | |
| `etapa` | lista | normalmente `novo` ou `qualificado` |
| `faltando` | lista de textos | o que falta perguntar (medidas, fotos, prazo, endereço…) |
| `faixa_preco?` | objeto | `{"min": 555, "max": 1180, "codigos": ["G2","G3"], "estimativa": true}` |
| `alertas?` | lista de textos | ex.: "fora do raio de 30 mi", "pede elétrica (fora do escopo)", "pode passar de $2.500: confirmar licença" |
| `primeira_resposta` | objeto | `{"en": "...", "pt": "..."}` |

Exemplo:

```json
{
  "versao": 1,
  "tipo": "lead",
  "nome": "Jennifer",
  "telefone": "+14075550123",
  "idioma": "en",
  "origem": "nextdoor",
  "cidade": "Winter Park",
  "produtos": ["G1", "G2"],
  "resumo": "Quer armários de garagem (base e suspenso) numa parede de uns 10 ft, antes do Natal.",
  "mensagem_original": "Hi! Looking for someone to build garage cabinets along one wall, about 10ft. Base and upper. Hoping before Christmas.",
  "temperatura": "quente",
  "etapa": "qualificado",
  "faltando": ["foto da parede", "altura do teto", "tem tomada ou registro na parede?"],
  "faixa_preco": {"min": 1370, "max": 4110, "codigos": ["G1", "G2"], "estimativa": true},
  "alertas": ["pode passar de $2.500: confirmar licença antes de fechar"],
  "primeira_resposta": {
    "en": "Hi Jennifer, this is Lp from Wong Cabinets & Closets. Thanks for reaching out! Could you send a photo and rough measurements of the wall (and ceiling height)? Projects like this usually run $1,370 to $4,110, depending on how many base and upper cabinets fit.",
    "pt": "Oi Jennifer, aqui é o Lp da Wong Cabinets & Closets. Obrigado pelo contato! Pode mandar uma foto e as medidas aproximadas da parede (e a altura do teto)? Um projeto assim costuma ficar entre $1.370 e $4.110, dependendo de quantos armários cabem."
  }
}
```

## tipo `ficha` (medição)

Gerado pela skill `visita-tecnica`. Medidas em **polegadas** (número; `96.5` = 96½").

| Campo | Tipo | Observação |
|---|---|---|
| `versao`, `tipo` | | `1`, `"ficha"` |
| `lead_id` | texto | do "Copiar para o Claude" |
| `data_visita` | data | |
| `ambiente` | texto | garagem, closet do quarto principal… |
| `paredes` | lista | `[{"nome":"A","largura":120,"altura":96,"profundidade_livre":30}]` |
| `rodape?` | objeto | `{"altura":4,"remover":false}` |
| `tomadas?`, `interruptores?` | lista | `[{"parede":"A","x":30,"altura":18}]` (x = distância do canto esquerdo) |
| `encanamento?` | lista de textos | |
| `esquadro_prumo?` | texto | ex.: "parede A fora de prumo 3/8\" em 8 ft" |
| `acesso?` | texto | escada, porta estreita, elevador… |
| `piso?` | texto | concreto, porcelanato, carpete… |
| `produtos` | lista de códigos | o que vai ser feito |
| `observacoes?` | texto | |
| `faltou_medir` | lista de textos | vazio só se está completa |

```json
{
  "versao": 1,
  "tipo": "ficha",
  "lead_id": "L-0042",
  "data_visita": "2026-12-14",
  "ambiente": "garagem",
  "paredes": [{"nome": "A", "largura": 120, "altura": 108, "profundidade_livre": 36}],
  "rodape": {"altura": 0, "remover": false},
  "tomadas": [{"parede": "A", "x": 54, "altura": 48}],
  "piso": "concreto com caimento para a porta",
  "produtos": ["G1", "G1", "G2", "G2"],
  "faltou_medir": ["esquadro do canto da parede A"]
}
```

## tipo `proposta`

Gerado pela skill `proposta`. **Não traz preço**: os valores saem da Calculadora do app. O Claude só melhora o texto.

| Campo | Tipo | Observação |
|---|---|---|
| `versao`, `tipo` | | `1`, `"proposta"` |
| `lead_id` | texto | |
| `itens` | lista | `[{"codigo":"G1","quantidade":2,"descricao":{"en":"...","pt":"..."}}]` |
| `escopo` | objeto | `{"en":"...","pt":"..."}` |
| `exclusoes_extras?` | lista de `{"en","pt"}` | além das exclusões fixas do modelo |
| `prazo_semanas?` | número | |
| `observacoes?` | objeto | `{"en","pt"}` |

```json
{
  "versao": 1,
  "tipo": "proposta",
  "lead_id": "L-0042",
  "itens": [
    {"codigo": "G1", "quantidade": 2, "descricao": {"en": "Base cabinet 36\"W x 24\"D x 34\"H, 2 doors, leveling feet", "pt": "Armário base 36\"L x 24\"P x 34\"A, 2 portas, pés niveladores"}}
  ],
  "escopo": {"en": "Build and install two base cabinets on wall A of the garage.", "pt": "Fabricar e instalar dois armários base na parede A da garagem."},
  "prazo_semanas": 2
}
```

## tipo `post`

Gerado pelas skills `marketing` e `pos-venda` (ou comando `/post`).

| Campo | Tipo | Observação |
|---|---|---|
| `versao`, `tipo` | | `1`, `"post"` |
| `canal` | lista | |
| `texto` | objeto | `{"en","pt"}` |
| `fotos_sugeridas?` | lista de textos | que foto tirar (o Claude nunca inventa foto) |
| `hashtags?` | lista de textos | |
| `publicar_em?` | data | sugestão; o Lp publica |

```json
{
  "versao": 1,
  "tipo": "post",
  "canal": "nextdoor",
  "texto": {"en": "Just finished a floating shelf set in Winter Park...", "pt": "Acabei de instalar prateleiras flutuantes em Winter Park..."},
  "fotos_sugeridas": ["antes e depois da parede, mesmo ângulo"]
}
```

## tipo `painel` (só sai do app)

O botão "Copiar para o Claude" do Painel gera este bloco para o comando `/semana`. O app não importa `painel`.

```json
{
  "versao": 1,
  "tipo": "painel",
  "periodo": {"de": "2026-12-07", "ate": "2026-12-13"},
  "leads_por_origem": {"nextdoor": 4, "google": 2},
  "resposta_mediana_h": 1.5,
  "taxa_fechamento": 0.33,
  "receita_hora_real": 61.2,
  "orcado_real_horas": 0.12,
  "avaliacoes": {"quantidade": 3, "media": 5}
}
```
