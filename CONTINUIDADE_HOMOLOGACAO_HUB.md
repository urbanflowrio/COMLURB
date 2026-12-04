# Continuidade da homologação do HUB COMLURB
Registro de transferência para ChatGPT Work | 01/12/2026

## Objetivo e escopo
Homologar visualmente e funcionalmente as páginas publicadas em https://urbanflowrio.github.io/COMLURB/ usando navegador, comparando desktop e celular, capturando antes/depois, verificando console, gráficos, rótulos, filtros, abas, pop-ups, mapas, navegação e consistência dos resultados. Corrigir somente divergências do escopo aprovado, com commits por módulo e nova verificação após publicação.

## Referências vinculantes
- PADRAO_IDENTIDADE_VISUAL.md (itens 11.1 a 11.7 aprovados em 01/12/2026)
- PADRAO_GOVERNANCA_DADOS.md
- MATRIZ_OFICIAL_MODULOS.md
- GUIA_OPERACIONAL.md
- boletim-executivo/METODOLOGIA-E-PADRAO.md
- pessoas/README.md
- documentação específica de cada módulo

## Decisões aprovadas
Sete padrões: indicadores principais, comparativos de desempenho, evolução temporal, barras, insights estratégicos, tabelas analíticas e informações metodológicas. Aparência elegante, compacta, azul-marinho; hierarquia moderada; sem ícones decorativos, sombras ou caixas excessivas. Séries suaves sem extrapolação, rótulos legíveis, última competência destacada de forma neutra quando não há meta, grade discreta, acumulado oficial e meta quando aplicáveis; janela móvel de 13 meses quando pertinente. Não presumir metas. Preservar lacunas. Barras predominantemente neutras, sem classificar menor utilização como negativa sem critério. Insights relevantes, sem duplicação. Tabelas alinhadas, divisórias discretas; informações metodológicas acessíveis por foco e interação. Linguagem humana, sem travessões decorativos. Preservar Home, navegação, filtros, mapas, interatividade e modelos aprovados, inclusive Modelo 14 do AR no boletim. A aprovação visual não autoriza os demais pontos da consolidação.

Total de garis = efetivos + temporários, discriminados. Restrição entre efetivos mantém denominador de efetivos. Não inferir valores suprimidos. Meta inviável somente com impossibilidade matemática comprovada, sem interferir na apuração oficial do bônus. Acompanhar resultados oficiais de performance quando método de acumulação não comprovado; E06 refere-se à remoção em logradouro, não Remoção Gratuita, e exige 12/12 regiões sem compensação.

## Situação e commits verificados na conversa anterior
- Componentes compartilhados: 7f3957b5f28df4bae003c6bd8640ec9bb9502ffc; rótulos 95038348463ebd06602033d2185468b530c06771.
- DTE: cadc3a0a4e4dd78db0be46af4595edabcac20b79; históricos e frota 43b3537e483438ea2b4416447874e2ee5263f1e8.
- AR: bf23e3dfcb2e640e9f9e778a62808a49caf236ce; composição histórica 3945df1418d44703d7779972b164967515481b19; referências 2fbcf50a73b0f406dbdcaa884e90276115398d05.
- Governança: ef9a382eb644b929d429dd1eed909659f7f826a2; histórico 9c1690241024b755a97ff1b289f910d7eff21f66 e b3b22782016c04d270e76b70c93f9669784f7246.
- Pessoas: 7bd4ab39baeba9e50e3efededf732443a251b120, daa6f429bfad1406049eb433a00f29f97f5935ef, 58a9b97036d065a25dca022f7df8388567605b8b.
- Boletim: composição de garis c6ea84358b9ce934bbb6a85785b0e8142986698a.
- Financeiro: 74c590dc7034182f4975114e8e82579ac94c2f9e; versão CSS 0465fa921ed85f24e1dce847da42891603f012ab.
- Chamados: 76eb15cafcd896e30f5596c5e334d4bd9eb9b00a.
- Ouvidorias: 50e3e146a5daa70a7502edeb530e3ab135004ef1.
- IPL: a5fb7cea4fb1e243ea9ab6bf6189ad71a6f83eea.
- Território: c0ff81e50f3764c3200243f2843e6c02cf09069b.

A publicação da versão 0465fa9 foi confirmada pelo GitHub Actions em 01/12/2026 às 15h43 BRT (run 46717845322). Testes estáticos: scripts examinados de 15 arquivos sem erros de sintaxe e HTML examinado sem IDs estáticos duplicados. JavaScript financeiro não foi testado. Não houve homologação de execução no navegador. Conferir o HEAD atual antes de atuar; commits acima são referências históricas, não obrigação de reverter versões novas.

## Conciliação de pessoal
Referência publicada de 26/10/2026: quadro 18.513; efetivos garis 11.819; temporários garis 962; total 12.781; restrição entre efetivos 4.055. Pessoas e snapshot do boletim conciliados nessa referência. Nova SIPE de dezembro pendente de incorporação na última verificação; não reutilizar esses números como dezembro. Conferir também o gerador/snapshot para que futuras atualizações preservem a composição e não revertam o ajuste.

## Pendências prioritárias
Homologação visual de todos os módulos, inclusive Home e páginas internas de 1746; testes de responsividade, execução, filtros e interatividade; verificação de rótulos e referências nos gráficos, barras, insights, tabelas e acesso metodológico; conciliação entre módulos; teste JS financeiro. Não tratar alteração parcial de CSS como atendimento integral ao modelo aprovado. Confirmar se a versão atual já incorpora a SIPE nova, sem sobrescrever dados mais recentes. Nomenclaturas e propostas estruturais/metodológicas não autorizadas permanecem pendentes.

## Entrega
Relatório por módulo e por padrão 11.1–11.7: evidência, teste, resultado, correção, commit e pendência. Capturas antes/depois quando pertinente. Informar limitações reais e não declarar homologação sem renderização e teste efetivos.

## Encerramento técnico da etapa institucional 6 — 03/12/2026

Versão verificada: `46432420c00b29a40426e39c830b7f4ee691789b`. [Execução CI 47165171029](https://github.com/urbanflowrio/COMLURB/actions/runs/47165171029): regressão e integração aprovadas; Playwright 8/8 (4 desktop e 4 celular emulado), com capturas e relatório no artifact 15755821811. [Publicação Pages 47165168378](https://github.com/urbanflowrio/COMLURB/actions/runs/47165168378): sucesso. Escopo navegador: Home e três destaques, seis abas do Boletim e links, filtros e detalhamento DAF, indisponibilidade de snapshot, largura e erros de execução. Testes em servidor local do CI, não auditoria manual das capturas nem teste de todas as interações dos módulos publicados.

Integração intermodular tecnicamente encerrada no escopo definido: conciliação 1746, DAF, Home/Boletim, dicionário v0.3 e rastreabilidade. Ressalvas metodológicas permanecem conforme dicionário; não constitui homologação contábil nem validação de fórmulas ainda sem memória oficial. Progresso do programa: 6/7 etapas (85,7%). IPR fora do escopo. Próxima etapa: automação das atualizações, sem publicação automática de novos fechamentos sem controles e aprovação aplicáveis.

## Execução com fontes oficiais em 03/12/2026

| Frente | Evidência desta execução | Situação |
|---|---|---|
| DAF, outubro de 2026 | Exportações autenticadas das duas planilhas usadas em produção. O validador publicado carregou com HTTP 200 e conciliou internamente uma fonte que encerra em agosto. Na fonte do painel, os dois cálculos do validador coincidiram nos nove grupos Secretaria/Serviço. Visão Geral 2026, linha 73: faturamento bruto R$ 222.449.536,44, retenções R$ 27.173.911,03, valor líquido pago R$ 170.091.311,28 e débito líquido de 2026 R$ 25.184.312,06. O estoque de todos os exercícios somou R$ 54.416.708,29 em 411 registros de Base_Padronizada. Os cinco totais coincidem com o fechamento do Boletim. | Conciliação técnica executada. Correção da fonte do validador em revisão, commit `37d500af8fd1a11a91d2deaff3a2895053d48335`. Aceite funcional da DAF e verificação da correção em produção pendentes. |
| Pessoas e Movimentação, 01/12/2026 | `python3 automacao/preparar_pessoas.py` executou os dois geradores em conjunto com BASE SIPE (18.546 registros), cadastro consolidado de setores e Listagem de Desligados (4.181 registros). As duas saídas passaram pelas verificações do orquestrador e concordaram em quatro vínculos desconsiderados. Quadro de 18.542, 741 admissões e 1.685 desligamentos em 2026. A triagem temporal usou os agregados versionados de 26/10 e 01/12. | Candidato local. A série de Movimentação coincide com a publicada. O agregado de Pessoas difere em árvore, qualidade e metadados e requer revisão antes de qualquer substituição. |
| 1746, outubro de 2026 | `node automacao/validar-1746.cjs`: 34/34 Chamados e 36/36 Ouvidorias. Recontagem independente da planilha de auditoria do Drive usando somente linhas marcadas “Incluído”. As abas Dados Ouvidorias e Fechado Ouvidorias excluíram 1.530 linhas classificadas como PCO, com 2.267 ouvidorias de outubro e 32.587 acumuladas em 2026. Dados Chamados: 24.120 no mês e 278.807 no acumulado. | Totais da fonte e dos cubos conciliados. A execução do Apps Script e a geração dos cubos a partir de sua saída ainda precisam ser verificadas. |
| Boletim Executivo, outubro de 2026 | `node automacao/consolidar-boletim.cjs`: zero divergências para DAF, 1746 e os quatro totais históricos verificados de Pessoas em 26/10. | Automação parcial. Seguem pendentes SARC, AR, DTE, cobertura restante de Pessoas, financeiro do ano anterior e conteúdo editorial. |

As bases do Drive, identificadores individuais e arquivos intermediários ficaram no ambiente privado. Nenhum fechamento foi republicado. A validação completa ainda depende do resultado do CI no candidato, dos aceites aplicáveis e da conferência após publicação.
