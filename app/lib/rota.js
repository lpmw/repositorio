/**
 * rota.js — link do Google Maps com as visitas do dia (várias paradas).
 * As paradas seguem a ordem dada (horário das visitas). Sem ponto de partida, o Maps usa onde você está.
 */

var ROTA_MAX_PARADAS = 10; // destino + até 9 paradas, limite do link do Google Maps

function linkRotaDoDia(partida, enderecos) {
  var lista = (enderecos || []).map(function (e) { return String(e || '').trim(); }).filter(function (e) { return e; });
  if (!lista.length) return { ok: false, erro: 'Escreva pelo menos um endereço.' };
  var avisos = [];
  if (lista.length > ROTA_MAX_PARADAS) {
    avisos.push('O Google Maps aceita até ' + ROTA_MAX_PARADAS + ' endereços num link. Ficaram de fora: ' + lista.slice(ROTA_MAX_PARADAS).join('; ') + '.');
    lista = lista.slice(0, ROTA_MAX_PARADAS);
  }
  if (lista.length > 4) avisos.push('No celular, o app do Maps pode mostrar só algumas paradas. Se faltar alguma, abra no navegador.');
  var url = 'https://www.google.com/maps/dir/?api=1&travelmode=driving';
  var p = String(partida || '').trim();
  if (p) url += '&origin=' + encodeURIComponent(p);
  url += '&destination=' + encodeURIComponent(lista[lista.length - 1]);
  if (lista.length > 1) url += '&waypoints=' + encodeURIComponent(lista.slice(0, -1).join('|'));
  return { ok: true, url: url, paradas: lista, avisos: avisos };
}

if (typeof module !== 'undefined') module.exports = { linkRotaDoDia: linkRotaDoDia, ROTA_MAX_PARADAS: ROTA_MAX_PARADAS };
