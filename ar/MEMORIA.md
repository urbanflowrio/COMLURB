# Acordo de Resultados: versão de referência

Versão de referência em 23/11/2026: [commit 813dbca](https://github.com/urbanflowrio/COMLURB/commit/813dbca43af419bad87aaaea4295591f37d92888). Publicação conferida no [painel do AR](https://urbanflowrio.github.io/COMLURB/ar/), com abertura da janela e linha mensal de Praças.

## O que ficou definido

- Subtítulo da seção: “Resultados do período e progresso em relação às metas do ano.”
- Sem filtros de Grupo e Status. Todas as metas ficam visíveis por grupo. Preservar detalhes, histórico por subprefeitura e memória de cálculo da premiação.
- “Pendências das metas estratégicas” mostra ações necessárias, sem repetir os cartões. Praças não aparece como pendência só porque ainda falta volume para dezembro, se estiver no ritmo previsto.
- Nos cartões, separar resultado e competência, referência do período, meta anual e saldo. Usar proporção mensal apenas para volumes com acompanhamento linear e competência confirmada. Não dividir percentuais, limites ou metas regionais por 12. Separar falta de dado de validação pendente.
- O SARC alimenta o painel. Não repetir o nome da fonte no texto dos cartões nem manter metas paralelas para o mesmo indicador. Os dados são dinâmicos; os números abaixo são referências históricas de outubro, não valores a fixar no código.

## Histórico do fechamento de outubro de 2026

- **Praças:** passou a ler a linha consolidada COMLURB do SARC, sem somar a DSU nem usar a antiga meta de 5.325. Foram 2.351 de 2.789, saldo de 438 até dezembro, acima da referência proporcional de outubro.
- **Remoção de Resíduos em Logradouro:** não confundir com a categoria Remoção Gratuita de Chamados e Ouvidorias. Comparar o acumulado de cada uma das 12 subprefeituras com sua meta, na mesma competência. A linha agregada “Subprefeituras” não entra na contagem; não há compensação por média. Resultado de outubro: 11 de 12 cumpriram no acumulado. Zona Oeste I: 99,86% no mês e 82,35% no acumulado, ante meta de 85%.
- **SARC:** outubro estava nas linhas da DLU, mas faltava nas 12 linhas regionais COMLURB. Outubro e Acumulado foram atualizados e conferidos na aba geral (linhas 1326 a 1337), preservando meses anteriores, metas e a linha agregada 1338. O aviso de falta das séries de outubro não deve voltar quando as 12 linhas consolidadas estiverem completas.
- **RCC Gericinó:** o vínculo da aba de mapeamento foi corrigido. Outubro: 38.630 t ante referência proporcional de 55.000 t e meta anual de 66.000 t.
- **Satisfação na remoção:** referência anterior de 3,9% e meta de 4,4%, sem resultado validado para a competência. **Microdrenagem:** meta de 50 pontos com três ciclos cada; cadastro não comprova execução.
- **IPL:** mostrar conformidade e desvio padrão separadamente, com suas metas e a distância quando houver dados. Não converter ausência de resultado em zero.

## Janelas de critérios e dados

- Os nove cartões abrem janelas sobre o painel. Indicadores da mesma meta ficam juntos. O botão de fechar devolve o foco ao cartão. Indicadores únicos mostram o gráfico diretamente, sem seletor repetido.
- Mostrar a série mensal do SARC, mantendo lacunas quando não houver dado. Para volumes com ritmo linear, a linha tracejada é a meta anual dividida por 12, identificada como ritmo mensal. Para taxas e limites, usar a própria meta na unidade da série.
- A janela de Remoção mostra as 12 subprefeituras, abre na primeira abaixo da meta quando houver e permite consultar o histórico de cada região. A linha da meta usa o valor da região selecionada. A série percentual normalizada usa 0,85 para 85%, com formatação percentual no eixo e nos valores.
- Manter espaço entre o resumo, a seleção, o gráfico e os critérios. Em Praças, o ritmo mensal de outubro conferido na tela era de 232,42 revitalizações, calculado com a meta anual de 2.789.
- Recuperação de Resíduos: usar o acumulado do SARC como referência do AR. Em outubro, 4,70% ante meta de 3,80%.
- A suíte completa passou em 632 verificações na versão de referência.

## Para retomar

Ler este registro e conferir a versão atual da main antes de editar. Verificar no painel público a competência, os cartões e o histórico regional contra o SARC. Não confundir a leitura do andamento com a apuração anual da premiação.

## Decisão aprovada em 01/12/2026 — Modelo 14 e nomenclatura
- Boletim, Acordo de Resultados: modelo 14, duas colunas, sem barras de produção ou de regiões, valores realizados/metas e média mensal/necessário por mês; desempenho em linhas, um único insight de fechamento, sem repetição da competência no cabeçalho. Nomes completos dos indicadores.
- Meta atingida: resultado dentro ou acima da meta, indicando acumulado quando o exercício está aberto. Meta alcançável: possibilidade matemática demonstrada. Meta em risco: exige aceleração relevante (ritmo necessário superior ao realizado é sinal gerencial, não impossibilidade). Meta inviável: impossibilidade matemática comprovada; substitui a expressão “Meta perdida”. Não alterar apuração oficial ou bônus por cenário.
- Performance de atendimento e recuperação: acompanhar somente os números oficiais enquanto a metodologia do acumulado não estiver comprovada. Usar laranja e “Abaixo da meta” quando pertinente, sem estimar percentual necessário nem classificar inviabilidade. E06 mantém regra 12/12, sem compensação. No fechamento definitivo, distinguir meta não atingida de inviabilidade antecipada.
- Implementação visual do boletim: commit 1432555d6c9d888ca65996446a9a2d62060f92bb. Revisão dos demais painéis e teste visual publicado ainda pendentes.


## Revisão de disponibilidade E06 — 02/12/2026 (proposta em branch)
- Exigir as 12 regiões conhecidas, uma linha consolidada COMLURB por região, com resultado mensal na mesma competência observada nas séries regionais, acumulado e meta válidos. Não usar DLU como substituto oficial. A existência de dados DLU em mês posterior sinaliza pendência, não autoriza apuração.
- Não calcular conformidade global sobre subconjunto. Ausência, duplicidade, defasagem ou meta inválida gera apuração pendente; zero de desempenho válido é distinto de ausência. A série mensal histórica permanece consultável.
- Tendência considera apenas meses completos e a meta individual de cada região. A regra de cumprimento 12/12 e a estrutura contratual de premiação permanecem intactas.
- Teste isolado: `node testes/testar-ar-e06-disponibilidade.js`. Executar também regressão e conferir desktop/celular antes de publicar. A competência é inferida pela última célula regional preenchida, não certifica fechamento nem atualização do acumulado de origem.
- O IPR permanece fora do escopo atual de evolução do HUB por decisão da usuária.


### Evidências adicionais da revisão
- 10 cenários E06 e 5 cenários de premiação aprovados executando as funções reais do HTML no runtime JavaScript; o arquivo de teste também foi executado com adaptadores de fs/vm/assert. Não equivale à execução Node integral do repositório.
- Leitura autenticada da fonte SARC, abas geral (A1:U2390, 1.337 linhas preenchidas), AR_2026 (A1:S14) e MAPEAMENTO_AR (A1:J14). Processamento e geração de HTML com DOM simulado: E06 12 regiões válidas, 11 conformes, competência outubro, Zona Oeste I 82,35% frente a 85%. Não houve edição do SARC.
- Corrigida a comparação de grupos com acento na simulação de premiação (normalização de Estratégica e Condicionada). Preserva os pares e as faixas: cinco metas estratégicas (dois itens individuais e três pares), três condicionadas, condicionadas habilitadas a partir de três estratégicas, P01 fora da simulação até apuração. As faixas pendentes de homologação contratual continuam pendentes. Não altera o cálculo oficial da planilha.
- Regressão geral e inspeção visual em navegador não executadas: ambiente local não resolve github.com, e não há execução de CI registrada para os commits consultados. A suíte histórica Fase 7B contém hashes fixados de arquivos de produção de baseline anterior; não foram atualizados cegamente.
- A validação é funcional dirigida, não uma nova homologação geral. E05/E07, E08 e fórmulas de origem permanecem pendentes. IPR fora do escopo.
