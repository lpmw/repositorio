/**
 * posvenda.js — agenda do pós-venda a partir da data da instalação.
 * Dias vêm da regra posvenda_dias (plano: 2, 30, 365). O 1º contato pede avaliação no Google,
 * o último é a revisão de aniversário (com pedido de indicação) e os do meio checam o uso.
 */

/** Soma dias a uma data 'AAAA-MM-DD' sem depender do fuso do computador. */
function somarDias(dataIso, dias) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dataIso || ''));
  if (!m) return null;
  var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + Number(dias)));
  return d.toISOString().slice(0, 10);
}

/** Devolve [{ dias, data, uso }] em ordem. uso: avaliacao | checar_uso | revisao. */
function agendaPosVenda(dataInstalacao, regras) {
  if (!somarDias(dataInstalacao, 0)) return { ok: false, erro: 'Data da instalação inválida. Use o formato 2026-12-31.' };
  var dias = String(valorDaRegra(regras, 'posvenda_dias')).split(',').map(Number)
    .filter(function (n) { return n >= 0; }).sort(function (a, b) { return a - b; });
  if (!dias.length) return { ok: false, erro: 'A regra de pós-venda está sem dias.' };
  var itens = dias.map(function (n, i) {
    var uso = i === 0 ? 'avaliacao' : (i === dias.length - 1 && dias.length > 2 ? 'revisao' : 'checar_uso');
    return { dias: n, data: somarDias(dataInstalacao, n), uso: uso };
  });
  return { ok: true, itens: itens };
}

/** Itens da agenda que vencem até a data de hoje e ainda não foram feitos. */
function posVendaPendente(agenda, hojeIso, feitos) {
  feitos = feitos || [];
  return (agenda || []).filter(function (i) { return i.data <= hojeIso && feitos.indexOf(i.uso + ':' + i.data) === -1; });
}

if (typeof module !== 'undefined') {
  module.exports = { somarDias: somarDias, agendaPosVenda: agendaPosVenda, posVendaPendente: posVendaPendente };
}
