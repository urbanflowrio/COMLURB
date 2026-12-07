'use strict';

const fs = require('node:fs');

const dimensions = ['tipos', 'aps', 'gerencias', 'bairros', 'subtipos'];
const pruning = 'Manejo arbóreo › Avaliação de poda de árvores em logradouro';
const countFields = ['c2025', 'c2026', 'o2025', 'o2026'];
const periodLabels = {
  july: 'Jul', august: 'Ago', september: 'Set', october: 'Out',
  november: 'Nov', accumulated: 'Jan–Nov',
};

function consolidatePruning(rows) {
  const aliases = rows.filter(row => [pruning, pruning + ' (180 dias)'].includes(row.nome));
  if (aliases.length < 2) return rows;
  const merged = {nome: pruning};
  for (const key of countFields) {
    merged[key] = aliases.every(row => Number.isSafeInteger(row[key]))
      ? aliases.reduce((total, row) => total + row[key], 0)
      : null;
  }
  const {c2025, c2026, o2025, o2026} = merged;
  Object.assign(merged, {
    cdif: c2025 === null || c2026 === null ? null : c2026 - c2025,
    odif: o2025 === null || o2026 === null ? null : o2026 - o2025,
    cvar: c2025 > 0 && c2026 !== null ? c2026 / c2025 - 1 : null,
    ovar: o2025 > 0 && o2026 !== null ? o2026 / o2025 - 1 : null,
    status: 'volume', reason: 'Rótulos consolidados para comparar volumes; pareamento de taxas sujeito a validação.',
  });
  return rows.filter(row => !aliases.includes(row)).concat(merged);
}

function classify(row) {
  const result = {...row};
  if (row.status === 'taxa') {
    if (/^papeleira$/i.test(row.nome)) {
      result.reason = 'Mudança na série de Chamados de Papeleira sem causa confirmada. Taxa suprimida por comparabilidade.';
    } else if (!Number.isSafeInteger(row.c2025) || !Number.isSafeInteger(row.c2026)
      || row.c2025 < 20 || row.c2026 < 20
      || !Number.isFinite(row.rate2025) || !Number.isFinite(row.rate2026)) {
      result.reason = 'Denominador ausente ou com menos de 20 chamados em pelo menos um ano.';
    } else if (row.rate2025 > 1000 || row.rate2026 > 1000) {
      result.reason = 'Razão superior a mil em pelo menos um ano; verificar os universos antes de interpretar a comparação.';
    }
    if (result.reason !== row.reason) result.status = 'volume';
  }
  if (result.status !== 'taxa') result.rate2025 = result.rate2026 = null;
  return result;
}

function prepare(data) {
  for (const period of Object.values(data.periods)) {
    period.subtipos = consolidatePruning(period.subtipos);
    for (const dimension of dimensions) period[dimension] = period[dimension].map(classify);
  }
  data.matrix = Object.entries(periodLabels).filter(([key]) => data.periods[key]).map(([key, label]) => [
    label,
    'Taxa',
    ...dimensions.map(dimension => {
      const statuses = new Set(data.periods[key][dimension].map(row => row.status));
      return ['taxa', 'volume', 'sempar'].filter(status => statuses.has(status))
        .map(status => ({taxa:'Taxa', volume:'Volume', sempar:'Sem par'})[status]).join(' / ');
    }),
  ]);
  return data;
}

if (require.main === module) {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) throw new Error('Informe o agregado de entrada e o arquivo de saída.');
  const prefix = 'window.HIST1746_V4=';
  const text = fs.readFileSync(input, 'utf8').trim();
  if (!text.startsWith(prefix)) throw new Error('Agregado do Histórico incompatível.');
  const data = JSON.parse(text.slice(prefix.length).replace(/;$/, ''));
  fs.writeFileSync(output, prefix + JSON.stringify(prepare(data)) + ';\n');
}

module.exports = {prepare};
