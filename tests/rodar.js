/**
 * rodar.js — roda todos os testes (arquivos tests/*.test.js), sem pacotes.
 * Uso: node tests/rodar.js
 */
const fs = require('fs');
const path = require('path');
fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort()
  .forEach(f => require(path.join(__dirname, f)));
