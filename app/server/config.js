/**
 * config.js — funções que a tela Configurações chama (via api.chamar).
 * Usam armazem(), que no Google lê a planilha (Fase 3) e no PC lê dev/dados-locais.json.
 * Cada função devolve { ok, ... } ou { ok:false, erro } — nunca joga erro na tela.
 * protegido_ e acharPor_ estão em comum.js.
 */

function obterConfiguracao() {
  return protegido_('obterConfiguracao', function () {
    var a = armazem();
    return { ok: true, regras: a.lerTabela('Regras'), precos: a.lerTabela('Preços'), lidoEm: agoraIso_() };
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
    regra.atualizado_em = agoraIso_();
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
    preco.atualizado_em = agoraIso_();
    a.gravarLinha('Preços', 'codigo', preco);
    return { ok: true, linha: preco, anterior: anterior };
  });
}

/**
 * Salva tudo o que mudou numa regra de uma vez (valor e/ou "confirmado"):
 * uma leitura, uma gravação. Na planilha do Google isso é bem mais rápido que
 * chamar salvarRegra e confirmarValor em seguida.
 * texto = null mantém o valor; confirmado = null mantém a marca.
 */
function salvarRegraTudo(chave, texto, confirmado) {
  return protegido_('salvarRegraTudo', function () {
    var a = armazem();
    var regra = acharPor_(a.lerTabela('Regras'), 'chave', chave);
    if (!regra) return { ok: false, erro: 'Regra não encontrada: ' + chave };
    var anterior = { valor: regra.valor, estimativa: regra.estimativa };
    if (texto !== null && texto !== undefined) {
      var r = validarRegra(regra.tipo, texto);
      if (!r.ok) return r;
      regra.valor = r.valor;
    }
    if (confirmado !== null && confirmado !== undefined) regra.estimativa = !confirmado;
    regra.atualizado_em = agoraIso_();
    a.gravarLinha('Regras', 'chave', regra);
    return { ok: true, linha: regra, anterior: anterior };
  });
}

/**
 * Salva vários campos de um preço de uma vez. campos = { materiais: '325,50', horas: '2' }.
 * Confere todos antes de gravar: se um estiver errado, nada é gravado e o erro diz qual.
 */
function salvarPrecoTudo(codigo, campos, confirmado) {
  return protegido_('salvarPrecoTudo', function () {
    var a = armazem();
    var preco = acharPor_(a.lerTabela('Preços'), 'codigo', codigo);
    if (!preco) return { ok: false, erro: 'Código não encontrado: ' + codigo };
    campos = campos || {};
    var novos = {}, anterior = { estimativa: preco.estimativa };
    for (var campo in campos) {
      if (!Object.prototype.hasOwnProperty.call(campos, campo)) continue;
      var r = validarCampoPreco(campo, campos[campo]);
      if (!r.ok) return { ok: false, erro: r.erro, campo: campo };
      novos[campo] = r.valor;
    }
    for (var c in novos) { anterior[c] = preco[c] === undefined ? null : preco[c]; preco[c] = novos[c]; }
    if (confirmado !== null && confirmado !== undefined) preco.estimativa = !confirmado;
    preco.atualizado_em = agoraIso_();
    a.gravarLinha('Preços', 'codigo', preco);
    return { ok: true, linha: preco, anterior: anterior };
  });
}

/** Marca ou desmarca "estimativa" (o Lp confirma um número). */
function confirmarValor(tabela, chave, confirmado) {
  return protegido_('confirmarValor', function () {
    if (tabela !== 'Regras' && tabela !== 'Preços') return { ok: false, erro: 'Tabela inválida.' };
    var campoChave = tabela === 'Regras' ? 'chave' : 'codigo';
    var a = armazem();
    var linha = acharPor_(a.lerTabela(tabela), campoChave, chave);
    if (!linha) return { ok: false, erro: 'Não encontrado: ' + chave };
    linha.estimativa = !confirmado;
    linha.atualizado_em = agoraIso_();
    a.gravarLinha(tabela, campoChave, linha);
    return { ok: true, linha: linha };
  });
}
