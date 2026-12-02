# Performance dos Contratos de Receita

Módulo financeiro do HUB COMLURB para leitura do faturamento e dos débitos de 2026 e dos exercícios anteriores.

## Arquivos

- `index.html`: estrutura da página;
- `balanco-receita.css`: estilos específicos do módulo;
- `balanco-receita.js`: leitura da planilha, filtros, cálculos e renderização.

## Fonte

Google Sheets:

- `Valores Faturados 2026`, para o faturamento mensal acumulado de 2026;
- `Base_Padronizada`, para os débitos de 2026 e para o estoque dos exercícios anteriores.

## Atualização

Os indicadores são recalculados no navegador sempre que a página é aberta. O seletor de período alterna entre 2026 e exercícios anteriores. Os filtros seguem a hierarquia período → secretaria → serviço → mês.

Linhas identificadas como total ou total geral são excluídas da leitura. Serviços novos da aba de faturamento que ainda não estejam vinculados a uma secretaria geram um alerta no console do navegador para revisão do mapa `SERVICE_SECRETARY`.

O início da tabela de `Valores Faturados 2026` é localizado automaticamente pelo cabeçalho `Local` / `jan`, evitando a perda da primeira linha de dados. Para a APA, o acumulado validado de janeiro a julho de 2026 é de R$ 9.630.464,45.

Em 2026, a fonte acumulada de pagamentos existe na aba Visão Geral 2026 e no resumo de inteligencia/data.js, mas não é consumida pelos KPIs de 2026 do painel principal. A aba não fornece pagamentos mensais. Por isso, a visão apresenta faturamento bruto acumulado, débito líquido identificado e quantidade de serviços com débito. O KPI `Valor Líquido Pago` permanece apenas na visão dos exercícios anteriores, onde o campo existe.
Em 2026, o painel não calcula uma taxa de inadimplência nem relaciona percentualmente o débito ao faturamento. O terceiro KPI informa quantos serviços possuem débito identificado nos filtros aplicados. Ao clicar no card, o painel mostra os serviços, os valores e a quantidade de unidades. A seleção de um serviço atualiza o painel. No gráfico `Onde está o débito`, o clique em uma unidade abre os valores por mês de competência. O botão `Voltar para unidades` retorna ao ranking.
No gráfico `Faturamento mês a mês`, o clique em uma competência abre a composição do faturamento por serviço. O botão `Voltar para evolução mensal` retorna à série temporal.

## Integração com o HUB

O módulo reutiliza o cabeçalho, o rodapé, a identidade visual, os cards (`HUB.cards`) e os gráficos (`HUB.charts`) localizados em `../assets`.

## Síntese executiva

A leitura executiva apresenta até três fatos distintos, quando houver base suficiente:

- concentração financeira nas três maiores unidades;
- variação em relação à competência mensal anterior;
- serviço com maior débito identificado em 2026 ou maior percentual em aberto nos exercícios anteriores.

O gráfico mensal usa faturamento em 2026 e débito nas competências históricas. A série respeita os filtros de secretaria e serviço. O filtro de mês define o período dos indicadores e, em 2026, a competência usada na comparação.

O ranking mostra as unidades no eixo e o valor em cada barra. A evolução mensal também exibe os valores nos pontos. As unidades hospitalares aparecem dentro de `Limpeza Hospitalar`, sem ocupar um bloco isolado. A leitura por serviço é apresentada como `Situação financeira por serviço`, e a base analítica como `Débitos em aberto por unidade`.

Em `Anteriores a 2026`, a evolução financeira é consolidada dinamicamente por ano. Cada ano é clicável e abre o detalhamento somente dos meses disponíveis naquele exercício. A seleção anual também atualiza os KPIs, `Onde está o débito`, a leitura executiva, a situação por serviço e a base analítica. O botão `Voltar para anos` retorna todo o painel à visão consolidada. Os rótulos de barras curtas são posicionados fora da barra para evitar sobreposição.

Em 2026, o terceiro card apresenta a quantidade de serviços com débito identificado e abre o detalhamento por serviço. O `Valor Líquido Pago` permanece na tabela analítica como `Sem informação` quando o recorte não dispõe de pagamentos integrados ao painel. O validador independente permanece disponível em `validacao/`, sem ocupar espaço no painel executivo.

O painel não consolida 2026 com os exercícios anteriores porque as duas visões possuem fontes e grãos distintos. A linha mensal foi priorizada em lugar de gauge radial ou gráfico de rosca por permitir comparação temporal direta.

Conciliação autenticada de outubro/2026: [relatório de 02/12/2026](AUDITORIA_DAF_2026-12-02.md). A integração dos pagamentos ao painel principal requer decisão e validação de filtros; não alterar os KPIs aprovados automaticamente.
