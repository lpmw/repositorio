/**
 * ferramentas.js — funções novas (13/12/2026): faixa rápida, pós-venda, 3 opções, rota do dia
 * e cópia de segurança semanal. Leem Regras, Preços e Mensagens por armazem().
 */

function dadosFerramentas_() {
  var a = armazem();
  var mensagens = [];
  try { mensagens = a.lerTabela('Mensagens'); } catch (e) { /* aba ainda não criada */ }
  return { regras: a.lerTabela('Regras'), precos: a.lerTabela('Preços'), mensagens: mensagens };
}

/** Monta o texto de um modelo e o link wa.me. Devolve também o que ficou faltando. */
function montarMensagem_(d, uso, idioma, campos, telefone) {
  var modelo = textoDoModelo(d.mensagens, uso, idioma);
  if (modelo === null) return { texto: '', link: '', faltando: ['modelo "' + uso + '"'] };
  var dados = Object.assign({ Lp: valorDaRegra(d.regras, 'nome_assinatura') }, campos || {});
  var texto = preencherModelo(modelo, dados);
  return { texto: texto, link: linkWhatsApp(telefone, texto), faltando: camposFaltando(texto) };
}

/** Faixa de preço rápida + 1ª resposta pronta. itens: [{codigo, qtd}] */
function calcularFaixaRapida(itens, idioma, nome, telefone) {
  return protegido_('calcularFaixaRapida', function () {
    var d = dadosFerramentas_();
    var r = faixaRapida(itens, d.regras, d.precos);
    if (!r.ok) return r;
    r.mensagem = montarMensagem_(d, 'primeira_resposta', idioma, { nome: nome, faixa: r.texto }, telefone);
    return r;
  });
}

/** Agenda do pós-venda com a mensagem de cada contato. */
function obterAgendaPosVenda(dataInstalacao, idioma, nome, produto, telefone) {
  return protegido_('obterAgendaPosVenda', function () {
    var d = dadosFerramentas_();
    var r = agendaPosVenda(dataInstalacao, d.regras);
    if (!r.ok) return r;
    var link = String(valorDaRegra(d.regras, 'link_avaliacao') || '');
    var semLink = !/^https?:\/\//i.test(link);
    r.itens.forEach(function (i) {
      i.mensagem = montarMensagem_(d, i.uso, idioma, { nome: nome, produto: produto, link: semLink ? '' : link }, telefone);
    });
    r.semLinkAvaliacao = semLink;
    return r;
  });
}

/** Proposta com 3 opções a partir do preço do meio. */
function calcularTresOpcoes(precoMeio) {
  return protegido_('calcularTresOpcoes', function () {
    var d = dadosFerramentas_();
    var r = tresOpcoes(lerNumero(precoMeio), d.regras);
    if (!r.ok) return r;
    r.opcoes.forEach(function (o) {
      o.nomePt = textoDoModelo(d.mensagens, o.uso, 'pt') || o.uso;
      o.nomeEn = textoDoModelo(d.mensagens, o.uso, 'en') || o.uso;
    });
    return r;
  });
}

/** Link do Google Maps com as visitas do dia (um endereço por linha). */
function montarRotaDoDia(partida, enderecosTexto) {
  return protegido_('montarRotaDoDia', function () {
    return linkRotaDoDia(partida, String(enderecosTexto || '').split(/\r?\n/));
  });
}

/**
 * Cópia de segurança. No Google: copia a planilha para a pasta "Wong CRM - cópias" no Drive
 * e apaga as mais antigas que passam da regra copias_manter. No PC/teste: usa o armazém local.
 */
function fazerCopiaSeguranca() {
  return protegido_('fazerCopiaSeguranca', function () {
    var manter = Number(valorDaRegra(armazem().lerTabela('Regras'), 'copias_manter'));
    var hoje = typeof Utilities !== 'undefined'
      ? Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd')
      : new Date().toISOString().slice(0, 10);
    var nome = nomeCopia(hoje);
    var copias;
    if (typeof SpreadsheetApp !== 'undefined' && typeof DriveApp !== 'undefined') {
      var origem = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
      var pasta = pastaCopias_();
      origem.makeCopy(nome, pasta);
      copias = [];
      var it = pasta.getFiles();
      while (it.hasNext()) { var f = it.next(); copias.push({ id: f.getId(), criadaEm: f.getDateCreated().toISOString(), nome: f.getName() }); }
      var apagar = copiasParaApagar(copias, manter);
      apagar.forEach(function (c) { DriveApp.getFileById(c.id).setTrashed(true); });
      return { ok: true, nome: nome, guardadas: copias.length - apagar.length, apagadas: apagar.length };
    }
    var a = armazem();
    if (!a.fazerCopia) return { ok: false, erro: 'Cópia de segurança não disponível neste modo.' };
    a.fazerCopia(nome);
    copias = a.listarCopias();
    var velhas = copiasParaApagar(copias, manter);
    velhas.forEach(function (c) { a.apagarCopia(c.id); });
    return { ok: true, nome: nome, guardadas: copias.length - velhas.length, apagadas: velhas.length };
  });
}

/** Lista as cópias guardadas (mais nova primeiro). */
function listarCopiasSeguranca() {
  return protegido_('listarCopiasSeguranca', function () {
    var copias;
    if (typeof DriveApp !== 'undefined' && typeof SpreadsheetApp !== 'undefined') {
      copias = [];
      var it = pastaCopias_().getFiles();
      while (it.hasNext()) { var f = it.next(); copias.push({ id: f.getId(), criadaEm: f.getDateCreated().toISOString(), nome: f.getName() }); }
    } else {
      var a = armazem();
      copias = a.listarCopias ? a.listarCopias() : [];
    }
    copias.sort(function (x, y) { return x.criadaEm < y.criadaEm ? 1 : -1; });
    return { ok: true, copias: copias, semanalLigada: gatilhoCopiaExiste_() };
  });
}

/** Liga a cópia toda semana (domingo, 3 h da manhã). Só no Google (Fase 3). */
function ligarCopiaSemanal() {
  return protegido_('ligarCopiaSemanal', function () {
    if (typeof ScriptApp === 'undefined') return { ok: false, erro: 'A cópia automática liga quando o app estiver no Google (Fase 3). Aqui use "Fazer cópia agora".' };
    if (gatilhoCopiaExiste_()) return { ok: true, jaEstava: true };
    ScriptApp.newTrigger('fazerCopiaSeguranca').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(3).create();
    return { ok: true };
  });
}

function gatilhoCopiaExiste_() {
  if (typeof ScriptApp === 'undefined') return false;
  return ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'fazerCopiaSeguranca'; });
}

function pastaCopias_() {
  var nome = 'Wong CRM - cópias';
  var pastas = DriveApp.getFoldersByName(nome);
  return pastas.hasNext() ? pastas.next() : DriveApp.createFolder(nome);
}
