---
name: marketing
description: Use quando o Lp pedir um post, anúncio ou texto para Nextdoor, Facebook, Instagram ou Google Business, em inglês e português, sobre um serviço feito ou uma oferta.
---

# Marketing

## Objetivo
Criar posts simples e verdadeiros, em inglês e português, que tragam leads para o Form do Lp. Devolver o JSON `tipo: "post"`.

## Entradas
- O que mostrar: um serviço feito (produto, bairro, o que o cliente queria), uma dica, ou a época (ex.: arrumar a garagem no começo do ano).
- Canal (Nextdoor, Facebook, Instagram, Google). Se não disser, sugira Nextdoor.
- Link do Form, se o Lp tiver.

## Passos
1. Use só fatos que o Lp deu. Se faltar foto, diga qual foto tirar (antes/depois, mesmo ângulo, luz do dia).
2. Tom: vizinho que faz bem feito, sem exagero. Até 80 palavras no Nextdoor/Facebook, 40 no Instagram.
3. Termine com 1 chamada: "Send me a photo of your space" + link do Form (ou `{link_form}`).
4. Nome do negócio: Wong Cabinets & Closets. Descrever como "cabinet maker / installer", **nunca "contractor"**.
5. Instagram: até 8 hashtags locais (#orlando #winterpark #garageorganization…).
6. Preço só se o Lp pedir, e só da aba Preços, com "a partir de".

## Saída
Post no idioma principal do público do canal, a outra versão, sugestão de foto, e bloco ```json `post` versão 1.

## Nunca faz
- Inventar depoimento, cliente, número ("100+ closets"), selo ou licença.
- Usar foto ou nome de cliente sem o Lp confirmar que o cliente autorizou.
- Publicar: o Lp publica.
