# HUB COMLURB | Dicionário de indicadores — inventário inicial

Versão 0.3, 03/12/2026. Consolidação documental intermodular. Referência de código: `38febe4a1bed5ad72840ba7fb3c63927dcfe6e44`.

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
| OPE-002 | Resíduos recebidos nas ETRs | Volume oficial recebido nas ETRs | t | Mensal | Contextual | Operação, Home, Boletim | DTE linha 9; Home compara mês anterior |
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
| REC-001 | Faturamento bruto | Soma dos valores faturados no exercício e filtros aplicáveis | R$ | Mensal e acumulado | Contextual | Receita, Home, Boletim | Excluir Total/Total Geral; Home usa apenas mês do fechamento |
| REC-002 | Valor líquido pago | Valor informado pela fonte financeira | R$ | Conforme exercício e fonte | Contextual | Receita, Boletim | Visão Geral 2026 E73 e A5:F73; pagamentosAcumulados no snapshot DAF, integrados à tabela por serviço/unidade; não mensal; teste funcional pendente |
| REC-003 | Débito líquido | Débito identificado na base padronizada | R$ | Estoque por referência/exercício | Contextual | Receita, Boletim | Não derivar de faturamento menos pago |
| REC-004 | Serviços com débito identificado | Contagem de serviços com débito identificado nos filtros | serviços | Fotografia | Contextual | Receita | Não é taxa de inadimplência |
| REC-005 | Débito de exercícios anteriores | Estoque total − débito atual, se universos conciliados | R$ | Fotografia | Contextual | Boletim | Não somar fontes de grãos incompatíveis |

## Relacionamento com o Cidadão

Fonte: Cubos chamados-1746/chamados_cube.js e ouvidoria/ouvidoria_cube.js; bases oficiais privadas.

Evidência documental: [Auditoria outubro](auditoria/1746-out2026/AUDITORIA_BOLETIM_1746_OUT2026.md).

| ID documental | Indicador | Conceito / regra | Unidade | Recorte / acumulação | Sentido | Módulos | Limite |
|---|---|---|---|---|---|---|---|
| CID-D001 | Chamados | Contagem agregada oficial de demandas do canal | registros | Mensal e acumulado fechado | Contextual | Chamados, Inteligência 1746, Boletim | Não é desempenho de atendimento |
| CID-D002 | Ouvidorias operacionais | Contagem da série operacional após exclusão de registros internos PCO | registros | Mensal e acumulado fechado | Contextual | Ouvidorias, Inteligência 1746, Home, Boletim | Preservar base institucional e regra auditável |
| CID-D003 | Ouvidorias institucionais | Contagem institucional incluindo PCO conforme fonte | registros | Mensal e acumulado fechado | Contextual | Documentação de conciliação institucional | Não apresentar como ouvidorias operacionais; não publicar como destaque do HUB |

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
| SARC-002 | Solicitações Ouvidoria | Resultado oficial linha 1296 | registros | Mensal; acumulado coincide com média arredondada | Menor conforme fonte | Governança | Não equivale a CID-D002; PCO explica numericamente 1.741 registros Jan-Out/2026; identidade de protocolos não comprovada |
| SARC-003 | Empregados Afastados | Resultado oficial linha 471 | pessoas | Mensal; acumulado coincide com média arredondada | Menor conforme fonte | Governança | Não confundir com fotografia SIPE PES-006 |
| SARC-004 | Absenteísmo | Resultado oficial linha 141; fórmula de origem a confirmar | % | Mensal e acumulado oficial | Menor conforme fonte | Governança | Não confundir com afastamento cadastral |
| SARC-005 | Absenteísmo - Gerenciável | Resultado oficial linha 261; fórmula de origem a confirmar | % | Mensal e acumulado oficial | Menor conforme fonte | Governança, Boletim | Universo e denominador pendentes |
| SARC-006 | Acidente de Trabalho – Típico | Resultado oficial linha 262 | registros | Mensal; acumulado coincide com soma | Menor conforme fonte | Governança, Boletim | Não inferir taxa |
| SARC-007 | Acidente de Trabalho – Trajeto | Resultado oficial linha 465 | registros | Mensal; acumulado coincide com soma | Menor conforme fonte | Governança | Não somar com taxa |
| SARC-008 | Taxa de Frequência de Acidentes | Resultado oficial linha 466 | % (cadastro SARC) | Mensal e acumulado oficial | Menor conforme fonte | Governança | Unidade e fórmula precisam confirmação |
| SARC-009 | Taxa de Gravidade de Acidentes | Resultado oficial linha 469 | Num. (cadastro SARC) | Mensal e acumulado oficial | Menor conforme fonte | Oculto no painel de Governança | Indicador sem acompanhamento. Fórmula em branco até definição oficial; valor da fonte preservado |

## Pendências de auditoria e ampliação

| Prioridade | Item | Evidência necessária |
|---|---|---|
| Crítica | Acumulação de performance e recuperação SARC | Memória de cálculo oficial, numeradores e denominadores, possibilidade de revisões; não estimar inviabilidade |
| Alta | Valor líquido pago 2026 | 59 posições conciliadas; integração publicada no commit 578cac8; execução do teste específico e conferência visual pendentes |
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

## Contrato documental de integração intermodular (03/12/2026)

O dicionário mantém seus 59 IDs. Os IDs do inventário SARC pertencem a outro namespace documental; não cruzar por igualdade de código (ex.: SARC-001 tem significados distintos). Cruzar por nome oficial, linha, exercício, recorte e unidade. A responsabilidade funcional permanece conforme a matriz oficial; os destinos abaixo são analíticos, não atribuições administrativas novas. O IPR permanece fora desta etapa.

| IDs deste dicionário | Origem de referência / arquivo de consumo | Consumidores e regra de integração |
|---|---|---|
| PES-001 a PES-013, PES-017 | SIPE e desligados privados; pessoas/dados-pessoas.js | Pessoas vigente e Boletim histórico; mesma fotografia para comparação; não substituir outubro por dezembro |
| PES-014 a PES-016 | pessoas/movimentacao-dados.js | Pessoas; eventos deduplicados, não estoque |
| GOV-001 a GOV-005 | SARC e fontes de horas extras conforme indicadores-gerais/data.js | Governança; respeitar cobertura e primeira fonte válida por competência |
| SARC-003 | SARC geral linha 471 | Monitoramento institucional; não substituir PES-006: outubro 1.738 vs 1.742 na SIPE de 26/10 |
| SARC-004 a SARC-009 | SARC geral linhas 141, 261, 262, 465, 466, 469 | Gestão Estratégica de Pessoas como destino temático; Boletim usa típicos e gerenciável; catálogo institucional preservado. Fórmulas e unidades de taxas pendentes; não afirmar integração no painel Pessoas sem comprovação de código |
| AR-D001 a AR-D006 | AR oficial e SARC; assets/components/hub-sources.js | AR e Boletim; E06 exige 12 regiões, sem compensação; acumulado oficial prevalece |
| OPE-001, OPE-003, OPE-004 | SARC geral linhas 664, 661, 1319 | Operação e Boletim; recuperação também AR E02; não recalcular acumulados de taxas |
| OPE-002 | DTE geral linha 9; snapshot.js dte | Operação, Boletim, Home; variação relativa mês contra mês anterior |
| OPE-005 a OPE-010 | DTE linhas 48, 193, 228, 238, 184 e SARC para lixo público conforme manual | Operação e Boletim; conferir fonte por indicador e precisão integral |
| REC-001 a REC-005 | DAF: Valores Faturados 2026, Visão Geral 2026, Base_Padronizada; balanco-receita/inteligencia/data.js | Receita e Boletim; Home apenas REC-001 mensal; REC-002 acumulado não distribuível por mês; estoque histórico separado |
| CID-D001, SARC-001 | chamados-1746/chamados_cube.js e SARC geral linha 666, respectivamente | Chamados, Inteligência 1746 e Boletim usam o cubo; SARC permanece institucional, sem substituição automática |
| CID-D002 | ouvidoria/ouvidoria_cube.js | Ouvidorias, Inteligência 1746, Boletim e Home; exclusivamente operacional; PCO excluída |
| CID-D003, SARC-002 | SARC geral linha 1296 e conciliação oficial | Evidência institucional restrita à conciliação; não usar como total operacional |
| IPL-D001 a IPL-D003 | SARC e avaliações territoriais | IPL; AR quando pertinente; não recalcular índice institucional a partir de amostra territorial |
| TER-D001 | territorial/data/unidades_comlurb.csv | Território; AP observada em registros não delimita atuação oficial; explicitar APs nas análises por gerência |

### Home e Boletim

Fonte compartilhada: [snapshot.js](boletim-executivo/snapshot.js), competência 2026-10; Home deriva CID-D002 (variação anual), OPE-002 (variação mensal) e REC-001 (faturamento mensal) por [monthly-derive.js](boletim-executivo/monthly-derive.js). Não é uma nova fonte primária. Preservar fotografia de outubro e registrar nova competência conjuntamente com textos e guarda do Boletim. Ausência de denominador ou valor não vira zero. Ver [manual](boletim-executivo/METODOLOGIA-E-PADRAO.md).

### Ressalvas que impedem homologação metodológica integral

- SARC: memória oficial de acumulação das taxas, gravidade T469 zero, fórmulas e unidades de segurança/absenteísmo.
- Chamados: diferença SARC menos cubo de -10 em outubro e -6 na soma Jan-Out; causa não comprovada.
- Afastados: diferença -4 no recorte de outubro; universo e corte não comprovados.
- DAF: diferença contábil de R$ 2,07 preservada; execução de regressão e conferência visual ainda pendentes.
- Responsáveis funcionais e datas de referência territorial a formalizar.

Esta revisão documenta regras e evidências existentes; não altera fórmulas, dados, interface, fonte primária ou homologação funcional.
