/* Regressão da leitura oficial de novembro, incluindo precisão e contingência. */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path');
const dir = path.resolve(__dirname, '..');
const ctx = { window: {}, console, Map, Set };
ctx.window.HUB = ctx.HUB = { sources: { fonte: () => ({ url: '' }) } };
vm.createContext(ctx);
for (const f of ['precisao-dte.js', 'contingencia.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'carga.js'), 'utf8').replace('window.ENG = {', 'window.lerDTE = engLerDTE; window.ENG = {'), ctx);
const rows = ctx.window.ENG_CONTINGENCIA.dte, d = ctx.window.lerDTE(rows);
let checks = 0;
function eq(actual, expected) { assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`); checks++; }
assert.equal(d.meses.at(-1), '2026-11'); checks++;
eq(d.etr.Total.get('2026-11'), 259706.434);
eq(d.etr.Total.get('2026-10'), 271764.07);
eq(d.etr.Caju.get('2026-11'), 97095.594);
eq(d.biogas['CTR Seropédica'].get('2026-11'), 15327072);
eq(d.biogas['Para purificação'].get('2026-11'), 9946584);
eq(d.chorume['Gerado no CTR'].get('2026-11'), 106673);
eq(d.chorume['Acumulado no CTR'].get('2026-11'), 243774);
eq(d.selUtil.get('2026-11'), 63.7973409386403);
eq(d.frotaContr['Coleta domiciliar e comunidades'].get('2026-11'), 74.2593388038115);
eq(d.pas123.Total.get('2026-11'), 50.9883017345704);
eq(d.pas45.Total.get('2026-11'), 83.17572892040977);
eq(d.propria['Em operação'].get('2026-11'), 14);
eq(d.predial.Refrigeração.get('2026-11'), 21);
for (const k of d.meses.filter(k => k >= '2025-11')) {
 const stations = ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'].map(n => d.etr[n].get(k));
 if (stations.every(v => v !== null)) eq(stations.reduce((a,b) => a+b, 0), d.etr.Total.get(k));
}
// A correção de precisão só pode valer se a fonte ainda coincidir com seu arredondamento.
const edited = JSON.parse(JSON.stringify(rows)), idx = edited.findIndex(r => r[0] === 'ETR Caju - t');
edited[idx][19] = '97.100';
eq(ctx.window.lerDTE(edited).etr.Caju.get('2026-11'), 97100);
assert.equal(ctx.window.ENG_CONTINGENCIA.dteLidoEm, '2026-12-16'); checks++;
console.log(`${checks} verificações DTE novembro: aprovadas.`);
