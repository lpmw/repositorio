/**
 * validacao.js — converte e confere o que o Lp digita nas telas.
 * Padrão da pasta lib/: funções globais (Apps Script) e module.exports só no Node.
 */

/** Converte texto digitado em número. Aceita "1,45", "1.45", "$1,450.00", "10%". */
function lerNumero(texto) {
  if (typeof texto === 'number') return isFinite(texto) ? texto : null;
  if (texto === null || texto === undefined) return null;
  var s = String(texto).trim();
  if (/\d\s+\d/.test(s)) return null; // "5 6": dois números, não um
  s = s.replace(/[$\s]/g, '').replace('%', '');
  if (s === '') return null;
  // "1.450,00" ou "1,450.00": o último separador é o decimal
  var ultVirg = s.lastIndexOf(','), ultPonto = s.lastIndexOf('.');
  if (ultVirg > -1 && ultPonto > -1) {
    var dec = ultVirg > ultPonto ? ',' : '.';
    var mil = dec === ',' ? '.' : ',';
    s = s.split(mil).join('').replace(dec, '.');
  } else if (ultVirg > -1) {
    // "2,000,000": vírgula repetida só pode ser milhar (grupos de 3)
    if (s.indexOf(',') === ultVirg) s = s.replace(',', '.');
    else if (/^-?\d{1,3}(,\d{3})+$/.test(s)) s = s.split(',').join('');
    else return null;
  } else if (ultPonto > -1 && s.indexOf('.') !== ultPonto) {
    if (!/^-?\d{1,3}(\.\d{3})+$/.test(s)) return null;
    s = s.split('.').join(''); // "2.000.000"
  }
  s = s.replace(/^(-?)\./, '$10.'); // ".5" vira "0.5"
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  return Number(s);
}

/**
 * Valida o valor de uma regra conforme o tipo.
 * tipos: pct (digita 10 → guarda 0,10), dinheiro, numero, lista ("3,7,10"), texto.
 * Devolve { ok, valor, erro }.
 */
function validarRegra(tipo, texto) {
  if (tipo === 'texto') {
    var t = String(texto == null ? '' : texto).trim();
    return t ? { ok: true, valor: t } : { ok: false, erro: 'Escreva um texto.' };
  }
  if (tipo === 'lista') {
    var partes = String(texto == null ? '' : texto).split(/[,;\s]+/).filter(function (p) { return p !== ''; });
    if (!partes.length) return { ok: false, erro: 'Escreva números separados por vírgula, ex.: 3, 7, 10.' };
    var nums = [];
    for (var i = 0; i < partes.length; i++) {
      var n = lerNumero(partes[i]);
      if (n === null || n < 0 || Math.floor(n) !== n) return { ok: false, erro: '"' + partes[i] + '" não é um número inteiro de dias.' };
      nums.push(n);
    }
    return { ok: true, valor: nums.join(',') };
  }
  var v = lerNumero(texto);
  if (v === null) return { ok: false, erro: 'Digite um número.' };
  if (v < 0) return { ok: false, erro: 'Não pode ser negativo.' };
  if (tipo === 'pct') {
    if (v > 100) return { ok: false, erro: 'Porcentagem vai de 0 a 100.' };
    return { ok: true, valor: arredondarCasas(v / 100, 4) };
  }
  if (tipo === 'dinheiro') return { ok: true, valor: arredondarCasas(v, 2) };
  if (tipo === 'numero') return { ok: true, valor: arredondarCasas(v, 4) };
  return { ok: false, erro: 'Tipo de regra desconhecido: ' + tipo };
}

/** Campos editáveis de um preço e como validar cada um. */
var CAMPOS_PRECO = {
  nome: 'texto',
  materiais: 'dinheiro',
  horas: 'numero',
  preco_fixo: 'dinheiro_ou_vazio'
};

/** Valida um campo de preço. preco_fixo vazio = sem preço fixo (usa a fórmula). */
function validarCampoPreco(campo, texto) {
  var tipo = CAMPOS_PRECO[campo];
  if (!tipo) return { ok: false, erro: 'Campo não pode ser editado: ' + campo };
  if (tipo === 'dinheiro_ou_vazio') {
    if (texto === null || texto === undefined || String(texto).trim() === '') return { ok: true, valor: null };
    return validarRegra('dinheiro', texto);
  }
  var r = validarRegra(tipo, texto);
  if (r.ok && campo === 'horas' && r.valor === 0) return { ok: false, erro: 'Horas precisa ser maior que zero.' };
  return r;
}

/** Mostra o valor guardado do jeito que o Lp lê: 0,1 → "10", 65 → "65,00". */
function valorParaTela(tipo, valor) {
  if (valor === null || valor === undefined || valor === '') return '';
  if (tipo === 'pct') return formatarNumero(arredondarCasas(Number(valor) * 100, 2), 0, 2);
  if (tipo === 'dinheiro' || tipo === 'dinheiro_ou_vazio') return formatarNumero(Number(valor), 2, 2);
  if (tipo === 'numero') return formatarNumero(Number(valor), 0, 4);
  if (tipo === 'lista') return String(valor).split(',').join(', ');
  return String(valor);
}

/** Formata número com vírgula decimal, entre min e max casas. */
function formatarNumero(n, minCasas, maxCasas) {
  var s = arredondarCasas(n, maxCasas).toFixed(maxCasas);
  if (maxCasas > minCasas) {
    s = s.replace(/0+$/, '');
    var casas = (s.split('.')[1] || '').length;
    if (casas < minCasas) s = Number(s).toFixed(minCasas);
    s = s.replace(/\.$/, '');
  }
  return s.replace('.', ',');
}

function arredondarCasas(n, casas) {
  var f = Math.pow(10, casas);
  return Math.round((Number(n) + Number.EPSILON) * f) / f;
}

if (typeof module !== 'undefined') {
  module.exports = { lerNumero: lerNumero, validarRegra: validarRegra, validarCampoPreco: validarCampoPreco,
    valorParaTela: valorParaTela, formatarNumero: formatarNumero, arredondarCasas: arredondarCasas, CAMPOS_PRECO: CAMPOS_PRECO };
}
