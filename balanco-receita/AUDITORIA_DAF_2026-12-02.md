# Conciliação DAF e Boletim | 02/12/2026

Referência: outubro/2026. Fonte autenticada: [RELATORIO DE DEBITOS - DAF - OUT2026 VALIDACAO](https://docs.google.com/spreadsheets/d/1fWsN8qeTKwbbZJBLykiqvfJAbQ5Bp6Ye8qWX8FhenrI/edit). Leitura sem alterações.

| Controle | Fonte | Valor (R$) |
|---|---|---:|
| Faturamento bruto | Visão Geral 2026 C73 e Valores Faturados 2026 O71 | 222.449.536,44 |
| Retenções | Visão Geral 2026 D73 | 27.173.911,03 |
| Pago líquido | Visão Geral 2026 E73 | 170.091.311,28 |
| A pagar líquido | Visão Geral 2026 F73 e Base_Padronizada exercício 2026 | 25.184.312,06 |
| Estoque líquido | Base_Padronizada coluna N, todos os exercícios | 54.416.708,29 |

A soma das 59 linhas detalhadas da Visão Geral (A5:F73, excluindo subtotais e Total Geral) coincide com C73:F73. Foram lidos 411 registros válidos da Base_Padronizada (A3:O413); somas por exercício conferem. Os cinco valores coincidem com o Boletim. O snapshot financeiro local inteligencia/data.js também contém os quatro campos do resumo e 411 registros, com estoque e débito conciliados.

A diferença de R$ 2,07 entre faturamento menos retenções menos pagamentos e o valor a pagar existe na própria fonte DAF. Sua origem contábil não foi comprovada; preservar o valor informado e solicitar justificativa, sem ajuste artificial.

## Regra de integração

A Visão Geral 2026 informa pagamentos acumulados por serviço e local, não pagamentos por mês. O painel principal carrega inteligencia/data.js, mas sua lógica de 2026 não utiliza o resumo de pagamentos para os KPIs e apresenta Sem informação na tabela. Portanto a lacuna é de consumo, não de inexistência da fonte. Não usar pagamentos da base de débitos como total do exercício, pois ela representa estoque de lançamentos em aberto. Não imputar pagamentos mensais nem substituir o terceiro KPI aprovado sem decisão explícita. A eventual integração deve validar mapeamento de serviços/unidades e comportamento dos filtros; exibir somente o acumulado em recortes compatíveis.

Nenhuma alteração de código, fonte ou fechamento histórico nesta rodada. Não houve teste de navegador ou homologação contábil.

## Conciliação individual autenticada — 03/12/2026

Fonte: RELATORIO DE DEBITOS - DAF - OUT2026 VALIDACAO, Base_Padronizada A3:O413, Valores Faturados 2026 A3:O71, Visão Geral 2026 A5:F73. Comparação com 3ba816d: 542 posições mensais e 59 pagamentos acumulados coincidem em centavos; 411 lançamentos coincidem em todos os campos exceto unidade em 105 registros, sem correspondência ambígua. 74 registros têm espaço final nas CREs 3, 4 e 5; 31 têm abreviações hospitalares (Miguel Couto 11, Lourenço Jorge 3, Lourenço Jorge e Maternidade Leila Diniz 3, Salgado Filho 10, Souza Aguiar 4). Normalizar espaços e usar mapa explícito de nomes hospitalares, sem substituir contratos ou valores. Estoque histórico R$ 54.416.708,29; exercício R$ 25.184.312,06. Resíduo contábil R$ 2,07 permanece na fonte. Nenhuma alteração do fechamento. Execução do gerador sobre extrato real ainda pendente.
