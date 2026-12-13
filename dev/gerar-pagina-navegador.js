/**
 * gerar-pagina-navegador.js — monta UM arquivo HTML com o app inteiro para testar
 * só no navegador, sem instalar nada. Os dados ficam no próprio navegador
 * (localStorage), começando pelo seed. Mesmo código de app/lib, app/server e app/ui.
 * Uso: node dev/gerar-pagina-navegador.js [saida.html]
 */
const fs = require('fs');
const path = require('path');
const { montarPagina } = require('./servidor-previa');
const { dadosIniciais } = require('./armazem-local');

const APP = path.join(__dirname, '..', 'app');

function montar() {
  const servidor = fs.readdirSync(path.join(APP, 'server'))
    .filter(f => f.endsWith('.js') && f !== 'rotas.js').sort()
    .map(f => '/* ---- server/' + f + ' ---- */\n' + fs.readFileSync(path.join(APP, 'server', f), 'utf8')).join('\n');

  const seed = JSON.stringify(dadosIniciais()).replace(/</g, '\\u003c');

  const armazemNavegador = `<script>
/* Modo navegador: a "planilha" fica no armazenamento deste navegador. */
var DADOS_INICIAIS = ${seed};
var armazem = (function () {
  var CHAVE = 'wong.dados.v1', memoria = null;
  function ler() {
    if (memoria) return memoria;
    try { var s = localStorage.getItem(CHAVE); if (s) return (memoria = completar(JSON.parse(s))); } catch (e) {}
    return (memoria = JSON.parse(JSON.stringify(DADOS_INICIAIS)));
  }
  /* Dados antigos de teste ganham as abas e linhas novas do seed, sem perder o que o Lp editou. */
  function completar(d) {
    var chaves = { 'Regras': 'chave', 'Preços': 'codigo', 'Mensagens': 'uso' };
    Object.keys(chaves).forEach(function (aba) {
      var seed = DADOS_INICIAIS[aba] || [];
      if (!d[aba]) { d[aba] = JSON.parse(JSON.stringify(seed)); return; }
      var tem = {}; d[aba].forEach(function (l) { tem[String(l[chaves[aba]])] = 1; });
      seed.forEach(function (l) { if (!tem[String(l[chaves[aba]])]) d[aba].push(JSON.parse(JSON.stringify(l))); });
    });
    return d;
  }
  function gravar(d) { memoria = d; try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) {} }
  var a = {
    lerTabela: function (nome) { var d = ler(); if (!d[nome]) throw new Error('Aba não existe: ' + nome); return JSON.parse(JSON.stringify(d[nome])); },
    gravarLinha: function (nome, campo, linha) {
      var d = ler(), t = d[nome]; if (!t) throw new Error('Aba não existe: ' + nome);
      var i = t.findIndex(function (l) { return String(l[campo]) === String(linha[campo]); });
      if (i === -1) t.push(linha); else t[i] = linha; gravar(d);
    },
    registrarLog: function (f, m) { var d = ler(); d.Log = d.Log || []; d.Log.push({ quando: new Date().toISOString(), funcao: f, mensagem: String(m).slice(0, 2000) }); gravar(d); },
    fazerCopia: function (nome) {
      var lista = a.listarCopias(), id = String(Date.now());
      try { localStorage.setItem('wong.copia.' + id, JSON.stringify({ nome: nome, criadaEm: new Date().toISOString(), dados: ler() })); } catch (e) { throw new Error('Sem espaço no navegador para a cópia.'); }
      lista.push(id); localStorage.setItem('wong.copias', JSON.stringify(lista.map(function (c) { return c.id || c; })));
      return id;
    },
    listarCopias: function () {
      var ids = []; try { ids = JSON.parse(localStorage.getItem('wong.copias')) || []; } catch (e) {}
      return ids.map(function (id) { var c = {}; try { c = JSON.parse(localStorage.getItem('wong.copia.' + id)) || {}; } catch (e) {} return { id: id, nome: c.nome, criadaEm: c.criadaEm }; })
        .filter(function (c) { return c.criadaEm; });
    },
    apagarCopia: function (id) {
      localStorage.removeItem('wong.copia.' + id);
      var ids = []; try { ids = JSON.parse(localStorage.getItem('wong.copias')) || []; } catch (e) {}
      localStorage.setItem('wong.copias', JSON.stringify(ids.filter(function (x) { return String(x) !== String(id); })));
    },
    recomecar: function () { memoria = null; try { localStorage.removeItem(CHAVE); localStorage.removeItem('wong.config'); } catch (e) {} }
  };
  return function () { return a; };
})();
${servidor}
</script>`;

  const apiNavegador = `<script>
/* Troca a porta do servidor: chama as funções de server/ aqui mesmo. */
api = { cache: api.cache, modo: 'navegador', chamar: function (nome) {
  var args = Array.prototype.slice.call(arguments, 1);
  return new Promise(function (ok, falha) {
    setTimeout(function () {
      try { if (typeof window[nome] !== 'function' || /_$/.test(nome)) throw new Error('Função não existe: ' + nome); ok(JSON.parse(JSON.stringify(window[nome].apply(null, args)))); }
      catch (e) { falha(e); }
    }, 0);
  });
} };
</script>`;

  let html = montarPagina();
  const marcaApi = '<script>\n/**\n * api.chamar';
  const i = html.indexOf(marcaApi);
  if (i < 0) throw new Error('Não achei o api.html na página');
  const fimApi = html.indexOf('</script>', i) + '</script>'.length;
  html = html.slice(0, i) + armazemNavegador + '\n' + html.slice(i, fimApi) + '\n' + apiNavegador + html.slice(fimApi);
  html = html.replace('<title>Wong Cabinets &amp; Closets</title>',
    '<title>Wong Cabinets &amp; Closets</title>\n  <meta name="claude:search" content="App de gestão de uma marcenaria, em português, para celular e PC. Tem navegação inferior com Hoje, Funil, Novo, Financeiro e Mais, uma tela de Configurações para editar preços e regras com etiqueta de estimativa e botão Desfazer, e Ferramentas com faixa de preço rápida, proposta com 3 opções, pós-venda, rota do dia e cópia de segurança. Visual azul-marinho com destaque cor de madeira.">');
  return html;
}

if (require.main === module) {
  const saida = process.argv[2] || path.join(__dirname, '..', 'saidas', 'app-navegador.html');
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  fs.writeFileSync(saida, montar());
  console.log('Gerado: ' + saida);
}

module.exports = { montar };
