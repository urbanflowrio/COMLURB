'use strict';
// Reconcilia componentes versionados do Boletim, sem alterar o snapshot oficial.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {parseArgs}=require('node:util');
const {normalize}=require('./competencias.cjs');
const {inspect:inspect1746}=require('./validar-1746.cjs');
const root=path.resolve(__dirname,'..');
const months=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const short=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function load(root,file,key){const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{timeout:5000});return ctx.window[key];}
function cents(n){assert(typeof n==='number'&&Number.isFinite(n),'Valor monetário inválido');return Math.round(n*100);}
function finance(d,competence){
 assert.equal(normalize(d.corte,'mes_pt'),competence,'DAF: competência incompatível');
 const m=Number(competence.slice(-2));
 assert.equal(d.faturamentoMensal.length,m,'DAF: série incompleta');
 assert(d.faturamentoMensal.every((r,i)=>r.mes===short[i]),'DAF: ordem mensal inválida');
 const sum=(r,k)=>r.reduce((s,x)=>s+cents(x[k]),0);
 assert.equal(sum(d.faturamentoMensal,'valor'),cents(d.resumo.faturamento),'DAF: faturamento divergente');
 assert.equal(sum(d.registros.filter(r=>r.ano===Number(competence.slice(0,4))),'debito'),cents(d.resumo.aPagar),'DAF: saldo do exercício divergente');
 assert.equal(sum(d.pagamentosAcumulados,'pago'),cents(d.resumo.pagos),'DAF: pagamento divergente');
 for(const k of ['faturamento','retencoes','pagos','aPagar'])cents(d.resumo[k]);
 return {...d.resumo,stock:sum(d.registros,'debito')/100,stockGross:sum(d.registros,'debitoBruto')/100,months:d.faturamentoMensal,count:d.registros.length};
}
function citizen(c,o,competence,validated){
 assert(!validated.chamados.errors.length&&!validated.ouvidorias.errors.length,'Cubos não conciliados');
 const month=Number(competence.slice(-2));
 const name=months[month-1];
 assert(name&&/^\d{4}-(0[1-9]|1[0-2])$/.test(competence),'Competência do Boletim inválida');
 function closedMonth(cube,latest,label){
  assert(latest.slice(0,4)===competence.slice(0,4)&&latest>=competence,label+': competência incompatível');
  const period=cube.periods[name]?.all;
  const entry=cube.periods.acumulado.all.mensal[month-1];
  assert(period&&entry,label+': mês fechado indisponível');
  assert.deepEqual([period.total2025,period.total2026],[entry.v2025,entry.v2026],label+': mês diverge do acumulado');
  return period;
 }
 const a=closedMonth(c,validated.chamados.competencia,'Chamados');
 const b=closedMonth(o,validated.ouvidorias.competencia,'Ouvidorias');
 return {calls:a.total2026,priorCalls:a.total2025,omb:b.total2026,priorOmb:b.total2025};
}
function reconcile(snapshot,f,c){
 const errors=[];
 for(const k of ['faturamento','retencoes','pagos','aPagar','stock','stockGross'])if(cents(snapshot.finance[k])!==cents(f[k]))errors.push('finance.'+k);
 if(snapshot.finance.count!==f.count)errors.push('finance.count');
 if(snapshot.finance.months.length!==f.months.length||f.months.some((r,i)=>r.mes!==snapshot.finance.months[i]?.mes||cents(r.valor)!==cents(snapshot.finance.months[i].valor)))errors.push('finance.months');
 for(const k of Object.keys(c))if(snapshot.citizen[k]!==c[k])errors.push('citizen.'+k);
 return errors;
}
function peopleReference(dir,snap){
 const date=snap.people.date;
 assert(/^\d{4}-\d{2}-\d{2}$/.test(date)&&date.startsWith(snap.competencia),'Pessoas: data incompatível');
 const r=JSON.parse(fs.readFileSync(path.join(dir,'pessoas','totais-'+date+'.json'),'utf8'));
 assert.equal(r.data_referencia,date);
 const fields={quadro:snap.people.n,afastados:snap.people.sit[3],restricao:snap.people.sit[2],garis_efetivos_com_restricao:snap.people.restr};
 const errors=Object.keys(fields).filter(k=>fields[k]!==r.totais[k]).map(k=>'people.'+k);
 return {estado:'conferencia_historica_parcial',data:date,campos:Object.keys(fields),erros:errors,limite:'Não comprova férias, ativos ou quantidade de garis efetivos/temporários.'};
}
function historicalPeople(snapshot, file){
 const published=load(path.dirname(file),path.basename(file),'PESSOAS_DADOS');
 assert.equal(published.meta.referencia,snapshot.people.date,'Pessoas: referência histórica incompatível');
 assert.equal(published.meta.status,'conferido','Pessoas: agregado sem conferência');
 const company=published.arvore.COMLURB;
 const {sit,fam}=published.meta.rotulos;
 const fields={
  quadro:[snapshot.people.n,company.n],
  ativos:[snapshot.people.sit[0],company.sit[sit.indexOf('Ativo')]],
  ferias:[snapshot.people.sit[1],company.sit[sit.indexOf('Férias')]],
  restricao:[snapshot.people.sit[2],company.sit[sit.indexOf('Restrição')]],
  afastados:[snapshot.people.sit[3],company.sit[sit.indexOf('Afastado')]],
  garisEfetivos:[snapshot.people.garis,company.fam[fam.indexOf('Gari efetivo')]],
  garisTemporarios:[snapshot.people.garisTemporarios,company.fam[fam.indexOf('Gari temporário')]],
  garisEfetivosComRestricao:[snapshot.people.restr,company.resGarisEf]
 };
 const errors=Object.entries(fields).filter(([,pair])=>!pair.every(Number.isSafeInteger)||pair[0]!==pair[1]).map(([field])=>'people.historico.'+field);
 return {estado:errors.length?'divergente':'conciliado',data:published.meta.referencia,campos:Object.keys(fields),erros:errors};
}
function historicalFinance(snapshot, reference){
 assert.equal(snapshot.finance.period||snapshot.competencia,'2026-10','DAF histórico: campos legados vinculados a outubro de 2026');
 for(const key of ['url','sheet','row']){
  assert.equal(reference.source?.[key],snapshot.historicalSources.finance[key],'DAF histórico: origem incompatível');
 }
 assert.equal(reference.year,2025,'DAF histórico: exercício incompatível');
 const values=reference.monthlyCents;
 assert(Array.isArray(values)&&values.length===12&&values.every(v=>Number.isSafeInteger(v)&&v>=0),'DAF histórico: série mensal inválida');
 const accumulated=values.slice(0,10).reduce((sum,value)=>sum+value,0);
 const quarter=values.slice(9);
 const fields=snapshot.finance;
 const errors=[];
 if(cents(fields.priorJanOct)!==accumulated)errors.push('finance.priorJanOct');
 if(cents(fields.priorOctober)!==values[9])errors.push('finance.priorOctober');
 if(fields.priorQuarter.length!==quarter.length||quarter.some((value,index)=>cents(fields.priorQuarter[index])!==value))errors.push('finance.priorQuarter');
 return {estado:errors.length?'divergente':'conciliado',exercicio:reference.year,origem:reference.source,meses:values.length,erros:errors};
}
function inspect(dir=root, historicalFile, peopleFile, dafWorkbook){
 const snap=load(dir,'boletim-executivo/snapshot.js','HUB_MONTHLY_SNAPSHOT');
 const report={competencia:snap.competencia,componentes:{},erros:[],pendencias:['SARC','AR','DTE','Pessoas histórico','Histórico financeiro do ano anterior','Textos editoriais e guardas de competência'],publicacao_autorizada:false};
 const editorial=load(dir,'boletim-executivo/snapshot.js','HUB_MONTHLY_EDITORIAL');
 if(editorial?.competencia!==snap.competencia)report.erros.push('editorial.competencia');
 let f,c;
 try{const ref=normalize(snap.finance.period||snap.competencia,'mes');assert(ref<=snap.competencia,'DAF: referência posterior à competência');f=finance(load(dir,'balanco-receita/inteligencia/data.js','DAF_DATA'),ref);const atual=ref===snap.competencia;report.componentes.finance={estado:atual?'calculado':'calculado_referencia_anterior',referencia:ref,dados:f};if(!atual)report.pendencias.push('Financeiro da competência');}catch(e){report.componentes.finance={estado:'pendente',motivo:e.message};}
 try{c=citizen(load(dir,'chamados-1746/chamados_cube.js','CHAMADOS_CUBE'),load(dir,'ouvidoria/ouvidoria_cube.js','OUVIDORIA_CUBE'),snap.competencia,inspect1746(dir));report.componentes.citizen={estado:'calculado',dados:c};}catch(e){report.componentes.citizen={estado:'pendente',motivo:e.message};}
 if(f&&c)report.erros.push(...reconcile(snap,f,c));
 else if(f)report.erros.push(...reconcile(snap,f,snap.citizen));
 else if(c)report.erros.push(...reconcile(snap,snap.finance,c));
 try{const currentFile=path.join(dir,'pessoas','dados-pessoas.js');const current=load(dir,'pessoas/dados-pessoas.js','PESSOAS_DADOS');const p=current?.meta?.referencia===snap.people.date?historicalPeople(snap,currentFile):peopleReference(dir,snap);report.componentes.people=p;report.erros.push(...p.erros);if(p.estado==='conciliado')report.pendencias=report.pendencias.filter(item=>item!=='Pessoas histórico');}catch(e){report.componentes.people={estado:'pendente',motivo:e.message};}
 if(historicalFile||dafWorkbook){
  try{
   const reference=historicalFile
    ?JSON.parse(fs.readFileSync(historicalFile,'utf8'))
    :extractDaf(dir,dafWorkbook);
   const historical=historicalFinance(snap,reference);
   report.componentes.financeHistory=historical;
   report.erros.push(...historical.erros);
   if(!historical.erros.length)report.pendencias=report.pendencias.filter(item=>item!=='Histórico financeiro do ano anterior');
  }catch(e){
   report.componentes.financeHistory={estado:'pendente',motivo:e.message};
   report.erros.push('finance.historicalSource');
  }
 }
 if(peopleFile){
  try{
   const historical=historicalPeople(snap,peopleFile);
   report.componentes.peopleHistory=historical;
   report.erros.push(...historical.erros);
   if(!historical.erros.length)report.pendencias=report.pendencias.filter(item=>item!=='Pessoas histórico');
  }catch(e){
   report.componentes.peopleHistory={estado:'pendente',motivo:e.message};
   report.erros.push('people.historicalSource');
  }
 }
 return report;
}
function extractDaf(dir, workbook){
 const script=path.join(__dirname,'conferir-boletim-fontes.py');
 const snapshot=path.join(dir,'boletim-executivo','snapshot.js');
 const run=spawnSync('python3',[script,snapshot,'--daf',workbook],{encoding:'utf8'});
 assert.equal(run.status,0,'DAF histórico: falha na extração do XLSX');
 return JSON.parse(run.stdout);
}
function includeWorkbooks(report, sarc, dte){
 const script=path.join(__dirname,'conferir-boletim-fontes.py');
 const snapshot=path.join(root,'boletim-executivo','snapshot.js');
 const run=spawnSync('python3',[script,snapshot,sarc,dte],{encoding:'utf8'});
 if(run.error||!run.stdout){
  report.erros.push('boletim.fontes');
  return;
 }
 const checked=JSON.parse(run.stdout);
 assert.equal(checked.competencia,report.competencia,'Relatório de planilhas de outra competência');
 for(const [name,pending] of [['sarc','SARC'],['ar','AR'],['dte','DTE']]){
  const result=checked[name];
  report.componentes[name]={
   estado:result.divergencias.length?'divergente':result.pendencias.length?'pendente':'conciliado',
   ...result
  };
  if(result.divergencias.length||result.pendencias.length)report.erros.push(name+'.fontes');
  else report.pendencias=report.pendencias.filter(value=>value!==pending);
 }
}
function draftEditorial(report, snapshot){
 assert.equal(report.competencia,snapshot.competencia,'Minuta: competência incompatível');
 assert(!report.erros.length,'Minuta: há divergências na conferência');
 const {finance,citizen,dte}=report.componentes;
 assert(finance?.estado==='calculado'&&citizen?.estado==='calculado'&&dte?.estado==='conciliado',
  'Minuta: são necessárias as conferências de DAF, 1746 e DTE');
 const month=Number(snapshot.competencia.slice(-2));
 const etr=snapshot.dte.find(item=>item.sourceRow===9&&item.unit==='t');
 const billing=finance.dados.months.find(item=>item.mes===short[month-1]);
 assert(Number.isFinite(billing?.valor),'Minuta: faturamento mensal indisponível');
 const percentage=(current,previous)=>{
  assert(Number.isFinite(current)&&current>=0&&Number.isFinite(previous)&&previous>0,
   'Minuta: base de comparação indisponível');
  return Math.round((current/previous-1)*1000)/10;
 };
 const statement=(subject,change,reference,plural=false)=>{
  if(change===0)return subject+(plural?' ficaram estáveis':' ficou estável')+' '+reference;
  const verb=change<0?(plural?'caíram':'caiu'):(plural?'subiram':'subiu');
  const value=Math.abs(change).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  return subject+' '+verb+' '+value+'% '+reference;
 };
 const {omb,priorOmb}=citizen.dados;
 const ombText=statement('As ouvidorias operacionais',percentage(omb,priorOmb),'ante o mesmo mês do ano anterior',true);
 const etrText=statement('O volume recebido nas ETRs',percentage(etr?.oct,etr?.sep),'ante o mês anterior');
 const amount=billing.valor.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 return {
  estado:'minuta_para_revisao',
  competencia:snapshot.competencia,
  headline:ombText+'. '+etrText+'. O faturamento bruto do mês foi de '+amount+'.',
  highlights:['ouvidorias-operacionais','etrs','faturamento']
 };
}
function prepareCandidate(competencia, dir=root){
 const target=normalize(competencia,'mes');
 const componentes={};
 const erros=[];
 function check(id, resolve){
  try{componentes[id]=resolve();}
  catch(error){componentes[id]={estado:'revisar',motivo:error.message};erros.push(id);}
 }
 check('financeiro',()=>{
  const data=load(dir,'balanco-receita/inteligencia/data.js','DAF_DATA');
  const referencia=normalize(data.corte,'mes_pt');
  return referencia===target
   ? {estado:'calculado',referencia,dados:finance(data,target)}
   : {estado:'pendente',referencia,motivo:'Fechamento oficial de outra competência'};
 });
 check('canais1746',()=>{
  const audit=inspect1746(dir);
  const referencia=audit.chamados.competencia;
  if(referencia<target||referencia.slice(0,4)!==target.slice(0,4))
   return {estado:'pendente',referencia,motivo:'Competência ausente nos cubos oficiais'};
  return {estado:'calculado',referencia:target,dados:citizen(
   load(dir,'chamados-1746/chamados_cube.js','CHAMADOS_CUBE'),
   load(dir,'ouvidoria/ouvidoria_cube.js','OUVIDORIA_CUBE'),target,audit)};
 });
 check('pessoas',()=>{
  const data=load(dir,'pessoas/dados-pessoas.js','PESSOAS_DADOS');
  const referencia=normalize(data.meta.referencia,'data');
  const motivo=referencia.slice(0,7)===target
   ?'Conferir data e universo da fotografia para o novo Boletim'
   :'Fotografia disponível pertence a outra competência';
  return {estado:'pendente',referencia,motivo};
 });
 for(const id of ['sarc','ar','dte','governanca']){
  componentes[id]={estado:'pendente',motivo:'Conferir fonte e mapeamento oficiais da competência'};
 }
 return {competencia:target,estado:erros.length?'revisar':'candidato_parcial',componentes,erros,
  publicacao_autorizada:false};
}

if(require.main===module){
 try{
  const {values:options}=parseArgs({options:{
   'competencia-candidata':{type:'string'},'historico-daf':{type:'string'},'historico-daf-xlsx':{type:'string'},'pessoas-historico':{type:'string'},sarc:{type:'string'},dte:{type:'string'},'minuta-editorial':{type:'boolean'}
  }});
  if(options['competencia-candidata']){
   if(Object.keys(options).length!==1)throw Error('A geração candidata usa somente a competência solicitada');
   const report=prepareCandidate(options['competencia-candidata']);
   console.log(JSON.stringify(report,null,2));
   if(report.erros.length)process.exitCode=1;
   return;
  }
  if(Boolean(options.sarc)!==Boolean(options.dte))throw Error('Informe --sarc e --dte juntos');
  if(options['historico-daf']&&options['historico-daf-xlsx'])throw Error('Informe apenas uma fonte histórica da DAF');
  const report=inspect(root,options['historico-daf'],options['pessoas-historico'],options['historico-daf-xlsx']);
  if(options.sarc)includeWorkbooks(report,options.sarc,options.dte);
  if(options['minuta-editorial']){
   try{
    const snapshot=load(root,'boletim-executivo/snapshot.js','HUB_MONTHLY_SNAPSHOT');
    report.minutaEditorial=draftEditorial(report,snapshot);
   }catch(error){
    report.minutaEditorial={estado:'pendente',motivo:error.message};
    report.erros.push('editorial.minuta');
   }
  }
  console.log(JSON.stringify(report,null,2));
  if(report.erros.length)process.exitCode=1;
 }catch(error){
  console.error(error.message);
  process.exitCode=1;
 }
}
module.exports={finance,citizen,reconcile,inspect,draftEditorial,prepareCandidate};
