/* Funções novas de 13/12/2026: faixa rápida, pós-venda, 3 opções, rota do dia, cópia de segurança. */
const test = require('node:test');
const assert = require('node:assert');
const { appDeTeste } = require('./apoio');
const regrasSeed = require('../_compartilhado/seed/regras.json');
const precosSeed = require('../_compartilhado/seed/precos.json');
const mensagensSeed = require('../_compartilhado/seed/mensagens.json');
const { completarComSeed, dadosIniciais } = require('../dev/armazem-local');

const limpo = x => JSON.parse(JSON.stringify(x));

test('faixa rápida: 3 prateleiras S4 ficam no mínimo de visita ($125) e a folga de 20% dá $150', () => {
  const { app } = appDeTeste();
  const r = limpo(app.calcularFaixaRapida([{ codigo: 'S4', qtd: 3 }], 'pt', 'Maria', '(407) 555-0123'));
  assert.strictEqual(r.ok, true, r.erro);
  assert.strictEqual(r.subtotal, 117); // 3 × 0,6 h × $65
  assert.strictEqual(r.usouMinimoVisita, true);
  assert.strictEqual(r.minimo, 125);
  assert.strictEqual(r.maximo, 150);
  assert.strictEqual(r.texto, '$125–$150');
  assert.match(r.mensagem.texto, /^Oi Maria, aqui é o Lp da Wong/);
  assert.match(r.mensagem.texto, /\$125–\$150\.$/);
  assert.ok(r.mensagem.link.startsWith('https://wa.me/14075550123?text='));
  assert.deepStrictEqual(r.mensagem.faltando, []);
});

test('faixa rápida: prateleira P1 segue a fórmula da seção 3 e arredonda a $5', () => {
  const { app } = appDeTeste();
  // 40 × 1,10 × 1,25 + 2 × 65 = 185 → mínimo 185, máximo 185 × 1,2 = 222 → 225
  const r = limpo(app.calcularFaixaRapida([{ codigo: 'P1', qtd: 1 }], 'en', 'John'));
  assert.strictEqual(r.minimo, 185);
  assert.strictEqual(r.maximo, 225);
  assert.match(r.mensagem.texto, /^Hi John, this is Lp/);
  assert.ok(r.mensagem.link.startsWith('https://wa.me/?text='), 'sem telefone abre o WhatsApp para escolher');
});

test('faixa rápida: preço fixo (S5) e erros simples', () => {
  const { app } = appDeTeste();
  assert.strictEqual(app.calcularFaixaRapida([{ codigo: 'S5', qtd: 2 }], 'pt').minimo, 240);
  assert.strictEqual(app.calcularFaixaRapida([{ codigo: 'XX', qtd: 1 }], 'pt').ok, false);
  assert.strictEqual(app.calcularFaixaRapida([{ codigo: 'S5', qtd: 0 }], 'pt').ok, false);
});

test('faixa rápida: muda a folga em Configurações e a faixa acompanha', () => {
  const { app } = appDeTeste();
  assert.strictEqual(app.salvarRegra('faixa_folga_pct', '10').ok, true);
  assert.strictEqual(app.calcularFaixaRapida([{ codigo: 'P1', qtd: 1 }], 'pt').maximo, 205); // 203,5 → 205
});

test('pós-venda: 2, 30 e 365 dias com a mensagem certa e aviso de link de avaliação', () => {
  const { app } = appDeTeste();
  const r = limpo(app.obterAgendaPosVenda('2026-12-30', 'pt', 'Ana', 'closet', '4075550123'));
  assert.strictEqual(r.ok, true, r.erro);
  assert.deepStrictEqual(r.itens.map(i => [i.data, i.uso]), [
    ['2027-01-01', 'avaliacao'], ['2027-01-29', 'checar_uso'], ['2027-12-30', 'revisao']]);
  assert.strictEqual(r.semLinkAvaliacao, true);
  assert.deepStrictEqual(r.itens[0].mensagem.faltando, ['{link}']);
  assert.match(r.itens[2].mensagem.texto, /1 ano que instalamos o seu closet/);
  assert.strictEqual(app.salvarRegra('link_avaliacao', 'https://g.page/r/teste/review').ok, true);
  const r2 = limpo(app.obterAgendaPosVenda('2026-12-30', 'en', 'Ana', 'closet'));
  assert.strictEqual(r2.semLinkAvaliacao, false);
  assert.match(r2.itens[0].mensagem.texto, /https:\/\/g\.page\/r\/teste\/review$/);
  assert.strictEqual(app.obterAgendaPosVenda('30/12/2026', 'pt').ok, false);
});

test('3 opções: Recomendada no meio, Básica −20%, Premium +30%, nunca abaixo do mínimo', () => {
  const { app } = appDeTeste();
  const r = limpo(app.calcularTresOpcoes('1200'));
  assert.deepStrictEqual(r.opcoes.map(o => [o.nomePt, o.preco]), [['Básica', 960], ['Recomendada', 1200], ['Premium', 1560]]);
  assert.strictEqual(r.algumaComAlerta, false);
  const baixo = limpo(app.calcularTresOpcoes('130'));
  assert.strictEqual(baixo.opcoes[0].preco, 125, 'Básica não fica abaixo do mínimo de visita');
  const alto = limpo(app.calcularTresOpcoes('2000'));
  assert.strictEqual(alto.opcoes[2].preco, 2600);
  assert.strictEqual(alto.opcoes[2].alertaLicenca, true);
  assert.strictEqual(app.calcularTresOpcoes('abc').ok, false);
});

test('rota do dia: link do Maps com paradas na ordem e limite de 10', () => {
  const { app } = appDeTeste();
  const r = limpo(app.montarRotaDoDia('', '123 Main St, Orlando, FL\n\n456 Oak Ave, Winter Park, FL\n789 Pine Rd, Kissimmee, FL'));
  assert.strictEqual(r.ok, true);
  const u = new URL(r.url);
  assert.strictEqual(u.searchParams.get('destination'), '789 Pine Rd, Kissimmee, FL');
  assert.strictEqual(u.searchParams.get('waypoints'), '123 Main St, Orlando, FL|456 Oak Ave, Winter Park, FL');
  assert.strictEqual(u.searchParams.get('origin'), null, 'sem partida o Maps usa onde a pessoa está');
  const muitos = limpo(app.montarRotaDoDia('Casa', Array.from({ length: 12 }, (_, i) => 'Rua ' + i).join('\n')));
  assert.strictEqual(muitos.paradas.length, 10);
  assert.ok(muitos.avisos[0].includes('Rua 10; Rua 11'));
  assert.strictEqual(app.montarRotaDoDia('', '  \n ').ok, false);
});

test('cópia de segurança: guarda e apaga as mais antigas além da regra copias_manter', () => {
  const { app } = appDeTeste();
  assert.strictEqual(app.salvarRegra('copias_manter', '2').ok, true);
  for (let i = 0; i < 3; i++) {
    const r = app.fazerCopiaSeguranca();
    assert.strictEqual(r.ok, true, r.erro);
    assert.match(r.nome, /^Wong CRM - cópia \d{4}-\d{2}-\d{2}$/);
  }
  const l = limpo(app.listarCopiasSeguranca());
  assert.strictEqual(l.copias.length, 2);
  assert.strictEqual(l.semanalLigada, false);
  assert.strictEqual(app.ligarCopiaSemanal().ok, false, 'semanal só no Google');
});

test('copiasParaApagar fica com as mais novas', () => {
  const { app } = appDeTeste();
  const apagar = limpo(app.copiasParaApagar([{ id: 'a', criadaEm: '2026-01-01' }, { id: 'c', criadaEm: '2026-03-01' }, { id: 'b', criadaEm: '2026-02-01' }], 2));
  assert.deepStrictEqual(apagar.map(c => c.id), ['a']);
});

test('dados de teste antigos ganham as regras e mensagens novas sem perder edições', () => {
  const antigos = limpo(dadosIniciais());
  delete antigos.Mensagens;
  antigos.Regras = antigos.Regras.filter(r => r.chave !== 'faixa_folga_pct');
  antigos.Regras[0].valor = 0.2; // edição do Lp
  const d = completarComSeed(antigos);
  assert.strictEqual(d.Mensagens.length, mensagensSeed.length);
  assert.ok(d.Regras.some(r => r.chave === 'faixa_folga_pct'));
  assert.strictEqual(d.Regras[0].valor, 0.2);
});

test('seed de mensagens: EN e PT em cada uso, sem repetição', () => {
  const usos = mensagensSeed.map(m => m.uso);
  assert.strictEqual(new Set(usos).size, usos.length);
  for (const m of mensagensSeed) assert.ok(m.en && m.pt && m.descricao, m.uso);
  for (const u of ['primeira_resposta', 'avaliacao', 'checar_uso', 'revisao', 'opcao_basica', 'opcao_melhor', 'opcao_premium']) assert.ok(usos.includes(u), u);
  assert.ok(precosSeed.length && regrasSeed.some(r => r.chave === 'opcao_premium_pct'));
});
