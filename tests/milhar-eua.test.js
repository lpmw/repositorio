/*
 * Regra decidida em 13/12/2026 (negócio nos EUA): vírgula ou ponto seguido de
 * exatamente 3 dígitos é milhar; com 1 ou 2 dígitos é decimal.
 * Marcados como "todo" até a correção do lerNumero entrar (thread de otimização):
 * rodam e mostram o resultado, mas não quebram a suíte. Quem corrigir, tire o { todo }.
 */
const test = require('node:test');
const assert = require('node:assert');
const v = require('../app/lib/validacao.js');

const PENDENTE = { todo: 'esperando a correção do lerNumero' };

test('um separador com 3 dígitos depois é milhar', PENDENTE, () => {
  assert.strictEqual(v.lerNumero('1,450'), 1450);
  assert.strictEqual(v.lerNumero('$1,450'), 1450);
  assert.strictEqual(v.lerNumero('1.450'), 1450);
  assert.strictEqual(v.lerNumero('12,500'), 12500);
  assert.strictEqual(v.validarRegra('dinheiro', '$1,450').valor, 1450);
  assert.strictEqual(v.validarCampoPreco('materiais', '2,300').valor, 2300);
});

test('com 1 ou 2 dígitos depois continua decimal', PENDENTE, () => {
  assert.strictEqual(v.lerNumero('1,45'), 1.45);
  assert.strictEqual(v.lerNumero('1.45'), 1.45);
  assert.strictEqual(v.lerNumero('1,5'), 1.5);
  assert.strictEqual(v.lerNumero('$1,450.50'), 1450.5);
  assert.strictEqual(v.lerNumero('1.450,50'), 1450.5);
});

test('começando com 0 não pode ser milhar: "0,125" é decimal', PENDENTE, () => {
  assert.strictEqual(v.lerNumero('0,125'), 0.125);
  assert.strictEqual(v.lerNumero('0.125'), 0.125);
});

test('tela → salvar continua dando o mesmo valor quando há 3 casas decimais', PENDENTE, () => {
  // valorParaTela não pode mostrar "1,125" (seria lido como 1125)
  assert.strictEqual(v.validarRegra('numero', v.valorParaTela('numero', 1.125)).valor, 1.125);
  assert.strictEqual(v.validarRegra('numero', v.valorParaTela('numero', 1.375)).valor, 1.375);
  assert.strictEqual(v.validarRegra('numero', v.valorParaTela('numero', 2.3333)).valor, 2.3333);
});
