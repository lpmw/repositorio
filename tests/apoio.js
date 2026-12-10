/* Apoio dos testes: armazém num arquivo temporário e app carregado como no Apps Script. */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { criarArmazemLocal } = require('../dev/armazem-local');
const { carregarApp } = require('../dev/carregar-app');

function appDeTeste() {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'wong-'));
  const armazem = criarArmazemLocal(path.join(pasta, 'dados.json'));
  return { armazem, app: carregarApp(armazem), arquivo: armazem.arquivo };
}

function lerArquivo(arquivo) { return JSON.parse(fs.readFileSync(arquivo, 'utf8')); }

module.exports = { appDeTeste, lerArquivo };
