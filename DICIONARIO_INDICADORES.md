# HUB COMLURB | Dicionário de indicadores — inventário inicial

Versão 0.2, 02/12/2026. Complemento documental de conciliação SARC. Referência de código: `a811280528de4c7f402668f11c1541efaf53bf08`.

Inventário documental de 59 registros prioritários, baseado nas evidências vinculadas. Não é catálogo integral nem homologação independente. Identificadores locais novos são chaves documentais, não códigos oficiais do AR/SARC ou códigos da matriz original de propostas. Nenhuma alteração de fórmula, fonte, interface ou aprovação metodológica nova. Nome de exibição deve ser confirmado na fonte para os registros descritivos.

## Regras gerais

- Percentuais: razão × 100; denominador ausente ou zero exige tratamento conforme metodologia. Dado ausente ou suprimido não é zero.
- Variação absoluta = atual − referência; variação relativa = (atual / referência − 1) × 100, quando referência válida e não zero. Diferenças entre taxas em pontos percentuais. Comparar competências equivalentes e arredondar uma única vez.
- Periodicidade de atualização: fontes mensais por competência, Pessoas por extração e Território por atualização cadastral; frequência formal de cada fonte a confirmar. Não somar fotografias nem fazer média simples de razões sem comprovação.
- Sentido contextual não implica meta, melhora ou piora automática. Aplicar [governança](PADRAO_GOVERNANCA_DADOS.md), inclusive regra de viabilidade matemática, e [identidade visual](PADRAO_IDENTIDADE_VISUAL.md).
- Responsáveis funcionais: consultar [matriz](MATRIZ_OFICIAL_MODULOS.md); pendências não preenchidas por suposição.

## Pessoas

Fonte: SIPE e Listagem de Desligados privadas; agregados pessoas/dados-pessoas.js e pessoas/movimentacao-dados.js.

Evidência documental: [README](pessoas/README.md), [código](pessoas/pessoas.js).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| PES-001 | Quadro total | Contagem de vínculos do quadro após conciliação | pessoas | Fotografia na data de corte | Contextual | Pessoas, Boletim | Não somar fotografias |
| PES-002 | Garis efetivos | Contagem da família funcional gari efetivo | pessoas | Fotografia | Contextual | Pessoas, Boletim | Não equivale a todos os efetivos |
| PES-003 | Garis temporários | Contagem da família funcional gari temporário | pessoas | Fotografia | Contextual | Pessoas, Boletim | Não equivale a todos os temporários |
| PES-004 | Total de garis | PES-002 + PES-003, se ambas parcelas disponíveis | pessoas | Fotografia | Contextual | Pessoas, Boletim | Mesmo universo e referência |
| PES-005 | Participação dos garis no quadro | PES-004 / PES-001 × 100 | % | Fotografia | Contextual | Pessoas, Boletim | Denominador positivo |
| PES-006 | Afastados | Contagem de classificados como afastados na SIPE | pessoas | Fotografia | Contextual | Pessoas, Boletim | Não equivale a absenteísmo |
| PES-007 | Taxa cadastral de afastamento | PES-006 / PES-001 × 100 | % | Fotografia | Contextual | Pessoas | Não mede horas perdidas |
| PES-008 | Com restrição | Contagem de classificados com restrição | pessoas | Fotografia | Contextual | Pessoas, Boletim | Não equivale a indisponibilidade |
| PES-009 | Taxa cadastral de restrição | PES-008 / PES-001 × 100 | % | Fotografia | Contextual | Pessoas | Respeitar supressão |
| PES-010 | Garis efetivos com restrição | Contagem específica resGarisEf | pessoas | Fotografia | Contextual | Pessoas, Boletim | Não incluir temporários |
| PES-011 | Taxa de restrição entre garis efetivos | PES-010 / PES-002 × 100 | % | Fotografia | Contextual | Pessoas, Boletim | Não usar total de garis |
| PES-012 | Afastados há mais de 365 dias | Contagem de afastados com duração superior a 365 dias | pessoas | Fotografia | Contextual | Pessoas | Duração conforme cadastro |
| PES-013 | Participação de afastamentos superiores a 365 dias | PES-012 / PES-006 × 100 | % | Fotografia | Contextual | Pessoas | Não dividir pelo quadro |
| PES-014 | Admissões identificadas | Eventos dtexerc/DTEXERC deduplicados por matrícula e data de exercício | eventos | Anual, série observada desde 2018 | Contextual | Pessoas | Preservar readmissões |
| PES-015 | Desligamentos registrados | Eventos DTVAC até a referência SIPE | eventos | Anual, série observada desde 2018 | Contextual | Pessoas | Motivos FORMAVAC; supressão |
| PES-016 | Saldo observado de movimentação | PES-014 − PES-015 | eventos | Anual | Contextual | Pessoas | Não reconcilia automaticamente estoque |
| PES-017 | Participação de garis temporários | PES-003 / PES-004 × 100 | % | Fotografia | Contextual | Pessoas | Revisar equivalência de fam[1] e vinc[3] nos recortes; não alterar código |

## Governança

Fonte: SARC, aba Geral e fontes de horas extras conforme data.js.

Evidência documental: [README](indicadores-gerais/README.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| GOV-001 | Aderência | Indicadores dentro da meta / avaliáveis × 100 | % | Recorte selecionado | Maior, condicionado à cobertura | Governança | Não agregar atingimentos |
| GOV-002 | Cobertura | Indicadores avaliáveis / monitorados × 100 | % | Recorte selecionado | Maior | Governança | Abaixo de 50%: leitura insuficiente |
| GOV-003 | Percentual de atingimento | Valor informado na fonte tem prioridade; na ausência, resultado/meta ou meta/resultado conforme sentido | % | Recorte oficial | Maior | Governança | Tratamento explícito de zeros; não fazer média corporativa |
| GOV-004 | Hora Extra Realizada | Agregação por competência de Total_Horas_Extras ou equivalente | h | Mensal e acumulado | Sentido da fonte | Governança | Primeira fonte válida por competência; evitar duplicação |
| GOV-005 | Horas Domingos e Feriados Realizadas | Agregação de HE_Domingos_Feriados ou equivalente | h | Mensal e acumulado | Sentido da fonte | Governança | Primeira fonte válida por competência |

## Acordo de Resultados

Fonte: SARC e apuração oficial AR; registro hub-sources.js.

Evidência documental: [Memória](ar/MEMORIA.md), [Governança](PADRAO_GOVERNANCA_DADOS.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| AR-D001 | Produção acumulada | Resultado acumulado oficial do indicador de produção | unidade oficial | Soma quando comprovada | Conforme meta | AR, Boletim | Não somar linhas consolidadas e subordinadas |
| AR-D002 | Ritmo mensal realizado | Acumulado / meses fechados | unidade/mês | Exercício aberto | Contextual | AR, Boletim | Somente produção por soma |
| AR-D003 | Ritmo mensal necessário | max(0, meta anual − acumulado) / meses restantes | unidade/mês | Exercício aberto | Contextual | AR, Boletim | Sem divisão por zero; não prova impossibilidade |
| AR-D004 | Performance de Atendimento de Remoção de Resíduos em Logradouro | Resultado oficial por subprefeitura; fórmula de origem não comprovada | % | Mensal e acumulado oficial | Maior | AR, Boletim | Não confundir Remoção Gratuita |
| AR-D005 | Subprefeituras que atingiram a meta | Contagem de regiões com acumulado >= respectiva meta | regiões | Mesma competência | Maior | AR, Boletim | 12 séries válidas; excluir agregado |
| AR-D006 | Cumprimento global E06 | Atingida somente se AR-D005 = 12 de 12 | status | Apuração oficial | Atingida | AR, Boletim | Sem compensação; não confundir status aberto com perda definitiva |

## Operação Urbana

Fonte: SARC e relatório DTE; planilhas de frota e equipamentos.

Evidência documental: [Manual Boletim](boletim-executivo/METODOLOGIA-E-PADRAO.md), [Baseline](BASELINE_HOMOLOGACAO.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| OPE-001 | Resíduos coletados | Volume oficial de resíduos coletados | t | Mensal; acumulado oficial | Contextual | Operação, Boletim | Não presumir fechamento de fluxos |
| OPE-002 | Resíduos recebidos nas ETRs | Volume oficial recebido nas ETRs | t | Mensal | Contextual | Operação, Boletim | Escopo da fonte |
| OPE-003 | Resíduos desviados do aterro | Volume oficial desviado | t | Mensal | Contextual | Operação, Boletim | Escopo da fonte |
| OPE-004 | Índice de recuperação de resíduos | Valor mensal e acumulado oficial SARC; fórmula de origem a confirmar | % | Mensal e acumulado oficial | Maior conforme meta | Operação, AR, Boletim | Não inferir média simples |
| OPE-005 | Utilização da frota de coleta domiciliar | Peso coletado / capacidade estimada × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | DTE linha 48; capacidade positiva |
| OPE-006 | Utilização da frota de remoção de lixo público | Peso coletado / capacidade estimada × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | SARC na síntese; conciliar detalhe |
| OPE-007 | Utilização da frota de coleta seletiva | Peso coletado / capacidade estimada × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | DTE linha 193; período histórico codificado |
| OPE-008 | Utilização de pás carregadeiras (APs 1, 2 e 3) | Horas utilizadas / horas estimadas × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | DTE linha 228 |
| OPE-009 | Utilização de pás carregadeiras (APs 4 e 5) | Horas utilizadas / horas estimadas × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | DTE linha 238 |
| OPE-010 | Utilização de tratores de corte | Horas utilizadas / horas estimadas × 100 | % | Mensal; razão dos totais quando aplicável | Contextual | Operação, Boletim | DTE linha 184; preservar precisão bruta |

## Receita

Fonte: DAF: Valores Faturados 2026, Base_Padronizada e fontes do Boletim.

Evidência documental: [README](balanco-receita/README.md), [Manual](boletim-executivo/METODOLOGIA-E-PADRAO.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| REC-001 | Faturamento bruto | Soma dos valores faturados no exercício e filtros aplicáveis | R$ | Mensal e acumulado | Contextual | Receita, Boletim | Excluir Total/Total Geral |
| REC-002 | Valor líquido pago | Valor informado pela fonte financeira | R$ | Conforme exercício e fonte | Contextual | Receita, Boletim | Visão Geral 2026 E73; acumulado confirmado, não mensal; painel principal não consome o resumo |
| REC-003 | Débito líquido | Débito identificado na base padronizada | R$ | Estoque por referência/exercício | Contextual | Receita, Boletim | Não derivar de faturamento menos pago |
| REC-004 | Serviços com débito identificado | Contagem de serviços com débito identificado nos filtros | serviços | Fotografia | Contextual | Receita | Não é taxa de inadimplência |
| REC-005 | Débito de exercícios anteriores | Estoque total − débito atual, se universos conciliados | R$ | Fotografia | Contextual | Boletim | Não somar fontes de grãos incompatíveis |

## Relacionamento com o Cidadão

Fonte: Cubos chamados-1746/chamados_cube.js e ouvidoria/ouvidoria_cube.js; bases oficiais privadas.

Evidência documental: [Auditoria outubro](auditoria/1746-out2026/AUDITORIA_BOLETIM_1746_OUT2026.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| CID-D001 | Chamados | Contagem agregada oficial de demandas do canal | registros | Mensal e acumulado fechado | Contextual | Chamados, Inteligência 1746, Boletim | Não é desempenho de atendimento |
| CID-D002 | Ouvidorias operacionais | Contagem da série operacional após exclusão de registros internos PCO | registros | Mensal e acumulado fechado | Contextual | Ouvidorias, Inteligência 1746, Boletim | Preservar base institucional e regra auditável |
| CID-D003 | Ouvidorias institucionais | Contagem institucional incluindo PCO conforme fonte | registros | Mensal e acumulado fechado | Contextual | Ouvidorias | Não confundir com operacional |

## IPL

Fonte: SARC e avaliações territoriais.

Evidência documental: [Homologação](ipl/HOMOLOGACAO_TECNICA.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| IPL-D001 | Índice Padrão de Limpeza oficial | Valor mensal ou Acumulado oficial SARC | % | Mensal e acumulado oficial | Maior conforme meta | IPL, AR quando pertinente | Não recalcular com avaliações territoriais |
| IPL-D002 | Trechos abaixo da meta | Contagem deduplicada de bairro + logradouro + trecho abaixo da meta | trechos | Recorte de avaliações | Menor | IPL | Não confundir quantidade de avaliações |
| IPL-D003 | Reincidência | Trechos com duas ou mais avaliações no recorte; critérios adicionais a conferir no código | trechos | Recorte de avaliações | Contextual | IPL | Não interpretar como repetição de falha sem comprovar critério |

## Território

Fonte: territorial/data/unidades_comlurb.csv; assets/geojson/.

Evidência documental: [Revisão](territorial/REVISAO_TECNICA.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| TER-D001 | Unidades cadastradas | Contagem de unidades do cadastro canônico | unidades | Fotografia cadastral | Contextual | Território | Data de referência a formalizar |

## Indicadores complementares SARC (conferência autenticada de outubro)

Fonte: SARC geral, COMLURB consolidado. [Conciliação de 02/12](AUDITORIA_SARC_BASES_ESPECIALIZADAS_2026-12-02.md). Nomes e unidades conforme fonte; regras de acumulação abaixo descrevem o comportamento observado, não fórmulas de origem homologadas.

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| SARC-001 | Solicitações 1746 | Resultado oficial linha 666 | registros | Mensal; acumulado coincide com média arredondada | Menor conforme fonte | Governança | Não equivale automaticamente a CID-D001 |
| SARC-002 | Solicitações Ouvidoria | Resultado oficial linha 1296 | registros | Mensal; acumulado coincide com média arredondada | Menor conforme fonte | Governança | Não equivale a CID-D002; PCO e corte a conciliar |
| SARC-003 | Empregados Afastados | Resultado oficial linha 471 | pessoas | Mensal; acumulado coincide com média arredondada | Menor conforme fonte | Governança | Não confundir com fotografia SIPE PES-006 |
| SARC-004 | Absenteísmo | Resultado oficial linha 141; fórmula de origem a confirmar | % | Mensal e acumulado oficial | Menor conforme fonte | Governança | Não confundir com afastamento cadastral |
| SARC-005 | Absenteísmo - Gerenciável | Resultado oficial linha 261; fórmula de origem a confirmar | % | Mensal e acumulado oficial | Menor conforme fonte | Governança, Boletim | Universo e denominador pendentes |
| SARC-006 | Acidente de Trabalho – Típico | Resultado oficial linha 262 | registros | Mensal; acumulado coincide com soma | Menor conforme fonte | Governança, Boletim | Não inferir taxa |
| SARC-007 | Acidente de Trabalho – Trajeto | Resultado oficial linha 465 | registros | Mensal; acumulado coincide com soma | Menor conforme fonte | Governança | Não somar com taxa |
| SARC-008 | Taxa de Frequência de Acidentes | Resultado oficial linha 466 | % (cadastro SARC) | Mensal e acumulado oficial | Menor conforme fonte | Governança | Unidade e fórmula precisam confirmação |
| SARC-009 | Taxa de Gravidade de Acidentes | Resultado oficial linha 469 | Num. (cadastro SARC) | Mensal e acumulado oficial | Menor conforme fonte | Governança | Acumulado zero com meses positivos; apuração a esclarecer |

## Pendências de auditoria e ampliação

| Prioridade | Item | Evidência necessária |
|---|---|---|
| Crítica | Acumulação de performance e recuperação SARC | Memória de cálculo oficial, numeradores e denominadores, possibilidade de revisões; não estimar inviabilidade |
| Alta | Valor líquido pago 2026 | Fonte e acumulado conciliados em 02/12; integração ao painel e filtros ainda pendentes de decisão |
| Alta | Taxonomia de Papeleira e exclusões PCO | Mapa de padronização e conciliação histórica; não reprocessar competências fechadas |
| Alta | Garis temporários em recortes | Conferir equivalência entre família funcional e vínculo no gerador e agregados; não divulgar microdados |
| Alta | Inventário integral SARC e metas AR | Extrair catálogo oficial, nomes, unidades, códigos, metas e sentidos; não substituir códigos oficiais por IDs deste inventário |
| Alta | Acidentes típicos e absenteísmo gerenciável | Fórmulas, unidade, universo, fonte e acumulação oficial; manter separados da taxa cadastral |
| Média | IPL territorial, equipamentos complementares, clima e demais indicadores | Conferir implementação e fonte antes de incluir fórmulas |
| Média | Precisão futura dos equipamentos | Rota pública validada de valores integrais |
| Média | Data de referência territorial e responsáveis | Formalização pelas áreas |

A auditoria de outubro do 1746 e o manual do Boletim contêm valores históricos distintos em alguns subtipos. Não transportar números do manual sem conciliar a versão vigente e a fonte. Nenhum fechamento foi alterado por este inventário.

## Controle de manutenção

Acrescentar registros mediante evidência de origem e código; distinguir regra documentada, verificação independente e validação funcional. Registrar revisões, impacto e aprovação antes de modificar metodologia. Este inventário não recupera a matriz original de propostas de consolidação.

Conciliação financeira autenticada: [auditoria DAF de 02/12](balanco-receita/AUDITORIA_DAF_2026-12-02.md).


## Complemento: inventário da aba geral do SARC

Consultar [Inventário SARC de 02/12/2026](INVENTARIO_SARC_2026-12-02.md): 70 nomes cadastrados, 1.337 registros e classificação preliminar de natureza, eixo, vínculos AR e destino analítico. O inventário complementa os 59 registros deste dicionário; não somar as duas contagens. A presença de resultados não comprova metodologia, nem a classificação proposta constitui homologação funcional. Nenhuma alteração de indicadores ou fontes.

## Complemento: auditoria metodológica de 02/12/2026

Consultar [Auditoria metodológica](AUDITORIA_METODOLOGICA_INDICADORES_2026-12-02.md), com 41 séries consolidadas, testes diagnósticos de acumulação, fichas prioritárias e controles do AR. As hipóteses de cálculo não constituem definições oficiais. A origem das fórmulas permanece pendente de evidência funcional. Nenhum resultado foi alterado.
