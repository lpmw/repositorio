/**
 * copias.js — regras da cópia de segurança semanal (nome da cópia e quais apagar).
 */

/** "Wong CRM - cópia 2026-12-13" (data no fuso de Orlando, passada pronta pelo servidor). */
function nomeCopia(dataIso) {
  return 'Wong CRM - cópia ' + String(dataIso).slice(0, 10);
}

/** Recebe [{id, criadaEm}] e devolve as mais antigas que passam do limite "manter". */
function copiasParaApagar(copias, manter) {
  manter = Math.max(1, Math.floor(Number(manter) || 0));
  var ordenadas = (copias || []).slice().sort(function (a, b) { return a.criadaEm < b.criadaEm ? 1 : a.criadaEm > b.criadaEm ? -1 : 0; });
  return ordenadas.slice(manter);
}

if (typeof module !== 'undefined') module.exports = { nomeCopia: nomeCopia, copiasParaApagar: copiasParaApagar };
