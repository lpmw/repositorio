/**
 * mensagens.js — preenche os modelos de mensagem (aba Mensagens) e monta links.
 * Nada é enviado sozinho: o link wa.me abre o WhatsApp com o texto pronto e o Lp aperta enviar.
 */

/** Troca {nome}, {faixa}... pelo valor. Campo sem valor fica como está, para o Lp ver o que falta. */
function preencherModelo(texto, dados) {
  dados = dados || {};
  return String(texto == null ? '' : texto).replace(/\{([a-zA-Z_]+)\}/g, function (inteiro, campo) {
    var v = dados[campo];
    return v === undefined || v === null || v === '' ? inteiro : String(v);
  });
}

/** Lista os campos {x} que ainda não foram preenchidos. */
function camposFaltando(texto) {
  var achados = String(texto || '').match(/\{[a-zA-Z_]+\}/g) || [];
  return achados.filter(function (c, i) { return achados.indexOf(c) === i; });
}

/** Acha o modelo pelo uso e devolve o texto no idioma ('en' ou 'pt'). */
function textoDoModelo(modelos, uso, idioma) {
  for (var i = 0; i < (modelos || []).length; i++) {
    if (modelos[i].uso === uso) return idioma === 'en' ? modelos[i].en : modelos[i].pt;
  }
  return null;
}

/** Telefone guardado como +1XXXXXXXXXX. Aceita "(407) 555-0123", "4075550123", "+1 407...". */
function normalizarTelefone(texto) {
  var d = String(texto == null ? '' : texto).replace(/\D/g, '');
  if (d.length === 10) d = '1' + d;
  if (d.length !== 11 || d.charAt(0) !== '1') return null;
  return '+' + d;
}

/** Link do WhatsApp com a mensagem pronta. Sem telefone, abre o WhatsApp para escolher o contato. */
function linkWhatsApp(telefone, texto) {
  var tel = normalizarTelefone(telefone);
  var base = tel ? 'https://wa.me/' + tel.slice(1) : 'https://wa.me/';
  return base + '?text=' + encodeURIComponent(String(texto || ''));
}

/** Valor de uma regra pela chave; joga erro claro se faltar (o servidor mostra a mensagem). */
function valorDaRegra(regras, chave) {
  for (var i = 0; i < (regras || []).length; i++) if (regras[i].chave === chave) return regras[i].valor;
  throw new Error('Falta a regra "' + chave + '" em Configurações.');
}

if (typeof module !== 'undefined') {
  module.exports = { preencherModelo: preencherModelo, camposFaltando: camposFaltando, textoDoModelo: textoDoModelo,
    normalizarTelefone: normalizarTelefone, linkWhatsApp: linkWhatsApp, valorDaRegra: valorDaRegra };
}
