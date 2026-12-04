'use strict';
// Validação de cubos candidatos; não importa fontes nem publica.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const months=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function load(root,file,global){const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{timeout:5000});return ctx.window[global];}
function comparisonYears(competence){
 assert(/^20\d{2}-(0[1-9]|1[0-2])$/.test(competence),'Competência inválida');
 const year=Number(competence.slice(0,4));
 return [year-1,year];
}
function validate(cube,competence,operational){
 const years=comparisonYears(competence);
 const counts=x=>years.map(year=>x['total'+year]);
 const month=Number(competence.slice(-2)),period=cube.periods[months[month-1]],acc=cube.periods.acumulado;
 assert(period&&acc,'Recortes obrigatórios ausentes');
 const errors=[];let checks=0;
 function check(cond,msg){checks++;if(!cond)errors.push(msg);}
 function sum(rows,field){return rows.reduce((s,r)=>s+r[field],0);}
 for(const [label,p] of [['mensal',period],['acumulado',acc]]){
  const a=p.all;
  for(const y of years){
   const t=a['total'+y];
   check(Number.isSafeInteger(t)&&t>=0,label+' total '+y);
   for(const dim of ['ap','gerencias','bairros','children','mensal']){
    const rows=a[dim];check(Array.isArray(rows)&&rows.every(r=>Number.isSafeInteger(r['v'+y])&&r['v'+y]>=0)&&sum(rows,'v'+y)===t,label+' '+dim+' '+y);
   }
   const types=Object.values(p.byTipo||{});
   check(types.length>0&&types.reduce((s,r)=>s+r['total'+y],0)===t,label+' serviços '+y);
  }
  const [previous,current]=counts(a);
  check(current-previous===a.dif,label+' diferença');
  if(operational){
   const names=[...Object.keys(p.byTipo||{}),...a.children.map(r=>r.nome),...a.gerencias.map(r=>r.nome)];
   check(!names.some(n=>/(^|[^A-Z0-9])PCO([^A-Z0-9]|$)/i.test(n)),label+' PCO encontrada nas dimensões');
  }
 }
 // Toda dimensão territorial operacional deve usar exclusivamente AP1 a AP5.
 for(const [name,p] of Object.entries(cube.periods)){
  const slices=[['all',p.all],...Object.entries(p.byTipo||{}),...Object.entries(p.byTipoSubtipo||{}).flatMap(([s,subs])=>Object.entries(subs).map(([t,v])=>[s+'/'+t,v]))];
  for(const [key,s] of slices){
   const rows=s.ap;
   check(Array.isArray(rows)&&rows.every(r=>/^AP[1-5]$/.test(r.nome))&&new Set(rows.map(r=>r.nome)).size===rows.length,name+' '+key+' AP inválida ou duplicada');
   for(const y of years)check(Array.isArray(rows)&&sum(rows,'v'+y)===s['total'+y],name+' '+key+' soma AP '+y);
  }
 }
 check(acc.all.mensal.length===month,'Acumulado não cobre meses fechados');
 check(acc.all.mensal.every((r,i)=>String(r.mes).toLowerCase()===months[i]),'Ordem de meses incorreta');
 check(period.all.mensal.length===1&&String(period.all.mensal[0].mes).toLowerCase()===months[month-1],'Recorte mensal incorreto');
 check(JSON.stringify(counts(period.all))===JSON.stringify(years.map(year=>acc.all.mensal[month-1]['v'+year])),'Mês não coincide com acumulado');
 return {competencia:competence,checks,errors,mensal:counts(period.all),acumulado:counts(acc.all)};
}
function inspect(root, annualPreview=false){
 const cut=p=>JSON.parse(fs.readFileSync(path.join(root,p,'data-cutoff.json'),'utf8'));
 const c=cut('chamados-1746'),o=cut('ouvidoria');assert.equal(c.competencia_mais_recente,o.competencia_mais_recente);
 const competence=c.competencia_mais_recente;
 const years=comparisonYears(competence);
 if(years[1]!==2026){
  assert(annualPreview,'Virada anual requer migração; use --previa-anual para testar uma cópia');
  assert(c.situacao_tecnica==='candidato'&&o.situacao_tecnica==='candidato','Prévia anual exige cubos candidatos');
 }
 const chamados=validate(load(root,'chamados-1746/chamados_cube.js','CHAMADOS_CUBE'),competence,false);
 const ouvidorias=validate(load(root,'ouvidoria/ouvidoria_cube.js','OUVIDORIA_CUBE'),competence,true);
 return {chamados,ouvidorias,publicacao_autorizada:false,limite:'Controle de cubos; não comprova exclusão de PCO na origem nem congelamento granular histórico.'};
}
if(require.main===module){
 const args=process.argv.slice(2);
 const annualPreview=args[0]==='--previa-anual';
 if(annualPreview)args.shift();
 const r=inspect(path.resolve(args[0]||path.join(__dirname,'..')),annualPreview);
 console.log(JSON.stringify(r,null,2));
 if(r.chamados.errors.length||r.ouvidorias.errors.length)process.exitCode=1;
}
module.exports={validate,inspect};
