'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const months=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const monthOK=v=>typeof v==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v);
function normalize(v,kind){
 if(kind==='mes_pt'){const [m,y]=String(v).toLowerCase().split('/');const i=months.indexOf(m);if(i<0||!/^\d{4}$/.test(y))throw Error('corte mensal inválido');return y+'-'+String(i+1).padStart(2,'0');}
 if(kind==='mes'&&!monthOK(v))throw Error('competência inválida');
 if(kind==='data'&&(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v))throw Error('data inválida');
 if(kind==='periodo_snapshot'&&!/^\d{4}$/.test(v))throw Error('exercício inválido');
 if(kind==='intervalo_snapshot'){const [a,b,...rest]=String(v).split('..');if(!monthOK(a)||!monthOK(b)||a>b||rest.length)throw Error('intervalo inválido');}
 return v;
}
function inspect(registry,read,exists){
 const rows=[],errors=[],warnings=[];const byId=new Map();
 for(const m of registry.modules){
  if(byId.has(m.id))throw Error('ID duplicado');
  const row={id:m.id,modulo:m.name,modo:m.mode,referencia:null,estado:'nao_verificado',nota:m.note||''};
  try{
   if(m.depends){const dep=byId.get(m.depends);if(!dep||!dep.referencia)throw Error('dependência indisponível');row.referencia=dep.referencia;row.estado='derivado';}
   else if(m.file&&!exists(m.file))throw Error('arquivo ausente');
   else if(m.field){
    const raw=read(m.file);let obj;
    if(m.global){const ctx={window:{}};vm.runInNewContext(raw,ctx,{timeout:1500});obj=ctx.window[m.global];}else obj=JSON.parse(raw);
    const val=m.field.split('.').reduce((a,k)=>a?.[k],obj);
    row.referencia=normalize(val,m.kind);
    if(m.kind.endsWith('snapshot')){
     if(typeof obj.path!=='string'||!obj.path.startsWith('snapshots/'+(m.id==='dte'?'engenharia-dte':m.id)+'/')||obj.path.includes('..'+'/')||!exists('data/'+obj.path))throw Error('snapshot apontado ausente ou inválido');
     row.capturado_em=obj.capturedAt;row.estado='snapshot_auxiliar';
    }else row.estado='referencia_lida';
   }
  }catch(e){row.estado='erro';errors.push(m.id+': '+e.message);}
  rows.push(row);byId.set(m.id,row);
 }
 const ref=id=>byId.get(id)?.referencia;
 if(ref('pessoas')&&ref('movimentacao')&&ref('pessoas')!==ref('movimentacao'))errors.push('Pessoas: referências dos agregados não coincidem');
 if(ref('chamados')&&ref('ouvidorias')&&ref('chamados')!==ref('ouvidorias'))errors.push('1746: competências de Chamados e Ouvidorias não coincidem');
 for(const id of ['receita','chamados','ouvidorias'])if(ref(id)&&ref('boletim')&&ref(id)!==ref('boletim'))warnings.push(id+': competência distinta do Boletim; preservar o fechamento histórico');
 if(ref('dte')&&ref('boletim')&&ref('dte').split('..')[1]<ref('boletim'))warnings.push('DTE: snapshot auxiliar termina antes do Boletim; não inferir defasagem do painel ao vivo');
 return {schema:1,escopo:'arquivos versionados; não consulta fontes externas nem autoriza publicação',modulos:rows,alertas:warnings,erros:errors};
}
if(require.main===module){const registry=JSON.parse(fs.readFileSync(path.join(__dirname,'modulos.json'),'utf8'));const report=inspect(registry,p=>fs.readFileSync(path.join(root,p),'utf8'),p=>fs.existsSync(path.join(root,p)));console.log(JSON.stringify(report,null,2));if(report.erros.length)process.exitCode=1;}
module.exports={inspect,normalize};
