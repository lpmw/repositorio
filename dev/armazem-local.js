/**
 * armazem-local.js — faz o papel da planilha no modo local.
 * Lê e grava dev/dados-locais.json. Na 1ª vez, cria o arquivo a partir do seed
 * (_compartilhado/seed) e dos dados fictícios (dev/dados-ficticios.json).
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');

function criarArmazemLocal(arquivo) {
  arquivo = arquivo || path.join(__dirname, 'dados-locais.json');

  function ler() {
    if (!fs.existsSync(arquivo)) {
      const inicial = dadosIniciais();
      gravar(inicial);
      return inicial;
    }
    return JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  }

  function gravar(dados) {
    const tmp = arquivo + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(dados, null, 2) + '\n');
    fs.renameSync(tmp, arquivo); // grava inteiro ou não grava
  }

  return {
    arquivo,
    lerTabela(nome) {
      const dados = ler();
      if (!dados[nome]) throw new Error('Aba não existe: ' + nome);
      return dados[nome];
    },
    gravarLinha(nome, campoChave, linha) {
      const dados = ler();
      const tabela = dados[nome];
      if (!tabela) throw new Error('Aba não existe: ' + nome);
      const i = tabela.findIndex(l => String(l[campoChave]) === String(linha[campoChave]));
      if (i === -1) tabela.push(linha); else tabela[i] = linha;
      gravar(dados);
    },
    registrarLog(funcao, mensagem) {
      const dados = ler();
      dados.Log = dados.Log || [];
      dados.Log.push({ quando: new Date().toISOString(), funcao, mensagem: String(mensagem).slice(0, 2000) });
      gravar(dados);
    }
  };
}

function dadosIniciais() {
  const lerJson = p => JSON.parse(fs.readFileSync(path.join(RAIZ, p), 'utf8'));
  const ficticios = lerJson('dev/dados-ficticios.json');
  return Object.assign({
    'Regras': lerJson('_compartilhado/seed/regras.json'),
    'Preços': lerJson('_compartilhado/seed/precos.json'),
    'Log': []
  }, ficticios.abas || {});
}

module.exports = { criarArmazemLocal, dadosIniciais };
