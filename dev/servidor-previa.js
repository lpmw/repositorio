/**
 * servidor-previa.js — abre o app no navegador do PC e do celular (mesma Wi-Fi).
 * Uso: node dev/servidor-previa.js        (porta 8080; outra: PORTA=3000 node dev/servidor-previa.js)
 * Node puro, sem pacotes.
 */
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { criarArmazemLocal } = require('./armazem-local');
const { carregarApp, podeChamar, APP } = require('./carregar-app');

const PORTA = Number(process.env.PORTA) || 8080;

/** Monta o index.html trocando <?!= incluir('ui/x') ?> pelo conteúdo, como o Apps Script faz. */
function montarPagina() {
  const ler = nome => fs.readFileSync(path.join(APP, nome + '.html'), 'utf8');
  return ler('ui/index').replace(/<\?!=\s*incluir\('([^']+)'\)\s*;?\s*\?>/g, (_, nome) => ler(nome));
}

function responder(res, status, tipo, corpo) {
  res.writeHead(status, { 'Content-Type': tipo + '; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(corpo);
}

function criarServidor(armazem) {
  return http.createServer((req, res) => tratar(armazem, req, res));
}

function tratar(armazem, req, res) {
  try {
    if (req.method === 'GET' && (req.url === '/' || req.url.startsWith('/?'))) {
      return responder(res, 200, 'text/html', montarPagina());
    }
    const m = req.url.match(/^\/api\/([A-Za-z0-9]+)$/);
    if (req.method === 'POST' && m) {
      let corpo = '';
      req.on('data', c => { corpo += c; if (corpo.length > 1e6) req.destroy(); });
      req.on('end', () => {
        // recarrega o código a cada chamada: editou o arquivo, já vale
        const app = carregarApp(armazem);
        if (!podeChamar(app, m[1])) return responder(res, 404, 'application/json', JSON.stringify({ erroServidor: 'Função não existe: ' + m[1] }));
        let args = [];
        try { args = corpo ? JSON.parse(corpo) : []; } catch (e) { return responder(res, 400, 'application/json', JSON.stringify({ erroServidor: 'JSON inválido' })); }
        try {
          const resultado = app[m[1]].apply(null, Array.isArray(args) ? args : [args]);
          responder(res, 200, 'application/json', JSON.stringify(resultado === undefined ? null : resultado));
        } catch (e) {
          console.error(e);
          responder(res, 500, 'application/json', JSON.stringify({ erroServidor: String(e.message || e) }));
        }
      });
      return;
    }
    responder(res, 404, 'text/plain', 'Não encontrado');
  } catch (e) {
    console.error(e);
    responder(res, 500, 'text/plain', 'Erro: ' + e.message);
  }
}

module.exports = { criarServidor, montarPagina };

if (require.main === module) {
  const armazem = criarArmazemLocal();
  const servidor = criarServidor(armazem);
  servidor.on('error', e => {
    if (e.code === 'EADDRINUSE') console.error('A porta ' + PORTA + ' já está em uso. Feche a outra janela da prévia ou rode: PORTA=8081 node dev/servidor-previa.js');
    else console.error(e);
    process.exit(1);
  });
  servidor.listen(PORTA, '0.0.0.0', () => {
    const ips = Object.values(os.networkInterfaces()).flat()
      .filter(i => i && i.family === 'IPv4' && !i.internal).map(i => i.address);
    console.log('\nWong Cabinets & Closets · prévia local\n');
    console.log('  No PC:      http://localhost:' + PORTA);
    ips.forEach(ip => console.log('  No celular: http://' + ip + ':' + PORTA + '   (mesma Wi-Fi)'));
    console.log('\n  Dados em: ' + path.relative(process.cwd(), armazem.arquivo));
    console.log('  Para parar: Ctrl+C\n');
  });
}
