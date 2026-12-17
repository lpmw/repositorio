/**
 * gerar-ui-lib.js — copia app/lib/*.js para app/ui/lib.html, para a tela usar
 * as mesmas funções (formatar, validar, calcular) que o servidor usa.
 * O Apps Script não deixa a tela ler arquivos .js, por isso a cópia.
 * Uso: node dev/gerar-ui-lib.js   (os testes avisam se esquecer)
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, '..', 'app');
const DESTINO = path.join(APP, 'ui', 'lib.html');

function montar() {
  const arquivos = fs.readdirSync(path.join(APP, 'lib')).filter(f => f.endsWith('.js')).sort();
  let saida = '<!-- GERADO por dev/gerar-ui-lib.js a partir de app/lib/. Não edite aqui. -->\n';
  for (const f of arquivos) {
    saida += '<script>\n/* ---- lib/' + f + ' ---- */\n' + fs.readFileSync(path.join(APP, 'lib', f), 'utf8') + '\n</script>\n';
  }
  return saida;
}

if (require.main === module) {
  fs.writeFileSync(DESTINO, montar());
  console.log('Gerado: app/ui/lib.html');
}

module.exports = { montar, DESTINO };
