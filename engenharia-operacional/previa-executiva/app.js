/* HUB COMLURB · Engenharia e Operações · prévia executiva · interface
   Todo texto com número é gerado a partir do modelo carregado (carga.js). */
(function () {
'use strict';
const MESL = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const MESA = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const nf = (v, d = 0) => v == null ? '–' : v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = id => document.getElementById(id);
const UN = { t: { d: 0, s: ' t' }, pct: { d: 1, s: '%' }, nm3: { d: 0, s: ' Nm³' }, m3: { d: 0, s: ' m³' }, veic: { d: 0, s: '' }, n: { d: 0, s: '' } };
const fv = (v, u) => v == null ? 'sem dado' : nf(v, UN[u].d) + UN[u].s;
const sinal = x => x > 0 ? '+' : x < 0 ? '−' : '';
let M, K, mLong, mShort, mMes, mAno;

function delta(c, p, u) {
  if (c == null || p == null) return '';
  const d = c - p;
  if (u === 'pct') { const r = Math.round(d * 10) / 10; return sinal(r) + nf(Math.abs(r), 1) + ' p.p.'; }
  const r = Math.round(d); let s = sinal(r) + nf(Math.abs(r), 0) + UN[u].s;
  if (p && (u === 't' || u === 'nm3' || u === 'm3')) { const q = Math.round((c / p - 1) * 1000) / 10; s += ' (' + sinal(q) + nf(Math.abs(q), 1) + '%)'; }
  return s;
}
const pctVar = (c, p) => (c / p - 1) * 100;
const verbo = (d, tol = 0.05) => Math.abs(d) < tol ? 'ficou estável' : d > 0 ? 'subiu' : 'caiu';
const altaQueda = d => d >= 0 ? 'alta' : 'queda';
const maisMenos = d => d >= 0 ? 'a mais' : 'a menos';
const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a.slice(-1);

/* ---------- completude por indicador ---------- */
// mês completo: total (se houver) e todas as linhas preenchidas; meses com só parte das linhas são parciais
function analisa(ind) {
  const n = M.months.length, comp = [], parc = {};
  for (let i = 0; i < n; i++) {
    const t = ind.total ? ind.total.s[i] : null;
    const linhas = ind.rows.filter(r => r.s.some(v => v != null));
    const cheias = linhas.filter(r => r.s[i] != null).length;
    const ok = (ind.total ? t != null : true) && cheias === linhas.length && (cheias > 0 || t != null);
    if (ok && !(ind.parcialEm && ind.parcialEm(i))) comp.push(i);
    else if (cheias > 0 || t != null) parc[i] = { cheias, de: linhas.length, motivo: ind.parcialEm && ind.parcialEm(i) };
  }
  const ult = comp.slice(-1)[0];
  const parcDepois = Object.keys(parc).map(Number).filter(i => ult == null || i > ult);
  return { comp, ult, parc, parcDepois };
}
const validos = ind => ind._a.comp.filter(i => i > 0 && ind._a.comp.includes(i - 1));

/* ---------- indicadores ---------- */
function montaIndicadores() {
  const S = (name, s) => ({ name, s });
  const flagRep = M._repetidos.map(r => r.i);
  const sCob = i => !!M.cobertura.seletiva[M.months[i]];
  const regs = M.selBase.regionais;
  const IND = {
    dest: { label: 'Destinação e Biogás', inds: [
      { id: 'etr', label: 'Recebimento nas estações de transferência', unit: 't', total: S('Cinco estações', M.etr.Total), rows: ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'].map(k => S(k, M.etr[k])), flag: flagRep, fonte: 'dte', src: 'Relatório Mensal DTE, bloco I.' },
      { id: 'tipo', label: 'Recebimento por tipo de coleta', unit: 't', total: S('Total das estações', M.etr.Total), rows: Object.keys(M.tipo).map(k => S(k, M.tipo[k])), flag: flagRep, fonte: 'dte', src: 'Relatório Mensal DTE, bloco II. Os tipos não somam o total: a fonte não discrimina parte do recebimento.' },
      { id: 'rcc', label: 'Resíduos da construção civil em Gericinó', unit: 't', total: S('Recebido no aterro', M.rcc.Total), rows: [S('COMLURB', M.rcc.COMLURB), S('Terceiros', M.rcc.Terceiros)], fonte: 'dte', src: 'Relatório Mensal DTE, bloco III.' },
      { id: 'biogas', label: 'Biogás', unit: 'nm3', total: S('Gerado no CTR Seropédica', M.biogas['CTR Seropédica']), rows: [S('Gerado no CTR Seropédica', M.biogas['CTR Seropédica']), S('Destinado à purificação · CTR', M.biogas['Para purificação']), S('Gerado no Aterro de Gramacho', M.biogas['Aterro de Gramacho'])], fonte: 'dte', src: 'Relatório Mensal DTE, blocos V e VI.' },
      { id: 'chorume', label: 'Chorume no CTR Seropédica', unit: 'm3', total: S('Gerado no mês', M.chorume['Gerado no CTR']), rows: [S('Gerado no mês', M.chorume['Gerado no CTR']), S('Acumulado no CTR', M.chorume['Acumulado no CTR'])], fonte: 'dte', src: 'Relatório Mensal DTE, bloco VII.' }] },
    sel: { label: 'Coleta Seletiva', inds: [
      { id: 'selvol', label: 'Volume da coleta seletiva', unit: 't', total: S('Coleta seletiva', M.sel.Total), rows: [S('Frota COMLURB', M.sel['Frota COMLURB']), S('Alternativos não cadastrados', M.sel['Cooperativas · não cadastradas']), S('Frota alternativa cadastrada', M.sel['Cooperativas · frota alternativa'])], fonte: '1493', src: 'Tabela 1493. Alternativos não cadastrados: apurados por relatório de entidades de comercialização, não por pesagem da COMLURB.' },
      { id: 'selbase', label: 'Frota COMLURB · peso por regional', unit: 't', total: S('Frota COMLURB', M.selBase.peso.T), rows: regs.map(k => S(k, M.selBase.peso[k])), parcialEm: sCob, extra: i => `Capacidade estimada: <b>${nf(M.selBase.cap.T[i])} t</b>`, fonte: 'frota', src: 'Planilha Utilização da Frota, base Coleta seletiva. UDS-O reúne AP 4 e AP 5.' },
      { id: 'selutil', label: 'Utilização da frota COMLURB na coleta seletiva', unit: 'pct', ref: true, total: S('Frota COMLURB', M.selUtil), rows: regs.map(k => S(k, M.selUtilReg[k])), parcialEm: sCob, fonte: 'frota', src: 'Total: Relatório Mensal DTE quando publicado; nos meses que o DTE ainda não traz, base Utilização da Frota completa. Regionais: base Utilização da Frota.' },
      { id: 'selreg', label: 'Frota COMLURB por regional (Tabela 1493)', unit: 't', total: S('Frota COMLURB', M.sel['Frota COMLURB']), rows: ['UDS-S', 'UDS-N', 'UDS-O · AP 4', 'UDS-O · AP 5', 'UCS · Bem Verde'].map(k => S(k, M.sel[k])), fonte: '1493', src: 'Tabela 1493.' },
      { id: 'captura', label: 'Índice de captura do potencial reciclável', unit: 'pct', total: S('Coleta seletiva / potencial reciclável', M.captura), rows: [S('COMLURB', M.captura)], fonte: '1493', src: 'Tabela 1493. Potencial reciclável: 34,94% da coleta domiciliar e seletiva.' }] },
    frota: { label: 'Utilização da Frota', inds: [
      { id: 'propria', label: 'Frota própria em operação', unit: 'veic', total: S('Em operação', M.propria['Em operação']), extra: i => `Frota total: <b>${nf(M.propria['Frota total'][i])}</b> veículos`, rows: ['Caminhões', 'Triciclos', 'Pás carregadeiras internas'].map(k => S(k, M.propria[k])), fonte: 'dte', src: 'Relatório Mensal DTE, seção C.' },
      { id: 'contratada', label: 'Utilização da frota contratada', unit: 'pct', ref: true, total: null, rows: Object.keys(M.frotaContr).filter(k => !/Trator/.test(k)).map(k => S(k, M.frotaContr[k])), fonte: 'dte', src: 'Relatório Mensal DTE, seção B. Peso coletado sobre capacidade estimada.' },
      { id: 'sobrecarga', label: 'Pesagens com sobrecarga acima de 10% do PBT', unit: 'pct', total: S('Pesagens acima de 10% do PBT', M.sobrecarga), rows: [S('Frota contratada', M.sobrecarga)], fonte: 'dte', src: 'Relatório Mensal DTE, seção B.' }] },
    equip: { label: 'Equipamentos e Infraestrutura', inds: [
      { id: 'corte', label: 'Tratores de corte de vegetação', unit: 'pct', ref: true, total: S('P21, P22 e P22A', M.corte.Total), rows: Object.keys(M.corte).filter(k => k !== 'Total').map(k => S(k, M.corte[k])), fonte: 'dte', src: 'Relatório Mensal DTE. Horas utilizadas sobre horas estimadas.' },
      { id: 'pas123', label: 'Pás carregadeiras · AP 1, 2 e 3', unit: 'pct', ref: true, total: S('P20, P23 e P23A', M.pas123.Total), rows: Object.keys(M.pas123).filter(k => k !== 'Total').map(k => S(k, M.pas123[k])), fonte: 'dte', src: 'Relatório Mensal DTE.' },
      { id: 'pas45', label: 'Pás carregadeiras · AP 4 e 5', unit: 'pct', ref: true, total: S('P20, P23 e P23A', M.pas45.Total), rows: Object.keys(M.pas45).filter(k => k !== 'Total').map(k => S(k, M.pas45[k])), fonte: 'dte', src: 'Relatório Mensal DTE.' },
      { id: 'tratores', label: 'Tratores de praia e de comunidade', unit: 'pct', ref: true, total: null, rows: ['Tratores de praia · AP 1 e 2', 'Tratores de praia · AP 3, 4 e 5', 'Tratores de comunidade'].map(k => S(k, M.frotaContr[k])), fonte: 'dte', src: 'Relatório Mensal DTE.' },
      { id: 'predial', label: 'Manutenção predial', unit: 'n', total: S('Intervenções hidráulicas, elétricas e outras', M.predial['Intervenções hidráulicas, elétricas e outras']), rows: Object.keys(M.predial).map(k => S(k, M.predial[k])), fonte: 'dte', src: 'Relatório Mensal DTE, seção D.' }] }
  };
  Object.values(IND).forEach(f => f.inds.forEach(ind => ind._a = analisa(ind)));
  return IND;
}
const achar = (IND, id) => { for (const f of Object.values(IND)) for (const x of f.inds) if (x.id === id) return x; };

/* ---------- barras comparativas ---------- */
function escala(vals, ref) {
  let lo = Math.min(...vals), hi = Math.max(...vals); if (ref) { lo = Math.min(lo, 100); hi = Math.max(hi, 100); }
  const span = (hi - lo) || Math.abs(hi) || 1; lo -= span * .12; hi += span * .12;
  const step = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4))); const st = [1, 2, 2.5, 5, 10].map(k => k * step).find(k => (hi - lo) / k <= 5);
  lo = Math.floor(lo / st) * st; hi = Math.ceil(hi / st) * st; if (lo < 0 && Math.min(...vals) >= 0) lo = 0;
  const ticks = []; for (let t = lo; t <= hi + 1e-9; t += st) ticks.push(Math.round(t * 1000) / 1000); return { lo, hi, ticks };
}
function trilho(p, c, sc, ref) {
  const pos = v => ((v - sc.lo) / (sc.hi - sc.lo) * 100) + '%';
  let h = `<div class="rail" aria-hidden="true"><div class="ax"></div>${sc.ticks.slice(1, -1).map(t => `<div class="tick" style="left:${pos(t)}"></div>`).join('')}`;
  if (ref) h += `<div class="ref" style="left:${pos(100)}"></div>`;
  if (p != null && c != null) { const a = Math.min(p, c), b = Math.max(p, c); h += `<div class="seg" style="left:${pos(a)};width:calc(${pos(b)} - ${pos(a)})"></div><div class="dot prev" style="left:${pos(p)}"></div>`; }
  if (c != null) h += `<div class="dot cur" style="left:${pos(c)}"></div>`;
  return h + '</div>';
}
const tick = (t, u) => u === 'pct' ? nf(t, 0) + '%' : t >= 1e6 ? nf(t / 1e6, 1) + ' mi' : t >= 1e4 ? nf(t / 1e3, 0) + ' mil' : nf(t, 0);
const regua = (sc, u, cls) => `<div class="${cls}"><span></span><div class="sc">${sc.ticks.map(t => `<span style="left:${(t - sc.lo) / (sc.hi - sc.lo) * 100}%">${tick(t, u)}</span>`).join('')}</div><span></span></div>`;
const legenda = (i, ref, refTxt) => `<span><i style="background:#0a1b31;border:2px solid #afc6dd;width:8px;height:8px"></i>${cap(MESL[mMes(i - 1)])}</span><span><i style="background:#8ec5f3"></i>${cap(MESL[mMes(i)])}</span>${ref ? `<span><i class="ref"></i>${refTxt || '100% da referência (não é meta)'}</span>` : ''}`;
function listaOnde(id, rows, u, ref, i) {
  const vals = rows.flatMap(r => [r.s[i - 1], r.s[i]]).filter(v => v != null);
  if (!vals.length) { $(id).innerHTML = '<p class="qfoot">Sem dado para comparar.</p>'; return; }
  const sc = escala(vals, ref);
  $(id).innerHTML = rows.map(r => `<div class="sup-row"><div class="sup-name">${esc(r.name)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</div>${trilho(r.s[i - 1], r.s[i], sc, ref)}<div class="sup-val">${fv(r.s[i - 1], u)} → ${fv(r.s[i], u)}<em class="neu">${delta(r.s[i], r.s[i - 1], u)}</em>${r.note ? `<span>${esc(r.note)}</span>` : ''}</div></div>`).join('') + regua(sc, u, 'iscale sscale');
}

/* ---------- abertura ---------- */
function abertura(IND) {
  const etr = achar(IND, 'etr'), selvol = achar(IND, 'selvol'), prop = achar(IND, 'propria');
  const grupos = [['Tratores de corte', M.corte.Total, 'corte'], ['Pás carregadeiras · AP 1, 2 e 3', M.pas123.Total, 'pas123'], ['Pás carregadeiras · AP 4 e 5', M.pas45.Total, 'pas45'], ['Tratores de praia · AP 1 e 2', M.frotaContr['Tratores de praia · AP 1 e 2'], 'tratores'], ['Tratores de praia · AP 3, 4 e 5', M.frotaContr['Tratores de praia · AP 3, 4 e 5'], 'tratores'], ['Tratores de comunidade', M.frotaContr['Tratores de comunidade'], 'tratores']];
  const iEq = achar(IND, 'corte')._a.ult;
  const FRASE = { 'Tratores de corte': 'dos tratores de corte', 'Pás carregadeiras · AP 1, 2 e 3': 'das pás carregadeiras da AP 1, 2 e 3', 'Pás carregadeiras · AP 4 e 5': 'das pás carregadeiras da AP 4 e 5', 'Tratores de praia · AP 1 e 2': 'dos tratores de praia da AP 1 e 2', 'Tratores de praia · AP 3, 4 e 5': 'dos tratores de praia da AP 3, 4 e 5', 'Tratores de comunidade': 'dos tratores de comunidade' };
  const dest = iEq != null && iEq > 0 ? grupos.filter(g => g[1][iEq] != null && g[1][iEq - 1] != null).sort((a, b) => Math.abs(b[1][iEq] - b[1][iEq - 1]) - Math.abs(a[1][iEq] - a[1][iEq - 1]))[0] : null;
  const card = (frente, ind, nome, front, s, u, i, extra) => {
    if (i == null || i < 1 || s[i] == null) return `<button type="button" class="be-fig" data-front="${frente}" data-ind="${ind}"><div class="be-fig-front">${front}</div><div class="be-fig-name">${nome}</div><div class="be-fig-value">Sem dado</div><div class="be-fig-base">A fonte não tem um mês completo para comparar.</div><span class="be-fig-go">Ver indicador ›</span></button>`;
    const val = u === 'pct' ? nf(s[i], 1) + '%' : nf(s[i], 0) + (u === 't' ? ' <small>t</small>' : '');
    return `<button type="button" class="be-fig" data-front="${frente}" data-ind="${ind}"><div class="be-fig-front">${front}</div><div class="be-fig-name">${nome}</div><div class="be-fig-value">${val}${extra && extra.val ? extra.val : ''}</div><div class="be-fig-change var">${s[i] === s[i - 1] ? 'sem variação' : delta(s[i], s[i - 1], u) + (u === 'veic' ? (Math.abs(s[i] - s[i - 1]) === 1 ? ' veículo' : ' veículos') : '')} ante ${MESL[mMes(i - 1)]}</div><div class="be-fig-base">${cap(mLong(i - 1))}: ${u === 'pct' ? nf(s[i - 1], 1) + '%' : nf(s[i - 1], 0) + (u === 't' ? ' t' : '')}${extra && extra.dePrev ? extra.dePrev : ''}${extra && extra.base ? ' · ' + extra.base : ''}</div><div class="be-fig-comp">Competência: ${mLong(i)}${extra && extra.comp ? ' · ' + extra.comp : ''}</div><span class="be-fig-go">Ver indicador ›</span></button>`;
  };
  const iE = etr._a.ult, iS = selvol._a.ult, iP = prop._a.ult;
  const comp1493 = iS != null && iS < M.months.length - 1 ? `Tabela 1493 sem ${MESL[mMes(iS + 1)]}` : '';
  const pr = M.propria, propExtra = iP != null ? { dePrev: pr['Frota total'][iP - 1] != null ? ` de ${nf(pr['Frota total'][iP - 1])}` : '', val: ` <small>de ${nf(pr['Frota total'][iP])}</small>`, base: `em ${MESL[mMes(iP)]}, ${[['Caminhões', 'caminhões'], ['Triciclos', 'triciclos'], ['Pás carregadeiras internas', 'pás']].filter(([k]) => pr[k][iP]).map(([k, n]) => nf(pr[k][iP]) + ' ' + (pr[k][iP] === 1 ? n.replace(/ões$/, 'ão').replace(/s$/, '') : n)).join(', ').replace(/, ([^,]*)$/, ' e $1')}` } : null;
  $('cards').innerHTML = [
    card('dest', 'etr', 'Recebimento nas estações de transferência', 'Destinação e Biogás', M.etr.Total, 't', iE),
    card('sel', 'selvol', 'Volume da coleta seletiva', 'Coleta Seletiva', M.sel.Total, 't', iS, { base: 'inclui frota COMLURB e alternativos', comp: comp1493 }),
    card('frota', 'propria', 'Frota própria em operação', 'Utilização da Frota', pr['Em operação'], 'veic', iP, propExtra),
    dest ? card('equip', dest[2], 'Destaque de equipamentos: ' + FRASE[dest[0]].replace(/^(dos|das) /, ''), 'Equipamentos e Infraestrutura', dest[1], 'pct', iEq, { base: 'horas utilizadas sobre horas estimadas' }) : card('equip', 'corte', 'Equipamentos', 'Equipamentos e Infraestrutura', M.corte.Total, 'pct', null)
  ].join('');
  // manchete
  const ref = iE ?? iS ?? iEq;
  $('s-res').textContent = ref != null ? 'Resultado · ' + mLong(ref) : 'Resultado';
  const partes = [];
  if (iE != null && iE > 0) { const t = M.etr.Total, d = t[iE] - t[iE - 1]; partes.push(`<strong>As estações de transferência receberam ${nf(t[iE])} t em ${mLong(iE)}, ${nf(Math.abs(Math.round(d)))} t ${maisMenos(d)} que em ${MESL[mMes(iE - 1)]} (${sinal(d)}${nf(Math.abs(pctVar(t[iE], t[iE - 1])), 1)}%).</strong>`); }
  const seg = [];
  if (iS != null && iS > 0) { const t = M.sel.Total, q = pctVar(t[iS], t[iS - 1]); seg.push(`A coleta seletiva somou ${nf(t[iS])} t${iS !== iE ? ' em ' + mLong(iS) : ''}, ${altaQueda(q)} de ${nf(Math.abs(q), 1)}%`); }
  if (dest) { const s = dest[1], d = s[iEq] - s[iEq - 1]; seg.push(`a utilização ${FRASE[dest[0]]} ${verbo(d)} de ${nf(s[iEq - 1], 1)}% para ${nf(s[iEq], 1)}% das horas estimadas${iEq !== iE ? ' em ' + mLong(iEq) : ''}`); }
  if (seg.length) partes.push(' ' + cap(seg.join(', e ')) + '.');
  $('headline').innerHTML = partes.join('') || 'As fontes não trouxeram um mês completo para comparar.';
  const adiante = [['coleta seletiva da frota COMLURB', achar(IND, 'selutil')._a.ult], ['equipamentos', iEq], ['frota própria', iP]].filter(x => ref != null && x[1] != null && x[1] > ref);
  $('hdr-sub').textContent = ref != null ? `${cap(mLong(ref))} comparado a ${mLong(ref - 1)}${adiante.length ? ' · ' + lista(adiante.map(x => x[0])) + ' em ' + MESL[mMes(adiante[0][1])] : ''}` : 'Sem competência disponível';
  document.querySelectorAll('#cards .be-fig').forEach(b => b.onclick = () => abrirConsulta(b.dataset.front, b.dataset.ind));
}

/* ---------- competência por frente e situação das fontes ---------- */
function competencia(IND) {
  const nome = i => i == null ? 'sem mês completo' : cap(mLong(i));
  const parcTxt = ind => { const a = ind._a; if (!a.parcDepois.length) return ''; const i = a.parcDepois.slice(-1)[0], p = a.parc[i]; return ` ${cap(mLong(i))} parcial${p.motivo ? '' : ` (${p.cheias} de ${p.de} linhas)`}; fica fora das comparações.`; };
  const proxNao = (i, fonte) => i != null && i < M.months.length - 1 ? ` ${cap(MESL[mMes(i + 1)])} ainda não lançado${fonte ? ' ' + fonte : ''}.` : '';
  const iD = achar(IND, 'etr')._a.ult, iS = achar(IND, 'selvol')._a.ult, iB = achar(IND, 'selutil')._a.ult, iP = achar(IND, 'propria')._a.ult, iQ = achar(IND, 'corte')._a.ult;
  const cobTxt = s => { const ks = Object.keys(M.cobertura[s]).sort(); const k = ks.slice(-1)[0]; const c = k && M.cobertura[s][k]; return c ? `${MESL[+k.slice(5) - 1]} parcial (${c.lancadas} gerências, ante ${c.antes} no mês anterior)` : (k ? `${MESL[+k.slice(5) - 1]} completo` : 'sem dado'); };
  const linhas = [
    ['Destinação e Biogás', nome(iD), M.fontes.dte === 'erro' ? 'Relatório Mensal DTE indisponível agora, sem contingência.' : `Relatório Mensal DTE.${proxNao(iD)}${parcTxt(achar(IND, 'etr'))}`],
    ['Coleta Seletiva', nome(iB != null && (iS == null || iB > iS) ? iB : iS), (iB != null && iS != null && iB > iS) ? `Peso e utilização da frota COMLURB: ${mLong(iB)}, completo nas regionais (planilha Utilização da Frota). Volume total da seletiva e índice de captura: ${mLong(iS)} (Tabela 1493).${proxNao(iS, 'na Tabela 1493')}${M.abas1493Faltando.length ? ` A aba ${M.abas1493Faltando.join(', ')} da Tabela 1493 ainda não está configurada no HUB.` : ''}` : `Volume total e índice de captura: ${nome(iS).toLowerCase()} (Tabela 1493). Frota COMLURB: ${nome(iB).toLowerCase()} (planilha Utilização da Frota).`],
    ['Utilização da Frota', nome(iP), `Frota própria e utilização por serviço: ${M.fontes.dte === 'erro' ? 'Relatório Mensal DTE indisponível agora.' : 'Relatório Mensal DTE.' + proxNao(iP)} Base por unidade: coleta domiciliar com ${cobTxt('domiciliar')}; lixo público com ${cobTxt('lixo')}.`],
    ['Equipamentos e Infraestrutura', nome(iQ), M.fontes.dte === 'erro' ? 'Relatório Mensal DTE indisponível agora, sem contingência.' : `Relatório Mensal DTE.${proxNao(iQ)}${parcTxt(achar(IND, 'corte'))}`]
  ];
  $('comp-list').innerHTML = linhas.map(([a, b, c]) => `<li><b>${a}</b><span class="comp-m">${b}</span><span>${esc(c)}</span></li>`).join('');
  // situação das fontes
  const f = M.fontes, txt = [];
  const modo = m => m === 'publicada' || m === 'live' || m === 'combined' ? 'ok' : m === 'contingencia' || m === 'snapshot' ? 'cont' : 'erro';
  const lidas = [['Relatório Mensal DTE', f.dte], ...f.tabelas1493.filter(t => t.gid).map(t => ['Tabela 1493 · ' + (t.anoDetectado || t.ano), t.modo]), ['Frota · coleta domiciliar', f.frota.domiciliar], ['Frota · coleta seletiva', f.frota.seletiva], ['Frota · lixo público', f.frota.lixo]];
  const cont = lidas.filter(([, m]) => modo(m) === 'cont'), err = lidas.filter(([, m]) => modo(m) === 'erro');
  if (M.abas1493Faltando.length) txt.push(`Tabela 1493: a aba de ${lista(M.abas1493Faltando.map(String))} não está configurada no HUB; o volume total da coleta seletiva e o índice de captura param no último mês das abas configuradas.`);
  if (M.abas1493Divergentes.length) txt.push(M.abas1493Divergentes.map(d => `Tabela 1493: a aba configurada como ${d.configurado} traz dados de ${d.detectado}; a página usa ${d.detectado}.`).join(' '));
  const el = $('src-status');
  if (!cont.length && !err.length && !txt.length) { el.className = 'src-ok'; el.textContent = 'Fontes publicadas carregadas agora: Relatório Mensal DTE, Tabela 1493 e Utilização da Frota.'; }
  else {
    el.className = 'warn';
    if (cont.length) txt.push(`${lista(cont.map(c => c[0]))}: a fonte publicada não respondeu; a página usa a última leitura de contingência${f.contingenciaLidaEm ? ` (${f.contingenciaLidaEm.split('-').reverse().join('/')} para DTE e 1493; fechamento de outubro de 2026 para a frota)` : ''}.`);
    if (err.length) txt.push(`${lista(err.map(c => c[0]))}: sem dado. Os indicadores dessa fonte aparecem como indisponíveis, sem valores zerados.`);
    el.textContent = txt.join(' ');
    if (!cont.length && !err.length) el.textContent = 'Fontes publicadas carregadas agora. ' + txt.join(' ');
  }
}

/* ---------- onde ocorreu ---------- */
function onde(IND) {
  const iE = achar(IND, 'etr')._a.ult;
  if (iE != null && iE > 0) {
    const est = ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'], d = k => M.etr[k][iE] - M.etr[k][iE - 1];
    const ord = est.slice().sort((a, b) => d(b) - d(a)), sub = est.filter(k => d(k) > 0), maior = est.slice().sort((a, b) => M.etr[b][iE] - M.etr[a][iE])[0];
    const t = `${sub.length === 5 ? 'As cinco estações receberam mais' : sub.length === 0 ? 'As cinco estações receberam menos' : `${sub.length} das cinco estações receberam mais`} em ${MESL[mMes(iE)]}. ${ord[0]} teve a maior ${altaQueda(d(ord[0]))}, de ${nf(M.etr[ord[0]][iE - 1])} t para ${nf(M.etr[ord[0]][iE])} t (${sinal(d(ord[0]))}${nf(Math.abs(Math.round(d(ord[0]))))} t)${d(ord[1]) > 0 ? `, seguida de ${ord[1]} (+${nf(Math.round(d(ord[1])))} t)` : ''}. ${ord[4]} teve a ${d(ord[4]) >= 0 ? 'menor alta' : 'maior queda'}, ${sinal(d(ord[4]))}${nf(Math.abs(Math.round(d(ord[4]))))} t. ${maior} segue com o maior volume, ${nf(M.etr[maior][iE])} t, ${nf(M.etr[maior][iE] / M.etr.Total[iE] * 100, 0)}% do total.`;
    $('w-etr-t').textContent = `Estações de transferência · recebimento em toneladas · ${MESL[mMes(iE - 1)]} e ${mLong(iE)}`; $('w-etr-lead').textContent = t; $('w-etr-lg').innerHTML = legenda(iE);
    listaOnde('w-etr', est.slice().sort((a, b) => M.etr[b][iE] - M.etr[a][iE]).map(k => ({ name: k, s: M.etr[k] })), 't', false, iE);
  } else { $('w-etr-lead').textContent = 'Sem mês completo do Relatório Mensal DTE para comparar.'; $('w-etr').innerHTML = ''; }
  // seletiva frota COMLURB
  const su = achar(IND, 'selutil'), iB = su._a.ult;
  if (iB != null && iB > 0 && M.selBase.peso.T[iB - 1] != null && !M.cobertura.seletiva[M.months[iB - 1]]) {
    const P = M.selBase.peso.T, U = M.selBase.util.T, C = M.selBase.cap.T, regs = M.selBase.regionais;
    const dU = U[iB] - U[iB - 1], dP = P[iB] - P[iB - 1], dC = C[iB] - C[iB - 1];
    const rd = regs.map(g => [g, M.selUtilReg[g][iB] - M.selUtilReg[g][iB - 1]]).filter(x => !isNaN(x[1]));
    const sobe = rd.filter(x => x[1] >= 0.05), desce = rd.filter(x => x[1] <= -0.05);
    const pp = x => nf(Math.abs(Math.round(x * 10) / 10), 1) + ' p.p.';
    let t = `Em ${MESL[mMes(iB)]}, a frota COMLURB coletou ${nf(P[iB])} t, ${nf(Math.abs(Math.round(dP)))} t ${maisMenos(dP)} que em ${MESL[mMes(iB - 1)]}, e a utilização ${verbo(dU)} de ${nf(U[iB - 1], 1)}% para ${nf(U[iB], 1)}%.`;
    if (Math.sign(dU) !== Math.sign(dP) && Math.abs(dU) >= 0.05) t += ` A capacidade estimada ${dC < 0 ? 'caiu' : 'subiu'} ${dC < 0 === dP < 0 ? 'mais' : ''} que o peso, de ${nf(C[iB - 1])} t para ${nf(C[iB])} t.`.replace('  ', ' ');
    if (sobe.length) t += ` ${lista(sobe.map(x => x[0]))} ${sobe.length > 1 ? 'subiram' : 'subiu'} (${lista(sobe.map(x => '+' + pp(x[1])))})`;
    if (desce.length) t += `${sobe.length ? ';' : ''} ${lista(desce.map(x => x[0]))} ${desce.length > 1 ? 'caíram' : 'caiu'} ${lista(desce.map(x => pp(x[1])))}`;
    if (!t.endsWith('.')) t += '.';
    $('w-sel-t').textContent = `Coleta seletiva · frota COMLURB por regional · utilização da capacidade · ${MESL[mMes(iB - 1)]} e ${mLong(iB)}`; $('w-sel-lead').textContent = t; $('w-sel-lg').innerHTML = legenda(iB, true, '100% da capacidade estimada (referência, não meta)');
    listaOnde('w-sel', [{ name: 'Frota COMLURB', sub: 'Todas as regionais', s: U, note: `Peso: ${nf(P[iB - 1])} t → ${nf(P[iB])} t` }, ...regs.map(g => ({ name: g, sub: g === 'UDS-O' ? 'AP 4 e AP 5' : 'Frota COMLURB', s: M.selUtilReg[g], note: `Peso: ${nf(M.selBase.peso[g][iB - 1])} t → ${nf(M.selBase.peso[g][iB])} t` }))], 'pct', true, iB);
  } else { $('w-sel-lead').textContent = 'Sem dois meses completos da frota COMLURB na coleta seletiva para comparar.'; $('w-sel').innerHTML = ''; }
  const iS = achar(IND, 'selvol')._a.ult;
  $('w-sel-nota').textContent = iS != null ? `O volume total da coleta seletiva vai até ${mLong(iS)} (${nf(M.sel.Total[iS])} t). Ele inclui ${nf(M.sel['Cooperativas · não cadastradas'][iS])} t de alternativos não cadastrados, que a COMLURB não pesa: o valor vem de relatórios de entidades de comercialização de recicláveis. A definição e a ressalva estão em Para aprofundar.` : '';
  // equipamentos por AP
  const iQ = achar(IND, 'corte')._a.ult;
  if (iQ != null && iQ > 0) {
    const G = [['Pás carregadeiras', 'AP 4 e 5', M.pas45.Total], ['Pás carregadeiras', 'AP 1, 2 e 3', M.pas123.Total], ['Tratores de praia', 'AP 3, 4 e 5', M.frotaContr['Tratores de praia · AP 3, 4 e 5']], ['Tratores de praia', 'AP 1 e 2', M.frotaContr['Tratores de praia · AP 1 e 2']], ['Tratores de corte', 'Toda a cidade · P21, P22 e P22A', M.corte.Total]];
    const dd = s => s[iQ] - s[iQ - 1], pp = x => sinal(Math.round(x * 10) / 10) + nf(Math.abs(Math.round(x * 10) / 10), 1) + ' p.p.';
    const pa = G.slice(0, 2), pr = G.slice(2, 4);
    const fr = ([, ap, s]) => `${ap}, de ${nf(s[iQ - 1], 1)}% para ${nf(s[iQ], 1)}% (${pp(dd(s))})`;
    let t = '';
    const dirPa = pa.map(g => Math.sign(Math.round(dd(g[2]) * 10)));
    t += dirPa[0] === dirPa[1] && dirPa[0] !== 0 ? `As pás carregadeiras ${dirPa[0] < 0 ? 'caíram' : 'subiram'} nos dois grupos: ${fr(pa[0])}; ${fr(pa[1])}.` : `Pás carregadeiras: ${fr(pa[0])}; ${fr(pa[1])}.`;
    const est = pr.every(g => Math.abs(dd(g[2])) < 1);
    t += est ? ` Os tratores de praia ficaram estáveis, perto de ${nf((pr[0][2][iQ] + pr[1][2][iQ]) / 2, 0)}% nos dois grupos.` : ` Tratores de praia: ${fr(pr[0])}; ${fr(pr[1])}.`;
    $('w-eq-t').textContent = `Equipamentos por grupo de Áreas de Planejamento · horas utilizadas sobre horas estimadas · ${MESL[mMes(iQ - 1)]} e ${mLong(iQ)}`; $('w-eq-lead').textContent = t; $('w-eq-lg').innerHTML = legenda(iQ, true, '100% das horas estimadas (referência, não meta)');
    listaOnde('w-eq', G.map(([n, sub, s]) => ({ name: n, sub, s })), 'pct', true, iQ);
  } else { $('w-eq-lead').textContent = 'Sem mês completo de equipamentos para comparar.'; $('w-eq').innerHTML = ''; }
}

/* ---------- o que mudou ---------- */
function mudancas(IND) {
  const L = [];
  const pp = x => sinal(Math.round(x * 10) / 10) + nf(Math.abs(Math.round(x * 10) / 10), 1) + ' p.p.';
  const iE = achar(IND, 'etr')._a.ult;
  if (iE != null && iE > 0) {
    const est = ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'], d = k => M.etr[k][iE] - M.etr[k][iE - 1], dt = M.etr.Total[iE] - M.etr.Total[iE - 1];
    const ord = est.slice().sort((a, b) => d(b) - d(a));
    let p;
    if (d(ord[0]) > 0 && d(ord[1]) > 0 && dt > 0) p = `${ord[0]} e ${ord[1]} receberam juntas ${nf(Math.round(d(ord[0]) + d(ord[1])))} t a mais em ${MESL[mMes(iE)]} do que em ${MESL[mMes(iE - 1)]}, ${nf((d(ord[0]) + d(ord[1])) / dt * 100, 0)}% da alta das cinco estações.`;
    else p = `O recebimento das cinco estações ${dt >= 0 ? 'subiu' : 'caiu'} ${nf(Math.abs(Math.round(dt)))} t. A maior alta foi de ${ord[0]} (${sinal(d(ord[0]))}${nf(Math.abs(Math.round(d(ord[0]))))} t) e a maior queda, de ${ord[4]} (${sinal(d(ord[4]))}${nf(Math.abs(Math.round(d(ord[4]))))} t).`;
    const s = M.etr[ord[0]], ant = (() => { for (let k = iE - 1; k >= 0; k--) if (s[k] != null && s[k] >= s[iE]) return k; return null; })();
    const sub = `${ord[0]} chegou a ${nf(s[iE])} t, ${ant != null ? `o maior volume desde ${mLong(ant)} (${nf(s[ant])} t)` : `o maior volume desde ${mLong(s.findIndex(v => v != null))}, início da série`}.`;
    L.push(['Estações', p, sub]);
    const tp = Object.keys(M.tipo).map(k => [k, M.tipo[k][iE] - M.tipo[k][iE - 1], M.tipo[k][iE]]).filter(x => !isNaN(x[1])).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    if (tp.length >= 2) {
      const ART = { 'Coleta domiciliar': 'a coleta domiciliar', 'Coleta em comunidades': 'a coleta em comunidades', 'Lixo público': 'o lixo público', 'Grandes geradores': 'os grandes geradores' }, PL = { 'Grandes geradores': 1 };
      const f = (x, rec) => `${ART[x[0]] || x[0]}${rec ? ' recebid' + (x[0] === 'Lixo público' ? 'o' : PL[x[0]] ? 'os' : 'a') + ' nas estações' : ''} ${PL[x[0]] ? (x[1] >= 0 ? 'subiram' : 'caíram') : (x[1] >= 0 ? 'subiu' : 'caiu')} ${nf(Math.abs(Math.round(x[1])))} t, para ${nf(x[2])} t`;
      L.push(['Tipo de coleta', cap(f(tp[0], true)) + ', e ' + f(tp[1], false) + '.', tp.slice(2).map(x => `${x[0]}: ${sinal(x[1])}${nf(Math.abs(Math.round(x[1])))} t`).join('. ') + '.']);
    }
  }
  const su = achar(IND, 'selutil'), iB = su._a.ult, iS = achar(IND, 'selvol')._a.ult;
  if (iB != null && iB > 0 && M.selBase.peso.T[iB - 1] != null && (iS == null || iB > iS)) {
    const P = M.selBase.peso.T, C = M.selBase.cap.T, U = M.selBase.util.T, dU = U[iB] - U[iB - 1], dP = P[iB] - P[iB - 1];
    L.push([`Coleta seletiva · ${MESL[mMes(iB)]}`, `Em ${mLong(iB)}, a utilização da frota COMLURB na coleta seletiva ${verbo(dU)} de ${nf(U[iB - 1], 1)}% para ${nf(U[iB], 1)}% (${pp(dU)}), com ${nf(P[iB])} t coletadas, ${nf(Math.abs(Math.round(dP)))} t ${maisMenos(dP)} que em ${MESL[mMes(iB - 1)]}.`,
      `A capacidade estimada ${C[iB] < C[iB - 1] ? 'caiu' : 'subiu'} ${nf(Math.abs(pctVar(C[iB], C[iB - 1])), 1)}%, de ${nf(C[iB - 1])} t para ${nf(C[iB])} t, e o peso ${dP < 0 ? 'caiu' : 'subiu'} ${nf(Math.abs(pctVar(P[iB], P[iB - 1])), 1)}%. ${cap(mLong(iB))} está fechado apenas para a frota COMLURB da coleta seletiva, em todas as regionais; o volume total da seletiva e o índice de captura seguem em ${mLong(iS ?? iB - 1)}${(() => { const atr = [['Destinação e Biogás', achar(IND, 'etr')._a.ult], ['Utilização da Frota', achar(IND, 'propria')._a.ult], ['Equipamentos e Infraestrutura', achar(IND, 'corte')._a.ult]].filter(x => x[1] != null && x[1] < iB).map(x => x[0]); return atr.length ? `, assim como ${atr.length > 1 ? 'as frentes' : 'a frente'} ${lista(atr)}` : ''; })()}.`]);
  }
  if (iS != null && iS > 0) {
    const s = M.sel, dF = s['Frota COMLURB'][iS] - s['Frota COMLURB'][iS - 1];
    const regs = ['UDS-S', 'UDS-N', 'UDS-O · AP 4', 'UDS-O · AP 5', 'UCS · Bem Verde'].map(k => [k, s[k][iS] - s[k][iS - 1], s[k][iS - 1], s[k][iS]]).filter(x => !isNaN(x[1])).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const r0 = regs[0], dT = s.Total[iS] - s.Total[iS - 1];
    L.push([`Coleta seletiva · ${MESL[mMes(iS)]}`, `A frota COMLURB coletou ${nf(s['Frota COMLURB'][iS])} t em ${MESL[mMes(iS)]}, ${nf(Math.abs(Math.round(dF)))} t ${maisMenos(dF)} que em ${MESL[mMes(iS - 1)]}${r0 ? `; ${r0[0].replace('UDS-O · ', 'a UDS-O na ')} teve a maior variação, de ${nf(r0[2])} t para ${nf(r0[3])} t` : ''}.`,
      `O total da seletiva, ${nf(s.Total[iS])} t (${sinal(dT)}${nf(Math.abs(Math.round(dT)))} t), inclui os alternativos não cadastrados, apurados por relatório de terceiros.${M.captura[iS] != null && M.captura[iS - 1] != null ? ` Índice de captura: de ${nf(M.captura[iS - 1], 1)}% para ${nf(M.captura[iS], 1)}%.` : ''}`]);
  }
  const iQ = achar(IND, 'corte')._a.ult;
  if (iQ != null && iQ > 0) {
    const G = [['tratores de corte', M.corte], ['pás carregadeiras da AP 1, 2 e 3', M.pas123], ['pás carregadeiras da AP 4 e 5', M.pas45]];
    const g = G.sort((a, b) => Math.abs(b[1].Total[iQ] - b[1].Total[iQ - 1]) - Math.abs(a[1].Total[iQ] - a[1].Total[iQ - 1]))[0], T = g[1].Total, d = T[iQ] - T[iQ - 1];
    const comps = Object.keys(g[1]).filter(k => k !== 'Total').map(k => [k.split(' · ')[0], k.split(' · ')[1] || '', g[1][k][iQ - 1], g[1][k][iQ]]).filter(x => x[2] != null && x[3] != null).sort((a, b) => (a[3] - a[2]) * Math.sign(d) - (b[3] - b[2]) * Math.sign(d)).reverse();
    const c0 = comps[0];
    L.push(['Equipamentos', `Os ${g[0].startsWith('pás') ? '' : ''}${g[0]} ${d < 0 ? 'caíram' : 'subiram'} de ${nf(T[iQ - 1], 1)}% para ${nf(T[iQ], 1)}% das horas estimadas (${pp(d)}).${c0 ? ` ${c0[0]}${c0[1] ? ' (' + c0[1].toLowerCase() + ')' : ''} teve a maior ${(c0[3] - c0[2]) < 0 ? 'queda' : 'alta'}, de ${nf(c0[2], 1)}% para ${nf(c0[3], 1)}% (${pp(c0[3] - c0[2])}).` : ''}`.replace('Os pás', 'As pás'), comps.slice(1).map(x => `${x[0]}: de ${nf(x[2], 1)}% para ${nf(x[3], 1)}% (${pp(x[3] - x[2])})`).join('. ') + '.']);
  }
  const iC = achar(IND, 'biogas')._a.ult;
  if (iC != null && iC > 0) {
    const b = M.biogas['CTR Seropédica'], pu = M.biogas['Para purificação'], ch = M.chorume['Gerado no CTR'], ac = M.chorume['Acumulado no CTR'], q = pctVar(b[iC], b[iC - 1]);
    L.push(['Biogás e chorume', `O CTR de Seropédica gerou ${nf(b[iC] / 1e6, 1)} milhões de Nm³ de biogás, ${altaQueda(q)} de ${nf(Math.abs(q), 1)}%${ch[iC] != null ? `, e ${nf(ch[iC])} m³ de chorume, ante ${nf(ch[iC - 1])} m³ em ${MESL[mMes(iC - 1)]}` : ''}.`,
      `${pu[iC] != null ? `O biogás destinado à purificação ${pu[iC] < pu[iC - 1] ? 'caiu' : 'subiu'} ${nf(Math.abs(pctVar(pu[iC], pu[iC - 1])), 1)}%, para ${nf(pu[iC] / 1e6, 1)} milhões de Nm³.` : ''}${ac[iC] != null ? ` O chorume acumulado no CTR passou de ${nf(ac[iC - 1])} m³ para ${nf(ac[iC])} m³.` : ''}`]);
  }
  const ref = iE ?? iQ;
  $('s-mud').textContent = ref != null ? `O que mudou · ${MESL[mMes(ref - 1)]} para ${mLong(ref)}${iB != null && ref != null && iB > ref ? ', e ' + MESL[mMes(iB)] + ' onde a fonte está completa' : ''}` : 'O que mudou';
  $('insights').innerHTML = L.map(([t, p, s]) => `<li><span class="tagf">${esc(t)}</span><p>${esc(p)}<small>${esc(s)}</small></p></li>`).join('') || '<li><p>Sem comparações disponíveis.</p></li>';
}

/* ---------- consulta por indicador ---------- */
let IND, ST = { front: 'dest', ind: 'etr', i: 99, hist: null };
const cur = () => IND[ST.front].inds.find(x => x.id === ST.ind);
function hist(series, name, u, i, flag) {
  const W = 900, H = 260, L = 64, R = 44, T = 26, B = 34, n = series.length;
  const vals = series.filter(v => v != null); if (!vals.length) return '<p class="qfoot">Sem série histórica.</p>';
  const sc = escala(vals, false), x = k => L + k * (W - L - R) / Math.max(1, n - 1), y = v => T + (sc.hi - v) / (sc.hi - sc.lo) * (H - T - B);
  let g = ''; sc.ticks.forEach(t => g += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#1d3a57"/><text x="${L - 8}" y="${y(t) + 4}" fill="#8ba4bf" font-size="12" text-anchor="end">${tick(t, u)}</text>`);
  let seg = []; const segs = []; series.forEach((v, k) => { if (v == null) { if (seg.length) segs.push(seg); seg = []; } else seg.push(x(k) + ',' + y(v)); }); if (seg.length) segs.push(seg);
  segs.forEach(s => g += `<polyline fill="none" stroke="#5f87ab" stroke-width="2.2" points="${s.join(' ')}"/>`);
  series.forEach((v, k) => {
    if (k % 2 === (n - 1) % 2 || k === i) g += `<text x="${x(k)}" y="${H - 10}" fill="${k === i ? '#fff' : '#8ba4bf'}" font-weight="${k === i ? 800 : 400}" font-size="12" text-anchor="middle">${mShort(k)}</text>`;
    if (v == null) return; const fl = flag && flag.includes(k), c = k === i, p = k === i - 1;
    g += `<circle cx="${x(k)}" cy="${y(v)}" r="${c || p ? 6 : 3.5}" fill="${fl ? '#081a2e' : p ? '#0a1b31' : c ? '#8ec5f3' : '#5f87ab'}" stroke="${fl ? '#e8ae6d' : p ? '#afc6dd' : c ? '#8ec5f3' : '#5f87ab'}" stroke-width="2"/>`;
    if (c || p || fl) g += `<text x="${x(k)}" y="${y(v) - 12}" fill="${fl ? '#e8ae6d' : '#f7f9ff'}" font-size="12" font-weight="700" text-anchor="middle">${u === 'pct' ? nf(v, 1) + '%' : v >= 1e6 ? nf(v / 1e6, 1) + ' mi' : v >= 1e4 ? nf(v / 1e3, 1) + ' mil' : nf(v, 0)}${fl ? '*' : ''}</text>`;
  });
  return `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Histórico mensal de ${esc(name)}">${g}</svg>`;
}
function render(rebuild = true) {
  const f = IND[ST.front], ind = cur(), u = ind.unit, V = validos(ind);
  $('fronts').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === ST.front));
  $('q-nav').innerHTML = `<div class="ilist" style="padding-top:4px">${f.inds.map(x => `<button type="button" data-i="${x.id}" aria-pressed="${x.id === ST.ind}">${esc(x.label)}</button>`).join('')}</div>`;
  $('q-nav').querySelectorAll('button').forEach(b => b.onclick = () => { ST.ind = b.dataset.i; ST.i = 99; ST.hist = null; render(); });
  $('q-title').textContent = ind.label;
  const w = $('q-warn');
  if (!V.length) { $('q-month').innerHTML = ''; $('q-sub').textContent = `${f.label} · sem dois meses completos nesta fonte`; w.hidden = false; w.textContent = 'Fonte indisponível ou sem meses completos. Nenhum valor é mostrado como zero.'; ['q-total', 'q-rows', 'h-chart', 'q-table'].forEach(id => $(id).innerHTML = ''); $('q-scale').innerHTML = ''; return; }
  if (!V.includes(ST.i)) ST.i = V[V.length - 1];
  if (rebuild) { $('q-month').innerHTML = V.slice().reverse().map(i => `<option value="${i}">${cap(mLong(i))}</option>`).join(''); }
  $('q-month').value = ST.i;
  const j = ST.i, a = ind._a, lastV = V[V.length - 1];
  const parcial = a.parcDepois.length ? a.parcDepois.slice(-1)[0] : null;
  $('q-sub').textContent = `${f.label} · ${cap(mLong(j))} comparado a ${mLong(j - 1)} · competência mais recente nesta fonte: ${mLong(lastV)}`;
  let msg = '';
  if (parcial != null) { const p = a.parc[parcial]; msg = `${cap(mLong(parcial))} está parcial nesta fonte${p.motivo ? ' (base Utilização da Frota com gerências faltando)' : ` (${p.cheias} de ${p.de} linhas preenchidas)`} e fica fora da comparação.`; }
  if (ind.flag && (ind.flag.includes(j) || ind.flag.includes(j - 1))) msg += (msg ? ' ' : '') + `${cap(mLong(ind.flag.find(k => k === j || k === j - 1)))} repete, em estações, os valores de doze meses antes. A comparação com esse mês exige confirmação da área.`;
  if (ind.id === 'selutil' && M.selUtilOrigem[j] === 'base') msg += (msg ? ' ' : '') + `${cap(mLong(j))} vem da planilha Utilização da Frota (regionais completas); o Relatório Mensal DTE ainda não tem esse mês.`;
  const fm = ind.fonte === 'dte' ? M.fontes.dte : ind.fonte === '1493' ? (M.fontes.tabelas1493.filter(t => t.gid).slice(-1)[0] || {}).modo : M.fontes.frota.seletiva;
  if (fm === 'contingencia' || fm === 'snapshot') msg += (msg ? ' ' : '') + 'Fonte publicada indisponível agora: valores da última leitura de contingência.';
  w.hidden = !msg; w.textContent = msg;
  $('lg-prev').textContent = cap(MESL[mMes(j - 1)]); $('lg-cur').textContent = cap(MESL[mMes(j)]); $('lg-ref').hidden = !ind.ref;
  const t = ind.total;
  $('q-total').innerHTML = t ? `<b>${fv(t.s[j], u)}</b><span>${esc(t.name)} · ${mLong(j)}</span><span>${cap(mLong(j - 1))}: ${fv(t.s[j - 1], u)} <em>${delta(t.s[j], t.s[j - 1], u)}</em></span>${ind.extra ? `<span>${ind.extra(j)}</span>` : ''}` : '';
  const rows = ind.rows.filter(r => r.s[j] != null || r.s[j - 1] != null);
  const vals = rows.flatMap(r => [r.s[j - 1], r.s[j]]).filter(v => v != null), sc = escala(vals.length ? vals : [0, 1], ind.ref);
  const hs = ST.hist ?? (t ? '__t' : rows[0]?.name);
  $('q-rows').innerHTML = rows.map(r => `<div class="irow lvl1 click${hs === r.name ? ' sel' : ''}" data-r="${esc(r.name)}" tabindex="0" role="button" aria-pressed="${hs === r.name}" title="Ver histórico"><div class="iname">${esc(r.name)}</div>${trilho(r.s[j - 1], r.s[j], sc, ind.ref)}<div class="ival">${r.s[j - 1] != null ? fv(r.s[j - 1], u) + ' → ' : ''}${fv(r.s[j], u)}<em class="neu">${delta(r.s[j], r.s[j - 1], u)}</em></div></div>`).join('') || '<p class="qfoot">Sem detalhamento neste mês.</p>';
  $('q-scale').outerHTML = regua(sc, u, 'iscale" id="q-scale');
  document.querySelectorAll('#q-rows .irow').forEach(el => { const go = () => { ST.hist = ST.hist === el.dataset.r ? null : el.dataset.r; render(false); }; el.onclick = go; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  const hr = hs === '__t' ? t : ind.rows.find(r => r.name === hs) || t || ind.rows[0];
  $('h-title').textContent = `Histórico · ${hr.name} · ${mShort(0)} a ${mShort(M.months.length - 1)}`;
  $('h-chart').innerHTML = hist(hr.s, hr.name, u, j, ind.flag);
  $('h-note').innerHTML = (t ? 'Clique em uma linha acima para ver o histórico dela; clique de novo para voltar ao total. ' : 'Clique em uma linha acima para ver o histórico dela. ') + (ind.flag && ind.flag.length ? '<span style="color:#e8ae6d">* mês com valores repetidos de doze meses antes em estações.</span> ' : '') + 'Fonte: ' + esc(ind.src);
  const cols = [j - 2, j - 1, j].filter(k => k >= 0), all = (t && !ind.rows.some(r => r.s === t.s) ? [{ ...t, tot: 1 }] : []).concat(ind.rows);
  $('q-table').innerHTML = `<thead><tr><th>Recorte</th>${cols.map(k => `<th>${mShort(k)}</th>`).join('')}<th>Variação</th></tr></thead><tbody>${all.map(r => `<tr class="${r.tot ? 'tot' : ''}"><td>${esc(r.name)}</td>${cols.map(k => `<td>${fv(r.s[k], u)}</td>`).join('')}<td>${delta(r.s[j], r.s[j - 1], u) || '–'}</td></tr>`).join('')}</tbody>`;
}
function abrirConsulta(front, ind) {
  ST.front = front; ST.ind = ind; ST.i = 99; ST.hist = null; render();
  $('s-cons').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  const tb = $('q-nav').querySelector('button[aria-pressed=true]'); if (tb) tb.focus({ preventScroll: true });
}
function consulta() {
  $('fronts').innerHTML = Object.entries(IND).map(([k, f]) => `<button type="button" data-f="${k}" aria-pressed="false">${f.label}</button>`).join('');
  $('fronts').querySelectorAll('button').forEach(b => b.onclick = () => { ST.front = b.dataset.f; ST.ind = IND[ST.front].inds[0].id; ST.i = 99; ST.hist = null; render(); });
  $('q-month').onchange = () => { ST.i = +$('q-month').value; render(false); };
  render();
}

/* ---------- para aprofundar ---------- */
function conciliacao(IND) {
  const it = [];
  // DTE x 1493
  const ks = M.months.map((_, i) => i).filter(i => M.etr.Total[i] != null && M.etr1493[i] != null).slice(-2).reverse();
  if (ks.length) it.push(['DTE e Tabela 1493', `Recebimento nas estações: ${ks.map(i => `${mLong(i)}, ${nf(M.etr.Total[i], 2)} t no Relatório Mensal DTE e ${nf(M.etr1493[i])} t na Tabela 1493 (diferença de ${nf(Math.round(M.etr1493[i] - M.etr.Total[i]))} t)`).join('; ')}. A página usa o DTE para as estações. As duas linhas não têm a mesma definição registrada nas fontes; a diferença fica pendente de conciliação com a área.`]);
  // meses repetidos
  M._repetidos.forEach(r => it.push([`${cap(mLong(r.i))} repetido`, `No Relatório Mensal DTE, ${mLong(r.i)} repete exatamente ${mLong(r.i - 12)} em ${r.est.length} estações: ${r.est.map(([k, v]) => `${k} ${nf(v)} t`).join(', ')}. O ponto aparece marcado com * no histórico até a confirmação pela área.`]));
  // precisão
  const ap = M.precisao || [];
  if (ap.length) {
    const ms = [...new Set(ap.map(a => a.key))].sort();
    const tr = M.months.map((k, i) => i).filter(i => ms.includes(M.months[i]));
    const ex = ap.filter(a => /Total P21/.test(a.linha));
    let t = `O CSV publicado do DTE traz valores arredondados. Em ${lista(ms.map(k => mLong(M.months.indexOf(k))))}, a página usa os valores integrais lidos em ${(window.ENG_PRECISAO_DTE || {}).lidoEm?.split('-').reverse().join('/') || 'leitura anterior'}, só onde o valor publicado coincide com o integral arredondado (${ap.length} células). Nos demais meses, as variações usam os valores publicados.`;
    if (ex.length === 2) { const [a, b] = ex.sort((x, y) => x.key < y.key ? -1 : 1); t += ` Tratores de corte: ${nf(a.integral, 6)}% e ${nf(b.integral, 6)}%, variação de ${sinal(b.integral - a.integral)}${nf(Math.abs(b.integral - a.integral), 5)} p.p., exibida como ${sinal(b.integral - a.integral)}${nf(Math.abs(Math.round((b.integral - a.integral) * 10) / 10), 1)} p.p.; com os valores publicados (${nf(a.publicado, 1)} e ${nf(b.publicado, 1)}), a conta daria ${sinal(b.publicado - a.publicado)}${nf(Math.abs(Math.round((b.publicado - a.publicado) * 10) / 10), 1)} p.p.`; }
    const iE = achar(IND, 'etr')._a.ult;
    if (iE != null && ms.includes(M.months[iE])) {
      const est = ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'], d = k => M.etr[k][iE] - M.etr[k][iE - 1], o = est.slice().sort((a, b) => d(b) - d(a));
      const pub = k => { const lk = { Bangu: 'ETR Bangu', Caju: 'ETR Caju', 'Jacarepaguá': 'ETR Jacarepagua', 'Marechal Hermes': 'ETR Mal Hermes', 'Santa Cruz': 'ETR Santa Cruz' }[k]; const x = ap.filter(a => a.linha.startsWith(lk)); const g = kk => (x.find(a => a.key === kk) || {}).publicado; return g(M.months[iE]) != null && g(M.months[iE - 1]) != null ? g(M.months[iE]) - g(M.months[iE - 1]) : null; };
      if (pub(o[0]) != null && pub(o[1]) != null) t += ` ${o[0]} e ${o[1]}: com valores integrais, ${nf(d(o[0]), 2)} + ${nf(d(o[1]), 2)} = ${nf(d(o[0]) + d(o[1]), 2)} t; com os valores publicados, ${nf(pub(o[0]))} + ${nf(pub(o[1]))} = ${nf(pub(o[0]) + pub(o[1]))} t.`;
    }
    it.push(['Precisão do CSV publicado', t]);
  } else it.push(['Precisão do CSV publicado', 'O CSV publicado do DTE traz valores arredondados e não há leitura integral para os meses exibidos. Variações calculadas sobre valores arredondados podem diferir em uma unidade da última casa.']);
  const p14 = M.precisao1493 || []; if (p14.length) { const iS2 = achar(IND, 'selvol')._a.ult; it.push(['Precisão da Tabela 1493', `O CSV publicado da Tabela 1493 arredonda as toneladas. Nos meses lidos com precisão integral, até ${mLong(iS2)}, a página usa os valores integrais lidos em ${(window.ENG_PRECISAO_1493 || {}).lidoEm?.split('-').reverse().join('/')}, só onde o publicado coincide com o integral arredondado (${p14.length} células). Nos meses seguintes, usa os valores publicados.`]); }
  const mil = M.frotaMilhar || {}; const tm = Object.entries(mil).filter(([, n]) => n); if (tm.length) it.push(['Números com separador de milhar', `Na planilha Utilização da Frota publicada, ${tm.map(([s, n]) => `${n} linhas de ${{ domiciliar: 'coleta domiciliar', seletiva: 'coleta seletiva', lixo: 'lixo público' }[s]}`).join(' e ')} trazem peso ou capacidade com separador de milhar (ex.: 2.106,00). A função oficial HUB.format.toNumber lê esse formato como zero e descarta a linha; no painel atual, o efeito fica oculto nos meses cobertos pelo complemento auditado. A prévia normaliza esses números antes da mescla oficial.`]);
  // alternativos
  const nc = M.sel['Cooperativas · não cadastradas'], med = y => { const v = M.months.map((k, i) => k.startsWith(y) ? nc[i] : null).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const anosNC = [...new Set(M.months.map(k => k.slice(0, 4)))].map(y => [y, med(y)]).filter(x => x[1] != null);
  it.push(['Alternativos não cadastrados', `Na Tabela 1493, a linha se chama "Cooperativas · Não Cadastrados". O Anexo II da DSU (2023) e o texto do Acordo de Resultados definem a categoria como terceiros, catadores, veículos, pequenos depósitos e cooperativas não cadastrados na COMLURB que coletam ou recebem recicláveis domiciliares. O volume não vem de pesagem da COMLURB: é apurado por relatório de grandes entidades de comercialização de recicláveis.${anosNC.length ? ` Média mensal nos meses exibidos: ${lista(anosNC.map(([y, v]) => `${nf(v)} t em ${y}`))}, sem registro de mudança de critério na fonte.` : ''} Não localizei uma versão de 2026 da definição. Por isso, a participação da categoria não é usada como destaque executivo.`]);
  // cobertura
  const cob = Object.entries(M.cobertura).flatMap(([s, o]) => Object.entries(o).filter(([, c]) => c).map(([k, c]) => `${{ domiciliar: 'coleta domiciliar', seletiva: 'coleta seletiva', lixo: 'lixo público' }[s]} em ${MESL[+k.slice(5) - 1]} de ${k.slice(0, 4)}: ${c.lancadas} gerências lançadas, ante ${c.antes} no mês anterior (faltam ${c.falta.slice(0, 8).join(', ')}${c.falta.length > 8 ? ' e outras ' + (c.falta.length - 8) : ''})`));
  it.push(['Cobertura das bases', `Regra: um mês da base Utilização da Frota é parcial quando falta alguma gerência que lançou nos três meses anteriores. Mês parcial não entra em comparação nem em textos. ${cob.length ? 'Parciais agora: ' + cob.join('; ') + '.' : 'Nenhuma base parcial na janela exibida.'} No Relatório Mensal DTE, um mês só entra quando o total e todas as linhas do indicador estão preenchidos.`]);
  // seletiva DTE x base
  const dif = M.months.map((_, i) => i).filter(i => M.selUtilOrigem[i] === 'dte' && M.selBase.util.T[i] != null).map(i => [i, Math.abs(M.selUtil[i] - M.selBase.util.T[i])]);
  if (dif.length) { const mx = dif.sort((a, b) => b[1] - a[1])[0]; it.push(['Utilização da coleta seletiva', `A base Utilização da Frota reproduz o Relatório Mensal DTE com diferença máxima de ${nf(mx[1], 2)} p.p. (${mLong(mx[0])}) nos meses em que os dois existem. O total usa o DTE quando publicado e a base completa nos meses seguintes; as regionais usam a base.`]); }
  // tipo
  const iE = achar(IND, 'etr')._a.ult;
  if (iE != null) { const soma = Object.values(M.tipo).reduce((a, s) => a + (s[iE] || 0), 0); it.push(['Tipo de coleta', `Os quatro tipos do DTE somam ${nf(soma)} t em ${mLong(iE)}. Os ${nf(M.etr.Total[iE] - soma)} t restantes do total das estações não têm tipo discriminado na fonte.`]); }
  if (M.propriaSemDado.length) it.push(['Frota própria', `Em ${lista(M.propriaSemDado.map(k => mLong(M.months.indexOf(k))))}, a fonte registra zero veículos em operação. Esses meses aparecem sem dado.`]);
  $('conc').innerHTML = it.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
  // memória de cálculo da seletiva
  const iS = achar(IND, 'selvol')._a.ult;
  if (iS != null && iS > 0) {
    const s = M.sel, A = iS - 1, B = iS, f2 = v => v == null ? '–' : nf(v, 2), dT = s.Total[B] - s.Total[A];
    const R = [['Frota COMLURB · UDS-S', 'UDS-S', 1], ['Frota COMLURB · UDS-N', 'UDS-N', 1], ['Frota COMLURB · UDS-O, AP 4', 'UDS-O · AP 4', 1], ['Frota COMLURB · UDS-O, AP 5', 'UDS-O · AP 5', 1], ['Frota COMLURB · UCS Bem Verde', 'UCS · Bem Verde', 1], ['Frota COMLURB · subtotal', 'Frota COMLURB', 2], ['Frota alternativa cadastrada', 'Cooperativas · frota alternativa', 2], ['Alternativos não cadastrados', 'Cooperativas · não cadastradas', 2], ['Coleta seletiva · total', 'Total', 3]];
    $('m-sel-t').textContent = `Memória de cálculo · coleta seletiva · ${MESL[mMes(A)]} para ${mLong(B)}`;
    const sum = k => s[k][B] - s[k][A];
    $('t-memo-sel').innerHTML = `<thead><tr><th>Linha da Tabela 1493</th><th>${cap(mLong(A))} (t)</th><th>${cap(mLong(B))} (t)</th><th>Variação (t)</th><th>Parte da variação</th></tr></thead><tbody>${R.map(([n, k, l]) => { const v = sum(k); return `<tr class="${l === 3 ? 'tot' : l === 2 ? 'grp' : 'sub'}"><td>${n}</td><td>${f2(s[k][A])}</td><td>${f2(s[k][B])}</td><td>${isNaN(v) ? '–' : sinal(v) + nf(Math.abs(v), 2)}</td><td>${l === 1 || isNaN(v) || !dT ? '' : nf(v / dT * 100, 1) + '%'}</td></tr>`; }).join('')}
    <tr><td colspan="5" style="text-align:left;white-space:normal;color:var(--be-soft)">Na Tabela 1493, o total da coleta seletiva é a soma de três linhas: frota COMLURB, frota alternativa cadastrada e alternativos não cadastrados. Total = ${f2(s['Frota COMLURB'][B])} + ${f2(s['Cooperativas · frota alternativa'][B])} + ${f2(s['Cooperativas · não cadastradas'][B])} = ${f2(s.Total[B])} t em ${mLong(B)}, e ${f2(s['Frota COMLURB'][A])} + ${f2(s['Cooperativas · frota alternativa'][A])} + ${f2(s['Cooperativas · não cadastradas'][A])} = ${f2(s.Total[A])} t em ${mLong(A)}. Variação: ${f2(s.Total[B])} − ${f2(s.Total[A])} = ${sinal(dT)}${nf(Math.abs(dT), 2)} t, exibida como ${sinal(dT)}${nf(Math.abs(Math.round(dT)))} t, e ${nf(Math.abs(dT), 2)} ÷ ${f2(s.Total[A])} = ${sinal(dT)}${nf(Math.abs(pctVar(s.Total[B], s.Total[A])), 2)}%, exibida como ${sinal(dT)}${nf(Math.abs(pctVar(s.Total[B], s.Total[A])), 1)}%. Com os valores já arredondados (${nf(s.Total[B])} − ${nf(s.Total[A])}), a conta daria ${nf(Math.round(s.Total[B]) - Math.round(s.Total[A]))} t.</td></tr></tbody>`;
  } else { $('t-memo-sel').innerHTML = ''; }
}
function apoio() {
  const R = [['Recebimento nas estações (t)', M.etr.Total, 't'], ['Coleta seletiva · total (t)', M.sel.Total, 't'], ['Coleta seletiva · frota COMLURB, base (t)', M.selBase.peso.T, 't'], ['Índice de captura (%)', M.captura, 'pct'], ['Biogás gerado no CTR (Nm³)', M.biogas['CTR Seropédica'], 'nm3'], ['Utilização · coleta domiciliar (%)', M.frotaContr['Coleta domiciliar e comunidades'], 'pct'], ['Utilização · coleta seletiva, frota COMLURB (%)', M.selUtil, 'pct'], ['Frota própria em operação', M.propria['Em operação'], 'veic'], ['Tratores de corte (%)', M.corte.Total, 'pct'], ['Pás carregadeiras · AP 1, 2 e 3 (%)', M.pas123.Total, 'pct'], ['Pás carregadeiras · AP 4 e 5 (%)', M.pas45.Total, 'pct']];
  const ks = M.months.map((_, i) => i).slice(-13);
  $('t-apoio-t').textContent = `Tabela de apoio · ${mLong(ks[0])} a ${mLong(ks[ks.length - 1])}`;
  $('t-apoio').innerHTML = `<thead><tr><th>Indicador</th>${ks.map(k => `<th>${mShort(k)}</th>`).join('')}</tr></thead><tbody>${R.map(([n, s, u]) => `<tr><td>${n}</td>${ks.map(k => `<td>${s[k] == null ? '–' : nf(s[k], UN[u].d)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  const lines = [['serie', 'recorte', ...M.months].join(';')];
  const add = (g, o) => Object.entries(o).forEach(([k, s]) => lines.push([g, k, ...s.map(v => v == null ? '' : String(v).replace('.', ','))].join(';')));
  add('Recebimento nas ETRs (t)', M.etr); add('Recebimento por tipo (t)', M.tipo); add('RCC Gericinó (t)', M.rcc); add('Biogás (Nm³)', M.biogas); add('Chorume (m³)', M.chorume); add('Coleta seletiva (t)', M.sel); add('Índice de captura (%)', { COMLURB: M.captura }); add('Frota COMLURB seletiva · base (t)', M.selBase.peso); add('Utilização coleta seletiva (%)', { Total: M.selUtil, ...M.selUtilReg }); add('Utilização frota contratada (%)', M.frotaContr); add('Sobrecarga >10% PBT (%)', { Total: M.sobrecarga }); add('Tratores de corte (%)', M.corte); add('Pás AP 1, 2 e 3 (%)', M.pas123); add('Pás AP 4 e 5 (%)', M.pas45); add('Frota própria', M.propria); add('Manutenção predial', M.predial);
  const a = $('csv-dl'); a.onclick = async () => { try { await navigator.clipboard.writeText(lines.join('\n')); a.textContent = 'Séries copiadas'; } catch (e) { a.textContent = 'Não foi possível copiar'; } setTimeout(() => a.textContent = 'Copiar séries usadas (CSV)', 2500); };
}
function frotaDetalhe() {
  const SV = { domiciliar: 'Coleta domiciliar', seletiva: 'Coleta seletiva', lixo: 'Lixo público' };
  const fS = $('f-serv'), fM = $('f-mes'), fP = $('f-sup'), fG = $('f-grp'), aberto = new Set();
  const ml = p => cap(MESL[+p.slice(5) - 1]) + ' de ' + p.slice(0, 4);
  const prevOf = p => { let [y, m] = p.split('-').map(Number); m--; if (!m) { m = 12; y--; } return y + '-' + String(m).padStart(2, '0'); };
  const rowsOf = (s, p) => M.fleet[s].filter(r => r[0] === p);
  const cob = (s, p) => M.cobertura[s][p] || null;
  function meses() { const ms = [...new Set(M.fleet[fS.value].map(r => r[0]))].sort().reverse(); fM.innerHTML = ms.map(p => `<option value="${p}">${ml(p)}${cob(fS.value, p) ? ' · parcial' : ''}</option>`).join(''); fM.value = ms.find(p => !cob(fS.value, p)) || ms[0] || ''; }
  function sups() { const ss = [...new Set(rowsOf(fS.value, fM.value).map(r => r[1]))].sort(), keep = fP.value; fP.innerHTML = '<option value="">Todas</option>' + ss.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join(''); fP.value = ss.includes(keep) ? keep : ''; }
  const W = rs => { let pe = 0, ca = 0; rs.forEach(r => { if (!r[6]) { pe += r[4]; ca += r[5]; } }); return { pe, ca, u: ca > 0 ? pe / ca * 100 : null }; };
  const fu = u => u == null ? '–' : nf(u, 1) + '%', dpp = (a, b) => a == null || b == null ? '–' : (x => sinal(x) + nf(Math.abs(x), 1) + ' p.p.')(Math.round((a - b) * 10) / 10);
  function draw() {
    const s = fS.value, p = fM.value, sp = fP.value, grp = fG.value, pv = prevOf(p);
    if (!p) { $('f-table').innerHTML = ''; $('f-total').innerHTML = ''; $('f-warn').hidden = false; $('f-warn').textContent = 'Base indisponível.'; return; }
    const filt = rs => rs.filter(r => !sp || r[1] === sp), cu = filt(rowsOf(s, p)), pr = filt(rowsOf(s, pv)), c = cob(s, p), cp = cob(s, pv), sus = !!(c || cp), w = $('f-warn');
    const modo = M.fontes.frota[s];
    let msg = c ? `${ml(p)}: leitura parcial. ${c.lancadas} gerências lançadas, ante ${c.antes} em ${ml(pv).toLowerCase()}. Faltam ${c.falta.length} que lançaram nos três meses anteriores: ${c.falta.slice(0, 12).join(', ')}${c.falta.length > 12 ? ' e outras ' + (c.falta.length - 12) : ''}. Não compare este mês com o anterior.` : cp ? `${ml(pv)} está parcial; a comparação fica suspensa.` : '';
    if (modo === 'snapshot') msg += (msg ? ' ' : '') + 'A base publicada não respondeu; valores da contingência local do painel oficial (fechamento até outubro de 2026).';
    else if (modo === 'combined' && (M.fleetComplemento[s] || []).includes(p)) msg += (msg ? ' ' : '') + `${ml(p)} vem do complemento auditado do painel oficial (fleet-snapshot-complemento.js), que prevalece sobre a planilha publicada, como no painel atual.`;
    w.hidden = !msg; w.textContent = msg;
    const T = W(cu), TP = W(pr);
    $('f-total').innerHTML = `<b>${fu(T.u)}</b><span>${esc(SV[s])}${sp ? ' · ' + esc(sp) : ''} · ${ml(p).toLowerCase()}</span><span>Peso ${nf(T.pe, 0)} t · capacidade ${nf(T.ca, 0)} t</span>${TP.u != null ? `<span>${ml(pv)}: ${fu(TP.u)} <em>${sus ? 'comparação suspensa' : dpp(T.u, TP.u)}</em></span>` : ''}`;
    const key = grp === 'g' ? 2 : 3;
    const gs = [...new Set(cu.map(r => r[key]))].sort((x, y) => (W(cu.filter(r => r[key] === x)).u ?? -1) - (W(cu.filter(r => r[key] === y)).u ?? -1));
    let h = `<thead><tr><th>${grp === 'g' ? 'Gerência' : 'Tipo de veículo'}</th><th>Peso (t)</th><th>Capacidade (t)</th><th>Utilização</th><th>${esc(ml(pv))}</th><th>Variação</th></tr></thead><tbody><tr class="tot"><td>Total</td><td>${nf(T.pe, 1)}</td><td>${nf(T.ca, 1)}</td><td>${fu(T.u)}</td><td>${fu(TP.u)}</td><td>${sus ? '–' : dpp(T.u, TP.u)}</td></tr>`;
    gs.forEach(g => {
      const rs = cu.filter(r => r[key] === g), A = W(rs), B = W(pr.filter(r => r[key] === g)), op = aberto.has(g);
      h += `<tr class="grp"><td>${grp === 'g' ? `<button type="button" class="xp" data-g="${esc(g)}" aria-expanded="${op}" aria-label="Ver veículos de ${esc(g)}">${op ? '−' : '+'}</button>` : ''}${esc(g)}${grp === 'g' ? ` <span style="color:var(--be-mute);font-weight:600">· ${esc(rs[0][1])}</span>` : ''}</td><td>${nf(A.pe, 1)}</td><td>${nf(A.ca, 1)}</td><td>${fu(A.u)}</td><td>${fu(B.u)}</td><td>${sus ? '–' : dpp(A.u, B.u)}</td></tr>`;
      if (grp === 'g' && op) [...new Set(rs.map(r => r[3]))].sort().forEach(v => { const vr = rs.filter(r => r[3] === v), X = W(vr), Y = W(pr.filter(r => r[2] === g && r[3] === v)), fora = vr.every(r => r[6]); h += `<tr class="sub"><td>${esc(v)}${fora ? ' <span style="color:#e8ae6d">· fora do cálculo</span>' : ''}</td><td>${nf(vr.reduce((t, r) => t + r[4], 0), 1)}</td><td>${nf(vr.reduce((t, r) => t + r[5], 0), 1)}</td><td>${fu(X.u)}</td><td>${fu(Y.u)}</td><td>${sus ? '–' : dpp(X.u, Y.u)}</td></tr>`; });
    });
    $('f-table').innerHTML = h + '</tbody>';
    document.querySelectorAll('#f-table button.xp').forEach(bt => bt.onclick = () => { const g = bt.dataset.g; aberto.has(g) ? aberto.delete(g) : aberto.add(g); draw(); const n = [...document.querySelectorAll('#f-table button.xp')].find(x => x.dataset.g === g); n && n.focus(); });
    const ex = cu.filter(r => r[6]).length;
    $('f-foot').textContent = `${cu.length} lançamentos em ${ml(p).toLowerCase()}${ex ? `, ${ex} fora do cálculo (capacidade zero${s === 'lixo' ? ' ou veículos P13 e P26' : ''})` : ''}. Ordenado da menor para a maior utilização. ${grp === 'g' ? 'Use + para abrir os veículos de cada gerência.' : ''}`;
  }
  fS.onchange = () => { aberto.clear(); meses(); sups(); draw(); }; fM.onchange = () => { sups(); draw(); }; fP.onchange = draw; fG.onchange = () => { aberto.clear(); draw(); };
  meses(); sups(); draw();
}
function chuva() {
  const ch = M.chorume['Gerado no CTR'], idx = M.months.map((_, i) => i).filter(i => ch[i] != null), st = $('c-status');
  if (!idx.length) { st.textContent = 'Sem série de chorume.'; return; }
  const iU = idx[idx.length - 1];
  function draw(rain) {
    const Wd = 900, H = 260, L = 64, R = 64, T = 24, B = 34, n = idx.length, x = k => L + k * (Wd - L - R) / Math.max(1, n - 1);
    const cmax = Math.max(...idx.map(i => ch[i])) * 1.1, yc = v => T + (1 - v / cmax) * (H - T - B);
    const rv = rain ? idx.map(i => rain[M.months[i]]).filter(v => v != null) : [], rmax = rain ? Math.max(10, ...rv) * 1.15 : 1, yr = v => T + (1 - v / rmax) * (H - T - B), bw = (Wd - L - R) / n * .55;
    let g = ''; [0, .25, .5, .75, 1].forEach(f => { g += `<line x1="${L}" x2="${Wd - R}" y1="${yc(cmax * f)}" y2="${yc(cmax * f)}" stroke="#1d3a57"/><text x="${L - 8}" y="${yc(cmax * f) + 4}" fill="#8ba4bf" font-size="12" text-anchor="end">${nf(cmax * f / 1000, 0)} mil</text>`; if (rain) g += `<text x="${Wd - R + 8}" y="${yr(rmax * f) + 4}" fill="#e8ae6d" font-size="12">${nf(rmax * f, 0)} mm</text>`; });
    idx.forEach((i, k) => { g += `<rect x="${x(k) - bw / 2}" y="${yc(ch[i])}" width="${bw}" height="${H - B - yc(ch[i])}" fill="${i === iU ? '#8ec5f3' : '#3d6a92'}" rx="2"/>`; if (k % 2 === (n - 1) % 2) g += `<text x="${x(k)}" y="${H - 10}" fill="#8ba4bf" font-size="12" text-anchor="middle">${mShort(i)}</text>`; });
    if (rain) { const pts = []; idx.forEach((i, k) => { const v = rain[M.months[i]]; if (v != null) { pts.push(x(k) + ',' + yr(v)); g += `<circle cx="${x(k)}" cy="${yr(v)}" r="3.5" fill="#e8ae6d"/>`; } }); g += `<polyline fill="none" stroke="#e8ae6d" stroke-width="2.2" points="${pts.join(' ')}"/>`; }
    $('c-chart').innerHTML = `<div class="legend-line" style="margin:8px 0"><span><i style="background:#3d6a92;border-radius:2px"></i>Chorume gerado no CTR (m³)</span>${rain ? '<span><i style="background:#e8ae6d"></i>Precipitação (mm)</span>' : ''}</div><svg class="ch" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Chorume gerado por mês${rain ? ' e precipitação mensal' : ''}">${g}</svg>`;
    $('c-table').innerHTML = `<thead><tr><th>Mês</th><th>Chorume gerado (m³)</th><th>Chorume acumulado (m³)</th><th>Precipitação (mm)</th></tr></thead><tbody>${idx.slice().reverse().map(i => `<tr><td>${cap(mLong(i))}</td><td>${nf(ch[i])}</td><td>${nf(M.chorume['Acumulado no CTR'][i])}</td><td>${rain && rain[M.months[i]] != null ? nf(rain[M.months[i]], 1) : '–'}</td></tr>`).join('')}</tbody>`;
  }
  draw(null);
  const first = M.months[idx[0]], last = M.months[iU], [ly, lm] = last.split('-').map(Number), start = first + '-01', end = `${last}-${String(new Date(ly, lm, 0).getDate()).padStart(2, '0')}`;
  const p2 = n => String(n).padStart(2, '0'), iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  // mesma consulta do painel oficial (fetchRainINMET / fetchRainOpenMeteo)
  async function inmet() { const out = {}; let c = new Date(start + 'T12:00:00'); const fim = new Date(end + 'T12:00:00'); while (c <= fim) { const be = new Date(Math.min(fim.getTime(), c.getTime() + 79 * 864e5)); const r = await fetch(`https://apitempo.inmet.gov.br/estacao/${iso(c)}/${iso(be)}/A601`, { cache: 'no-store' }); if (!r.ok) throw new Error('INMET ' + r.status); const j = await r.json(); if (!Array.isArray(j)) throw new Error('INMET formato inesperado'); j.forEach(row => { const k = String(row.DT_MEDICAO || '').slice(0, 7), raw = String(row.CHUVA ?? '').trim(); if (!raw) return; const v = Number(raw.replace(',', '.')); if (/^\d{4}-\d{2}$/.test(k) && Number.isFinite(v) && v >= 0 && v < 9999) out[k] = (out[k] || 0) + v; }); c = new Date(be.getTime() + 864e5); } return { m: out, src: 'INMET A601' }; }
  async function om() { const r = await fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=-22.757778&longitude=-43.6833&start_date=${start}&end_date=${end}&daily=precipitation_sum&timezone=America%2FSao_Paulo`, { cache: 'no-store' }); if (!r.ok) throw new Error('Open-Meteo ' + r.status); const j = await r.json(); const out = {}; (j?.daily?.time || []).forEach((d, i) => { const v = j.daily.precipitation_sum[i]; if (Number.isFinite(v)) out[d.slice(0, 7)] = (out[d.slice(0, 7)] || 0) + v; }); return { m: out, src: 'Open-Meteo (apoio)' }; }
  const tem = o => idx.some(i => Number.isFinite(o.m[M.months[i]]));
  (async () => {
    const erros = []; let res = null;
    for (const f of [inmet, om]) { try { const o = await f(); if (tem(o)) { res = o; break; } erros.push(o.src + ' sem medições no período'); } catch (e) { erros.push(String(e.message || e)); } }
    window.ENG_CHUVA = res ? { fonte: res.src, meses: res.m } : { fonte: null, erros };
    if (res) { st.className = 'qfoot'; st.textContent = `Precipitação: ${res.src}, de ${mLong(idx[0])} a ${mLong(iU)}. A comparação é visual e não indica causa.${erros.length ? ' O INMET não trouxe medições nesta consulta; a Open-Meteo foi usada como apoio, como no painel atual.' : ''}`; draw(res.m); }
    else st.textContent = `Precipitação indisponível nesta abertura: INMET e Open-Meteo não responderam (${erros.join('; ')}). Os dados de chorume vêm do Relatório Mensal DTE.`;
  })();
}

/* ---------- início ---------- */
function detectaRepetidos() {
  const est = ['Bangu', 'Caju', 'Jacarepaguá', 'Marechal Hermes', 'Santa Cruz'], out = [];
  for (let i = 12; i < M.months.length; i++) { const r = est.filter(k => M.etr[k][i] != null && M.etr[k][i] === M.etr[k][i - 12]).map(k => [k, M.etr[k][i]]); if (r.length >= 3) out.push({ i, est: r }); }
  return out;
}
async function iniciar() {
  try {
    M = await window.ENG.carregar();
  } catch (e) { console.error(e); M = { vazio: true, erro: String(e) }; }
  if (M.vazio) { $('headline').textContent = 'Não foi possível carregar nenhuma fonte agora. Nenhum valor é exibido como zero; tente novamente mais tarde.'; $('src-status').className = 'warn'; $('src-status').textContent = 'Relatório Mensal DTE, Tabela 1493 e Utilização da Frota indisponíveis, inclusive a contingência.'; document.body.dataset.estado = 'vazio'; return; }
  mMes = i => +M.months[i].slice(5) - 1; mAno = i => +M.months[i].slice(0, 4);
  mLong = i => MESL[mMes(i)] + ' de ' + mAno(i); mShort = i => MESA[mMes(i)] + '/' + String(mAno(i)).slice(2);
  M._repetidos = detectaRepetidos();
  IND = montaIndicadores();
  competencia(IND); abertura(IND); onde(IND); mudancas(IND); consulta(); conciliacao(IND); apoio(); frotaDetalhe(); chuva();
  window.ENG_MODELO = M; window.ENG_IND = IND;
  document.body.dataset.estado = 'pronto';
}
iniciar();
})();
