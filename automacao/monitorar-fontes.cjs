'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {avaliarDefasagem,calcularHash}=require('../snapshot/lib/snapshot-core.js');
const ROOT=path.resolve(__dirname,'..');
function inspect(root=ROOT,now=new Date().toISOString()){
 const errors=[],warnings=[],modules=[];
 for(const id of ['ar','engenharia-dte']){
  try{
   const p=JSON.parse(fs.readFileSync(path.join(root,'data/snapshots',id,'latest.json'),'utf8'));
   assert(p.path.startsWith('snapshots/'+id+'/periodos/')&&!p.path.split('/').includes('..'),'ponteiro inválido');
   const s=JSON.parse(fs.readFileSync(path.join(root,'data',p.path),'utf8'));
   assert.equal(s.hash,p.hash);assert.equal(calcularHash(s.envelope),p.hash);assert.equal(s.envelope.referencePeriod,p.referencePeriod);
   const dir=path.join(root,'data/reports',id);
   const files=fs.readdirSync(dir).filter(n=>/^\d{4}-\d{2}-\d{2}T.*\.md$/.test(n)).sort();
   const latest=files.at(-1);assert(latest,'relatório ausente');
   const report=fs.readFileSync(path.join(dir,latest),'utf8');
   const field=k=>report.split('\n').find(l=>l.startsWith('- **'+k+':** '))?.split(':** ')[1];
   const executed=field('Horário da execução'),status=field('Status'),failure=field('Erros');
   assert(Number.isFinite(Date.parse(executed))&&status&&failure,'relatório inválido');
   const age=(Date.parse(now)-Date.parse(executed))/86400000;
   const lag=avaliarDefasagem(p.referencePeriod,now);
   if(age>10)warnings.push(id+': última evidência persistida há mais de 10 dias; consultar Actions, ciclos sem mudança podem não persistir relatório');
   if(lag.defasada)warnings.push(id+': snapshot auxiliar defasado; não inferir competência do painel ao vivo');
   if(failure!=='nenhum')warnings.push(id+': último relatório persistido registra erro; conferir execução');
   modules.push({id,referencia:p.referencePeriod,captura:p.capturedAt,ultimoRelatorio:executed,status,avisos:field('Avisos'),erros:failure,defasagem:lag,hashValidado:true});
  }catch(e){errors.push(id+': '+e.message);}
 }
 return {modules,errors,warnings,escopo:'Evidências persistidas da rotina semanal existente; não consulta fontes ao vivo.'};
}
if(require.main===module){const r=inspect();console.log(JSON.stringify(r,null,2));if(r.errors.length)process.exitCode=1;}
module.exports={inspect};
