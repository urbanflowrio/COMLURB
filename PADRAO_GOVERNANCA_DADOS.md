# HUB COMLURB | Padrão de governança dos dados

Versão 1.0. Data: 15 de setembro de 2026.

## Registro mínimo obrigatório

Toda fonte incorporada ao HUB deve possuir:

| Campo | Regra |
|---|---|
| Módulo | Nome igual ao catálogo oficial |
| Proprietário do dado | Área responsável pela origem e pela autorização do número |
| Responsável técnico | Pessoa que mantém a integração |
| Origem canônica | Um único arquivo ou endereço oficial |
| Competência mais recente | Formato `AAAA-MM` para dados mensais |
| Data de corte | Formato `AAAA-MM-DD` |
| Frequência prevista | Mensal, semanal, diária ou sob demanda |
| Última leitura bem-sucedida | Data e hora da carga efetivamente concluída |
| Situação da qualidade | Validado, com ressalva, indisponível ou não avaliado |
| Regra de retificação | Como alterações retroativas serão autorizadas e registradas |
| Evidência | Relatório, teste, conciliação ou responsável que aprovou |

## Origem única

1. Uma base publicada deve existir em apenas um caminho canônico.
2. Painéis, testes e documentação devem apontar para essa origem.
3. Cópias para contingência precisam ser identificadas como snapshot, com competência e data de geração.
4. Cópias sem referência, competência ou finalidade não podem permanecer como fonte alternativa.
5. Arquivos de Chamados e Ouvidoria são canônicos nas próprias pastas dos módulos.
6. O cadastro territorial canônico é `territorial/data/unidades_comlurb.csv`.

## Competência e data de corte

Competência informa o período representado pelo dado. Data de corte informa quando a extração foi encerrada. Os dois campos não são equivalentes.

Quando um módulo combina fontes com competências diferentes, a interface deve informar a defasagem e não pode apresentar o conjunto como se todas as fontes estivessem atualizadas no mesmo mês.

## Qualidade

| Situação | Critério mínimo |
|---|---|
| Validado | Fonte carregada, estrutura conferida, totais conciliados e filtros testados |
| Com ressalva | Dado utilizável, mas com limitação descrita e impacto conhecido |
| Indisponível | Fonte ausente ou falha. Valor anterior não pode aparecer como atual |
| Não avaliado | Não existe evidência suficiente para declarar qualidade |

Ausência de valor não deve ser convertida automaticamente em zero.

## Fechamento mensal

1. Preservar competências oficialmente fechadas.
2. Acrescentar a nova competência sem reprocessamento silencioso.
3. Registrar qualquer retificação retroativa com motivo, impacto, responsável e data.
4. Publicar juntos o painel, a base canônica, o cubo derivado e o arquivo de corte quando houver dependência entre eles.

## Bibliotecas externas

Versões aprovadas nesta baseline:

| Biblioteca | Versão |
|---|---:|
| Papa Parse | 5.4.1 |
| Chart.js | 4.4.7 |
| Leaflet | 1.9.4 |
| Leaflet.heat | 0.2.0 |

Não usar endereço sem versão explícita. Mudanças de versão exigem regressão antes da publicação.


## Viabilidade matemática de metas anuais (regra permanente, 01/12/2026)

Aplicável a todos os módulos do HUB que exibam metas anuais. A leitura de viabilidade é distinta do status de cumprimento no acumulado e da apuração contratual do bônus.

- Metas de produção por soma: média realizada = acumulado / meses fechados; produção média necessária = max(0, meta anual - acumulado) / meses restantes. Comparar ritmos sem afirmar impossibilidade na ausência de um limite operacional comprovado.
- Metas percentuais por média aritmética mensal, SOMENTE quando a metodologia estiver comprovada: necessário = (12 × meta - meses fechados × acumulado) / meses restantes. Para um indicador de maior valor desejável limitado a 100%, necessário superior a 100% implica **Meta inviável**; igual a 100% implica possibilidade no limite. Classificar antes de arredondar. Para dezembro fechado, comparar diretamente o resultado final, sem dividir por zero.
- Para taxas de razão acumulada: sejam N o numerador acumulado, D o denominador acumulado, F o denominador dos meses restantes e M a meta em proporção. Taxa necessária = [M(D+F)-N]/F. Exigir F positivo e comprovado para uma conclusão definitiva; se F for estimado, rotular cenário. Para uma meta abaixo do limite e denominador futuro desconhecido, não classificar como perdida. Volume futuro mínimo com 100% de sucesso = (MD-N)/(1-M), quando M < 1 e MD > N. Essa expressão pressupõe base acumulada fixa e novos casos sem revisão retroativa.
- Não inferir média simples a partir do campo Tipo_Acumulado=MÉDIA ou de AVERAGEIFS sobre acumulados já preenchidos. Conferir fórmula de origem ou memória de cálculo, numeradores, denominadores e possibilidade de revisões. Sem confirmação: "Viabilidade não determinada"; cenário de média simples pode aparecer explicitamente rotulado, nunca como conclusão oficial.
- E06: aplicar viabilidade individual por região. Exigir 12 séries válidas da mesma competência; excluir agregado Subprefeituras e Remoção Gratuita. Uma região comprovadamente inviável implica inviabilidade global; não compensar regiões. Antes do fechamento, E06=0 indica meta ainda não atingida, não perda definitiva.
- Exibir nomes completos, percentuais com uma casa decimal e valores brutos nos cálculos. Não duplicar competência no título do módulo do boletim. Usar laranja para performance abaixo da meta. Não modificar status de bônus com base em cenário.
- Evidência de 01/12/2026: SARC, aba geral (gid 1044100274), H:Q meses Jan-Out, T acumulado, U meta; T1325 poda = 80,1, média mensal = 81,07; T1334 Zona Oeste I = 82,35, média = 81,233; T1319 recuperação = 4,7, média = 4,69. Células T são valores, não fórmulas. AR_2026!M5 e M3 recuperam o acumulado da aba geral, não calculam a média dos meses. Logo a metodologia de origem permanece não comprovada. Fonte: https://docs.google.com/spreadsheets/d/1UY51_jeu1as503ckKOsi_tqHgaBu9innbcMBXKjA_mQ/edit#gid=1044100274 . Cenários de média simples usando o acumulado oficial: poda 169,5%; Zona Oeste I 98,25%; recuperação -0,7% (zero seria suficiente nesse cenário). Não publicar esses cenários como fatos oficiais. A divergência impede classificação definitiva.

## Decisão aprovada em 01/12/2026 — Modelo 14 e nomenclatura
- Boletim, Acordo de Resultados: modelo 14, duas colunas, sem barras de produção ou de regiões, valores realizados/metas e média mensal/necessário por mês; desempenho em linhas, um único insight de fechamento, sem repetição da competência no cabeçalho. Nomes completos dos indicadores.
- Meta atingida: resultado dentro ou acima da meta, indicando acumulado quando o exercício está aberto. Meta alcançável: possibilidade matemática demonstrada. Meta em risco: exige aceleração relevante (ritmo necessário superior ao realizado é sinal gerencial, não impossibilidade). Meta inviável: impossibilidade matemática comprovada; substitui a expressão “Meta perdida”. Não alterar apuração oficial ou bônus por cenário.
- Performance de atendimento e recuperação: acompanhar somente os números oficiais enquanto a metodologia do acumulado não estiver comprovada. Usar laranja e “Abaixo da meta” quando pertinente, sem estimar percentual necessário nem classificar inviabilidade. E06 mantém regra 12/12, sem compensação. No fechamento definitivo, distinguir meta não atingida de inviabilidade antecipada.
- Implementação visual do boletim: commit 1432555d6c9d888ca65996446a9a2d62060f92bb. Revisão dos demais painéis e teste visual publicado ainda pendentes.

## Decisão aprovada em 01/12/2026 — Total de garis e identidade visual
- Total de garis = garis efetivos + garis temporários, no mesmo universo e data de referência. Apresentar o total e discriminar ambas as parcelas. Participação dos garis no quadro = total de garis / quadro total de pessoal × 100. Não confundir todos os empregados temporários com garis temporários. Não estimar categoria ausente; se uma parcela não estiver disponível, não apresentar a soma como total validado.
- Garis efetivos com restrição permanece indicador específico: numerador de garis efetivos com registro de restrição / total de garis efetivos × 100. Não ampliar o denominador para temporários. Preservar conciliação dos desligados, categorias cadastrais, privacidade e supressão estatística.
- Padrões visuais 11.1 a 11.7 aprovados e registrados em [PADRAO_IDENTIDADE_VISUAL.md](PADRAO_IDENTIDADE_VISUAL.md). Aplicação seletiva, sem alterar funcionalidades ou modelos aprovados. Demais propostas da consolidação pendentes de aprovação.
- Registro de decisão não equivale a recálculo da base, alteração dos painéis ou homologação. A incorporação dos agregados de garis e a aplicação visual nos painéis devem ser verificadas na etapa de implementação.

## Evidência de homologação e revisão de competências

Registre separadamente fonte original independente, classificação, congelamento, conciliação planilha/HUB, indicadores e insights, teste funcional e inspeção visual da versão efetivamente publicada. Testes de identidade, referências obtidas do próprio cálculo e repetições de um controle continuam úteis para regressão e devem ser identificados como consistência interna. Uma competência já fechada lê a fotografia congelada mesmo quando selecionada para consulta. Revisões ficam rastreáveis por recorte mesmo quando o saldo agregado é zero. Quando aumentos e reduções compensam o saldo, apresente os movimentos absolutos. Para taxas combine comparabilidade, universo, validade dos denominadores e volume. Aplique essas regras também na revisão dos módulos de Pessoas, Financeiro, Boletim, AR e Operação Urbana, preservando as fontes e os acumulados oficiais.
