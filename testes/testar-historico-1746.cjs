'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {prepare} = require('../automacao/preparar-historico-1746.cjs');
const {window} = vm.createContext({window:{}});
vm.runInNewContext(fs.readFileSync('1746-historico/data.js', 'utf8'), {window});
const history = JSON.parse(JSON.stringify(window.HIST1746_V4));
const original = JSON.stringify(history);
assert.equal(JSON.stringify(prepare(history)), original);
assert.deepEqual(history.matrix.map(row => row[0]), ['Jul','Ago','Set','Out','Nov','Jan–Nov']);
const pruning = history.periods.november.subtipos.filter(row => /Avaliação de poda de árvores em logradouro/.test(row.nome));
assert.equal(pruning.length, 1);
assert.deepEqual([pruning[0].c2025, pruning[0].c2026, pruning[0].o2025, pruning[0].o2026], [1666,1738,238,278]);
for (const period of Object.values(history.periods)) {
  for (const dim of ['tipos','aps','gerencias','bairros','subtipos']) {
    for (const row of period[dim]) {
      if (row.status !== 'taxa') {
        assert.equal(row.rate2025, null);
        assert.equal(row.rate2026, null);
      } else {
        assert(row.c2025 >= 20 && row.c2026 >= 20);
        assert(Number.isFinite(row.rate2025) && Number.isFinite(row.rate2026));
      }
    }
  }
}
console.log('Histórico 1746: consolidação e validade aprovadas.');
