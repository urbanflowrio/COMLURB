# Governança Corporativa — HUB COMLURB

Módulo executivo para monitoramento do Acordo de Resultados e dos indicadores gerais da COMLURB.

## Arquitetura

- `index.html`: scaffold e marcação sem lógica de negócio.
- `data.js`: configuração e URL da base publicada.
- `app.js`: carregamento, adaptação de paridade, filtros, cálculos de apresentação e renderização.
- `governanca.css`: apenas extensões específicas do módulo, apoiadas nos tokens de `hub-premium.css`.

## Componentes compartilhados

O módulo utiliza `HUB.header`, `HUB.footer`, `HUB.loading`, `HUB.cards`, `HUB.data` e `HUB.indicadores`.

## Preservação da regra vigente

O painel não migra para `HUB.rules`. A avaliação usa `HUB.indicadores.avaliarIndicador()`, preservando a regra vigente em `indicadores-registro.js`.

A função local `resolverLinha()` mantém a compatibilidade com o painel anterior:

1. diretoria selecionada consolidada;
2. qualquer linha da diretoria selecionada;
3. COMLURB consolidado;
4. qualquer linha consolidada;
5. primeira linha disponível.

A linha encontrada é adaptada localmente para o contrato estrito de `avaliarIndicador()`, tratando caixa, acentuação e as convenções `""`/`"-"`, sem alterar arquivos compartilhados.

## Regras de apresentação

- Aderência = dentro da meta / indicadores avaliáveis.
- Cobertura = indicadores avaliáveis / indicadores monitorados.
- Diferenças entre percentuais são exibidas em pontos percentuais.
- Movimento temporal é apresentado como melhora, piora ou estabilidade, respeitando o sentido do indicador.
- Cobertura inferior a 50% classifica o eixo como `Leitura insuficiente`.

## Limites

Planilha, CSV, metas, sentidos, registro de indicadores e componentes do Core não foram alterados.

## Ajuste de apresentação — 03/08/2026

- Removido o filtro de Diretoria da interface; o painel permanece no consolidado COMLURB.
- O filtro de período permite selecionar cada ano disponível ou comparar os dois anos mais recentes.
- No modo comparativo, o ano mais recente permanece como posição atual e a comparação usa o mesmo último mês disponível do ano anterior.
- Unidades de contagem (`Num.`, `Número`, `Qtd.` e equivalentes) não são mais concatenadas ao valor principal.
- A ficha lateral concentra cor semântica apenas no resultado do ano principal e no status; distância da meta e movimento permanecem neutros para evitar excesso visual.
- O campo técnico `Sentido` foi retirado da camada principal da ficha.

- Unidades de massa como `Ton` são exibidas como `t` no resultado e por extenso nas frases de diferença.

## Ajuste V4 — percentual de atingimento

Indicadores com meta exibem percentual de atingimento no card e na ficha. Para indicadores de maior valor desejável, o cálculo é resultado/meta. Para indicadores de menor valor desejável, o cálculo é meta/resultado. Casos de meta ou resultado zero recebem tratamento explícito para evitar divisão por zero. A métrica não é agregada em média corporativa, pois os indicadores possuem naturezas e unidades diferentes.


## Ajuste V5 — integração das duas abas publicadas

O painel carrega simultaneamente duas fontes da mesma planilha publicada:

1. `pub?output=csv`: fonte principal dos resultados, valores acumulados e séries mensais;
2. `gid=2044729258`: fonte complementar de meta, sentido, unidade e percentual de atingimento, quando informado.

As bases são mescladas por indicador, ano, diretoria e nível organizacional. Campos preenchidos na aba de resultados permanecem prioritários. A aba complementar preenche campos ausentes e pode acrescentar indicadores ainda não presentes na primeira fonte. Quando existe uma coluna explícita de atingimento, o painel usa o valor informado; na ausência dela, mantém o cálculo derivado de resultado, meta e sentido.

## Fontes dinâmicas de hora extra

O módulo carrega mensalmente três CSVs publicados no Google Sheets, configurados em `data.js` em `horaExtraSources`.

As bases são agregadas por competência para alimentar os indicadores:

- `Hora Extra Realizada`, a partir de campos equivalentes a `Total_Horas_Extras`;
- `Horas Domingos e Feriados Realizadas`, a partir de campos equivalentes a `HE_Domingos_Feriados`.

A primeira fonte que disponibiliza um valor válido para o mesmo indicador e competência prevalece, evitando dupla contagem entre abas que possam repetir registros. Os resultados mensais e o acumulado vêm dessas bases; meta, sentido e unidade continuam sendo preservados da base oficial de governança quando já existirem.

As três fontes são opcionais no carregamento: uma indisponibilidade temporária não derruba o painel, mas o status de carregamento informa quantas fontes responderam.

## Indicador retirado da apresentação

`Índice de Conformidade - PGR` foi retirado exclusivamente da exibição deste módulo. O registro compartilhado do HUB não foi alterado.

## Ajuste V7 — catálogo integral de indicadores

O catálogo do painel deixou de depender exclusivamente de `HUB.indicadores.todosOsCards()` e passou a ser construído dinamicamente a partir da união das fontes carregadas:

1. aba Geral (`gid=1044100274`), considerada a fonte principal e integral dos indicadores;
2. aba de metas do Acordo de Resultados (`gid=2044729258`), usada para complementar metas, sentido, unidade e atingimento e também para incluir metas do AR que ainda não estejam na Geral;
3. três fontes mensais de hora extra, incorporadas mesmo quando não possuem meta.

Todo indicador presente nessas fontes é exibido. Indicadores sem eixo explícito usam primeiro o cadastro compartilhado; quando não há cadastro, recebem classificação por palavras-chave e, como último recurso, o eixo `Outros`.

O indicador `Índice de Conformidade - PGR` volta a ser exibido, pois a regra vigente desta versão é considerar todos os indicadores da aba Geral.

O índice de atingimento aparece em todo indicador que possui meta. Quando a base informa o percentual explicitamente, esse valor tem prioridade; caso contrário, o painel calcula o atingimento considerando o sentido do indicador.


## Separação do Acordo de Resultados
Os indicadores presentes na aba do AR são identificados dinamicamente e excluídos da Governança Corporativa. O detalhamento dessas metas permanece exclusivamente no módulo `ar/`. A fonte do AR é consultada apenas para manter a separação atualizada, sem importar metas ou resultados para este painel.

## Integração com o módulo AR

Os indicadores pertencentes ao Acordo de Resultados são excluídos dinamicamente da Governança Corporativa, evitando duplicidade. A página mantém apenas um acesso contextual para `../ar/`, sem reproduzir metas, resultados ou métricas do módulo especializado.


## V9 — visão executiva e camada analítica

A página inicial passou a exibir apenas indicadores críticos e em atenção, limitada aos oito primeiros por prioridade. A relação completa permanece disponível sob demanda pelo controle **Ver todos os indicadores**, onde ficam busca e filtro de status. Essa mudança reduz densidade visual sem remover nenhum indicador ou funcionalidade.


## Ajuste V11
- Removida a seção Situação por eixo da camada executiva.
- Centro de Situação substituído por Leitura executiva objetiva.
- Grade prioritária usa 4 cards por linha no desktop e centraliza a última linha.

## Ajuste V15 — recomposição visual executiva

Reescrita integral do HTML e CSS da visão inicial (index.html, governanca.css). Nenhuma função de cálculo, avaliação, carregamento de dados ou exclusão do AR foi alterada; a mudança é de apresentação.

**Estrutura nova:**
1. Cabeçalho.
2. Hero — situação corporativa e leitura executiva unificadas num único bloco (headline + parágrafo + linha de estatísticas discretas), sem caixa separada para a leitura executiva.
3. Zona de alertas — lista de linhas executivas com hierarquia tipográfica (o alerta mais grave recebe destaque maior), não grade nem tabela. Inclui referência resumida (meta) e período de comparação por item. Nenhum indicador é excluído por pertencer à agenda estrutural — todo crítico/atenção pode aparecer.
4. Visão estratégica — comparação por grupo com barra proporcional ao total de indicadores e segmento colorido para a fração crítica/atenção, ordenada por gravidade (não cinco cards de peso igual). Mostra apenas contagens agregadas por grupo; nomes individuais ficam só na Zona de Alertas.
5. Acessos — navegação secundária em texto simples (Acordo de Resultados, Todos os indicadores), sem ícones nem caixas.
6. Ficha lateral, inalterada.

**Regra de cor:** vermelho só no valor e na palavra "Crítico"; amarelo só em "Atenção"; verde só em melhora; "Sem meta" sempre neutro. Sem glow, sem gradientes decorativos, sem ícones.

**Funções novas:** `renderHero`, `leituraExecutivaTexto` (substitui `renderSituacaoGeral`/`renderLeituraExecutiva`), `referenciaResumida`, `estrategicoRowHTML`, `renderVisaoEstrategica` (substitui `renderPainelEstrategico`/`grupoCardHTML`). `alertRowHTML` ganhou o parâmetro `lead` e passou a incluir referência de meta.

**Preservado:** toda a lógica de negócio listada nas versões anteriores, incluindo `alertasOrdenados` sem exclusão por agenda estrutural — decisão confirmada nesta rodada.

## Revisão de confiabilidade — 02/12/2026

A regra de seleção acima é substituída pela exigência de uma única linha consolidada da diretoria selecionada; ausência ou duplicidade não autoriza fallback. Rótulos distinguem total oficial de volume, média mensal observada (coincidência aritmética, não fórmula homologada) e resultado oficial de natureza não comprovada. A soma de solicitações é apresentada separadamente; afastados não são somados. Gravidade zero com meses positivos recebe ressalva sem retificação. Proporcionalidade restrita à lista de volumes documentados, com série contínua e teste de soma. Sem resultado, meta ou sentido não são situações equivalentes. Testes dirigidos: 13 cenários aprovados com funções reais e motor compartilhado no runtime JavaScript. Não houve regressão geral, leitura nova integral da fonte nem teste visual. IPR fora do escopo de desenvolvimento.


### Ouvidorias operacionais e validação de 03/12/2026

Por determinação da usuária, Governança consome diretamente `../ouvidoria/ouvidoria_cube.js`, sem cópia paralela nem fallback institucional. Exclui todos os registros de solicitações de ouvidoria do SARC antes de inserir o consolidado operacional. O detalhamento por serviço fica no módulo especializado. A série deve começar em janeiro, ser contínua, conter contagens inteiras não negativas e fechar com o total do cubo. Ausência ou inconsistência implica indisponibilidade. No recorte Jan–Out/2026: total 32.587, média mensal 3.258,7, outubro 2.267. PCO excluída conforme CONCILIACAO_SARC_1746_2026-12-02.md. A média é calculada diretamente da série operacional, não é o campo T do SARC.

Validação comparativa com leitura autenticada de 1.337 registros da aba geral A1:U2390 e catálogo AR A1:S14, funções reais e utilitários compartilhados no runtime JavaScript, cubo canônico vigente. Sem fontes opcionais externas de hora extra nessa execução. Catálogo de 55 para 43 (retirada das 12 séries de serviços de ouvidoria); 5 avaliados, 3 dentro da meta, 2 críticos em ambas versões. Nenhum valor de diretoria não corporativa utilizado. Desvio Padrão - IPL Superintendências fica sem dado por inexistência de consolidado único. Testes de cubo válido, ausente e total divergente aprovados. Mantida a estrutura visual, sem alterações de CSS. IPR não desenvolvido nem expandido. Regressão geral, renderização real desktop/celular e confirmação de publicação no Pages permanecem pendentes; não equivale a nova homologação geral.
