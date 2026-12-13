/**
 * carregar-app.js — carrega app/lib e app/server num contexto isolado,
 * do mesmo jeito que o Apps Script faz (tudo global, sem require).
 * Este é o "substituto do google.script.run": o servidor de prévia chama
 * as funções deste contexto quando a tela usa api.chamar().
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const APP = path.join(__dirname, '..', 'app');

function listarJs(pasta) {
  return fs.readdirSync(path.join(APP, pasta)).filter(f => f.endsWith('.js')).sort().map(f => path.join(APP, pasta, f));
}

function carregarApp(armazem) {
  const contexto = vm.createContext({ console, Date, Math, JSON });
  contexto.armazem = () => armazem;
  for (const arquivo of [...listarJs('lib'), ...listarJs('server')]) {
    vm.runInContext(fs.readFileSync(arquivo, 'utf8'), contexto, { filename: arquivo });
  }
  return contexto;
}

/** Muda quando algum .js de app/lib ou app/server é editado, criado ou apagado. */
function assinaturaApp() {
  return [...listarJs('lib'), ...listarJs('server')]
    .map(f => f + ':' + fs.statSync(f).mtimeMs).join('|');
}

/** Igual ao google.script.run: só funções públicas (sem _ no fim) podem ser chamadas. */
function podeChamar(contexto, nome) {
  return /^[a-zA-Z][a-zA-Z0-9]*$/.test(nome) && typeof contexto[nome] === 'function' && !['doGet', 'incluir', 'armazem'].includes(nome);
}

module.exports = { carregarApp, podeChamar, assinaturaApp, APP };
