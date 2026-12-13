/* Tela Configurações: casos que ainda não tinham teste (códigos errados, Preços, Desfazer de preço). */
const test = require('node:test');
const assert = require('node:assert');
const { appDeTeste, lerArquivo } = require('./apoio');

test('código ou regra que não existe: avisa e não grava nada', () => {
  const { app, arquivo } = appDeTeste();
  app.obterConfiguracao();
  const antes = JSON.stringify(lerArquivo(arquivo));
  const r1 = app.salvarPreco('Z99', 'materiais', '10');
  const r2 = app.salvarRegra('regra_inventada', '10');
  const r3 = app.salvarPreco('G3', 'taxa', '99');
  for (const r of [r1, r2, r3]) { assert.strictEqual(r.ok, false); assert.ok(r.erro); }
  assert.strictEqual(JSON.stringify(lerArquivo(arquivo)), antes);
});

test('preço fixo: apagar o campo volta a usar a fórmula, e Desfazer devolve o fixo', () => {
  const { app, arquivo } = appDeTeste();
  const r = app.salvarPreco('S1', 'preco_fixo', '');
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.anterior, 125);
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'S1').preco_fixo, null);
  app.salvarPreco('S1', 'preco_fixo', '125');
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'S1').preco_fixo, 125);
});

test('mudar o nome de um preço guarda o texto limpo', () => {
  const { app, arquivo } = appDeTeste();
  assert.strictEqual(app.salvarPreco('G3', 'nome', '  Closet grande  ').ok, true);
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3').nome, 'Closet grande');
});

test('confirmar e desconfirmar um preço; tabela errada é recusada', () => {
  const { app, arquivo } = appDeTeste();
  assert.strictEqual(app.confirmarValor('Preços', 'G3', true).ok, true);
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3').estimativa, false);
  assert.strictEqual(app.confirmarValor('Preços', 'G3', false).ok, true);
  assert.strictEqual(lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3').estimativa, true);
  assert.strictEqual(app.confirmarValor('Clientes', 'G3', true).ok, false);
  assert.strictEqual(app.confirmarValor('Regras', 'nao_existe', true).ok, false);
});

test('salvar uma coisa não mexe em nenhuma outra linha', () => {
  const { app, arquivo } = appDeTeste();
  app.obterConfiguracao();
  const antes = lerArquivo(arquivo);
  app.salvarRegra('consumiveis', '12');
  const depois = lerArquivo(arquivo);
  assert.deepStrictEqual(depois['Preços'], antes['Preços']);
  const outras = l => l.filter(x => x.chave !== 'consumiveis');
  assert.deepStrictEqual(outras(depois['Regras']), outras(antes['Regras']));
  assert.strictEqual(depois['Regras'].length, antes['Regras'].length);
});

test('valor errado não troca a data de atualização', () => {
  const { app, arquivo } = appDeTeste();
  app.salvarRegra('consumiveis', '12');
  const data = lerArquivo(arquivo)['Regras'].find(r => r.chave === 'consumiveis').atualizado_em;
  app.salvarRegra('consumiveis', 'abc');
  assert.strictEqual(lerArquivo(arquivo)['Regras'].find(r => r.chave === 'consumiveis').atualizado_em, data);
});

test('todas as respostas viram JSON sem perder nada (como no google.script.run)', () => {
  const { app } = appDeTeste();
  for (const r of [app.obterConfiguracao(), app.salvarPreco('G3', 'horas', '2'), app.salvarRegra('x', '1'), app.confirmarValor('Regras', 'consumiveis', true)]) {
    const texto = JSON.stringify(r);
    assert.strictEqual(JSON.stringify(JSON.parse(texto)), texto);
    assert.ok(!/undefined|NaN/.test(texto));
  }
});

test('todo preço aponta para uma taxa que existe em Regras, com valor em dinheiro', () => {
  const { app } = appDeTeste();
  const { regras, precos } = app.obterConfiguracao();
  for (const p of precos) {
    const taxa = regras.find(r => r.chave === p.taxa);
    assert.ok(taxa, p.codigo + ' usa taxa inexistente: ' + p.taxa);
    assert.strictEqual(taxa.tipo, 'dinheiro', p.codigo);
    assert.ok(p.horas > 0 && p.materiais >= 0, p.codigo);
  }
});
