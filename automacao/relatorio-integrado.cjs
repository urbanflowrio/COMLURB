'use strict';
// Agrega relatórios de CI, sem fontes privadas nem permissão de publicação.
const fs=require('node:fs');
function combine(refs,channels,bulletin,dynamic){
 const errors=[...refs.erros,...channels.chamados.errors,...channels.ouvidorias.errors,...bulletin.erros,...(dynamic?.errors||[])];
 return {schema:1,referencias:refs.modulos,alertas:[...refs.alertas,...(dynamic?.warnings||[])],controles:{chamados:channels.chamados,ouvidorias:channels.ouvidorias,boletim:bulletin,fontesDinamicas:dynamic||null},erros:errors,estado:errors.length?'reprovado':'controles_versionados_aprovados',publicacao_autorizada:false,pendencias:bulletin.pendencias,limites:['Não comprova execução com fontes reais privadas','Não substitui decisão de homologação','Não verifica a disponibilidade ao vivo das fontes dinâmicas']};
}
if(require.main===module){const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));const r=combine(read('competencias.json'),read('relatorio-1746.json'),read('relatorio-boletim.json'),read('relatorio-fontes.json'));console.log(JSON.stringify(r,null,2));if(r.erros.length)process.exitCode=1;}
module.exports={combine};
