# Revisão integrada do Relacionamento com o Cidadão | 03/12/2026

Referência: fechamento oficial outubro/2026, corte registrado 11/11/2026, republicação 16/11 aprovada 17/11. Preservados cubos, histórico e dados. Fontes: [Chamados](../../chamados-1746/chamados_cube.js), [Ouvidorias](../../ouvidoria/ouvidoria_cube.js), [Linha do Tempo](../../1746-timeline/cascade_data.js), [conciliação SARC](../../CONCILIACAO_SARC_1746_2026-12-02.md), [continuidade](CONTINUIDADE_E_FECHAMENTO_MENSAL.md).

## Controles
- 420 verificações de fechamento por canal (840 no total): somas de AP, gerência, bairro, filhos e série mensal disponíveis em cada resumo municipal e tipo, nos três períodos, ambos exercícios. Zero divergências.
- 44 comparações de totais da Linha do Tempo com cubos, por canal, exercício e competência (dez meses e acumulado). Zero divergências. Quatro valores do Boletim mensal coincidem.
- Chamados: outubro 24.120 vs 21.652; acumulado 278.807 vs 245.647. Ouvidorias exclusivamente operacionais: outubro 2.267 vs 2.697; acumulado 32.587 vs 28.192. PCO excluída; 1.741 registros conciliados na auditoria de 02/12, sem nova leitura de microdados nesta rodada.
- Corrigidos rótulos de corte para não afirmar data efetiva da extração de Chamados sem comprovante. Gerência de mapa identificada como cadastro cartográfico, sem substituir gerência ausente por superintendência. Sem mudanças de layout ou valores.

## APs observadas por gerência/unidade
Jan–Out/2026, registros positivos da Linha do Tempo. Não representa delimitação oficial de atuação, nem atribuição exclusiva de bairro; ausência de registros não implica ausência de atuação. LRS sem registros positivos de 2026. Não equiparar AP a superintendência; para análises futuras por gerência explicitar APs abrangidas no recorte selecionado.

| Gerência/unidade | APs Chamados 2026 | APs Ouvidorias operacionais 2026 |
|---|---|---|
| BG16F | AP4 | AP4 |
| BG16J | AP4 | AP4 |
| BG24B | AP4 | AP4 |
| BG24R | AP4 | AP4 |
| CG08T | AP2 | AP2 |
| CG09V | AP2 | AP2 |
| CG10R | AP3 | AP3 |
| CG12I | AP3 | AP3 |
| CG13M | AP3 | AP3 |
| CG13P | AP3 | AP3 |
| CG20G | AP3 | AP3 |
| FCZ | AP1, AP2, AP3, AP4, AP5 | AP1, AP2, AP3, AP4, AP5 |
| LDE | AP1, AP2, AP3, AP4, AP5 | AP1, AP2, AP3, AP4, AP5 |
| LDN | AP1, AP2, AP3 | AP1, AP2, AP3 |
| LDO | AP3, AP4, AP5 | AP3, AP4, AP5 |
| LDS | AP1, AP2 | AP1, AP2 |
| LRS | Sem registros positivos | Sem registros positivos |
| NG11P | AP3 | AP3 |
| NG14I | AP3 | AP3 |
| NG15H | AP3 | AP3 |
| NG15M | AP3 | AP3 |
| NG22A | AP3 | AP3 |
| NG25F | AP3 | AP3 |
| NG31V | AP3 | AP3 |
| OG17B | AP5 | AP5 |
| OG18G | AP5 | AP5 |
| OG18V | AP5 | AP5 |
| OG19C | AP5 | AP5 |
| OG26P | AP5 | AP5 |
| OG33R | AP5 | AP5 |
| SG01P | AP1 | AP1 |
| SG02C | AP1 | AP1 |
| SG03R | AP1 | AP1 |
| SG04B | AP2 | AP2 |
| SG05C | AP2 | AP2 |
| SG06L | AP2 | AP2 |
| SG07S | AP1 | AP1 |
| SG27R | AP2 | AP2 |
| UDR-N | AP2, AP3 | AP2, AP3 |
| UDR-O | AP3, AP5 | AP3, AP5 |
| UDR-S | AP1, AP2, AP4 | AP1, AP2, AP4 |
| UDS-N | AP2, AP3 | AP2, AP3 |
| UDS-O | AP4, AP5 | AP4, AP5 |
| UDS-S | AP1, AP2 | AP1, AP2 |
| UGU-B | AP4 | AP4 |
| UGU-N | AP3 | AP3 |
| UGU-O | AP5 | AP5 |
| UGU-S | AP1, AP2 | AP1, AP2 |
| UGV-B | AP4 | AP4 |
| UGV-M | AP3, AP5 | AP3, AP5 |
| UGV-N | AP3 | AP3 |
| UGV-O | AP5 | AP5 |
| UGV-S | AP1, AP2 | AP1, AP2 |
| UGV-T | AP1, AP2, AP3 | AP1, AP2, AP3 |

## Limites
Não houve nova extração, aprovação de novembro, alteração de base primária, teste visual ou regressão geral. Sintaxe dos scripts inline conferida. A causa de divergências SARC de Chamados e de subtipos de risco de queda permanece não comprovada. IPR fora do escopo.
