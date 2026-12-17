/* Servidor de prévia: monta a página e responde como o google.script.run. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { criarServidor, montarPagina } = require('../dev/servidor-previa');
const { criarArmazemLocal } = require('../dev/armazem-local');

test('a página monta sem nenhum incluir() pendente', () => {
  const html = montarPagina();
  assert.ok(!html.includes('<?'), 'sobrou marcação do Apps Script');
  assert.ok(html.includes('Wong Cabinets &amp; Closets'));
  for (const t of ['Hoje', 'Funil', 'Novo', 'Financeiro', 'Mais']) assert.ok(html.includes('<span>' + t + '</span>'), 'falta ' + t);
});

test('todo arquivo incluído existe em app/ui', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'app', 'ui', 'index.html'), 'utf8');
  const nomes = [...index.matchAll(/incluir\('([^']+)'\)/g)].map(m => m[1]);
  assert.ok(nomes.length >= 6);
  for (const n of nomes) assert.ok(fs.existsSync(path.join(__dirname, '..', 'app', n + '.html')), n);
});

test('API local: chama função pública, recusa privada e desconhecida', async () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'wong-srv-'));
  const servidor = criarServidor(criarArmazemLocal(path.join(pasta, 'dados.json')));
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
  const base = 'http://127.0.0.1:' + servidor.address().port;
  const chamar = (nome, args) => fetch(base + '/api/' + nome, { method: 'POST', body: JSON.stringify(args || []) });
  try {
    const pagina = await fetch(base + '/');
    assert.strictEqual(pagina.status, 200);

    const cfg = await (await chamar('obterConfiguracao')).json();
    assert.strictEqual(cfg.ok, true);

    const salvo = await (await chamar('salvarPreco', ['P1', 'horas', '2,5'])).json();
    assert.strictEqual(salvo.ok, true);
    assert.strictEqual(salvo.linha.horas, 2.5);

    assert.strictEqual((await chamar('protegido_')).status, 404);
    assert.strictEqual((await chamar('doGet')).status, 404);
    assert.strictEqual((await chamar('naoExiste')).status, 404);
  } finally {
    servidor.close();
  }
});
