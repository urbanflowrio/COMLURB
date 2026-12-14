/* HUB COMLURB · Engenharia e Operações · painel executivo · carga de dados
   Bloco 1: funções copiadas literalmente do painel anterior (engenharia-operacional/index.html em main antes da substituição), com a mesma regra de leitura.
   Bloco 2: normalização para o painel. */
(function(){
'use strict';
/* ---------- Bloco 1 · cópia literal do painel oficial ---------- */
function norm(v) {
  return String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
}

const MESES_ABREV = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];

function parseDateLabel(s) {
  const str = String(s ?? "").trim();
  const low = str.toLowerCase();
  // formatos reais da planilha: "mai.-25", "set./26" (aceita também "set/26")
  let m = low.match(/^([a-z]{3})\.?[-\/](\d{2})$/);
  if (m && MESES_ABREV.includes(m[1])) return m[1] + "/" + m[2];
  // formato dd/mm/aaaa
  m = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return (MESES_ABREV[parseInt(m[2], 10) - 1] || "?") + "/" + m[3].slice(2);
  // formato ISO aaaa-mm-dd
  m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return (MESES_ABREV[parseInt(m[2], 10) - 1] || "?") + "/" + m[1].slice(2);
  return str;
}

function isDateCell(s) {
  const str = String(s ?? "").trim().toLowerCase();
  if (/^[a-z]{3}\.?[-\/]\d{2}$/.test(str) && MESES_ABREV.includes(str.slice(0, 3))) return true;
  if (/^[a-z]{3}\.?[-\/]\d{1}$/.test(str) && MESES_ABREV.includes(str.slice(0, 3))) console.warn("Cabeçalho de mês inválido na fonte DTE:", s);
  if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(str)) return true;
  if (/^\d{4}-\d{1,2}-\d{1,2}/.test(str)) return true;
  return false;
}

function findRow(rows, label) {
  const target = norm(label);
  for (const row of rows) {
    for (let c = 0; c < 3; c++) {
      if (row[c] && norm(row[c]).includes(target)) return row;
    }
  }
  return null;
}

function parseSecoes(rows) {
  const romanRe = /^[IVXLCDM]{1,5}\s+-\s+/;
  const letterRe = /^[A-Z]\s+-\s+/;
  const secoes = [];
  let atual = null;
  for (const row of rows) {
    const first = String(row[0] ?? "").trim();
    if (romanRe.test(first) || letterRe.test(first)) {
      atual = { titulo: first, rows: [] };
      secoes.push(atual);
    } else if (atual) {
      atual.rows.push(row);
    }
  }
  return secoes;
}

function findSecao(secoes, tituloSubstr) {
  const t = norm(tituloSubstr);
  const s = secoes.find(s => norm(s.titulo).includes(t));
  if (!s) console.warn("Seção não encontrada:", tituloSubstr);
  return s;
}

function findDateHeaderRow(rows) {
  for (const row of rows) {
    const hits = row.filter(isDateCell).length;
    if (hits >= 6) return row;
  }
  return null;
}

function firstNonEmptyIdx(row) {
  return row.findIndex(c => c !== undefined && c !== null && String(c).trim() !== "");
}

function findTabela1493Row(rows, label) {
  const target = norm(label);
  return rows.find(row => norm(row[1]) === target) ||
    rows.find(row => norm(row[1]).startsWith(target + " (")) ||
    rows.find(row => norm(row[1]).endsWith(" - " + target));
}

function parseNumBRNullable(v) {
  if (v === undefined || v === null) return null;
  const raw = String(v).trim();
  if (raw === "" || raw === "-" || norm(raw) === "N/D") return null;
  let s = raw.replace("R$", "").trim().replace("%", "").trim();
  s = s.replace(/\./g, "").replace(",", ".");
  const n = Number.parseFloat(s);
  return Number.isFinite(n) ? n : null;
}

function execLabelToKey(label) {
  const m = String(label || "").toLowerCase().match(/^([a-z]{3})\/(\d{2})$/);
  if (!m || !MESES_ABREV.includes(m[1])) return null;
  return `20${m[2]}-${String(MESES_ABREV.indexOf(m[1]) + 1).padStart(2, "0")}`;
}

async function loadRawCSV(url, name) {
  const attempts = [url, HUB.data.googleCsvUrl(url)].filter(Boolean);
  for (const u of attempts) {
    try {
      const res = await fetch(u, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      if (text.includes("<html") || text.includes("<!DOCTYPE")) throw new Error("resposta não é CSV");
      const parsed = Papa.parse(text, { header: false, skipEmptyLines: true });
      console.log("OK " + name + ": " + parsed.data.length + " linhas");
      return parsed.data || [];
    } catch (e) {
      console.warn("Falhou " + name + " (" + u + "):", e);
    }
  }
  console.warn(name + ": não carregou");
  return [];
}

const FLEET_SOURCE_MODE = { domiciliar:"pending", seletiva:"pending", lixo:"pending" };

function fleetSnapshot(tipo){
  const snap=window.DTE_FLEET_SNAPSHOT||{};
  const complemento=window.DTE_FLEET_SUPPLEMENT?.[tipo]||[];
  const meses=new Set(complemento.map(r=>fleetDateKey(r["Período"])));
  return [...(snap[tipo]||[]).filter(r=>!meses.has(fleetDateKey(r["Período"]))),...complemento];
}

function mergeFleetMonths(rows,tipo){
  const periodo=r=>fleetDateKey(HUB.pick(r,["Período","Periodo"]));
  const validas=rows.filter(r=>periodo(r) && HUB.pick(r,["Gerência","Gerencia"]) &&
    HUB.format.toNumber(HUB.pick(r,["Capacidade Total (ton)"]))>0);
  if(!validas.length) return [];
  const suplemento=window.DTE_FLEET_SUPPLEMENT?.[tipo]||[];
  const mesesRevisados=new Set(suplemento.map(periodo));
  const oficiais=validas.filter(r=>!mesesRevisados.has(periodo(r)));
  const meses=new Set(oficiais.map(periodo));
  const complemento=fleetSnapshot(tipo).filter(r=>!meses.has(periodo(r)));
  FLEET_SOURCE_MODE[tipo]=complemento.length?"combined":"live";
  return [...oficiais,...complemento];
}

function fleetPublishedGviz(url, callbackName){
  const m=String(url||"").match(/\/spreadsheets\/d\/e\/([^/]+)/);
  if(!m)return null;
  const gid=(String(url).match(/[?&]gid=([^&]+)/)||[])[1]||"0";
  const tqx=encodeURIComponent(`out:json;responseHandler:${callbackName}`);
  return `https://docs.google.com/spreadsheets/d/e/${m[1]}/gviz/tq?gid=${gid}&headers=1&tqx=${tqx}`;
}

function gvizRows(resp){
  const t=resp&&resp.table;
  if(!t||!Array.isArray(t.cols)||!Array.isArray(t.rows))return [];
  const heads=t.cols.map((c,i)=>HUB.format.clean(c.label||c.id||`col${i+1}`));
  return t.rows.map(r=>{
    const o={};
    heads.forEach((h,i)=>{
      const c=r.c&&r.c[i];
      if(!h)return;
      if(!c){o[h]="";return;}
      // Para datas, o valor formatado preserva a competência exibida no Sheets.
      o[h]=(c.f!==undefined&&c.f!==null)?c.f:c.v;
    });
    return o;
  }).filter(r=>Object.values(r).some(v=>String(v??"").trim()!==""));
}

function loadFleetJsonp(url,tipo){
  return new Promise((resolve,reject)=>{
    const cb=`__dteFleet_${tipo}_${Date.now()}_${Math.floor(Math.random()*9999)}`;
    const src=fleetPublishedGviz(url,cb);
    if(!src){reject(new Error("URL publicada inválida"));return;}
    const s=document.createElement("script");
    let done=false;
    const finish=(err,rows)=>{if(done)return;done=true;clearTimeout(timer);try{delete window[cb]}catch(_){window[cb]=undefined}s.remove();err?reject(err):resolve(rows)};
    window[cb]=(resp)=>{try{const rows=gvizRows(resp);rows.length?finish(null,rows):finish(new Error("GViz sem linhas"));}catch(e){finish(e)}};
    s.onerror=()=>finish(new Error("falha JSONP"));
    s.src=src; document.head.appendChild(s);
    const timer=setTimeout(()=>finish(new Error("timeout JSONP")),9000);
  });
}

async function loadFleetSource(url,tipo,label){
  try{
    const rows=await HUB.data.loadCSV(url,{name:label,cache:false});
    const merged=mergeFleetMonths(rows||[],tipo);
    if(merged.length)return merged;
  }catch(e){console.warn(label+" CSV:",e)}
  try{
    const rows=await loadFleetJsonp(url,tipo);
    const merged=mergeFleetMonths(rows||[],tipo);
    if(merged.length)return merged;
  }catch(e){console.warn(label+" GViz:",e)}
  const snap=fleetSnapshot(tipo);
  if(snap.length){FLEET_SOURCE_MODE[tipo]="snapshot";console.warn(`${label}: usando snapshot local de contingência (${snap.length} linhas)`);return snap;}
  FLEET_SOURCE_MODE[tipo]="error";
  return [];
}

function fleetDateKey(v){
  const s=String(v??"").trim();
  let m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if(m){
    const first=Number(m[1]);
    const month=String(m[2]).padStart(2,"0");
    // A planilha mensal codifica o ano de referência no primeiro campo
    // e mantém 2026 no último campo: 21/01/2026 significa jan/2021.
    if(m[3]==="2026" && first>=21 && first<=26) return `20${m[1]}-${month}`;
    return `${m[3]}-${month}`;
  }
  const abreviado=execLabelToKey(parseDateLabel(s));
  if(abreviado)return abreviado;
  m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(m) return `${m[1]}-${String(m[2]).padStart(2,"0")}`;
  m=s.match(/^(\d{1,2})\/(\d{4})$/);
  if(m) return `${m[2]}-${String(m[1]).padStart(2,"0")}`;
  const d=new Date(s);
  if(!Number.isNaN(d.getTime())) return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
  return "";
}

const FLEET_FAMILIES = ["P28A","P23A","P22A","P10A","P41","P38","P37","P34","P33","P32","P31","P30","P29","P27","P26","P25","P23","P22","P21","P20","P16","P15","P13","P12","P11","P10","P9","P8","P7","P6","P5"];

function fleetFamily(raw){
  const code = norm(raw).replace(/\s+/g,"");
  for(const fam of FLEET_FAMILIES) if(code.startsWith(fam)) return fam;
  const m=code.match(/^P\d+[A-Z]?/);
  return m?m[0]:code;
}
/* ---------- Bloco 2 ---------- */
/* ===================================================================
   Normalização para o painel executivo. Usa os leitores oficiais acima.
   Saída: window.ENG.carregar() -> Promise<Modelo>
   =================================================================== */
const ENG_CONFIG = {
  urls: {
    tabela1493: "https://docs.google.com/spreadsheets/d/e/2PACX-1vROyY6mxXqzf0YnRLgXXYtA7pUZ2NlW1VZOWjfEMYLckuJuwoeMSNXyUMnDMuUbxtmKApX1f4D6i4cV/pub?gid={gid}&single=true&output=csv",
    relatorio: (window.HUB && HUB.sources && HUB.sources.fonte("DTE_RELATORIO_GERAL") || {}).url,
    coletaDomiciliar: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1898137343&single=true&output=csv",
    coletaSeletiva: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1599396593&single=true&output=csv",
    lixoPublico: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQck5g3cWZN-in8I9ogYmytl8X_IbDd4ENxJvIhDv7va2viE2GCh9GA5sxzJC9fqeSk2jS7uBGP571u/pub?gid=1210816191&single=true&output=csv"
  },
  // Abas anuais da Tabela 1493. Ao publicar a aba de um novo ano, preencher o gid aqui (Arquivo > Compartilhar > Publicar na Web).
  // O ano efetivo é lido do próprio conteúdo ("Total AAAA"); o configurado serve de conferência.
  tabelas1493: (window.ENG_TABELAS_1493 || [
    { ano: 2025, gid: "616621942" },
    { ano: 2026, gid: "677183986" },
    { ano: 2027, gid: null }
  ])
};

// loadRawCSV (oficial) usa RAW.relatorio em outras funções; aqui só precisamos das linhas.
let RAW = { relatorio: [] };

async function engFonteLarga(url, nome, contingencia) {
  let linhas = [];
  try { linhas = url ? await loadRawCSV(url, nome) : []; } catch (e) { console.warn(nome, e); }
  if (linhas && linhas.length > 5) return { linhas, modo: "publicada" };
  if (contingencia && contingencia.length) return { linhas: contingencia, modo: "contingencia" };
  return { linhas: [], modo: "erro" };
}

function engAddMes(k, n) { let [y, m] = k.split("-").map(Number); m += n; while (m > 12) { m -= 12; y++; } while (m < 1) { m += 12; y--; } return `${y}-${String(m).padStart(2, "0")}`; }
function engCasas(s) { const t = String(s ?? "").replace("%", "").trim(); const i = t.lastIndexOf(","); return i < 0 ? 0 : t.length - i - 1; }

/* ---------- Relatório Mensal DTE ---------- */
function engLerDTE(linhas) {
  RAW.relatorio = linhas;
  const header = findDateHeaderRow(linhas);
  const colunas = [];   // [{col, key}]
  if (header) header.forEach((v, c) => { if (isDateCell(v)) { const k = execLabelToKey(parseDateLabel(v)); if (k) colunas.push({ col: c, key: k }); } });
  const prec = (window.ENG_PRECISAO_DTE || {}).valores || {};
  const ocorr = new Map(), chaveDe = new Map();
  linhas.forEach(r => { const l = String(r[0] ?? "").trim(); if (!l) return; const n = (ocorr.get(l) || 0) + 1; ocorr.set(l, n); chaveDe.set(r, `${l}#${n}`); });
  const aplicadas = [];
  function valores(row) {
    const m = new Map(); if (!row) return m;
    const pk = prec[chaveDe.get(row)] || {};
    colunas.forEach(({ col, key }) => {
      const bruto = row[col]; let v = parseNumBRNullable(bruto);
      if (v !== null && pk[key] !== undefined) {
        const d = engCasas(bruto), x = pk[key], f = Math.pow(10, d);
        if (Math.round(x * f) / f === v) { if (x !== v) aplicadas.push({ linha: String(row[0]).trim(), key, publicado: v, integral: x, casas: d }); v = x; }
      }
      m.set(key, v);
    });
    return m;
  }
  const idx = r => linhas.indexOf(r);
  const porRotulo = rot => valores(findRow(linhas, rot));
  function aposTitulo(titulo, rotulo, dist = 14) {
    const t = norm(titulo), alvo = norm(rotulo);
    const i = linhas.findIndex(r => norm(r?.[0]).includes(t));
    if (i < 0) return new Map();
    for (let j = i; j < Math.min(linhas.length, i + dist); j++) if (norm(linhas[j]?.[0]).includes(alvo)) return valores(linhas[j]);
    return new Map();
  }
  function metricaAposTitulo(titulo, metrica) {      // lógica de execSerieAposTituloMap (oficial)
    const t = norm(titulo), mt = norm(metrica);
    for (let i = 0; i < linhas.length; i++) {
      if (norm(linhas[i]?.[0]).includes(t)) {
        for (let j = i + 1; j < Math.min(linhas.length, i + 10); j++) {
          if (!norm(linhas[j]?.[0]).includes(mt)) continue;
          let row = linhas[j];
          const ini = firstNonEmptyIdx(row), cells = row.slice(ini + 1, ini + 1 + colunas.length);
          if (cells.filter(isDateCell).length >= Math.min(3, Math.max(1, Math.floor(colunas.length / 3))) && linhas[j + 1]) row = linhas[j + 1];
          return valores(row);
        }
      }
    }
    return new Map();
  }
  const sec = parseSecoes(linhas);
  function naSecao(tituloSec, rotulo) { const s = sec.find(s => norm(s.titulo).includes(norm(tituloSec))); if (!s) return new Map(); return valores(s.rows.find(r => norm(r?.[0]).includes(norm(rotulo)))); }
  return {
    meses: colunas.map(c => c.key), aplicadas,
    etr: { Bangu: porRotulo("ETR Bangu"), Caju: porRotulo("ETR Caju"), "Jacarepaguá": porRotulo("ETR Jacarepagua"), "Marechal Hermes": porRotulo("ETR Mal Hermes"), "Santa Cruz": porRotulo("ETR Santa Cruz"), Total: porRotulo("ETR Total") },
    tipo: { "Coleta domiciliar": porRotulo("Coleta Domiciliar - t"), "Coleta em comunidades": porRotulo("Coleta em Comunidades"), "Lixo público": porRotulo("Lixo Público - t"), "Grandes geradores": porRotulo("Grande Geradores") },
    rcc: { Total: naSecao("III - Aterro de RCC", "Recebimento"), COMLURB: naSecao("III - Aterro de RCC", "Comlurb"), Terceiros: naSecao("III - Aterro de RCC", "Terceiros") },
    biogas: { "CTR Seropédica": naSecao("V - Geração Biogás", "CTR"), "Aterro de Gramacho": naSecao("V - Geração Biogás", "Gramacho"), "Para purificação": naSecao("VI - Biogás", "CTR") },
    chorume: { "Gerado no CTR": naSecao("VII - Geração Chorume", "CTR"), "Acumulado no CTR": naSecao("VII - Geração Chorume", "Chorume Acumulado") },
    frotaContr: {
      "Coleta domiciliar e comunidades": metricaAposTitulo("Coleta Domiciliar e Comunidade", "Peso Coletado"),
      "Remoção manual P8": metricaAposTitulo("Remoção Manual - P8", "Peso Coletado"),
      "Remoção mecanizada P8": metricaAposTitulo("Remoção Mecanizada - P8", "Peso Coletado"),
      "Remoção mecanizada P9": metricaAposTitulo("Remoção Mecanizada - P9", "Peso Coletado"),
      "Caixa estacionária P10": metricaAposTitulo("Remoção Caixa Estacionária - P10", "Peso Coletado"),
      "Caixa estacionária P10A": metricaAposTitulo("Remoção Caixa Estacionária - P10A", "Peso Coletado"),
      "Tratores de comunidade": aposTitulo("Utilização de Tratores de Comunidade", "P15A"),
      "Tratores de praia · AP 1 e 2": aposTitulo("Tratores Limp. Praia - AP1", "P16A"),
      "Tratores de praia · AP 3, 4 e 5": aposTitulo("Tratores Limp. Praia - AP3", "P16A")
    },
    sobrecarga: aposTitulo("Sobrecarga >10%", "/ Qtde Pesagens Total"),
    corte: { Total: aposTitulo("Utilização Tratores de Corte", "Total P21"), "P21 · Roçadeira mecânica": aposTitulo("Utilização Tratores de Corte", "P21 - "), "P22 · Trator com roçadeira articulada": aposTitulo("Utilização Tratores de Corte", "P22 - "), "P22A · Trator com roçadeira deslocável": aposTitulo("Utilização Tratores de Corte", "P22A - Trator") },
    pas123: { Total: aposTitulo("Pás Carregadeiras AP 1/2/3", "Total P20"), "P20 · Pá compacta": aposTitulo("Pás Carregadeiras AP 1/2/3", "P20 - "), "P23 · Pá articulada": aposTitulo("Pás Carregadeiras AP 1/2/3", "P23 - "), "P23A · Pá articulada": aposTitulo("Pás Carregadeiras AP 1/2/3", "P23A - P") },
    pas45: { Total: aposTitulo("Pás Carregadeiras AP 4/5", "Total P20"), "P20 · Pá compacta": aposTitulo("Pás Carregadeiras AP 4/5", "P20 - "), "P23 · Pá articulada": aposTitulo("Pás Carregadeiras AP 4/5", "P23 - "), "P23A · Pá articulada": aposTitulo("Pás Carregadeiras AP 4/5", "P23A - P") },
    propria: { "Frota total": naSecao("C - MANUTENÇÃO FROTA PRÓPRIA", "Frota Total"), "Caminhões": naSecao("C - MANUTENÇÃO FROTA PRÓPRIA", "Caminhões"), "Triciclos": naSecao("C - MANUTENÇÃO FROTA PRÓPRIA", "Triciclos"), "Pás carregadeiras internas": naSecao("C - MANUTENÇÃO FROTA PRÓPRIA", "Pás Carregadeiras Interna"), "Em operação": naSecao("C - MANUTENÇÃO FROTA PRÓPRIA", "Total em Operação") },
    predial: { "Intervenções hidráulicas, elétricas e outras": naSecao("D - MANUTENÇÃO PREDIAL", "Intervenções"), "Limpeza de telhados, calhas e ralos": naSecao("D - MANUTENÇÃO PREDIAL", "Limpeza de telhados"), "Refrigeração": naSecao("D - MANUTENÇÃO PREDIAL", "Refrigeração") },
    selUtil: metricaAposTitulo("Coleta Seletiva", "Peso Coletado")
  };
}

/* ---------- Tabela 1493 ---------- */
const engPrec1493 = [];
const ENG_1493 = { Total: "Coleta Seletiva", "Frota COMLURB": "Coleta Seletiva - Frota Comlurb", "UDS-S": "UDS-S", "UDS-N": "UDS-N", "UDS-O · AP 4": "UDS-O (AP-4)", "UDS-O · AP 5": "UDS-O (AP-5)", "UCS · Bem Verde": "UCS (Bem Verde)", "Cooperativas · frota alternativa": "Cooperativas - Frota Alternativa", "Cooperativas · não cadastradas": "Cooperativas - Não Cadastrados" };
function engAno1493(linhas) {
  for (const r of linhas.slice(0, 15)) for (const c of r) { const m = String(c ?? "").match(/^\s*Total\s+(\d{4})\s*$/i); if (m) return +m[1]; }
  return null;
}
function engLer1493(linhas, ano) {
  const out = { meses: [], series: {}, captura: new Map(), etr: new Map() };
  if (!linhas.length) return out;
  const prec = (window.ENG_PRECISAO_1493 || {}).valores || {};
  const val = row => Array.from({ length: 12 }, (_, i) => {
    const bruto = row?.[i + 3]; let v = parseNumBRNullable(bruto); if (v === null || !row) return v;
    const pk = Object.keys(prec).find(k => norm(row[1]) === norm(k) || norm(row[1]).startsWith(norm(k) + " ("));
    const x = pk && prec[pk][`${ano}-${String(i + 1).padStart(2, "0")}`];
    if (x !== undefined && x !== null) { const f = Math.pow(10, engCasas(bruto)); if (Math.round(x * f) / f === v) { if (x !== v) engPrec1493.push({ linha: String(row[1]).trim(), key: `${ano}-${String(i + 1).padStart(2, "0")}`, publicado: v, integral: x }); v = x; } }
    return v;
  });
  const tot = val(findTabela1493Row(linhas, "Coleta Seletiva"));
  // mês publicado: total da coleta seletiva preenchido e maior que zero (a fonte grava 0 nos meses futuros)
  const pub = tot.map(v => v !== null && v > 0);
  const mk = i => `${ano}-${String(i + 1).padStart(2, "0")}`;
  out.meses = pub.flatMap((p, i) => p ? [mk(i)] : []);
  const mapa = arr => new Map(arr.map((v, i) => [mk(i), pub[i] ? v : null]));
  Object.entries(ENG_1493).forEach(([k, rot]) => { out.series[k] = mapa(val(findTabela1493Row(linhas, rot))); });
  out.captura = mapa(val(findTabela1493Row(linhas, "Índice do Coletado em Relação ao Potencial Reciclável")));
  const etrRow = linhas.find(r => norm(r?.[1]).includes(norm("Destinado nas Estações de Transferência")));
  out.etr = mapa(val(etrRow));
  return out;
}

/* ---------- Utilização da Frota (bases por unidade) ---------- */
function engRegistrosFrota(linhas, tipo) {
  return linhas.map(r => {
    const p = fleetDateKey(HUB.pick(r, ["Período", "Periodo"]));
    const sup = String(HUB.pick(r, ["Superintendencia", "Superintendência"]) || "").trim();
    const ger = String(HUB.pick(r, ["Gerência", "Gerencia"]) || "").trim();
    const vei = String(HUB.pick(r, ["Tipo de Veiculo", "Tipo de Veículo"]) || "").trim();
    const peso = HUB.format.toNumber(HUB.pick(r, ["Peso Total (ton)"])) || 0;
    const cap = HUB.format.toNumber(HUB.pick(r, ["Capacidade Total (ton)"])) || 0;
    const fam = fleetFamily(vei);
    // mesmas exclusões de fleetRowsForType (oficial): sem capacidade; lixo público sem P13 e P26 a partir de 2023
    const fora = !cap || (tipo === "lixo" && p >= "2023-01" && (fam === "P13" || fam === "P26"));
    return [p, sup, ger, vei, Math.round(peso * 100) / 100, Math.round(cap * 100) / 100, fora ? 1 : 0];
  }).filter(r => r[0] && r[2]);
}
function engCobertura(recs, p) {
  const ger = q => new Set(recs.filter(r => r[0] === q).map(r => r[2]));
  const prev = [1, 2, 3].map(k => engAddMes(p, -k)).filter(q => recs.some(r => r[0] === q));
  if (!prev.length) return null;
  const sets = prev.map(ger), cur = ger(p);
  const falta = [...sets[0]].filter(g => sets.every(s => s.has(g)) && !cur.has(g)).sort();
  return falta.length ? { lancadas: cur.size, antes: sets[0].size, falta } : null;
}

/* ---------- Frota: mesma sequência de loadFleetSource (oficial), com números normalizados ----------
   A planilha publica parte dos pesos e capacidades com separador de milhar ("2.106,00").
   HUB.format.toNumber lê esse formato como 0, e mergeFleetMonths descarta a linha como "sem capacidade".
   Aqui os dois campos são reescritos sem o separador antes da mescla oficial. */
const ENG_NUM_CAMPOS = ["Peso Total (ton)", "Capacidade Total (ton)"];
const engSemMilhar = v => { const s = String(v ?? "").trim(); return /^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, "") : v; };
const engNormalizaFrota = rows => (rows || []).map(r => { const o = { ...r }; ENG_NUM_CAMPOS.forEach(k => { if (k in o) o[k] = engSemMilhar(o[k]); }); return o; });
const ENG_FROTA_MILHAR = { domiciliar: 0, seletiva: 0, lixo: 0 };
async function engLoadFleetSource(url, tipo, label) {
  const conta = rows => { ENG_FROTA_MILHAR[tipo] = (rows || []).filter(r => ENG_NUM_CAMPOS.some(k => engSemMilhar(r[k]) !== r[k])).length; return rows; };
  try { const rows = conta(await HUB.data.loadCSV(url, { name: label, cache: false })); const merged = mergeFleetMonths(engNormalizaFrota(rows), tipo); if (merged.length) return merged; } catch (e) { console.warn(label + " CSV:", e); }
  try { const rows = conta(await loadFleetJsonp(url, tipo)); const merged = mergeFleetMonths(engNormalizaFrota(rows), tipo); if (merged.length) return merged; } catch (e) { console.warn(label + " GViz:", e); }
  const snap = fleetSnapshot(tipo);
  if (snap.length) { FLEET_SOURCE_MODE[tipo] = "snapshot"; return snap; }
  FLEET_SOURCE_MODE[tipo] = "error"; return [];
}

/* ---------- Modelo ---------- */
async function engCarregar() {
  const C = window.ENG_CONTINGENCIA || {};
  const tabs = ENG_CONFIG.tabelas1493;
  const [dteF, dom, sel, lixo, ...tabF] = await Promise.all([
    engFonteLarga(ENG_CONFIG.urls.relatorio, "relatorio", C.dte),
    engLoadFleetSource(ENG_CONFIG.urls.coletaDomiciliar, "domiciliar", "Coleta Domiciliar"),
    engLoadFleetSource(ENG_CONFIG.urls.coletaSeletiva, "seletiva", "Coleta Seletiva"),
    engLoadFleetSource(ENG_CONFIG.urls.lixoPublico, "lixo", "Lixo Público"),
    ...tabs.map(t => t.gid ? engFonteLarga(ENG_CONFIG.urls.tabela1493.replace("{gid}", t.gid), "ind" + t.ano, C["ind" + t.ano]) : Promise.resolve({ linhas: [], modo: "nao_configurada" }))
  ]);
  const dte = engLerDTE(dteF.linhas);
  const fontes1493 = tabs.map((t, i) => { const det = engAno1493(tabF[i].linhas); return { ano: t.ano, gid: t.gid, modo: tabF[i].modo, anoDetectado: det, linhas: tabF[i].linhas }; });
  const anos = fontes1493.filter(f => f.linhas.length).map(f => engLer1493(f.linhas, f.anoDetectado || f.ano));
  const fleet = { domiciliar: engRegistrosFrota(dom, "domiciliar"), seletiva: engRegistrosFrota(sel, "seletiva"), lixo: engRegistrosFrota(lixo, "lixo") };
  const fleetModo = { ...FLEET_SOURCE_MODE };

  // janela: do primeiro mês do DTE (ou 17 meses antes do último) ao último mês com dado em qualquer fonte
  const ult = [dte.meses.slice(-1)[0], ...anos.map(a => a.meses.slice(-1)[0]), ...Object.values(fleet).map(rs => rs.reduce((m, r) => r[0] > m ? r[0] : m, ""))].filter(Boolean).sort();
  const fim = ult.slice(-1)[0];
  if (!fim) return { vazio: true, fontes: { dte: dteF.modo, i1493: fontes1493.map(f => f.modo), frota: fleetModo } };
  let ini = dte.meses[0] || engAddMes(fim, -17);
  if (ini < engAddMes(fim, -23)) ini = engAddMes(fim, -23);
  const months = []; for (let k = ini; k <= fim; k = engAddMes(k, 1)) months.push(k);
  const arr = m => months.map(k => (m && m.has(k)) ? m.get(k) : null);
  const obj = o => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, arr(m)]));
  const M = { months, fleet, fontes: { dte: dteF.modo, tabelas1493: fontes1493.map(({ linhas, ...f }) => f), frota: fleetModo, contingenciaLidaEm: C.lidoEm || null }, precisao: dte.aplicadas };
  ["etr", "tipo", "rcc", "biogas", "chorume", "frotaContr", "corte", "pas123", "pas45", "propria", "predial"].forEach(k => M[k] = obj(dte[k]));
  M.sobrecarga = arr(dte.sobrecarga);
  // frota própria: a fonte grava zero veículos em operação em meses sem levantamento; vira "sem dado"
  M.propriaSemDado = months.filter((k, i) => M.propria["Em operação"][i] === 0);
  Object.keys(M.propria).forEach(k => M.propria[k] = M.propria[k].map((v, i) => M.propria["Em operação"][i] === 0 ? null : v));
  // 1493 (2025 + 2026)
  const s1493 = k => { const m = new Map(); anos.forEach(a => a.series[k] && a.series[k].forEach((v, mk) => m.set(mk, v))); return m; };
  M.sel = Object.fromEntries(Object.keys(ENG_1493).map(k => [k, arr(s1493(k))]));
  const cap = new Map(), e1493 = new Map(); anos.forEach(a => { a.captura.forEach((v, k) => cap.set(k, v)); a.etr.forEach((v, k) => e1493.set(k, v)); });
  M.captura = arr(cap); M.etr1493 = arr(e1493);
  // frota COMLURB da seletiva pela base operacional
  const ag = new Map();
  fleet.seletiva.forEach(([p, , g, , pe, ca, fora]) => { if (fora) return; [g, "T"].forEach(x => { const k = p + "|" + x; const a = ag.get(k) || [0, 0]; a[0] += pe; a[1] += ca; ag.set(k, a); }); });
  const regs = [...new Set(fleet.seletiva.map(r => r[2]))].sort();
  M.selBase = { regionais: regs, peso: {}, util: {}, cap: {} };
  ["T", ...regs].forEach(g => {
    M.selBase.peso[g] = months.map(k => ag.has(k + "|" + g) ? Math.round(ag.get(k + "|" + g)[0] * 100) / 100 : null);
    M.selBase.util[g] = months.map(k => { const a = ag.get(k + "|" + g); return a && a[1] ? a[0] / a[1] * 100 : null; });
    M.selBase.cap[g] = months.map(k => ag.has(k + "|" + g) ? Math.round(ag.get(k + "|" + g)[1] * 100) / 100 : null);
  });
  // cobertura por serviço e mês (base parcial não entra em comparação)
  M.cobertura = {};
  Object.entries(fleet).forEach(([s, rs]) => { M.cobertura[s] = {}; months.forEach(k => { if (rs.some(r => r[0] === k)) M.cobertura[s][k] = engCobertura(rs, k); }); });
  // utilização da seletiva: DTE quando publicado; base operacional quando o DTE ainda não tem o mês e a base está completa
  const dteSel = arr(dte.selUtil);
  M.selUtilOrigem = months.map((k, i) => dteSel[i] !== null ? "dte" : (M.selBase.util.T[i] !== null && !M.cobertura.seletiva[k] ? "base" : null));
  M.selUtil = months.map((k, i) => M.selUtilOrigem[i] === "dte" ? dteSel[i] : M.selUtilOrigem[i] === "base" ? M.selBase.util.T[i] : null);
  M.selUtilReg = Object.fromEntries(regs.map(g => [g, M.selBase.util[g].map((v, i) => M.cobertura.seletiva[months[i]] ? null : v)]));
  M.precisao1493 = engPrec1493; M.frotaMilhar = { ...ENG_FROTA_MILHAR };
  const sup = window.DTE_FLEET_SUPPLEMENT || {};
  M.fleetComplemento = Object.fromEntries(["domiciliar", "seletiva", "lixo"].map(t => [t, [...new Set((sup[t] || []).map(r => fleetDateKey(HUB.pick(r, ["Período", "Periodo"]))))].filter(Boolean)]));
  M.dteMeses = dte.meses;
  // aba anual da 1493 ausente para um ano coberto pela janela
  const anosJanela = [...new Set(months.map(k => +k.slice(0, 4)))];
  M.abas1493Faltando = anosJanela.filter(a => !fontes1493.some(f => (f.anoDetectado || f.ano) === a && f.linhas.length) && months.some(k => k.startsWith(a + "-") && (dte.meses.includes(k) || Object.values(fleet).some(rs => rs.some(r => r[0] === k)))));
  M.abas1493Divergentes = fontes1493.filter(f => f.anoDetectado && f.anoDetectado !== f.ano).map(f => ({ configurado: f.ano, detectado: f.anoDetectado })); M.meses1493 = anos.flatMap(a => a.meses);
  return M;
}
window.ENG = { carregar: engCarregar, config: ENG_CONFIG,
  _testes: { semMilhar: engSemMilhar, normalizaFrota: engNormalizaFrota, casas: engCasas, fleetDateKey, parseDateLabel, execLabelToKey, parseNumBRNullable, ano1493: engAno1493 } };
})();
