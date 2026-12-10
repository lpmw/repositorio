/* Confere o seed contra a seção 14 do plano-negocio. */
const test = require('node:test');
const assert = require('node:assert');
const regras = require('../_compartilhado/seed/regras.json');
const precos = require('../_compartilhado/seed/precos.json');
const { validarRegra } = require('../app/lib/validacao.js');

const CHAVES_PLANO = ['consumiveis', 'margem_material', 'taxa_hora_e0_e1', 'taxa_hora_e2', 'minimo_visita', 'fracao_hora',
  'milhas_gratis', 'valor_milha', 'raio_max_mi', 'arredondar', 'validade_dias', 'sinal_pct', 'pagamento_integral_ate',
  'visita_medicao', 'visita_gratis_acima', 'alerta_valor_contrato', 'imposto_pct', 'reserva_pct', 'reinvest_pct',
  'resposta_meta_h', 'resposta_max_h', 'followup_proposta_dias', 'posvenda_dias', 'arquivar_dias',
  'garantia_produto_meses', 'garantia_instalacao_dias', 'sales_tax_pct'];

test('todas as regras da seção 14 estão no seed, sem repetição', () => {
  const chaves = regras.map(r => r.chave);
  for (const c of CHAVES_PLANO) assert.ok(chaves.includes(c), 'falta regra ' + c);
  assert.strictEqual(new Set(chaves).size, chaves.length);
});

test('valores do plano', () => {
  const val = Object.fromEntries(regras.map(r => [r.chave, r.valor]));
  assert.strictEqual(val.taxa_hora_e0_e1, 65);
  assert.strictEqual(val.taxa_hora_e2, 75);
  assert.strictEqual(val.minimo_visita, 125);
  assert.strictEqual(val.valor_milha, 1.45);
  assert.strictEqual(val.consumiveis, 0.10);
  assert.strictEqual(val.margem_material, 0.25);
  assert.strictEqual(val.imposto_pct + val.reserva_pct + val.reinvest_pct, 0.5, 'sobra 50% para o Lp');
});

test('toda regra tem tipo válido, descrição, origem e começa como estimativa', () => {
  for (const r of regras) {
    assert.ok(['pct', 'dinheiro', 'numero', 'lista', 'texto'].includes(r.tipo), r.chave);
    assert.ok(r.descricao && r.fonte && r.grupo, r.chave);
    assert.strictEqual(r.estimativa, true, r.chave);
    const textoTela = r.tipo === 'pct' ? String(r.valor * 100) : String(r.valor);
    assert.ok(validarRegra(r.tipo, textoTela).ok, 'valor inválido em ' + r.chave);
  }
});

test('todos os códigos da tabela estão nos Preços', () => {
  const codigos = precos.map(p => p.codigo);
  for (const c of ['S1', 'S2', 'S3-P', 'S3-M', 'S3-G', 'S4', 'S5', 'S6', 'S7', 'S8',
    'P1-24', 'P1', 'P1-48', 'P2', 'P3', 'G1', 'G2', 'G3', 'C1', 'C+FT', 'C+GAV']) {
    assert.ok(codigos.includes(c), 'falta ' + c);
  }
  assert.strictEqual(new Set(codigos).size, codigos.length);
});

test('taxa pelo tipo de produto: S e P a $65, G e C a $75 (decisão do Lp, 10/12/2026)', () => {
  for (const p of precos) {
    const esperada = /^[SP]/.test(p.codigo) ? 'taxa_hora_e0_e1' : 'taxa_hora_e2';
    assert.strictEqual(p.taxa, esperada, p.codigo);
    assert.ok(regras.some(r => r.chave === p.taxa));
  }
});

test('só S1 e S5 têm preço fixo', () => {
  const fixos = precos.filter(p => p.preco_fixo !== null).map(p => p.codigo).sort();
  assert.deepStrictEqual(fixos, ['S1', 'S5']);
});
