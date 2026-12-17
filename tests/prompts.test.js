/* Confere skills, comandos e exemplos JSON da ponte com o Claude. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');

const SKILLS = ['qualificar-lead', 'visita-tecnica', 'proposta', 'pos-venda', 'marketing', 'regras-do-negocio'];
const COMANDOS = ['lead', 'post', 'semana', 'proxima-fase', 'nova-automacao'];
const TIPOS = ['lead', 'ficha', 'proposta', 'post', 'painel'];

function frontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  return Object.fromEntries(m[1].split('\n').map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
}
function blocosJson(texto) {
  return [...texto.matchAll(/```json\n([\s\S]*?)```/g)].map(m => m[1]);
}

test('cada skill tem name igual à pasta, description e as seções do padrão', () => {
  for (const nome of SKILLS) {
    const texto = fs.readFileSync(path.join(raiz, '.claude/skills', nome, 'SKILL.md'), 'utf8');
    const fm = frontmatter(texto);
    assert.ok(fm, nome + ': sem frontmatter');
    assert.strictEqual(fm.name, nome);
    assert.ok(fm.description && fm.description.length > 30, nome + ': description curta');
    for (const secao of ['## Objetivo', '## Entradas', '## Passos', '## Nunca faz'])
      assert.ok(texto.includes(secao), nome + ': falta ' + secao);
  }
});

test('cada comando tem description', () => {
  for (const nome of COMANDOS) {
    const fm = frontmatter(fs.readFileSync(path.join(raiz, '.claude/commands', nome + '.md'), 'utf8'));
    assert.ok(fm && fm.description, nome + ': sem description');
  }
});

test('exemplos de docs/sistema/formato-json.md são JSON válido com versao 1 e tipo conhecido', () => {
  const blocos = blocosJson(fs.readFileSync(path.join(raiz, 'docs/sistema/formato-json.md'), 'utf8'));
  const vistos = new Set();
  for (const b of blocos) {
    const obj = JSON.parse(b);
    assert.strictEqual(obj.versao, 1);
    assert.ok(TIPOS.includes(obj.tipo), 'tipo desconhecido: ' + obj.tipo);
    vistos.add(obj.tipo);
  }
  assert.deepStrictEqual([...vistos].sort(), [...TIPOS].sort(), 'falta exemplo de algum tipo');
});

test('exemplo de lead usa só códigos que existem em Preços e faixa coerente', () => {
  const precos = require('../_compartilhado/seed/precos.json');
  const codigos = new Set(precos.map(p => p.codigo));
  const lead = blocosJson(fs.readFileSync(path.join(raiz, 'docs/sistema/formato-json.md'), 'utf8'))
    .map(b => JSON.parse(b)).find(o => o.tipo === 'lead');
  for (const c of lead.produtos.concat(lead.faixa_preco.codigos)) assert.ok(codigos.has(c), 'código inexistente ' + c);
  assert.match(lead.telefone, /^\+1\d{10}$/);
  assert.ok(lead.faixa_preco.min <= lead.faixa_preco.max);
  assert.ok(lead.primeira_resposta.en && lead.primeira_resposta.pt);
});
