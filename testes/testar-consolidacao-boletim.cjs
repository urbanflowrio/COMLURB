'use strict';
const assert=require('node:assert/strict'),{inspect,finance,reconcile}=require('../automacao/consolidar-boletim.cjs');
const {combine}=require('../automacao/relatorio-integrado.cjs');
const r=inspect();assert.deepEqual(r.erros,[]);
assert.equal(r.competencia,'2026-11');assert.equal(r.componentes.finance.estado,'calculado_referencia_anterior');assert.equal(r.componentes.finance.referencia,'2026-10');assert(r.pendencias.includes('Financeiro da competência'));assert.equal(r.componentes.citizen.estado,'calculado');assert.equal(r.componentes.people.estado,'conciliado');assert.equal(r.componentes.people.data,'2026-12-01');
assert.deepEqual(r.componentes.citizen.dados,{calls:30819,priorCalls:22724,omb:2757,priorOmb:2656});assert.equal(r.componentes.finance.dados.pagos,170091311.28);
assert.throws(()=>finance({corte:'outubro/2026'},'2026-11'));
const f=r.componentes.finance.dados,c=r.componentes.citizen.dados;
assert.deepEqual(reconcile({finance:f,citizen:{...c,omb:0}},f,c),['citizen.omb']);
const ref={erros:[],modulos:[],alertas:[]},ch={chamados:{errors:[]},ouvidorias:{errors:[]}};
assert.equal(combine(ref,ch,r).publicacao_autorizada,false);
assert.equal(combine({...ref,erros:['teste']},ch,r).estado,'reprovado');
console.log('Consolidação parcial e relatório integrado: controles aprovados');

const {validateCutoff} = require('../automacao/validar-1746.cjs');
const corteVirada = {
 competencia_mais_recente: '2026-12', data_corte: '2027-01-04',
 fechamentos_congelados_ate: '2026-12', situacao_tecnica: 'publicado',
 referencia_aprovacao: 'Fechamento aprovado'
};
assert.doesNotThrow(() => validateCutoff(corteVirada));
assert.throws(() => validateCutoff({...corteVirada, data_corte: '2027-02-29'}), /data inválida/);
assert.throws(() => validateCutoff({...corteVirada, data_corte: '2026-11-30'}), /anterior/);
assert.throws(() => validateCutoff({...corteVirada, fechamentos_congelados_ate: '2026-11'}), /congelamento/);
assert.throws(() => validateCutoff({...corteVirada, referencia_aprovacao: ''}), /aprovação/);
assert.doesNotThrow(() => validateCutoff({
 ...corteVirada, competencia_mais_recente: '2027-01',
 situacao_tecnica: 'candidato', referencia_aprovacao: ''
}));

const {prepareCandidate}=require('../automacao/consolidar-boletim.cjs');
const candidato=prepareCandidate('2026-11');
assert.deepEqual(candidato.erros,[]);
assert.equal(candidato.componentes.financeiro.estado,'pendente');
assert.equal(candidato.componentes.financeiro.referencia,'2026-10');
assert.equal(candidato.componentes.pessoas.estado,'pendente');
assert.equal(candidato.componentes.pessoas.referencia,'2026-12-01');
assert.deepEqual(candidato.componentes.canais1746.dados,{calls:30819,priorCalls:22724,omb:2757,priorOmb:2656});
assert.equal(candidato.publicacao_autorizada,false);
assert.throws(()=>prepareCandidate('2026-13'));
