/**
 * faixa.js — faixa de preço rápida ("entre $X e $Y") para responder um lead antes da visita.
 * Usa a fórmula da seção 3 do plano-negocio (sem deslocamento) e a folga da regra faixa_folga_pct.
 * Todos os números vêm de Regras e Preços.
 */

/** Arredonda para cima no múltiplo da regra "arredondar" (ex.: 5). */
function arredondarParaCima(valor, multiplo) {
  if (!multiplo) return Math.round(valor * 100) / 100;
  return Math.ceil(Math.round(valor * 10000) / 10000 / multiplo) * multiplo;
}

/** preço_base de 1 unidade do item: preço fixo, ou material com consumíveis e margem + horas × taxa. */
function faixaPrecoItem(preco, regras) {
  if (preco.preco_fixo !== null && preco.preco_fixo !== undefined && preco.preco_fixo !== '') return Number(preco.preco_fixo);
  var material = Number(preco.materiais || 0) * (1 + Number(valorDaRegra(regras, 'consumiveis')));
  return material * (1 + Number(valorDaRegra(regras, 'margem_material'))) + Number(preco.horas) * Number(valorDaRegra(regras, preco.taxa));
}

/**
 * itens: [{codigo, qtd}]. Devolve { ok, minimo, maximo, texto, linhas, usouMinimoVisita, temEstimativa }.
 * O mínimo de visita vale para a visita inteira; o máximo soma a folga.
 */
function faixaRapida(itens, regras, precos) {
  var linhas = [], subtotal = 0, temEstimativa = false;
  for (var i = 0; i < (itens || []).length; i++) {
    var it = itens[i], qtd = Number(it.qtd);
    if (!(qtd > 0)) continue;
    var p = null;
    for (var j = 0; j < precos.length; j++) if (precos[j].codigo === it.codigo) p = precos[j];
    if (!p) return { ok: false, erro: 'Código não encontrado: ' + it.codigo };
    var unit = faixaPrecoItem(p, regras);
    linhas.push({ codigo: p.codigo, nome: p.nome, qtd: qtd, unitario: Math.round(unit * 100) / 100, total: Math.round(unit * qtd * 100) / 100 });
    subtotal += unit * qtd;
    if (p.estimativa) temEstimativa = true;
  }
  if (!linhas.length) return { ok: false, erro: 'Escolha pelo menos um item com quantidade.' };

  var multiplo = Number(valorDaRegra(regras, 'arredondar'));
  var minimoVisita = Number(valorDaRegra(regras, 'minimo_visita'));
  var folga = Number(valorDaRegra(regras, 'faixa_folga_pct'));
  var usouMinimo = subtotal < minimoVisita;
  var minimo = arredondarParaCima(Math.max(subtotal, minimoVisita), multiplo);
  var maximo = arredondarParaCima(minimo * (1 + folga), multiplo);
  ['consumiveis', 'margem_material', 'arredondar', 'minimo_visita', 'faixa_folga_pct'].forEach(function (c) {
    for (var k = 0; k < regras.length; k++) if (regras[k].chave === c && regras[k].estimativa) temEstimativa = true;
  });
  return { ok: true, minimo: minimo, maximo: maximo, texto: textoFaixa(minimo, maximo), linhas: linhas,
    subtotal: Math.round(subtotal * 100) / 100, usouMinimoVisita: usouMinimo, temEstimativa: temEstimativa };
}

/** "$450–$540" (formato americano, para a mensagem ao cliente). */
function textoFaixa(minimo, maximo) {
  function us(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  return minimo === maximo ? us(minimo) : us(minimo) + '–' + us(maximo);
}

if (typeof module !== 'undefined') {
  module.exports = { arredondarParaCima: arredondarParaCima, faixaPrecoItem: faixaPrecoItem, faixaRapida: faixaRapida, textoFaixa: textoFaixa };
}
