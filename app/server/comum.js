/**
 * comum.js — ajudantes que todas as funções do servidor usam.
 * Função terminada em _ é privada: a tela não consegue chamar.
 */

/** Acha a linha cujo campo tem o valor (compara como texto). */
function acharPor_(linhas, campo, valor) {
  for (var i = 0; i < linhas.length; i++) if (String(linhas[i][campo]) === String(valor)) return linhas[i];
  return null;
}

/** Roda a função e, se der erro, registra na aba Log e devolve mensagem simples. */
function protegido_(nome, fn) {
  try {
    return fn();
  } catch (e) {
    try { armazem().registrarLog(nome, String(e && e.stack || e)); } catch (e2) { /* sem log */ }
    return { ok: false, erro: 'Algo deu errado (' + nome + '). O erro foi salvo no Log.' };
  }
}

function agoraIso_() { return new Date().toISOString(); }
