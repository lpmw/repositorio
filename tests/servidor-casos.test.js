/* Servidor de prévia e página do navegador: pedidos errados e página única. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { criarServidor } = require('../dev/servidor-previa');
const { criarArmazemLocal } = require('../dev/armazem-local');
const { montar } = require('../dev/gerar-pagina-navegador');

async function comServidor(fn) {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'wong-srv2-'));
  const servidor = criarServidor(criarArmazemLocal(path.join(pasta, 'dados.json')));
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
  try { await fn('http://127.0.0.1:' + servidor.address().port); } finally { servidor.close(); }
}

test('pedidos errados recebem resposta clara, sem derrubar o servidor', async () => {
  await comServidor(async base => {
    assert.strictEqual((await fetch(base + '/api/obterConfiguracao', { method: 'POST', body: '{quebrado' })).status, 400);
    assert.strictEqual((await fetch(base + '/api/obterConfiguracao')).status, 404, 'GET na API não vale');
    assert.strictEqual((await fetch(base + '/nada')).status, 404);
    assert.strictEqual((await fetch(base + '/api/../segredo', { method: 'POST' })).status, 404);
    assert.strictEqual((await fetch(base + '/api/armazem', { method: 'POST' })).status, 404);
    assert.strictEqual((await fetch(base + '/?x=1')).status, 200);
    const r = await (await fetch(base + '/api/salvarRegra', { method: 'POST', body: JSON.stringify(['consumiveis', 'abc']) })).json();
    assert.strictEqual(r.ok, false);
    assert.ok(r.erro);
    const ok = await fetch(base + '/api/obterConfiguracao', { method: 'POST' });
    assert.strictEqual(ok.status, 200, 'continua no ar depois dos erros');
  });
});

test('página do navegador: arquivo único, sem incluir() e com o seed dentro', () => {
  const html = montar();
  assert.ok(!html.includes('<?'));
  assert.ok(html.includes('DADOS_INICIAIS'));
  assert.ok(html.includes('function salvarPreco'));
  assert.ok(!/<script[^>]+src=/.test(html), 'não pode depender de arquivo externo');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.ok(scripts.length >= 3);
  for (const s of scripts) assert.doesNotThrow(() => new vm.Script(s), 'script com erro de sintaxe');
});
