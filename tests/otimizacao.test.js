/* Melhorias de desempenho: salvar tudo de uma vez, acentos na prévia, caches do modo local. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { appDeTeste, lerArquivo } = require('./apoio');
const { criarServidor } = require('../dev/servidor-previa');
const { criarArmazemLocal } = require('../dev/armazem-local');

function contarGravacoes(armazem) {
  const original = armazem.gravarLinha;
  const contador = { n: 0 };
  armazem.gravarLinha = function () { contador.n++; return original.apply(this, arguments); };
  return contador;
}

test('salvarRegraTudo muda valor e "confirmado" com uma gravação só', () => {
  const { app, armazem, arquivo } = appDeTeste();
  const gravacoes = contarGravacoes(armazem);
  const r = app.salvarRegraTudo('valor_milha', '2,10', true);
  assert.strictEqual(r.ok, true);
  assert.strictEqual(gravacoes.n, 1);
  assert.strictEqual(r.anterior.valor, 1.45);
  assert.strictEqual(r.anterior.estimativa, true);
  const salva = lerArquivo(arquivo)['Regras'].find(x => x.chave === 'valor_milha');
  assert.strictEqual(salva.valor, 2.1);
  assert.strictEqual(salva.estimativa, false);
});

test('salvarRegraTudo com null mantém o que não mudou', () => {
  const { app } = appDeTeste();
  const antes = app.obterConfiguracao().regras.find(x => x.chave === 'valor_milha');
  const r = app.salvarRegraTudo('valor_milha', null, false);
  assert.strictEqual(r.linha.valor, antes.valor);
  assert.strictEqual(r.linha.estimativa, true);
  assert.strictEqual(app.salvarRegraTudo('valor_milha', 'abc', null).ok, false);
  assert.strictEqual(app.salvarRegraTudo('nao_existe', '1', null).ok, false);
});

test('salvarPrecoTudo grava vários campos de uma vez e devolve os anteriores', () => {
  const { app, armazem, arquivo } = appDeTeste();
  const gravacoes = contarGravacoes(armazem);
  const r = app.salvarPrecoTudo('G3', { materiais: '325,50', horas: '3' }, true);
  assert.strictEqual(r.ok, true);
  assert.strictEqual(gravacoes.n, 1);
  assert.strictEqual(r.anterior.materiais, 380);
  const g3 = lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3');
  assert.strictEqual(g3.materiais, 325.5);
  assert.strictEqual(g3.horas, 3);
  assert.strictEqual(g3.estimativa, false);
});

test('salvarPrecoTudo não grava nada se um campo estiver errado', () => {
  const { app, armazem, arquivo } = appDeTeste();
  armazem.lerTabela('Preços');
  const gravacoes = contarGravacoes(armazem);
  const r = app.salvarPrecoTudo('G3', { materiais: '400', horas: 'abc' }, null);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.campo, 'horas');
  assert.strictEqual(gravacoes.n, 0);
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3').materiais, 380);
  assert.strictEqual(app.salvarPrecoTudo('G3', { taxa: '1' }, null).ok, false);
});

test('armazém local vê edição feita à mão no arquivo e não deixa a memória ser mudada por fora', () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'wong-arm-'));
  const armazem = criarArmazemLocal(path.join(pasta, 'dados.json'));
  const regras = armazem.lerTabela('Regras');
  regras[0].valor = 999; // mudar a cópia não muda o armazém
  assert.notStrictEqual(armazem.lerTabela('Regras')[0].valor, 999);

  const dados = JSON.parse(fs.readFileSync(armazem.arquivo, 'utf8'));
  dados['Regras'][0].descricao = 'Editado no Bloco de Notas';
  fs.writeFileSync(armazem.arquivo, JSON.stringify(dados, null, 2) + '\n');
  assert.strictEqual(armazem.lerTabela('Regras')[0].descricao, 'Editado no Bloco de Notas');
});

test('prévia: acentos chegam inteiros mesmo quando o pedido vem em pedaços', async () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'wong-utf-'));
  const servidor = criarServidor(criarArmazemLocal(path.join(pasta, 'dados.json')));
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
  const porta = servidor.address().port;
  try {
    const corpo = Buffer.from(JSON.stringify(['P1', { nome: 'Prateleira de ação' }, null]), 'utf8');
    const meio = corpo.indexOf(Buffer.from('ç')) + 1; // corta o "ç" ao meio
    const http = require('http');
    const resposta = await new Promise((ok, falha) => {
      const req = http.request({ host: '127.0.0.1', port: porta, path: '/api/salvarPrecoTudo', method: 'POST',
        headers: { 'Content-Length': corpo.length } }, res => {
        let t = ''; res.setEncoding('utf8'); res.on('data', c => { t += c; }); res.on('end', () => ok(JSON.parse(t)));
      });
      req.on('error', falha);
      req.write(corpo.subarray(0, meio));
      setTimeout(() => req.end(corpo.subarray(meio)), 20);
    });
    assert.strictEqual(resposta.ok, true);
    assert.strictEqual(resposta.linha.nome, 'Prateleira de ação');
  } finally {
    servidor.close();
  }
});

test('valores com milhar: "1.180" e "$1,210" não viram centavos', () => {
  const { lerNumero, validarRegra } = require('../app/lib/validacao');
  const casos = { '1.180': 1180, '$1,210': 1210, '1.234.567': 1234567, '1,450.00': 1450, '1.450,00': 1450,
    '1,45': 1.45, '1.45': 1.45, '0,250': 0.25, '12.3456': 12.3456, '1,2,3': null, '1.2.3': null };
  for (const [texto, esperado] of Object.entries(casos)) assert.strictEqual(lerNumero(texto), esperado, texto);
  assert.strictEqual(validarRegra('dinheiro', '$1,210').valor, 1210);
});
