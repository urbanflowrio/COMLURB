const BASE_URL="https://docs.google.com/spreadsheets/d/1fWsN8qeTKwbbZJBLykiqvfJAbQ5Bp6Ye8qWX8FhenrI/gviz/tq?tqx=out:csv&sheet=Base_Padronizada&range=A2:T5000";
const BILLED_2026_URL="https://docs.google.com/spreadsheets/d/1fWsN8qeTKwbbZJBLykiqvfJAbQ5Bp6Ye8qWX8FhenrI/gviz/tq?tqx=out:csv&sheet=Valores%20Faturados%202026&range=A1:O500";
const $=id=>document.getElementById(id);
const money=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const compact=new Intl.NumberFormat("pt-BR",{notation:"compact",maximumFractionDigits:2});
const macro=v=>"R$ "+(Math.abs(v)>=1e6?(v/1e6).toLocaleString("pt-BR",{maximumFractionDigits:2})+" mi":Math.abs(v)>=1000?(v/1000).toLocaleString("pt-BR",{maximumFractionDigits:2})+" mil":Number(v).toLocaleString("pt-BR",{maximumFractionDigits:0}));
const percent=new Intl.NumberFormat("pt-BR",{style:"percent",maximumFractionDigits:1});
const MONTHS={janeiro:1,fevereiro:2,"março":3,marco:3,abril:4,maio:5,junho:6,julho:7,agosto:8,setembro:9,outubro:10,novembro:11,dezembro:12};
const MONTH_LABELS={1:"Janeiro",2:"Fevereiro",3:"Março",4:"Abril",5:"Maio",6:"Junho",7:"Julho",8:"Agosto",9:"Setembro",10:"Outubro",11:"Novembro",12:"Dezembro"};
const SERVICE_SECRETARY={APA:"SME",Capina:"SME","Manejo e Poda de árvores":"SME","Higienização Escolar":"SME","Gestão de Resíduos":"SME","Controle de Vetores e Pragas":"SME","Gestão de Resíduos Hospitalares":"SMPDA",Dengue:"SMS","Limpeza Hospitalar":"SMS"};
let payment2026Rows=[],debtRows=[],billed2026Rows=[],period="2026",rankingChart=null,monthlyChart=null,selectedDebtPosition=null,selectedBilledMonth=null,selectedDebtYear=null,queryService="",queryUnit=null,queryCompetence=null;

function renderExecutiveContext(a){
 const snap=window.DAF_DATA, f=selectedFilters(), series=monthlySeries(), ix=f.month&&period==="2026"?series.findIndex(x=>Number(x.key)===f.month):series.length-1, last=series[ix], prev=series[ix-1];
 $("receitaReference").textContent=(period==="2026"?(f.month?MONTH_LABELS[f.month]+" de 2026":(series.length?series[0].label+" a "+last.label+" de 2026":"2026")):periodLabel())+" · "+(f.secretaria||"todas as secretarias");
 $("execTitle").textContent=period==="2026"?`O faturamento bruto ${f.month?"no mês":"acumulado"} atingiu ${macro(a.billed)}. Os débitos em aberto somam ${macro(a.debt)}.`:`Os débitos de exercícios anteriores somam ${macro(a.debt)} no recorte selecionado.`;
 $("execLead").textContent=period==="2026"&&last&&prev&&prev.value>0&&competenciasConsecutivas(prev.key,last.key)?`${last.label} registrou ${macro(last.value)} de faturamento, ${last.value>=prev.value?"crescimento":"redução"} de ${percent.format(Math.abs(last.value/prev.value-1))} frente a ${prev.label.toLowerCase()}.`:"";
 $("insightScope").textContent=$("receitaReference").textContent;
 const total=debtRows.reduce((v,r)=>v+r.debt,0), atual=debtRows.filter(r=>r.year===2026).reduce((v,r)=>v+r.debt,0), anterior=total-atual;
 $("historicalScope").textContent="Todos os exercícios e serviços · "+(snap.corte||"");
 $("historicalTitle").textContent=total>0?`${percent.format(anterior/total)} dos débitos correspondem a exercícios anteriores a 2026.`:"Saldo histórico em aberto";
 $("historicalSummary").innerHTML=[["Total em aberto",total],["Exercícios anteriores",anterior],["Exercício de 2026",atual]].map(([label,value],i)=>`<div><span>${label}</span><strong>${macro(value)}</strong><small>${i&&total>0?percent.format(value/total)+" do total em aberto":""}</small></div>`).join("");
 $("historicalComposition").innerHTML=total>0&&anterior>=0&&atual>=0?`<div class="debtCompositionBar"><i style="width:${anterior/total*100}%"></i><i style="width:${atual/total*100}%"></i></div><div class="debtCompositionLegend"><span>● Exercícios anteriores · ${percent.format(anterior/total)}</span><span>● 2026 · ${percent.format(atual/total)}</span></div>`:"";
}

const valueLabelsPlugin={id:"hubValueLabels",afterDatasetsDraw(chart,args,options){
  if(!options?.display)return;
  const {ctx}=chart;ctx.save();ctx.fillStyle="#f7f9ff";ctx.font="800 13px Segoe UI";
  chart.getDatasetMeta(0).data.forEach((element,index)=>{
    const label=compact.format(chart.data.datasets[0].data[index]),point=element.tooltipPosition();
    if(chart.config.type==="bar"){
      const labelWidth=ctx.measureText(label).width,shortBar=point.x-chart.chartArea.left<labelWidth+20;
      ctx.textAlign=shortBar?"left":"right";ctx.textBaseline="middle";ctx.fillText(label,point.x+(shortBar?8:-8),point.y);
    }else{ctx.textAlign="center";ctx.textBaseline="bottom";ctx.fillText(label,point.x,point.y-9);}
  });
  ctx.restore();
}};

function numeric(value){
  if(typeof value==="number")return value;
  let s=String(value||"").trim().replace(/R\$/gi,"").replace(/\s/g,"");
  if(!s)return 0;
  if(s.includes(",")&&s.includes("."))s=s.replace(/\./g,"").replace(",",".");
  else if(s.includes(","))s=s.replace(",",".");
  return Number(s.replace(/[^0-9.-]/g,""))||0;
}

function standardUnit(value){
  const unit=String(value||"").replace(/\s+/g," ").trim();
  const key=unit.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
  const names={
    hmmiguelcouto:"Hospital Municipal Miguel Couto",hospmunicipalmiguelcouto:"Hospital Municipal Miguel Couto",hospitalmunicipalmiguelcouto:"Hospital Municipal Miguel Couto",
    hmsalgadofilho:"Hospital Municipal Salgado Filho",hospmunicipalsalgadofilho:"Hospital Municipal Salgado Filho",hospitalmunicipalsalgadofilho:"Hospital Municipal Salgado Filho",
    matleiladiniz:"Maternidade Leila Diniz",maternidadeleiladiniz:"Maternidade Leila Diniz",
    hmlourencojorgeematernidadeleiladiniz:"Hospital Municipal Lourenço Jorge e Maternidade Leila Diniz"
  };
  return names[key]||unit||"Não informado";
}

function standardService(value){
  let service=String(value||"").replace(/\s+/g," ").trim();
  service=service.replace(/ Total$/i,"");
  const map={"Agente de Preparo de Alimentos (APA)":"APA","Capina e Roçada":"Capina","Gestão de Resíduo Hospitalar":"Gestão de Resíduos Hospitalares"};
  return map[service]||service||"Não informado";
}

function parseDebtRows(text){
  const data=Papa.parse(text,{skipEmptyLines:true}).data;
  return data.slice(1).filter(r=>{
    const secretaria=String(r[0]||"").trim(),service=String(r[1]||"").trim(),unit=String(r[17]||r[15]||r[2]||"").trim();
    return secretaria&&service&&!/^(total|total geral)$/i.test(secretaria)&&!/\btotal$/i.test(service)&&!/^(total|total geral)$/i.test(unit);
  }).map(r=>({
    secretaria:String(r[0]||"").trim(),service:standardService(r[1]),year:numeric(r[5]),month:MONTHS[String(r[6]||"").trim().toLowerCase()]||0,
    billed:numeric(r[8]),paid:numeric(r[12]),paidProvided:String(r[12]||"").trim()!=="",debt:numeric(r[13]),type:String(r[16]||"").trim(),unit:standardUnit(r[17]||r[15]||r[2]),launches:1
  })).filter(r=>r.year&&r.service&&r.unit);
}

function parseBilled2026(text){
  const data=Papa.parse(text,{skipEmptyLines:false}).data;
  const rows=[];let currentService="";const unmappedServices=new Set();
  const headerIndex=data.findIndex(r=>String(r[1]||"").trim().toLowerCase()==="local"&&String(r[2]||"").trim().toLowerCase()==="jan");
  data.slice(headerIndex>=0?headerIndex+1:1).forEach(r=>{
    const cellService=String(r[0]||"").trim();
    if(cellService)currentService=cellService;
    if(!currentService||/ Total$/i.test(currentService)||/^Total Geral$/i.test(currentService)||!String(r[1]||"").trim())return;
    const service=standardService(currentService),unit=standardUnit(r[1]),secretaria=SERVICE_SECRETARY[service]||"Não informada";
    if(secretaria==="Não informada")unmappedServices.add(service);
    for(let month=1;month<=12;month++){
      const billed=numeric(r[month+1]);
      if(billed>0)rows.push({secretaria,service,unit,type:service==="Limpeza Hospitalar"?"Unidade hospitalar":"",year:2026,month,billed,paid:0,paidProvided:false,debt:0,launches:0});
    }
  });
  if(unmappedServices.size)console.warn("HUB COMLURB: serviços sem secretaria mapeada em Valores Faturados 2026:",[...unmappedServices]);
  return rows;
}

function escapeHTML(value){return String(value??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));}
function totals(rows){return rows.reduce((a,r)=>({billed:a.billed+r.billed,paid:a.paid+r.paid,debt:a.debt+r.debt,launches:a.launches+(r.launches||0),paidRecords:a.paidRecords+(r.paidProvided?1:0)}),{billed:0,paid:0,debt:0,launches:0,paidRecords:0});}
function priorRate(row){return row.debt/Math.max(1,row.debt+row.paid);}
function currentRate(row){return period==="2026"?row.debt/Math.max(1,row.billed):priorRate(row);}

function selectedFilters(){return{secretaria:$("secretaryFilter").value,month:numeric($("monthFilter").value)};}
function applyFilters(rows,f=selectedFilters()){return rows.filter(r=>(!f.secretaria||r.secretaria===f.secretaria)&&(!f.service||r.service===f.service)&&(!f.month||r.month===f.month));}
function periodDebtRows(){return period==="2026"?debtRows.filter(r=>r.year===2026):debtRows.filter(r=>r.year<2026&&(!selectedDebtYear||r.year===selectedDebtYear));}
function periodBilledRows(){return period==="2026"?billed2026Rows:debtRows.filter(r=>r.year<2026&&(!selectedDebtYear||r.year===selectedDebtYear));}
function periodLabel(){return period==="2026"?"2026":selectedDebtYear?String(selectedDebtYear):"Anteriores a 2026";}

function mergePositions(billed,debt){
  const map=new Map();
  const add=(r,kind)=>{
    const key=`${r.secretaria}|||${r.service}|||${r.unit}`;
    if(!map.has(key))map.set(key,{secretaria:r.secretaria,service:r.service,unit:r.unit,type:r.type,billed:0,paid:0,debt:0,launches:0,paidProvided:false});
    const x=map.get(key);
    if(kind==="billed"){x.billed+=r.billed;x.billedProvided=true;}
    else{x.paid+=r.paid;x.debt+=r.debt;x.launches+=r.launches||1;x.paidProvided=x.paidProvided||r.paidProvided;if(!x.type)x.type=r.type;}
  };
  billed.forEach(r=>add(r,"billed"));debt.forEach(r=>add(r,"debt"));
  return [...map.values()];
}

function aggregatePrior(rows){return mergePositions([],rows.map(r=>({...r,billed:0}))).map(x=>{const original=rows.filter(r=>r.secretaria===x.secretaria&&r.service===x.service&&r.unit===x.unit);x.billed=original.reduce((a,r)=>a+r.billed,0);return x;});}

function buildAnalysis(f=selectedFilters()){
  const filteredDebt=applyFilters(periodDebtRows(),f);
  if(period==="2026"){
    const filteredBilled=applyFilters(periodBilledRows(),f);
    const positions=mergePositions(filteredBilled,filteredDebt);
    const billed=totals(filteredBilled).billed,debt=totals(filteredDebt).debt;
    const payments=new Map(payment2026Rows.map(r=>[JSON.stringify([r.secretaria,r.service,r.unit]),r.paid]));
    for(const p of positions){
      const k=JSON.stringify([p.secretaria,p.service,p.unit]);
      p.paidProvided=!f.month&&payments.has(k);
      p.paid=p.paidProvided?payments.get(k):0;
    }
    const sum=totals(positions);
    return{positions,billed,paid:sum.paid,debt,paidRecords:sum.paidRecords,focus:debt>0?"debt":"billed"};
  }
  const positions=aggregatePrior(filteredDebt),sum=totals(filteredDebt);
  return{positions,billed:sum.billed,paid:sum.paid,debt:sum.debt,paidRecords:sum.paidRecords,focus:"debt"};
}

function serviceSummary(positions,focus){
  const map=new Map();
  positions.forEach(r=>{if(!map.has(r.service))map.set(r.service,[]);map.get(r.service).push(r);});
  return [...map].map(([name,list])=>{
    const ordered=list.slice().sort((a,b)=>b[focus]-a[focus]);
    const sum=totals(list);
    return{name,list:ordered,leader:ordered[0],value:sum[focus],rate:period==="2026"?sum.debt/Math.max(1,sum.billed):sum.debt/Math.max(1,sum.debt+sum.paid)};
  }).sort((a,b)=>b.value-a.value);
}

function filteredIgnoringMonth(rows,f=selectedFilters()){
  return rows.filter(r=>(!f.secretaria||r.secretaria===f.secretaria)&&(!f.service||r.service===f.service));
}

function monthlySeries(f=selectedFilters()){
  const source=period==="2026"?filteredIgnoringMonth(billed2026Rows,f):filteredIgnoringMonth(periodDebtRows(),f);
  const values=new Map();
  source.forEach(r=>{
    if(!r.month)return;
    const key=period==="2026"?String(r.month):`${r.year}-${String(r.month).padStart(2,"0")}`;
    values.set(key,(values.get(key)||0)+(period==="2026"?r.billed:r.debt));
  });
  let entries=[...values.entries()].sort((a,b)=>period==="2026"?numeric(a[0])-numeric(b[0]):a[0].localeCompare(b[0]));
  if(period!=="2026"&&!f.service)entries=entries.slice(-13);
  return entries.map(([key,value])=>({key,value,label:period==="2026"?MONTH_LABELS[numeric(key)]:`${MONTH_LABELS[numeric(key.slice(5))].slice(0,3)}/${key.slice(2,4)}`}));
}

function distinctInsights(a,positions,services){
  const facts=[],leader=positions.find(r=>r[a.focus]>0),total=a[a.focus];
  if(leader&&total>0){
    const top3=positions.slice(0,3).reduce((sum,r)=>sum+r[a.focus],0)/total;
    facts.push({type:"Concentração",text:`As três maiores unidades somam ${percent.format(top3)} do ${a.focus==="debt"?"débito":"faturamento"}. ${leader.unit} tem o maior valor, com ${money.format(leader[a.focus])}.`});
  }
  const series=monthlySeries(),selectedMonth=numeric($("monthFilter").value);
  let idx=selectedMonth&&period==="2026"?series.findIndex(x=>numeric(x.key)===selectedMonth):series.length-1;
  if(period==="2026"&&idx>0&&series[idx-1].value>0&&competenciasConsecutivas(series[idx-1].key,series[idx].key)){
    const change=series[idx].value/series[idx-1].value-1;
    const movement=Math.abs(change)<0.0005
      ?`O faturamento permaneceu no mesmo nível em ${series[idx].label}, na comparação com ${series[idx-1].label}.`
      :`O faturamento ${change>0?"aumentou":"recuou"} ${percent.format(Math.abs(change))} em ${series[idx].label}, na comparação com ${series[idx-1].label}.`;
    facts.push({type:"Movimento mensal",text:movement});
  }
  const anomaly=services.filter(s=>s.value>0&&(!leader||s.name!==leader.service)).sort((x,y)=>y.value-x.value)[0]||services.filter(s=>s.value>0).sort((x,y)=>y.value-x.value)[0];
  if(anomaly)facts.push({type:"Ponto de atenção",text:period==="2026"?`${anomaly.name} apresenta ${money.format(anomaly.value)} em ${a.focus==="debt"?"débitos":"faturamento"}.`:`Em ${anomaly.name}, ${percent.format(anomaly.rate)} do saldo registrado (pago + em aberto) permanece em aberto.`});
  return facts.filter(x=>period!=="2026"||x.type!=="Movimento mensal").slice(0,3);
}

function tuneMoneyChart(chart,horizontal=false){
  if(!chart)return;
  chart.options.plugins.tooltip.callbacks.label=context=>`${context.dataset.label}: ${money.format(horizontal?context.parsed.x:context.parsed.y)}`;
  const axis=horizontal?chart.options.scales.x:chart.options.scales.y;
  axis.ticks.callback=value=>compact.format(value);
  chart.options.plugins.hubValueLabels={display:true};
  if(horizontal){chart.options.scales.y.ticks.callback=function(value){return this.getLabelForValue(value);};chart.options.scales.y.ticks.autoSkip=false;}
  chart.options.layout={padding:horizontal?{right:12}:{top:22,right:12}};
  chart.update();
}

function render(){
  const a=buildAnalysis(),positions=a.positions.slice().sort((x,y)=>y[a.focus]-x[a.focus]);
  const f=selectedFilters(), series=monthlySeries(), latest=f.month?series.find(x=>Number(x.key)===f.month):series.at(-1), previous=latest?series[series.indexOf(latest)-1]:null;
  const servicesWithDebt=new Set(applyFilters(periodDebtRows()).filter(r=>r.debt>0).map(r=>r.service)).size;

  const figures=period==="2026"?[
    {label:latest?"Faturamento de "+latest.label.toLowerCase():"Faturamento mensal",value:latest?.value??0,note:latest&&previous&&previous.value>0&&competenciasConsecutivas(previous.key,latest.key)?percent.format(latest.value/previous.value-1)+" ante "+previous.label.toLowerCase():"Sem comparação disponível",feature:true,color:"blue",customFormatter:v=>latest?macro(v):"Sem informação"},
    {label:f.month?"Faturamento do recorte":"Faturamento acumulado",value:a.billed,note:f.month?MONTH_LABELS[f.month]+" de 2026":"Janeiro a "+(series.at(-1)?.label||"").toLowerCase()+" de 2026",color:"blue",customFormatter:v=>macro(v)},
    {label:"Valor pago acumulado",value:a.paid,note:a.paidRecords?"Exercício de 2026":"Sem informação para este recorte",color:"green",customFormatter:v=>a.paidRecords?macro(v):"Sem informação"},
    {label:"Débitos em aberto de 2026",value:a.debt,note:servicesWithDebt+" serviços com débito identificado",color:"red",customFormatter:v=>macro(v)}
  ]:[
    {label:"Faturamento bruto",value:a.billed,note:"Bruto dos lançamentos na base de débitos",feature:true,color:"blue",customFormatter:v=>macro(v)},
    {label:"Valor líquido pago",value:a.paid,note:"Pago nos lançamentos da base de débitos",color:"green",customFormatter:v=>macro(v)},
    {label:"Débitos em aberto",value:a.debt,note:"Saldo em aberto no período",color:"red",customFormatter:v=>macro(v)}
  ];
  $("kpiGrid").innerHTML=figures.map(k=>`<div class="financeFigure${k.color==="red"?" attention":""}"><div class="figLabel">${escapeHTML(k.label)}</div><div class="figValue">${escapeHTML(k.customFormatter(k.value))}</div><div class="figNote">${escapeHTML(k.note)}</div></div>`).join("");

  renderExecutiveContext(a);
  const services=serviceSummary(positions,a.focus),insights=distinctInsights(a,positions,services);
 if(period==="2026"&&latest&&previous&&previous.value>0&&competenciasConsecutivas(previous.key,latest.key)){
 const change=latest.value/previous.value-1;
 insights.unshift({type:"Faturamento",value:(change>0?"+":change<0?"−":"")+percent.format(Math.abs(change)),tone:change<0?"attention":"positive",text:`De ${macro(previous.value)} para ${macro(latest.value)} entre ${previous.label.toLowerCase()} e ${latest.label.toLowerCase()} de 2026.`});
 }
 const displayed=insights.slice(0,2);
  $("insightList").innerHTML=displayed.length?displayed.map(x=>`<li><b>${escapeHTML(x.type)}</b>${x.value?`<strong class="priorityValue ${x.tone}">${escapeHTML(x.value)}</strong>`:""}<span>${escapeHTML(x.text)}</span></li>`).join(""):'<li class="emptyState">Não há dados comparáveis para os filtros aplicados.</li>';
  renderQuery();if($("resultDialog").open){renderRanking(positions,a.focus);renderMonthly();}renderTable(positions);
}

function renderRanking(rows,focus){
  if(period==="2026"&&focus==="debt"&&selectedDebtPosition){
    const source=filteredIgnoringMonth(periodDebtRows()).filter(r=>r.secretaria===selectedDebtPosition.secretaria&&r.service===selectedDebtPosition.service&&r.unit===selectedDebtPosition.unit&&r.debt>0);
    const byMonth=new Map();source.forEach(r=>byMonth.set(r.month,(byMonth.get(r.month)||0)+r.debt));
    const months=[...byMonth].filter(([month])=>month).sort((a,b)=>a[0]-b[0]);
    $("rankingTitle").textContent=`Débitos por competência · ${selectedDebtPosition.unit}`;
    $("rankingScope").textContent=selectedDebtPosition.service;
    $("rankingBack").hidden=false;
    if(rankingChart)HUB.charts.destroy(rankingChart);
    rankingChart=HUB.charts.barHorizontal("rankingChart",{labels:months.map(([month])=>MONTH_LABELS[month]),values:months.map(([,value])=>value)},{label:"Débitos em aberto",color:HUB.charts.colors.red});
    tuneMoneyChart(rankingChart,true);
    return;
  }
  const top=rows.filter(r=>r[focus]>0).slice(0,7);
  $("rankingTitle").textContent=focus==="debt"?"Onde está o débito":"Onde está o faturamento";
  $("rankingScope").textContent=`${periodLabel()} · ${rows.length} unidades`;
  $("rankingBack").hidden=true;
  if(rankingChart)HUB.charts.destroy(rankingChart);
  rankingChart=HUB.charts.barHorizontal("rankingChart",{labels:top.map(r=>r.unit),values:top.map(r=>r[focus])},{label:focus==="debt"?"Débitos em aberto":"Faturamento",color:HUB.charts.colors.blue});
  tuneMoneyChart(rankingChart,true);
  if(period==="2026"&&focus==="debt"){
    rankingChart.options.onClick=(event,elements)=>{if(!elements.length)return;const row=top[elements[0].index];selectedDebtPosition={secretaria:row.secretaria,service:row.service,unit:row.unit};renderRanking(rows,focus);};
    rankingChart.update();
  }
}

function renderMonthly(){
  const series=monthlySeries();
  if(period==="2026"&&selectedBilledMonth){
    const source=filteredIgnoringMonth(billed2026Rows).filter(r=>r.month===selectedBilledMonth&&r.billed>0);
    const byService=new Map();source.forEach(r=>byService.set(r.service,(byService.get(r.service)||0)+r.billed));
    const services=[...byService].sort((a,b)=>b[1]-a[1]);
    $("trendTitle").textContent=`Faturamento de ${MONTH_LABELS[selectedBilledMonth]} por serviço`;
    $("trendScope").textContent=`${services.length} ${services.length===1?"serviço":"serviços"}`;
    $("trendBack").textContent="Voltar para evolução mensal";
    $("trendBack").hidden=false;
    if(monthlyChart)HUB.charts.destroy(monthlyChart);
    monthlyChart=HUB.charts.barHorizontal("monthlyChart",{labels:services.map(([service])=>service),values:services.map(([,value])=>value)},{label:"Faturamento",color:HUB.charts.colors.green});
    tuneMoneyChart(monthlyChart,true);
    return;
  }
  if(period!=="2026"){
    const source=filteredIgnoringMonth(debtRows.filter(r=>r.year<2026&&r.debt>0));
    if(selectedDebtYear){
      const byMonth=new Map();
      source.filter(r=>r.year===selectedDebtYear&&r.month).forEach(r=>byMonth.set(r.month,(byMonth.get(r.month)||0)+r.debt));
      const months=[...byMonth].sort((a,b)=>a[0]-b[0]);
      $("trendTitle").textContent=`Débitos por competência · ${selectedDebtYear}`;
      $("trendScope").textContent=months.length?`${MONTH_LABELS[months[0][0]]} a ${MONTH_LABELS[months.at(-1)[0]]}`:"Sem dados mensais";
      $("trendBack").textContent="Voltar para anos";
      $("trendBack").hidden=false;
      if(monthlyChart)HUB.charts.destroy(monthlyChart);
      monthlyChart=HUB.charts.barHorizontal("monthlyChart",{labels:months.map(([month])=>MONTH_LABELS[month]),values:months.map(([,value])=>value)},{label:"Débitos em aberto",color:HUB.charts.colors.red});
      tuneMoneyChart(monthlyChart,true);
      return;
    }
    const byYear=new Map();
    source.forEach(r=>byYear.set(r.year,(byYear.get(r.year)||0)+r.debt));
    const years=[...byYear].sort((a,b)=>a[0]-b[0]);
    $("trendTitle").textContent="Débito por ano";
    $("trendScope").textContent=years.length?`${years[0][0]} a ${years.at(-1)[0]} · clique no ano`:"Sem dados anuais";
    $("trendBack").hidden=true;
    if(monthlyChart)HUB.charts.destroy(monthlyChart);
    monthlyChart=HUB.charts.barHorizontal("monthlyChart",{labels:years.map(([year])=>String(year)),values:years.map(([,value])=>value)},{label:"Débitos em aberto",color:HUB.charts.colors.red});
    tuneMoneyChart(monthlyChart,true);
    monthlyChart.options.onClick=(event,elements)=>{if(!elements.length)return;selectExercise(years[elements[0].index][0]);};
    monthlyChart.update();
    return;
  }
  $("trendTitle").textContent=period==="2026"?"Faturamento mês a mês":"Débito nas últimas competências";
  $("trendScope").textContent=series.length?`${series[0].label} a ${series.at(-1).label}`:"Sem dados mensais";
  $("trendBack").hidden=true;
  if(monthlyChart)HUB.charts.destroy(monthlyChart);
  monthlyChart=HUB.charts.line("monthlyChart",{labels:series.map(x=>x.label),values:series.map(x=>x.value)},{label:period==="2026"?"Faturamento":"Débito",color:period==="2026"?HUB.charts.colors.green:HUB.charts.colors.red});
  tuneMoneyChart(monthlyChart,false);
  if(period==="2026"){
    monthlyChart.options.onClick=(event,elements)=>{if(!elements.length)return;selectedBilledMonth=numeric(series[elements[0].index].key);renderMonthly();};
    monthlyChart.update();
  }
}

function openQuery(service="",unit=null,competence=null){
  queryService=service;
  queryUnit=unit;
  queryCompetence=competence;
  renderQuery();
  $("queryTitle").focus();
}

function debtUnits(rows){
  return mergePositions([],rows).filter(row=>row.debt>0).sort((a,b)=>b.debt-a.debt);
}

function queryFigure(label,value){
  return `<div><small>${label}</small><strong>${value}</strong></div>`;
}

function renderQuery(){
  const f=selectedFilters(),scope=applyFilters(periodDebtRows(),f);
  const total=totals(scope).debt;
  const balances=serviceSummary(mergePositions([],scope),"debt");
  const ranked=balances.filter(row=>row.value>0);
  const share=(value,base=total)=>base>0?percent.format(value/base):"Sem referência";
  const container=$("serviceBars");
  const current=ranked.find(row=>row.name===queryService);
  $("queryTitle").textContent=queryCompetence?competenceLabel(queryCompetence):queryUnit?.unit||queryService||"Visão geral";
  const cut=window.DAF_DATA?.corte;
  $("queryScope").textContent=[periodLabel(),f.month?MONTH_LABELS[f.month]:null,f.secretaria||"Todas as secretarias",cut?"Posição em "+cut:null].filter(Boolean).join(" · ");

  const path=$("queryPath");
  path.hidden=!queryService;
  path.innerHTML=queryService?`<button type="button" data-up="overview">Visão geral</button><span aria-hidden="true">›</span>${queryUnit?`<button type="button" data-up="service">${escapeHTML(queryService)}</button><span aria-hidden="true">›</span>`:`<span aria-current="page">${escapeHTML(queryService)}</span>`}${queryUnit?(queryCompetence?`<button type="button" data-up="unit">${escapeHTML(queryUnit.unit)}</button><span aria-hidden="true">›</span><span aria-current="page">${competenceLabel(queryCompetence)}</span>`:`<span aria-current="page">${escapeHTML(queryUnit.unit)}</span>`):""}`:"";
  path.querySelector('[data-up="overview"]')?.addEventListener("click",()=>openQuery());
  path.querySelector('[data-up="service"]')?.addEventListener("click",()=>openQuery(queryService));
  path.querySelector('[data-up="unit"]')?.addEventListener("click",()=>openQuery(queryService,queryUnit));

  if(!queryService){
    const available=new Set([...balances.map(row=>row.name),...applyFilters(periodBilledRows(),f).map(row=>row.service)]);
    for(const row of ranked)available.delete(row.name);
    const otherBars=[...available].sort((a,b)=>a.localeCompare(b,"pt-BR")).map(name=>{
      const recorded=balances.find(row=>row.name===name);
      return `<button type="button" class="strategyBar" data-service="${escapeHTML(name)}"><span>${escapeHTML(name)}</span><i aria-hidden="true"></i><b>${recorded?macro(recorded.value):"Sem registro"} <small>${recorded&&total>0?share(recorded.value):""}</small></b><span class="detailArrow" aria-hidden="true">›</span></button>`;
    }).join("");
    if(!ranked.length&&!otherBars){
      container.innerHTML='<p class="emptyState">Não há débitos em aberto no recorte selecionado.</p>';
      return;
    }
    const top=ranked.slice(0,2),sum=top.reduce((n,row)=>n+row.value,0);
    container.innerHTML=`<div class="strategyOverview">
      <div class="strategyLead"><h4>Concentração dos débitos</h4>${top.length?`<strong class="strategyNumber">${share(sum)}</strong>`:""}
      <p>${top.length?`${escapeHTML(top.map(row=>row.name).join(" e "))} ${top.length===1?"responde":"respondem"} por ${macro(sum)} do total em aberto.`:"Sem débitos identificados no recorte."}</p>
      ${top.length?`<div class="strategySection"><h4>Prioridades de acompanhamento</h4>${top.map(row=>{
        const units=debtUnits(scope.filter(r=>r.service===row.name)),leader=units[0];
        return `<div class="strategyPriority"><b>${escapeHTML(row.name)}</b><p>${leader?`${escapeHTML(leader.unit)} tem o maior saldo do serviço, ${macro(leader.debt)}.`:""} ${units.length} ${units.length===1?"unidade com débito":"unidades com débitos"}.</p></div>`;
      }).join("")}</div>`:""}</div>
      <div class="strategyParticipation"><h4>Participação nos débitos</h4>${ranked.map(({name,value},i)=>`<button type="button" class="strategyBar" data-service="${escapeHTML(name)}"><span>${escapeHTML(name)}</span><i aria-hidden="true"><em class="${i<2?"priority":""}" style="width:${total>0?Math.min(100,value/total*100):0}%"></em></i><b>${macro(value)} <small>${share(value)}</small></b><span class="detailArrow" aria-hidden="true">›</span></button>`).join("")}${otherBars}</div></div>`;
    container.querySelectorAll("[data-service]").forEach(button=>button.addEventListener("click",()=>openQuery(button.dataset.service)));
    return;
  }

  const rows=scope.filter(r=>r.service===queryService);
  if(queryUnit){
    renderUnitQuery(container,rows);
    return;
  }
  const units=debtUnits(rows),leader=units[0],value=totals(rows).debt;
  const rank=current?1+ranked.filter(row=>row.value>current.value).length:null;
  const topThree=units.slice(0,3);
  const serviceFilter={...f,service:queryService};
  const series=monthlySeries(serviceFilter).filter(row=>!f.month||Number(row.key.slice(-2))===f.month);
  const analysis=buildAnalysis(serviceFilter);
  const hasBilling=applyFilters(periodBilledRows(),serviceFilter).length>0;
  const paidLabel=period==="2026"?"Valor pago acumulado":"Valor pago nos lançamentos";
  const metric=period==="2026"?"Evolução mensal do faturamento":"Débitos por competência";
  container.innerHTML=`<div class="queryTotals">${queryFigure("Débitos em aberto",rows.length?macro(value):"Sem informação")}${queryFigure("Participação no total do recorte",rows.length?share(value):"Sem informação")}${queryFigure("Unidades com débitos",rows.length?units.length:"Sem informação")}</div>
    <div class="strategyLead"><h4>Leitura prioritária</h4><h3>${current?`${rank}º maior saldo em aberto no recorte`:"Sem saldo positivo em aberto no recorte"}</h3>
    ${leader?`<p><b>${escapeHTML(leader.unit)}</b> tem o maior saldo do serviço, ${macro(leader.debt)} (${share(leader.debt,value)}).</p>`:""}
    ${topThree.length>1?`<p>As ${topThree.length} unidades com os maiores saldos concentram ${share(totals(topThree).debt,value)} dos débitos do serviço.</p>`:""}</div>
    <details class="strategyDetails"><summary>${metric}</summary>
    ${period==="2026"?`<p>Faturamento do recorte: ${hasBilling?macro(analysis.billed):"Sem informação"}. ${paidLabel}: ${analysis.paidRecords?macro(analysis.paid):"Sem informação"}.</p>`:""}
    ${series.length?`<div class="strategyMonthly">${series.map(row=>`<div><span>${escapeHTML(row.label)}</span><b>${macro(row.value)}</b></div>`).join("")}</div>`:"<p>Sem informação no recorte.</p>"}</details>
    <details class="strategyDetails"><summary>Concentração dos débitos por unidade</summary>
    ${units.map((unit,i)=>`<button type="button" class="serviceDetailRow" data-unit-index="${i}"><span>${escapeHTML(unit.unit)} <small>· ${escapeHTML(unit.secretaria)}</small></span><strong>${money.format(unit.debt)}</strong><span class="detailArrow" aria-hidden="true">›</span></button>`).join("")||"<p>Sem unidades com débitos no recorte.</p>"}</details>
    <details class="strategyDetails"><summary>Lançamentos e base analítica</summary>${queryPositions(analysis.positions)}</details>`;
  container.querySelectorAll("[data-unit-index]").forEach(button=>button.addEventListener("click",()=>openQuery(queryService,units[Number(button.dataset.unitIndex)])));
}

function competenceKey(row){
  return `${row.year}-${row.month}`;
}

function competenceLabel(key){
  const [year,month]=key.split("-");
  return `${MONTH_LABELS[month]||"Sem mês"}/${year}`;
}

function renderUnitQuery(container,rows){
  const unitRows=rows.filter(r=>r.secretaria===queryUnit.secretaria&&r.unit===queryUnit.unit);
  const competencies=new Map();
  for(const r of unitRows){
    const key=competenceKey(r);
    competencies.set(key,(competencies.get(key)||0)+r.debt);
  }
  if(queryCompetence){
    const launches=unitRows.filter(r=>competenceKey(r)===queryCompetence);
    container.innerHTML=`<div class="queryTotals">${queryFigure("Débitos em aberto",money.format(totals(launches).debt))}${queryFigure("Lançamentos",launches.length)}</div>
    <details class="strategyDetails"><summary>Lançamentos da competência</summary>${queryPositions(launches,true)}</details>`;
    return;
  }
  container.innerHTML=`<div class="queryTotals">${queryFigure("Débitos em aberto",money.format(totals(unitRows).debt))}</div>
    <details class="strategyDetails"><summary>Detalhamento por competência</summary>${[...competencies].sort(([a],[b])=>b.localeCompare(a,"pt-BR",{numeric:true})).map(([key,value])=>`<button type="button" class="serviceDetailRow" data-competence="${key}"><span>${competenceLabel(key)}</span><strong>${money.format(value)}</strong><span class="detailArrow" aria-hidden="true">›</span></button>`).join("")}</details>`;
  container.querySelectorAll("[data-competence]").forEach(button=>button.addEventListener("click",()=>openQuery(queryService,queryUnit,button.dataset.competence)));
}

function queryPositions(rows,launches=false){
  if(!rows.length)return "<p>Sem informação no recorte.</p>";
  const paid=period==="2026"?"Valor pago acumulado":"Valor pago";
  return `<div class="queryTable"><table class="detailTable"><thead><tr><th>Secretaria</th><th>Unidade</th>${launches?"<th>Contrato</th><th>Nota fiscal</th>":"<th>Faturamento</th><th>"+paid+"</th>"}<th>Débito em aberto</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${escapeHTML(r.secretaria)}</td><td>${escapeHTML(r.unit)}</td>${launches?`<td>${escapeHTML(r.contract||"Sem informação")}</td><td>${escapeHTML(r.note||"Sem informação")}</td>`:`<td>${period==="2026"&&!r.billedProvided?"Sem informação":money.format(r.billed)}</td><td>${r.paidProvided?money.format(r.paid):"Sem informação"}</td>`}<td>${money.format(r.debt)}</td></tr>`).join("")}</tbody></table></div>`;
}

function renderTable(rows){
  $("statusColumn").textContent=period==="2026"?"Situação":"Em aberto";
  $("paidColumn").textContent=period==="2026"?"Valor pago acumulado":"Valor pago";
  $("detailBody").innerHTML=rows.map(r=>`<tr><td>${escapeHTML(r.secretaria)}</td><td>${escapeHTML(r.service)}</td><td><b>${escapeHTML(r.unit)}</b></td><td>${escapeHTML(money.format(r.billed))}</td><td>${r.paidProvided?escapeHTML(money.format(r.paid)):period==="2026"&&selectedFilters().month?"Sem informação mensal":"Sem informação"}</td><td><b>${escapeHTML(money.format(r.debt))}</b></td><td>${period==="2026"?(r.debt>0?"Débito identificado":"Sem débito identificado"):escapeHTML(percent.format(currentRate(r)))}</td></tr>`).join("");
}

function fillSelect(id,items,placeholder,current,label=value=>value){const select=$(id);select.innerHTML=`<option value="">${placeholder}</option>`+items.map(value=>`<option value="${escapeHTML(value)}">${escapeHTML(label(value))}</option>`).join("");select.value=items.includes(current)?current:"";}
function filterUniverse(){return period==="2026"?[...billed2026Rows,...debtRows.filter(r=>r.year===2026)]:periodDebtRows();}
function populateCascade(){
  const older=period!=="2026";
  $("exerciseField").hidden=!older;
  const years=[...new Set(debtRows.filter(r=>r.year<2026).map(r=>r.year))].sort((a,b)=>b-a).map(String);
  fillSelect("exerciseFilter",years,"Todos os anteriores",String(selectedDebtYear||""));
  const base=filterUniverse(),currentSecretary=$("secretaryFilter").value;
  const secretaries=[...new Set(base.map(r=>r.secretaria))].sort((a,b)=>a.localeCompare(b,"pt-BR"));fillSelect("secretaryFilter",secretaries,"Todas as secretarias",currentSecretary);
  const secretary=$("secretaryFilter").value,currentMonth=$("monthFilter").value;
  const monthBase=base.filter(r=>!secretary||r.secretaria===secretary);
  const months=[...new Set(monthBase.map(r=>r.month).filter(Boolean))].sort((a,b)=>a-b).map(String);fillSelect("monthFilter",months,"Todos os meses",currentMonth,value=>MONTH_LABELS[value]);
}

function validarSnapshot(snapshot){
  const fail=reason=>({ok:false,reason});
  const validMoney=v=>typeof v==="number"&&Number.isFinite(v);
  const cents=v=>Math.round(v*100);
  const sum=(rows,k)=>rows.reduce((s,r)=>s+cents(r[k]),0);
  if(!snapshot||!Array.isArray(snapshot.registros)||!snapshot.registros.length||!Array.isArray(snapshot.faturamentoDetalhado)||!snapshot.faturamentoDetalhado.length)return fail("Base incompleta");
  const rows=snapshot.registros,fat=snapshot.faturamentoDetalhado,res=snapshot.resumo,months=snapshot.faturamentoMensal;
  if(!res||!["faturamento","retencoes","pagos","aPagar"].every(k=>validMoney(res[k])))return fail("Resumo financeiro ausente ou inválido");
  if(!rows.every(x=>Number.isInteger(x.ano)&&x.ano>0&&x.ano<=2026&&MONTHS[String(x.mes||"").toLowerCase()]&&["bruto","pago","debito"].every(k=>validMoney(x[k]))))return fail("Lançamentos inválidos");
  if(!fat.every(x=>Number.isInteger(x.mes)&&x.mes>=1&&x.mes<=12&&validMoney(x.valor)))return fail("Faturamento detalhado inválido");
  if(sum(fat,"valor")!==cents(res.faturamento))return fail("Faturamento não conciliado");
  if(sum(rows.filter(x=>x.ano===2026),"debito")!==cents(res.aPagar))return fail("Débito de 2026 não conciliado");
  const abrev=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
  if(!Array.isArray(months)||!months.length||months.length>12||!months.every((m,i)=>m.mes===abrev[i]&&validMoney(m.valor)&&sum(fat.filter(x=>x.mes===i+1),"valor")===cents(m.valor))||fat.some(x=>x.mes>months.length))return fail("Competências de faturamento não conciliadas");
  if(sum(months,"valor")!==cents(res.faturamento))return fail("Série mensal não conciliada");
  const payments=snapshot.pagamentosAcumulados;
  if(!Array.isArray(payments)||!payments.length||!payments.every(p=>validMoney(p.pago)&&validMoney(p.bruto)))return fail("Pagamentos acumulados ausentes ou inválidos");
  const key=r=>JSON.stringify([standardService(r.servico),standardUnit(r.unidade)]);
  const billedByKey=new Map();
  for(const r of fat)billedByKey.set(key(r),(billedByKey.get(key(r))||0)+cents(r.valor));
  const keys=new Set(payments.map(key));
  if(keys.size!==payments.length||keys.size!==billedByKey.size||payments.some(p=>!billedByKey.has(key(p))||Math.abs(billedByKey.get(key(p))-cents(p.bruto))>2))return fail("Pagamentos sem correspondência com faturamento");
  if(sum(payments,"pago")!==cents(res.pagos))return fail("Pagamentos acumulados não conciliados");
  return {ok:true,estoque:sum(rows,"debito")/100};
}
function competenciasConsecutivas(a,b){
  const idx=k=>String(k).includes("-")?Number(String(k).slice(0,4))*12+Number(String(k).slice(5)):Number(k);
  return idx(b)-idx(a)===1;
}

async function load(){
  const snapshot=window.DAF_DATA;
  const validacao=validarSnapshot(snapshot);
  if(!validacao.ok){
    debtRows=[];billed2026Rows=[];
    $("dataAlert").textContent="Base DAF indisponível para conferência: "+validacao.reason+".";
    $("dataAlert").hidden=false;
    console.error("HUB COMLURB:",validacao.reason);
    return;
  }
  debtRows=snapshot.registros.map(r=>({
    secretaria:String(r.secretaria||"Não informada"),service:standardService(r.servico),
    unit:standardUnit(r.unidade),year:Number(r.ano)||0,
    month:MONTHS[String(r.mes||"").toLowerCase()]||0,
    billed:Number(r.bruto)||0,paid:Number(r.pago)||0,paidProvided:r.pago!=null,
    debt:Number(r.debito)||0,contract:r.contrato,note:r.nf,type:"",launches:1
  }));
  billed2026Rows=snapshot.faturamentoDetalhado.map(r=>{
    const service=standardService(r.servico);
    return {secretaria:SERVICE_SECRETARY[service]||"Não informada",service,
      unit:standardUnit(r.unidade),year:2026,month:Number(r.mes),
      billed:Number(r.valor)||0,paid:0,paidProvided:false,debt:0,launches:0,type:""};
  });
  payment2026Rows=snapshot.pagamentosAcumulados.map(r=>{
    const service=standardService(r.servico);
    return {secretaria:SERVICE_SECRETARY[service]||"Não informada",service,unit:standardUnit(r.unidade),paid:r.pago};
  });
  const actual=totals(billed2026Rows).billed;
  const expected=Number(snapshot.resumo?.faturamento);
  if(!Number.isFinite(expected)||expected<=0||Math.abs(actual-expected)>0.05){
    $("dataAlert").textContent="Inconsistência no faturamento da base DAF. Indicadores indisponíveis até conferência.";
    $("dataAlert").hidden=false;
    console.error("HUB COMLURB: divergência no faturamento.",actual,expected);
    debtRows=[];billed2026Rows=[];return;
  }
  $("dataAlert").hidden=true;
  populateCascade();render();
}

function selectExercise(year){
  selectedDebtYear=year||null;
  selectedDebtPosition=null;
  queryUnit=null;
  queryCompetence=null;
  populateCascade();
  render();
}

function init(){
  Chart.defaults.font.size=13;
  Chart.defaults.font.family="Segoe UI, Arial, sans-serif";
  Chart.defaults.color="#c9daed";
  Chart.register(valueLabelsPlugin);
  HUB.header.render("header",{systemLabel:"HUB COMLURB · INTELIGÊNCIA OPERACIONAL",title:"Performance dos Contratos de Receita",subtitle:"Gestão financeira | DAF",homeLabel:"Voltar ao HUB"});HUB.footer.render("footer");
  document.querySelectorAll("[data-period]").forEach(btn=>btn.addEventListener("click",()=>{period=btn.dataset.period;selectedDebtPosition=null;selectedBilledMonth=null;selectedDebtYear=null;queryService="";queryUnit=null;queryCompetence=null;document.querySelectorAll("[data-period]").forEach(b=>b.classList.toggle("active",b===btn));$("secretaryFilter").value="";$("monthFilter").value="";populateCascade();render();}));
  $("secretaryFilter").addEventListener("change",()=>{selectedDebtPosition=null;selectedBilledMonth=null;queryUnit=null;queryCompetence=null;populateCascade();render();});
  $("exerciseFilter").addEventListener("change",()=>selectExercise(numeric($("exerciseFilter").value)));
  $("monthFilter").addEventListener("change",()=>{selectedDebtPosition=null;selectedBilledMonth=null;queryUnit=null;queryCompetence=null;render();});
  $("clearFilter").addEventListener("click",()=>{selectedDebtPosition=null;selectedBilledMonth=null;selectedDebtYear=null;queryService="";queryUnit=null;queryCompetence=null;$("secretaryFilter").value="";$("monthFilter").value="";period="2026";document.querySelectorAll("[data-period]").forEach(b=>b.classList.toggle("active",b.dataset.period==="2026"));populateCascade();render();});
  $("openResult").addEventListener("click",()=>{$("resultDialog").showModal();render();});
  $("closeResult").addEventListener("click",()=>$("resultDialog").close());
  $("resultDialog").addEventListener("close",()=>{selectedDebtPosition=null;selectedBilledMonth=null;});
  $("rankingBack").addEventListener("click",()=>{selectedDebtPosition=null;render();});
  $("trendBack").addEventListener("click",()=>{selectedBilledMonth=null;selectExercise(null);});
  $("openServiceDebt").addEventListener("click",()=>openQuery());
  $("toggleDetails").addEventListener("click",()=>{const open=$("detailWrap").classList.toggle("open");$("toggleDetails").textContent=open?"Recolher dados":"Explorar dados";$("toggleDetails").setAttribute("aria-expanded",String(open));});load();
}
document.addEventListener("DOMContentLoaded",init);

// DAF consolidation: keeps the existing operational view and expands the historical diagnosis in place.
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.getElementById('dafExpand'),wrap=document.getElementById('dafFrameWrap'),frame=document.getElementById('dafFrame');
 if(!btn||!wrap||!frame)return;
 function toggle(open){wrap.hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Recolher análise estratégica':'Abrir análise estratégica';if(open&&!frame.src)frame.src=frame.dataset.src;}
 btn.addEventListener('click',()=>toggle(wrap.hidden));
 if(location.hash==='#inteligencia-daf'){toggle(true);document.getElementById('inteligencia-daf').scrollIntoView();}
 window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==frame.contentWindow)return;const d=event.data;if(d&&d.type==='daf-resize'&&Number.isFinite(d.height)){frame.style.height=Math.min(16000,Math.max(500,d.height+16))+'px';}});
});
