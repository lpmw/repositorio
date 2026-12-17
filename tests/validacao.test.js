const test = require('node:test');
const assert = require('node:assert');
const v = require('../app/lib/validacao.js');

test('lerNumero aceita vírgula, ponto, $ e milhar', () => {
  assert.strictEqual(v.lerNumero('1,45'), 1.45);
  assert.strictEqual(v.lerNumero('1.45'), 1.45);
  assert.strictEqual(v.lerNumero('$ 65'), 65);
  assert.strictEqual(v.lerNumero('1.180,50'), 1180.5);
  assert.strictEqual(v.lerNumero('1,180.50'), 1180.5);
  assert.strictEqual(v.lerNumero('10%'), 10);
  assert.strictEqual(v.lerNumero(''), null);
  assert.strictEqual(v.lerNumero('doze'), null);
  assert.strictEqual(v.lerNumero(null), null);
});

test('regra em porcentagem: digita 10, guarda 0,10', () => {
  assert.deepStrictEqual(v.validarRegra('pct', '10'), { ok: true, valor: 0.1 });
  assert.deepStrictEqual(v.validarRegra('pct', '6,5'), { ok: true, valor: 0.065 });
  assert.strictEqual(v.validarRegra('pct', '150').ok, false);
});

test('regra em dinheiro e número', () => {
  assert.deepStrictEqual(v.validarRegra('dinheiro', '75'), { ok: true, valor: 75 });
  assert.deepStrictEqual(v.validarRegra('dinheiro', '1,4567'), { ok: true, valor: 1.46 });
  assert.deepStrictEqual(v.validarRegra('dinheiro', '1,456'), { ok: true, valor: 1456 }); // 3 dígitos = milhar
  assert.strictEqual(v.validarRegra('dinheiro', '-5').ok, false);
  assert.strictEqual(v.validarRegra('numero', '').ok, false);
  assert.strictEqual(v.validarRegra('tipo-que-nao-existe', '1').ok, false);
});

test('regra em lista de dias', () => {
  assert.deepStrictEqual(v.validarRegra('lista', '3, 7 ,10'), { ok: true, valor: '3,7,10' });
  assert.strictEqual(v.validarRegra('lista', '3, 7.5').ok, false);
  assert.strictEqual(v.validarRegra('lista', '').ok, false);
});

test('campos de preço', () => {
  assert.deepStrictEqual(v.validarCampoPreco('materiais', '42,50'), { ok: true, valor: 42.5 });
  assert.deepStrictEqual(v.validarCampoPreco('preco_fixo', ''), { ok: true, valor: null });
  assert.deepStrictEqual(v.validarCampoPreco('preco_fixo', '125'), { ok: true, valor: 125 });
  assert.strictEqual(v.validarCampoPreco('horas', '0').ok, false);
  assert.strictEqual(v.validarCampoPreco('nome', '  ').ok, false);
  assert.strictEqual(v.validarCampoPreco('taxa', '99').ok, false, 'taxa muda em Regras, não no preço');
});

test('valorParaTela mostra do jeito que o Lp lê', () => {
  assert.strictEqual(v.valorParaTela('pct', 0.1), '10');
  assert.strictEqual(v.valorParaTela('pct', 0.065), '6,5');
  assert.strictEqual(v.valorParaTela('dinheiro', 65), '65,00');
  assert.strictEqual(v.valorParaTela('dinheiro', 1.45), '1,45');
  assert.strictEqual(v.valorParaTela('numero', 0.25), '0,25');
  assert.strictEqual(v.valorParaTela('numero', 15), '15');
  assert.strictEqual(v.valorParaTela('lista', '3,7,10'), '3, 7, 10');
  assert.strictEqual(v.valorParaTela('dinheiro_ou_vazio', null), '');
});

test('o que a tela mostra, salvo de novo, dá o mesmo valor (Desfazer funciona)', () => {
  for (const [tipo, valor] of [['pct', 0.065], ['dinheiro', 1.45], ['numero', 0.6], ['lista', '2,30,365']]) {
    assert.strictEqual(v.validarRegra(tipo, v.valorParaTela(tipo, valor)).valor, valor);
  }
});
