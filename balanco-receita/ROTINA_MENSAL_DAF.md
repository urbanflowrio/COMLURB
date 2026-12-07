# Rotina mensal — DAF / HUB COMLURB

## Referência
Painel oficial: `balanco-receita/`.
Fonte gerencial: planilha DAF validada no Google Sheets e os fechamentos mensais encaminhados pela DAF.
Arquivos publicados: `balanco-receita/inteligencia/data.js` (base detalhada estática) e `balanco-receita/balanco-receita.js` (lógica visual e filtros).

**Não alterar o HTML, o CSS ou a lógica do painel para atualizar uma competência.**
**Não misturar o estoque histórico de débitos com o saldo líquido a pagar do exercício.**

## Entrega mensal necessária
1. Fechamento DAF atualizado, com abas **Débitos**, **Valores Faturados 2026** e **Visão Geral 2026**; manter exercícios anteriores quando existirem.
2. Mês/ano de corte explícito e indicação de competências fechadas ou parciais.
3. Se houver revisão de exercícios anteriores, fornecer justificativa e preservar registro da mudança.
4. Quando a DAF não tiver enviado uma fonte, manter o último fechamento homologado e indicar pendência, nunca completar com zeros estimados.

## Processo obrigatório (a cada mês)
1. Congelar backup de `data.js` e registrar o commit atual do GitHub.
2. Ler a planilha atual e a versão anterior; validar chaves de lançamentos, atualizações retroativas, duplicidades e competências.
3. Regerar **registros** a partir de Débitos, preservando secretaria, serviço, unidade, contrato, ano, competência, NF, faturamento bruto, valor pago, débito líquido e débito bruto.
4. Regerar **faturamentoDetalhado** a partir das linhas de unidade da aba Valores Faturados (excluir linhas **Total** e **Total Geral**), preservando mês, serviço, unidade e valor numérico.
5. Regerar **faturamentoMensal** a partir do detalhe, não de valores digitados manualmente.
6. Regerar **resumo** a partir da aba Visão Geral (linhas detalhadas, sem contar subtotais em duplicidade).
7. Preencher `corte` e `fonte`, com identificação inequívoca da competência e da origem.
8. Conferir: soma dos lançamentos vs Débitos; faturamento detalhado vs total da planilha; faturamentoMensal vs detalhe; resumo vs demonstrativo; quantidade de registros por secretaria/serviço; período máximo; não haver meses futuros populados.
9. Em caso de divergência, **não publicar** e registrar causa; diferenças centesimais imateriais só poderão ser aceitas mediante registro expresso, nunca silenciosamente.
10. Publicar somente `balanco-receita/inteligencia/data.js`, com cache renovado em `balanco-receita/index.html` quando necessário.
11. Validar no site: abertura, mês final, indicadores, gráficos e filtros secretaria → serviço → mês, além da investigação histórica.
12. Registrar em histórico: competência, data, total faturado, estoque líquido, quantidade de lançamentos, comparação com mês anterior, responsável e commit.

## Critérios de aceite
- O painel informa a competência publicada e permite distinguir **acumulado do exercício** de **estoque histórico**.
- O detalhamento por serviço e secretaria continua funcionando, sem fallback simplificado.
- Nenhum indicador fica em zero por erro de carregamento.
- Mudanças retroativas são documentadas.
- O painel antigo e outros módulos do HUB não são modificados.
- A DAF não é considerada *homologada contabilmente* apenas porque a exibição do HUB passou nos testes.

## Prompt mensal pronto para usar
> Atualize o módulo Balanço Receita / DAF do HUB COMLURB com os novos arquivos do fechamento [mês/ano]. Preserve o visual e a navegação aprovados. Faça backup da versão atual, reconcilie todas as abas e o histórico, atualize exclusivamente os dados estáticos do módulo, compare com o mês anterior, valide os filtros e entregue um parecer com divergências, totais e commit publicado. Não publique se houver diferença material sem justificativa. Preserve o HUB oficial e nunca transforme falha de carga em zero.

## Integração dos pagamentos acumulados (03/12/2026)
Regerar também `pagamentosAcumulados` (servico, unidade, bruto, pago) a partir das linhas detalhadas da Visão Geral, excluindo subtotais. Validar correspondência única com faturamentoDetalhado e soma em centavos com resumo.pagos. Não distribuir por mês; filtro mensal exibe Sem informação mensal. Preservar os três KPIs existentes e o detalhamento interativo de serviços. Registrar `pagamentosFonte` e competência. Outubro: 59 posições conciliadas; R$ 170.091.311,28.

## Preparador de candidato (etapa 7)

`python3 balanco-receita/gerar_candidato_daf.py extrato.json --anterior balanco-receita/inteligencia/data.js --saida /caminho/fora-do-checkout/candidato` gera data.js e relatorio.json em diretório novo fora do repositório. Entrada: competencia YYYY-MM (2026 nesta versão), fonte, pagamentosFonte, registros e faturamentoDetalhado no formato publicado; visaoGeralDetalhada com servico, unidade, bruto, retencoes, pago e aPagar; totaisOficiais com faturamento, retencoes, pagos, aPagar e estoqueHistorico. Valores numéricos sem formatação monetária. Normalizar nomes de serviço/unidade conforme mapeamentos oficiais antes de executar. Não incluir subtotais. Totais oficiais extraídos independentemente do detalhe. O extrato é uma etapa intermediária, não leitura direta do Sheets. A extração autenticada ainda não foi implementada.

O preparador concilia centavos, competências, pagamentos, cobertura, estoque e série mensal; executa validar_daf.py e compara faturamento fechado e movimentação do estoque com a versão anterior. Resíduo contábil, diferenças centesimais por posição e revisão histórica exigem decisão registrada; nenhum candidato tem autorização automática. Testes sintéticos: python3 testes/testar-gerador-daf.py. Reproduzir outubro com fontes autenticadas antes de considerar o gerador homologado.

## Conciliação individual autenticada — 03/12/2026

Fonte: RELATORIO DE DEBITOS - DAF - OUT2026 VALIDACAO, Base_Padronizada A3:O413, Valores Faturados 2026 A3:O71, Visão Geral 2026 A5:F73. Comparação com 3ba816d: 542 posições mensais e 59 pagamentos acumulados coincidem em centavos; 411 lançamentos coincidem em todos os campos exceto unidade em 105 registros, sem correspondência ambígua. 74 registros têm espaço final nas CREs 3, 4 e 5; 31 têm abreviações hospitalares (Miguel Couto 11, Lourenço Jorge 3, Lourenço Jorge e Maternidade Leila Diniz 3, Salgado Filho 10, Souza Aguiar 4). Normalizar espaços e usar mapa explícito de nomes hospitalares, sem substituir contratos ou valores. Estoque histórico R$ 54.416.708,29; exercício R$ 25.184.312,06. Resíduo contábil R$ 2,07 permanece na fonte. Nenhuma alteração do fechamento. Execução do gerador sobre extrato real ainda pendente.

## Extrator de matrizes autenticadas

`python3 balanco-receita/extrair_daf.py matrizes.json --saida /fora-do-checkout/extrato.json`. Entrada: competencia, fonte, pagamentosFonte, estoqueHistorico (total independente), base (linhas sem cabeçalho de Base_Padronizada A:O), faturados (linhas sem cabeçalho de Valores Faturados 2026 A:O, incluindo Total Geral), visao (linhas sem cabeçalho de Visão Geral 2026 A:F, incluindo Total Geral). Usar valores numéricos UNFORMATTED_VALUE do Sheets autenticado. A rotina preenche nomes agrupados, exclui subtotais, normaliza espaços e seis grafias hospitalares verificadas em 03/12, verifica totais por unidade, mês e geral, rejeita meses futuros e chama o preparador para validar o extrato. Não consulta rede nem publica. Testes sintéticos incorporados ao CI. A reprodução integral com execução Python sobre matrizes reais ainda exige validação; não confundir com a conciliação independente já concluída.


## Reprodução com a fonte oficial — 07/12/2026

O extrator e o preparador rodaram sobre o fechamento de outubro. Foram conciliados 411 débitos, 542 posições de faturamento, 59 posições de pagamentos e os totais oficiais. O comparativo com o fechamento reproduzido trouxe zero revisões de faturamento e zero movimentos de estoque após normalizar exclusivamente grafias equivalentes de unidades, identificadores numéricos legados terminados em .0 e valores em centavos. Chaves de faturamento ambíguas após a normalização são rejeitadas.

A soma dos meses da aba Valores Faturados 2026 e o total da Visão Geral registram R$ 222.449.536,44. A própria linha Total Geral de Valores Faturados registra R$ 222.449.536,40. Na reprodução, a matriz informou `ressalvaTotalPivo` com `centavos: 4` (Visão Geral menos pivô) e justificativa. O extrator exige igualdade exata com a diferença registrada, conciliação de cada mês e todos os controles do preparador. A ressalva segue no relatório. O resíduo contábil de R$ 2,07 é independente dessa diferença e também permaneceu no relatório. Abrir revisão em caso de nova diferença, com evidência da fonte e aprovação aplicável antes de publicar. A reprodução não substituiu a versão em produção.
