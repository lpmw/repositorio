/* Funções da tela Configurações, rodando como no Apps Script (contexto isolado), gravando num arquivo temporário. */
const test = require('node:test');
const assert = require('node:assert');
const { appDeTeste, lerArquivo } = require('./apoio');

test('obterConfiguracao devolve Regras e Preços do seed', () => {
  const { app } = appDeTeste();
  const r = app.obterConfiguracao();
  assert.strictEqual(r.ok, true);
  assert.ok(r.regras.length >= 27);
  assert.ok(r.precos.some(p => p.codigo === 'G3'));
});

test('editar um preço grava no arquivo (o "pronto quando" da Fase 1)', () => {
  const { app, arquivo } = appDeTeste();
  const r = app.salvarPreco('G3', 'materiais', '325,50');
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.anterior, 380);
  const g3 = lerArquivo(arquivo)['Preços'].find(p => p.codigo === 'G3');
  assert.strictEqual(g3.materiais, 325.5);
  assert.ok(g3.atualizado_em);
});

test('editar uma regra em porcentagem grava em decimal', () => {
  const { app, arquivo } = appDeTeste();
  assert.strictEqual(app.salvarRegra('margem_material', '30').ok, true);
  assert.strictEqual(lerArquivo(arquivo)['Regras'].find(r => r.chave === 'margem_material').valor, 0.3);
});

test('valor inválido não grava e explica o erro', () => {
  const { app, arquivo } = appDeTeste();
  const r = app.salvarRegra('minimo_visita', 'cento e vinte');
  assert.strictEqual(r.ok, false);
  assert.match(r.erro, /número/);
  assert.strictEqual(lerArquivo(arquivo)['Regras'].find(x => x.chave === 'minimo_visita').valor, 125);
  assert.strictEqual(app.salvarPreco('XX', 'horas', '1').ok, false);
  assert.strictEqual(app.salvarRegra('nao_existe', '1').ok, false);
});

test('Desfazer: salvar o valor anterior volta ao original', () => {
  const { app } = appDeTeste();
  const r = app.salvarRegra('valor_milha', '2');
  app.salvarRegra('valor_milha', app.valorParaTela('dinheiro', r.anterior));
  assert.strictEqual(app.obterConfiguracao().regras.find(x => x.chave === 'valor_milha').valor, 1.45);
});

test('confirmar um número tira a marca de estimativa', () => {
  const { app } = appDeTeste();
  assert.strictEqual(app.confirmarValor('Regras', 'taxa_hora_e2', true).linha.estimativa, false);
  assert.strictEqual(app.confirmarValor('Preços', 'C1', true).linha.estimativa, false);
  assert.strictEqual(app.confirmarValor('Preços', 'C1', false).linha.estimativa, true);
  assert.strictEqual(app.confirmarValor('Leads', 'x', true).ok, false);
});

test('erro inesperado vai para a aba Log e a tela recebe mensagem simples', () => {
  const { app, armazem, arquivo } = appDeTeste();
  armazem.lerTabela('Regras'); // cria o arquivo
  const original = armazem.gravarLinha;
  armazem.gravarLinha = () => { throw new Error('disco cheio'); };
  const r = app.salvarRegra('arredondar', '10');
  armazem.gravarLinha = original;
  assert.strictEqual(r.ok, false);
  assert.match(r.erro, /Log/);
  const log = lerArquivo(arquivo).Log;
  assert.strictEqual(log.length, 1);
  assert.match(log[0].mensagem, /disco cheio/);
});
