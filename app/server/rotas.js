/**
 * rotas.js — porta de entrada do app web no Google (Apps Script).
 * O mesmo index.html é servido pelo dev/servidor-previa.js no PC.
 */

function doGet() {
  return HtmlService.createTemplateFromFile('ui/index')
    .evaluate()
    .setTitle('Wong Cabinets & Closets')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/** Usado nos modelos HTML: <?!= incluir('ui/estilo') ?> */
function incluir(nome) {
  return HtmlService.createHtmlOutputFromFile(nome).getContent();
}
