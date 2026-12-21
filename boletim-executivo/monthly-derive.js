(function(root){"use strict";
function derive(d,editorial,atualizacao){
 if(!d||!/^\d{4}-(0[1-9]|1[0-2])$/.test(d.competencia)||!editorial||typeof editorial.headline!=="string"||JSON.stringify(editorial.highlights)!=='["ouvidorias-operacionais","etrs","faturamento"]')throw Error("Fechamento indisponível");
 if(atualizacao){
  if(atualizacao.schema!==1||atualizacao.estado!=="atualizacao_parcial"||!/^\d{4}-\d{2}$/.test(atualizacao.competencia))throw Error("Atualização parcial inválida");
  const u=atualizacao,c=u.citizen,t=u.dte.etr,fmt=v=>Number.isFinite(v)?(v<0?"−":v>0?"+":"")+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%':'Pendente',delta=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b>0?(a/b-1)*100:null;
  return {competencia:'Novembro de 2026 · atualização parcial',headline:'Maior demanda do 1746, menor incidência de ouvidorias e queda no recebimento das estações.',values:[fmt(delta(c.omb,c.priorOmb)),fmt(delta(t.current,t.previous)),'Pendente'],references:['Novembro de 2026 × novembro de 2025','Novembro de 2026 × outubro de 2026','Faturamento de novembro ainda não disponível'],improved:false};
 }
 const [year,month]=d.competencia.split("-").map(Number),dt=new Date(Date.UTC(year,month-1,1)),months=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],abbr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
 const label=(y,m)=>months[m-1]+" de "+y,cap=s=>s[0].toUpperCase()+s.slice(1),relative=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b>0?(a/b-1)*100:null;
 const fmt=n=>n===null?"Sem informação":(n<0?"−":n>0?"+":"")+Math.abs(n).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})+"%";
 const etr=d.dte?.find(x=>x.sourceRow===9&&x.unit==="t"),f=d.finance?.months?.find(x=>x.mes===abbr[month-1]),o=relative(d.citizen?.omb,d.citizen?.priorOmb),t=relative(etr?.oct,etr?.sep);
 return {competencia:cap(label(year,month)),headline:editorial.headline,values:[fmt(o),fmt(t),Number.isFinite(f?.valor)?"R$ "+(f.valor/1e6).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})+" mi":"Sem informação"],references:["Em relação a "+label(year-1,month),"Em relação a "+label(month===1?year-1:year,month===1?12:month-1),cap(label(year,month))],improved:o!==null&&o<0};
}
root.HUB_MONTHLY_DERIVE=derive;
})(window);
