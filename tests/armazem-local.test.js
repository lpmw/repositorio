/* O "armazém" local faz o papel da planilha: cria do seed, grava inteiro, registra Log. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { criarArmazemLocal } = require('../dev/armazem-local');

const novo = () => criarArmazemLocal(path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wong-arm-')), 'dados.json'));

test('primeira leitura cria o arquivo a partir do seed', () => {
  const a = novo();
  assert.ok(!fs.existsSync(a.arquivo));
  const regras = a.lerTabela('Regras');
  assert.ok(fs.existsSync(a.arquivo));
  assert.deepStrictEqual(regras, JSON.parse(fs.readFileSync(path.join(__dirname, '..', '_compartilhado', 'seed', 'regras.json'), 'utf8')));
});

test('aba que não existe dá erro claro', () => {
  const a = novo();
  assert.throws(() => a.lerTabela('Inexistente'), /Aba não existe/);
  assert.throws(() => a.gravarLinha('Inexistente', 'id', { id: 1 }), /Aba não existe/);
});

test('gravarLinha troca a linha certa ou acrescenta uma nova', () => {
  const a = novo();
  const total = a.lerTabela('Preços').length;
  const g3 = a.lerTabela('Preços').find(p => p.codigo === 'G3');
  a.gravarLinha('Preços', 'codigo', Object.assign({}, g3, { horas: 9 }));
  assert.strictEqual(a.lerTabela('Preços').length, total);
  assert.strictEqual(a.lerTabela('Preços').find(p => p.codigo === 'G3').horas, 9);
  a.gravarLinha('Preços', 'codigo', { codigo: 'NOVO1', nome: 'Teste' });
  assert.strictEqual(a.lerTabela('Preços').length, total + 1);
});

test('gravação não deixa arquivo temporário para trás', () => {
  const a = novo();
  a.registrarLog('teste', 'oi');
  assert.ok(!fs.existsSync(a.arquivo + '.tmp'));
  assert.doesNotThrow(() => JSON.parse(fs.readFileSync(a.arquivo, 'utf8')));
});

test('Log guarda quando, função e mensagem cortada em 2000 letras', () => {
  const a = novo();
  a.registrarLog('salvarRegra', 'x'.repeat(5000));
  const log = a.lerTabela('Log');
  assert.strictEqual(log.length, 1);
  assert.strictEqual(log[0].funcao, 'salvarRegra');
  assert.strictEqual(log[0].mensagem.length, 2000);
  assert.ok(!isNaN(Date.parse(log[0].quando)));
});

test('dois armazéns no mesmo arquivo veem o que o outro gravou', () => {
  const a = novo();
  const b = criarArmazemLocal(a.arquivo);
  a.registrarLog('f', 'm');
  assert.strictEqual(b.lerTabela('Log').length, 1);
});
