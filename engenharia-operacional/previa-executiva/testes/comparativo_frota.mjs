// Comparativo do leitor da frota: parser oficial (HUB.format.toNumber) x parser corrigido da prévia x complemento auditado.
// Uso: node comparativo_frota.mjs <pasta com coleta_domiciliar.csv, coleta_seletiva.csv, lixo_publico.csv> [saida.json]
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Papa = require(process.env.PAPAPARSE || 'papaparse');
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
// 1) toNumber oficial, extraído de assets/components/hub-utils.js sem alteração
const utils = fs.readFileSync(path.join(raiz, 'assets/components/hub-utils.js'), 'utf8');
const corpo = utils.match(/toNumber\(v\) \{([\s\S]*?)\n  \},/)[1];
const toNumber = new Function('v', corpo);
// 2) normalização da prévia, extraída de carga.js
const carga = fs.readFileSync(path.join(raiz, 'engenharia-operacional/previa-executiva/carga.js'), 'utf8');
const semMilhar = eval('(' + carga.match(/const engSemMilhar = (v => \{[\s\S]*?\});/)[1] + ')');
// 3) complemento auditado do painel oficial
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(raiz, 'engenharia-operacional/fleet-snapshot-complemento.js'), 'utf8'), ctx);
const SUP = ctx.window.DTE_FLEET_SUPPLEMENT || {};
const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const chave = s => { s = String(s || '').trim().toLowerCase(); let m = s.match(/^([a-z]{3})\.?[-\/](\d{2})$/); if (m && MES.includes(m[1])) return `20${m[2]}-${String(MES.indexOf(m[1]) + 1).padStart(2, '0')}`; m = s.match(/^(\d{4})-(\d{2})/); return m ? `${m[1]}-${m[2]}` : ''; };
const fam = v => { const c = String(v).toUpperCase().replace(/\s+/g, ''); for (const f of ['P28A','P23A','P22A','P10A','P26','P13']) if (c.startsWith(f)) return f; return c; };
const pasta = process.argv[2]; const out = {};
const URLS = { coleta_domiciliar: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1898137343&single=true&output=csv',
  coleta_seletiva: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1599396593&single=true&output=csv',
  lixo_publico: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1210816191&single=true&output=csv' };
const texto = async arq => pasta === 'publicada' ? await (await fetch(URLS[arq])).text() : fs.readFileSync(path.join(pasta, arq + '.csv'), 'utf8');
for (const [tipo, arq] of [['domiciliar', 'coleta_domiciliar'], ['seletiva', 'coleta_seletiva'], ['lixo', 'lixo_publico']]) {
  const rows = Papa.parse(await texto(arq), { header: true, skipEmptyLines: true, transformHeader: h => String(h).trim() }).data;
  const acc = {};
  const add = (m, k, pe, ca) => { const a = acc[m] ??= {}; const x = a[k] ??= { linhas: 0, peso: 0, cap: 0 }; x.linhas++; x.peso += pe; x.cap += ca; };
  for (const r of rows) {
    const m = chave(r['Período']); if (!m || m < '2026-01') continue;
    const lixoFora = tipo === 'lixo' && ['P13', 'P26'].includes(fam(r['Tipo de Veiculo']));
    const pc = r['Peso Total (ton)'], cc = r['Capacidade Total (ton)'];
    add(m, 'lidas', 0, 0);
    const oPe = toNumber(pc), oCa = toNumber(cc); if (oCa > 0 && !lixoFora) add(m, 'oficial', oPe, oCa);
    const nPe = toNumber(semMilhar(pc)), nCa = toNumber(semMilhar(cc)); if (nCa > 0 && !lixoFora) add(m, 'corrigido', nPe, nCa);
    if (semMilhar(pc) !== pc || semMilhar(cc) !== cc) add(m, 'com_milhar', 0, 0);
  }
  for (const r of (SUP[tipo] || [])) { const m = chave(r['Período']); const ca = Number(r['Capacidade Total (ton)']) || 0; if (ca > 0 && !(tipo === 'lixo' && ['P13', 'P26'].includes(fam(r['Tipo de Veiculo'])))) add(m, 'complemento', Number(r['Peso Total (ton)']) || 0, ca); }
  out[tipo] = acc;
}
const linhas = [];
for (const [tipo, acc] of Object.entries(out)) for (const m of Object.keys(acc).sort()) {
  const a = acc[m], u = x => x && x.cap ? x.peso / x.cap * 100 : null, r2 = v => v == null ? null : Math.round(v * 100) / 100;
  linhas.push({ servico: tipo, mes: m, linhas_lidas: a.lidas?.linhas || 0, linhas_com_milhar: a.com_milhar?.linhas || 0,
    oficial: { linhas: a.oficial?.linhas || 0, peso: r2(a.oficial?.peso), capacidade: r2(a.oficial?.cap), utilizacao: r2(u(a.oficial)) },
    corrigido: { linhas: a.corrigido?.linhas || 0, peso: r2(a.corrigido?.peso), capacidade: r2(a.corrigido?.cap), utilizacao: r2(u(a.corrigido)) },
    complemento: a.complemento ? { linhas: a.complemento.linhas, peso: r2(a.complemento.peso), capacidade: r2(a.complemento.cap), utilizacao: r2(u(a.complemento)) } : null });
}
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(linhas, null, 1));
for (const l of linhas.filter(l => l.mes >= '2026-07' || l.linhas_com_milhar)) console.log(JSON.stringify(l));
