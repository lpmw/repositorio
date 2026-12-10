/**
 * config.js — funções que a tela Configurações chama (via api.chamar).
 * Usam armazem(), que no Google lê a planilha (Fase 3) e no PC lê dev/dados-locais.json.
 * Cada função devolve { ok, ... } ou { ok:false, erro } — nunca joga erro na tela.
 */

function obterConfiguracao() {
  return protegido_('obterConfiguracao', function () {
    var a = armazem();
    return { ok: true, regras: a.lerTabela('Regras'), precos: a.lerTabela('Preços'), lidoEm: new Date().toISOString() };
  });
}

/** Salva o valor de uma regra. Devolve o valor anterior para o botão Desfazer. */
function salvarRegra(chave, texto) {
  return protegido_('salvarRegra', function () {
    var a = armazem();
    var regras = a.lerTabela('Regras');
    var regra = acharPor_(regras, 'chave', chave);
    if (!regra) return { ok: false, erro: 'Regra não encontrada: ' + chave };
    var r = validarRegra(regra.tipo, texto);
    if (!r.ok) return r;
    var anterior = regra.valor;
    regra.valor = r.valor;
    regra.atualizado_em = new Date().toISOString();
    a.gravarLinha('Regras', 'chave', regra);
    return { ok: true, linha: regra, anterior: anterior };
  });
}

/** Salva um campo de um preço (nome, materiais, horas, preco_fixo). */
function salvarPreco(codigo, campo, texto) {
  return protegido_('salvarPreco', function () {
    var a = armazem();
    var precos = a.lerTabela('Preços');
    var preco = acharPor_(precos, 'codigo', codigo);
    if (!preco) return { ok: false, erro: 'Código não encontrado: ' + codigo };
    var r = validarCampoPreco(campo, texto);
    if (!r.ok) return r;
    var anterior = preco[campo];
    preco[campo] = r.valor;
    preco.atualizado_em = new Date().toISOString();
    a.gravarLinha('Preços', 'codigo', preco);
    return { ok: true, linha: preco, anterior: anterior };
  });
}

/** Marca ou desmarca "estimativa" (o Lp confirma um número). */
function confirmarValor(tabela, chave, confirmado) {
  return protegido_('confirmarValor', function () {
    var campoChave = tabela === 'Regras' ? 'chave' : 'codigo';
    if (tabela !== 'Regras' && tabela !== 'Preços') return { ok: false, erro: 'Tabela inválida.' };
    var a = armazem();
    var linha = acharPor_(a.lerTabela(tabela), campoChave, chave);
    if (!linha) return { ok: false, erro: 'Não encontrado: ' + chave };
    linha.estimativa = !confirmado;
    linha.atualizado_em = new Date().toISOString();
    a.gravarLinha(tabela, campoChave, linha);
    return { ok: true, linha: linha };
  });
}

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
