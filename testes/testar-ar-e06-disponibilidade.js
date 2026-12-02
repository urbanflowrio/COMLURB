// Teste isolado das funções reais de ar/index.html; executar com node.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../ar/index.html'),'utf8');
const cut=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const ctx=vm.createContext({});
vm.runInContext('const MESES=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"]; let RAW={geral:[]};'+cut('function norm(v)','function csv(url)')+cut('function num(v)','function grupoOrdem(')+cut('function tendenciaClass(t)','/* ═══════════════════════════════════════════════════════════\n   E06')+cut('const E06_SUBPREF_FALLBACK_2026','function renderARDialog('),ctx);
function run(kind){
 return vm.runInContext(`(()=>{RAW.geral=E06_SUBPREF_FALLBACK_2026.map((s,i)=>({Ano:2026,Indicador:"Performance de Atendimento de Remoção de Resíduos - "+s.nome,Diretoria:"COMLURB","Superint.":"-","Gerência":"-",Out:95,Acumulado:90,Meta:85}));
 const kind=${JSON.stringify(kind)};
 if(kind==="missing")RAW.geral.pop();
 if(kind==="stale"){RAW.geral[0].Set=95;delete RAW.geral[0].Out;}
 if(kind==="below")RAW.geral[0].Acumulado=82.35;
 if(kind==="zero")RAW.geral[0].Acumulado=0;
 if(kind==="duplicate")RAW.geral.push({...RAW.geral[0]});
 if(kind==="dlu")RAW.geral.push({...RAW.geral[0],Diretoria:"DLU",Nov:95});
 if(kind==="aggregate")RAW.geral.push({...RAW.geral[0],Indicador:"Performance de Atendimento de Remoção de Resíduos - Subprefeituras"});
 if(kind==="badmeta")RAW.geral[0].Meta=0;
 if(kind==="empty")RAW.geral=[];
 const d={pendencia:""};aplicarRegraE06(d);return JSON.stringify(d);})()`,ctx);
}
 // Each run uses a fresh lexical scope via an IIFE (avoid const redeclaration).

for(const kind of ["missing","stale","duplicate","dlu","badmeta","empty"]){
 const d=JSON.parse(run(kind));assert.equal(d.atual,null,kind);assert.equal(d.statusCenario,"Sem dado",kind);assert.equal(d.e06Total,12,kind);
}
for(const kind of ["all","aggregate"]){const d=JSON.parse(run(kind));assert.equal(d.atual,100,kind);assert.equal(d.statusCenario,"Dentro da Meta",kind);}
for(const kind of ["below","zero"]){const d=JSON.parse(run(kind));assert.equal(d.e06Conformes,11,kind);assert.equal(d.statusCenario,"Crítico",kind);assert.equal(d.e06Completa,true,kind);}
console.log("E06: 10 cenários aprovados");
