# Performance dos Contratos de Receita

Módulo financeiro do HUB COMLURB para leitura do faturamento e dos débitos de 2026 e dos exercícios anteriores.


## Consulta estratégica vigente · revisão de 16/12/2026

A página abre em **Visão geral**. As barras de **Participação nos débitos** são botões e substituem a visão geral pela leitura do serviço escolhido. O atalho **Serviços com débitos** leva à mesma consulta. O caminho **Visão geral › Serviço › Unidade › Competência** permite subir um ou mais níveis. O título recebe o foco ao navegar. Exercício, secretaria e competência permanecem selecionados ao entrar e voltar. A opção **Anteriores** reúne exercícios anteriores a 2026 e permite escolher um ano. As opções de competência são derivadas do exercício e da secretaria. O serviço fica restrito à consulta, enquanto os indicadores do topo continuam no recorte dos filtros.

A fonte carregada é o snapshot financeiro versionado em `inteligencia/data.js`. A consulta soma o débito líquido dos lançamentos com a mesma combinação de exercício, secretaria e competência. O denominador da participação é a soma de **todos** os débitos nesse recorte. A seleção de serviço altera somente o numerador. As barras preenchidas representam os serviços com saldo positivo. Um serviço com faturamento e sem lançamento de débito fica disponível ao final da consulta com a indicação Sem registro. O comprimento e o texto percentual usam a mesma escala, em relação ao total do recorte. A posição compara saldos positivos antes do arredondamento, com a mesma posição em caso de empate. Cada unidade é identificada pela combinação de secretaria e unidade padronizada dentro do serviço. A concentração da primeira unidade e das até três maiores usa o saldo do serviço como denominador. Para acompanhar os maiores saldos na visão geral, a leitura mostra o número de unidades com débitos e a unidade líder de cada um dos dois principais serviços.

Competência indica o mês do lançamento. A posição do saldo é a data de corte do snapshot. O detalhamento histórico lista valores por competência dentro dessa posição. As informações ficam inicialmente recolhidas. A competência da unidade mostra os lançamentos com contrato, nota fiscal e débito da fonte. A evolução do faturamento usa os valores faturados oficiais de 2026. O pago de 2026 usa somente os registros de pagamento acumulado vinculados à unidade e ao serviço. Quando há filtro de competência, o pago mensal aparece como **Sem informação**. Nos exercícios anteriores, faturamento e pagamento da base analítica referem-se aos lançamentos disponíveis da base de débitos. Dados ausentes recebem **Sem informação**. A comparação aproximada entre datas de fechamento foi removida da leitura prioritária. O controle de carga e a conciliação em centavos seguem a regra anterior.

A organização segue as consultas do IPL, com superfície azul institucional, divisórias discretas, barras horizontais, valores alinhados e largura integral da seção. Até 900 px a síntese e as barras aparecem em coluna. Até 520 px a barra ocupa a linha abaixo dos números. Os valores macro têm até duas casas, os percentuais até uma e os valores monetários detalhados são exibidos em reais inteiros. O arredondamento é de apresentação.

O snapshot de outubro de 2026 concilia 411 lançamentos, 542 linhas de faturamento, 10 competências, R$ 222.449.536,44 de faturamento, R$ 170.091.311,28 de pagamentos acumulados e R$ 25.184.312,06 de débitos de 2026. O saldo histórico líquido é R$ 54.416.708,29, dos quais R$ 29.232.396,23 são de exercícios anteriores. A diferença contábil de R$ 2,07 registrada na auditoria de 02/12 permanece sem ajuste. A validação desta revisão usa o snapshot oficial versionado. A auditoria anterior documenta a comparação com a planilha autenticada.

Veja as evidências e o vínculo com o histórico de commits em [Continuidade da homologação](../CONTINUIDADE_HOMOLOGACAO_HUB.md).

## Histórico operacional

As seções abaixo registram a trajetória do módulo. Para a versão vigente, prevalecem as regras acima.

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


## Revisão de confiabilidade — 03/12/2026
A descrição de atualização por leitura direta das planilhas acima é histórica: a versão vigente consome o snapshot `inteligencia/data.js`, competência outubro/2026. Atualização requer nova conciliação e publicação do snapshot. O painel mantém seus três KPIs aprovados por período; pagamentos acumulados de 2026 ficam no Boletim e na inteligência financeira, sem imputação mensal ou por filtro.

Validação em centavos: resumo, 411 lançamentos, 542 linhas de faturamento, 10 competências mensais e débito 2026 conciliados; estoque calculado R$ 54.416.708,29. Valores ausentes ou inválidos bloqueiam a carga, assim como divergência de faturamento ou débito de 2026. A diferença contábil de R$ 2,07 continua documentada, sem ajuste. Faturamento e pago históricos referem-se exclusivamente aos lançamentos da base de débitos; a participação em aberto usa débito/(pago+débito), não é inadimplência histórica geral. Comparativos mensais exigem competências consecutivas. Detalhamento do serviço respeita foco faturamento/débito e ordenação cronológica. A janela de registros históricos de comparação interna passou a até 13 observações, sem preencher lacunas com zero.

Seis verificações dirigidas no runtime JavaScript: snapshot real, débito divergente, faturamento ausente, série mensal incompleta, transição dezembro/janeiro e intervalo não consecutivo. Todas aprovadas. Sintaxe conferida. Não houve nova leitura autenticada DAF nesta rodada, regressão integral, inspeção visual ou confirmação do Pages. Mantidos CSS, estrutura visual e Boletim histórico. IPR fora do escopo.
