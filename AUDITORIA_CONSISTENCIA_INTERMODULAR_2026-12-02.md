# Auditoria de consistência intermodular | 02/12/2026

Referência de código: 2984153039fb7ca4e8bd9e260e41b00239cbd867. Escopo: snapshot de outubro do Boletim, cubos vigentes, totais históricos de Pessoas, documentação e baseline. Não houve nova leitura autenticada de planilhas, auditoria de microdados, execução de regressão ou teste de navegador.

## Conferências diretas

| Controle | Resultado | Evidência |
|---|---|---|
| Chamados outubro 2025/2026 | 21.652 / 24.120, iguais ao snapshot | chamados-1746/chamados_cube.js |
| Ouvidorias operacionais outubro 2025/2026 | 2.697 / 2.267, iguais ao snapshot | ouvidoria/ouvidoria_cube.js |
| Limpeza, diferença de chamados | +2.587, igual ao texto do Boletim | cubo outubro |
| Remoção Gratuita, ouvidorias | 799 / 483, igual ao texto do Boletim | cubo outubro |
| Acumulados oficiais dos cubos | Chamados 278.807; ouvidorias 32.587 | cubos, janeiro a outubro |
| Corte 1746 | 11/11/2026; republicação 16/11 aprovada 17/11; congelado até outubro | data-cutoff.json dos dois módulos |
| Pessoas outubro | Quadro 18.513, afastados 1.742, restrição 4.512, temporários 962, efetivos com restrição 4.055: iguais ao arquivo de conferência histórica | pessoas/totais-2026-10-26.json |
| Pessoas, composição das situações | 11.073 + 1.186 + 4.512 + 1.742 = 18.513 | snapshot |
| Pessoas, total de garis e taxa | 11.819 + 962 = 12.781; 4.055 / 11.819 = 34,3% | snapshot |
| E06 | 12 séries regionais, 11 atingiram; Zona Oeste I 82,35% versus 85%; E06=0 | snapshot SARC e AR |
| Receita, soma mensal | R$ 222.449.536,44, coincide com faturamento acumulado | snapshot financeiro |
| Tratores de corte | 84,69635627530364% para 57,449392712550605%; variação −27,2 p.p. | snapshot e baseline, linha 184 DTE |

## Ressalvas e encaminhamentos

| Prioridade | Achado | Encaminhamento |
|---|---|---|
| Alta | SARC no snapshot: Solicitações 1746 = 24.110, contra 24.120 do cubo; Solicitações Ouvidoria = 2.436, contra 2.267 operacionais; Empregados Afastados = 1.738, contra 1.742 da fotografia SIPE de 26/10. | Não presumir equivalência de universo ou corte. Conciliar fontes e definições antes de eventual retificação. |
| Alta | Receita: snapshot registra pagos R$ 170.091.311,28; README do painel informa ausência da fonte 2026. | Identificar origem e universo de pagos; não alterar painel sem evidência. |
| Média | Receita: faturamento menos retenções menos pagos = R$ 25.184.314,13, contra débito informado de R$ 25.184.312,06; diferença R$ 2,07. | Não presumir identidade contábil; conferir fonte e grão. |
| Alta | Nota interna E06 contém expressão histórica “meta perdida”. | Regra vigente em PADRAO_GOVERNANCA_DADOS.md prevalece: não atingida no acumulado não significa inviável. Ajuste futuro do snapshot somente com controle de versão histórica. |
| Alta | Acumulação SARC de percentuais permanece sem comprovação. | Preservar acumulado oficial; solicitar memória de cálculo. |
| Média | Documentos históricos de 1746 anteriores à republicação apresentam 24.116 e 2.213. | Preservar evidências históricas; identificar supersessão pelo corte aprovado de 17/11. |
| Média | Precisão integral futura dos equipamentos depende de rota pública validada. | Preservar correção homologada de setembro/outubro. |
| Média | IPL e Governança: não houve confronto integral de séries com fontes autenticadas nesta rodada. | Ampliar auditoria de origem e catálogo. |

Não substituir outubro pela SIPE de dezembro. Nenhuma mudança de código ou de base autorizada por esta auditoria. As diferenças de fontes não são erros confirmados sem comprovação de universo e corte.

## Complemento: conciliação financeira autenticada

A fonte de pagos foi localizada na Visão Geral 2026; os cinco totais financeiros coincidem com o Boletim. A diferença aritmética de R$ 2,07 existe na fonte, sem causa comprovada. Ver [relatório DAF](balanco-receita/AUDITORIA_DAF_2026-12-02.md). Este complemento supera a pendência de identificação da fonte, não a necessidade de validar eventual integração ao painel.

## Complemento: leitura autenticada do SARC

[Conciliação SARC × bases especializadas](AUDITORIA_SARC_BASES_ESPECIALIZADAS_2026-12-02.md): diferenças de outubro e totais Jan-Out confirmadas. A coluna Acumulado de solicitações e afastados coincide com média arredondada, não soma. Universo e corte ainda não comprovados; taxa de gravidade acumulada zero exige esclarecimento. Nenhuma retificação.

## Complemento: integração de 03/12/2026

DAF: commit [578cac8](https://github.com/urbanflowrio/COMLURB/commit/578cac896ef65a6b727c9cffa70f741c446b5cbf), 59 posições de pagamentos acumulados conciliadas, integração à tabela e publicação Pages confirmada. Home × Boletim: commit [38febe4](https://github.com/urbanflowrio/COMLURB/commit/38febe4a1bed5ad72840ba7fb3c63927dcfe6e44), snapshot compartilhado e três destaques recalculados sem mudança de valor. Ver [dicionário](DICIONARIO_INDICADORES.md) para regras de consumo e limites. Os testes específicos foram criados, não executados nesta rodada; regressão e validação visual permanecem pendentes. Nenhum fechamento histórico retificado.
