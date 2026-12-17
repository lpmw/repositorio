# Wong Cabinets & Closets · sistema

O app do negócio: funil de clientes, calculadora de preço, propostas e financeiro.
Por enquanto ele roda **só no seu computador**, com dados de teste. O Google entra na Fase 3.

**Onde estamos, o que falta e o que depende de você:** [ONDE-ESTAMOS.md](ONDE-ESTAMOS.md).

Documentos: `docs/negocio/` (planos e números) · `docs/sistema/` (como o app funciona) · `docs/claude/` (prompts e como usar o Claude).

## 1. Preparar o computador (uma vez só)

1. **Instale o Node.js** (grátis): entre em https://nodejs.org, baixe a versão **LTS** e instale com "Avançar" até o fim.
2. **Baixe o projeto:** no GitHub, abra o repositório, fique no branch **master** (a versão oficial), clique no botão verde **Code** → **Download ZIP** e descompacte numa pasta, por exemplo `Documentos\wong`.
   (Se você já usa o Git: `git clone`.)

## 2. Abrir o app no computador

1. Abra a pasta do projeto.
   - **Windows:** clique na barra de endereço da pasta, digite `cmd` e Enter.
   - **Mac:** clique com o botão direito na pasta → **Novo Terminal na Pasta**.
2. Digite e dê Enter:
   ```
   node dev/servidor-previa.js
   ```
3. Vai aparecer algo assim:
   ```
   No PC:      http://localhost:8080
   No celular: http://192.168.0.15:8080   (mesma Wi-Fi)
   ```
4. Abra o endereço "No PC" no navegador.

Para parar, volte na janela preta e aperte **Ctrl + C**.

## 3. Abrir no celular

1. O celular precisa estar na **mesma Wi-Fi** do computador.
2. No navegador do celular, digite o endereço "No celular" que apareceu.
3. No Windows, se aparecer o aviso do Firewall, marque **Redes privadas** e clique em **Permitir**.
4. Para virar ícone: no iPhone, Safari → Compartilhar → **Adicionar à Tela de Início**. No Android, Chrome → ⋮ → **Adicionar à tela inicial**.

## 4. Conferir a Fase 1 (roteiro de teste)

1. Toque em **Mais** → **Configurações**.
2. Na aba **Preços**, busque `G3` e toque nele.
3. Mude **Custo dos materiais** para `325,50` e toque **Salvar**. Aparece "Salvo: G3" com **Desfazer**.
4. No computador, abra o arquivo `dev/dados-locais.json` (Bloco de Notas) e procure `"G3"`: o `materiais` está `325.5`.
5. Toque **Desfazer** ou mude de volta para `310`.
6. Na aba **Regras**, toque em "Valor por milha extra", digite `abc` e **Salvar**: tem que aparecer "Digite um número." e nada é salvo.
7. Marque **Confirmei este número** num valor que você já aprovou: a etiqueta muda de "estimativa" para "confirmado".

Para voltar tudo ao começo: feche a prévia, apague `dev/dados-locais.json` e abra de novo.

## 5. Para quem mexe no código

- Testes: `node tests/rodar.js` (não precisa instalar nada).
- Regras do projeto para o Claude: `CLAUDE.md`.
