/* Casos de borda do que o Lp digita: limites, milhar, formatos estranhos. */
const test = require('node:test');
const assert = require('node:assert');
const v = require('../app/lib/validacao.js');

test('lerNumero: milhar repetido e número começando com ponto', () => {
  assert.strictEqual(v.lerNumero('2,000,000'), 2000000);
  assert.strictEqual(v.lerNumero('2.000.000'), 2000000);
  assert.strictEqual(v.lerNumero('$12,500.75'), 12500.75);
  assert.strictEqual(v.lerNumero('.5'), 0.5);
  assert.strictEqual(v.lerNumero(' 10 % '), 10);
  assert.strictEqual(v.lerNumero(42), 42);
});

test('lerNumero recusa o que não é número claro', () => {
  for (const s of ['1,2,3', '1.2.3', '12,34,567', '1e3', 'Infinity', '5 6', '--5', '$', '%', '   ']) {
    assert.strictEqual(v.lerNumero(s), null, JSON.stringify(s));
  }
  assert.strictEqual(v.lerNumero(NaN), null);
  assert.strictEqual(v.lerNumero(Infinity), null);
  assert.strictEqual(v.lerNumero(undefined), null);
});

test('porcentagem: 0 e 100 valem, fora disso não', () => {
  assert.deepStrictEqual(v.validarRegra('pct', '0'), { ok: true, valor: 0 });
  assert.deepStrictEqual(v.validarRegra('pct', '100'), { ok: true, valor: 1 });
  assert.deepStrictEqual(v.validarRegra('pct', '7,25%'), { ok: true, valor: 0.0725 });
  assert.strictEqual(v.validarRegra('pct', '100,01').ok, false);
  assert.strictEqual(v.validarRegra('pct', '-1').ok, false);
  assert.strictEqual(v.validarRegra('pct', 'dez').ok, false);
});

test('dinheiro arredonda a 2 casas sem erro de centavo', () => {
  assert.strictEqual(v.validarRegra('dinheiro', '1,0050').valor, 1.01); // "1,005" agora é 1005 (milhar)
  assert.strictEqual(v.validarRegra('dinheiro', '0,1').valor, 0.1);
  assert.strictEqual(v.validarRegra('dinheiro', '$1,180.50').valor, 1180.5);
  assert.strictEqual(v.validarRegra('dinheiro', '0').ok, true);
});

test('lista de dias: aceita ponto e vírgula e espaços, recusa negativo', () => {
  assert.deepStrictEqual(v.validarRegra('lista', '3;7;10'), { ok: true, valor: '3,7,10' });
  assert.deepStrictEqual(v.validarRegra('lista', '3 7 10'), { ok: true, valor: '3,7,10' });
  assert.deepStrictEqual(v.validarRegra('lista', '0'), { ok: true, valor: '0' });
  assert.strictEqual(v.validarRegra('lista', '3, -7').ok, false);
  assert.strictEqual(v.validarRegra('lista', '3, sete').ok, false);
});

test('texto: tira espaços das pontas e recusa vazio', () => {
  assert.deepStrictEqual(v.validarRegra('texto', '  Orlando  '), { ok: true, valor: 'Orlando' });
  assert.strictEqual(v.validarRegra('texto', null).ok, false);
});

test('toda mensagem de erro é em português e não vazia', () => {
  const erros = [v.validarRegra('pct', 'x'), v.validarRegra('pct', '-1'), v.validarRegra('pct', '200'),
    v.validarRegra('lista', ''), v.validarRegra('texto', ''), v.validarCampoPreco('horas', '0'), v.validarCampoPreco('xyz', '1')];
  for (const e of erros) {
    assert.strictEqual(e.ok, false);
    assert.ok(typeof e.erro === 'string' && e.erro.length > 5, JSON.stringify(e));
  }
});

test('preço: horas e materiais com vírgula, preço fixo com espaço é "sem preço fixo"', () => {
  assert.deepStrictEqual(v.validarCampoPreco('horas', '1,5'), { ok: true, valor: 1.5 });
  assert.deepStrictEqual(v.validarCampoPreco('preco_fixo', '   '), { ok: true, valor: null });
  assert.deepStrictEqual(v.validarCampoPreco('preco_fixo', null), { ok: true, valor: null });
  assert.strictEqual(v.validarCampoPreco('preco_fixo', '-10').ok, false);
  assert.strictEqual(v.validarCampoPreco('materiais', 'muito').ok, false);
  for (const campo of ['codigo', 'categoria', 'estimativa', 'fonte']) assert.strictEqual(v.validarCampoPreco(campo, '1').ok, false, campo);
});

test('valorParaTela: números grandes, vazios e texto', () => {
  assert.strictEqual(v.valorParaTela('dinheiro', 1234.5), '1234,50');
  assert.strictEqual(v.valorParaTela('pct', 0), '0');
  assert.strictEqual(v.valorParaTela('pct', 1), '100');
  assert.strictEqual(v.valorParaTela('numero', 1.23456), '1,2346');
  assert.strictEqual(v.valorParaTela('dinheiro', ''), '');
  assert.strictEqual(v.valorParaTela('dinheiro', undefined), '');
  assert.strictEqual(v.valorParaTela('texto', 'Orlando'), 'Orlando');
});

test('ida e volta tela → salvar → tela não muda o valor, para muitos valores', () => {
  const casos = { pct: [0, 0.01, 0.065, 0.0725, 0.1, 0.25, 1], dinheiro: [0, 0.01, 1.45, 65, 75, 125, 1180.5, 99999.99],
    numero: [0.25, 0.6, 1, 1.5, 15, 2.3333] };
  for (const tipo of Object.keys(casos)) {
    for (const valor of casos[tipo]) {
      assert.strictEqual(v.validarRegra(tipo, v.valorParaTela(tipo, valor)).valor, valor, tipo + ' ' + valor);
    }
  }
});
