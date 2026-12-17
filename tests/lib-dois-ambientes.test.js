/* Prova que cada arquivo de app/lib roda igual no Node (require) e no Apps Script (global, sem module). */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { montar, DESTINO } = require('../dev/gerar-ui-lib');

const LIB = path.join(__dirname, '..', 'app', 'lib');
const arquivos = fs.readdirSync(LIB).filter(f => f.endsWith('.js'));

for (const f of arquivos) {
  test('lib/' + f + ' roda no Node e no Apps Script com o mesmo resultado', () => {
    const codigo = fs.readFileSync(path.join(LIB, f), 'utf8');
    assert.ok(!/\brequire\s*\(/.test(codigo), 'lib/ não pode usar require (o Apps Script não tem)');
    assert.ok(!/^\s*(import|export)\s/m.test(codigo), 'lib/ não pode usar import/export');

    const doNode = require(path.join(LIB, f));
    const ctx = vm.createContext({});
    vm.runInContext(codigo, ctx, { filename: f });
    assert.strictEqual(ctx.module, undefined);

    for (const nome of Object.keys(doNode)) {
      if (typeof doNode[nome] === 'function') {
        assert.strictEqual(typeof ctx[nome], 'function', nome + ' tem que existir como função global');
      }
    }
  });
}

test('validacao.js dá o mesmo resultado nos dois ambientes', () => {
  const codigo = fs.readFileSync(path.join(LIB, 'validacao.js'), 'utf8');
  const doNode = require(path.join(LIB, 'validacao.js'));
  const ctx = vm.createContext({});
  vm.runInContext(codigo, ctx);
  const casos = [['pct', '10'], ['dinheiro', '1,45'], ['lista', '3, 7, 10'], ['numero', 'abc']];
  for (const [tipo, texto] of casos) {
    assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.validarRegra(tipo, texto))), doNode.validarRegra(tipo, texto));
  }
});

test('app/ui/lib.html está atualizado (rode: node dev/gerar-ui-lib.js)', () => {
  assert.strictEqual(fs.readFileSync(DESTINO, 'utf8'), montar());
});
