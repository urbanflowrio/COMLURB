# HUB 1746 — continuidade e fechamento mensal

Atualizado em 15/12/2026. Responsável pela decisão de incorporar revisões e pela homologação executiva — Greicy Moreira.

## Comece aqui

Este documento registra como continuar o trabalho sem depender do histórico do chat. Antes de atuar, leia este arquivo, a planilha oficial e os arquivos de corte publicados. Confira as versões atuais antes de editar. Execute somente as etapas autorizadas e registre resultados concretos.

Para o próximo mês, use a auditoria oficial de novembro como referência do histórico congelado. Deposite as duas extrações finais da nova competência em base historico, confirme a competência e o corte de cada canal e processe os originais mensais.

## Arquivos e funções

| Recurso | Endereço | Uso |
|---|---|---|
| Bases oficiais | https://drive.google.com/drive/folders/13cmvRlXG2bzzoRQ2qNrzNxZDq4psLbDD | Pasta base historico |
| Extração mensal de Chamados | `chamados_MM.AA.xlsx` em base historico | Usar a extração da competência. A extração de novembro foi [chamados_11.26.xlsx](https://drive.google.com/file/d/1yYHSsXQc1wKnN6QqQcYdwhyQzdbYO9sx/view), preservada no arquivo histórico |
| Extração mensal de Ouvidorias | `ouvidorias_MM.AA.xlsx` em base historico | Usar a extração da competência. A extração de novembro foi [ouvidorias_11.26.xlsx](https://drive.google.com/file/d/1JVkalelPasnTMW_kCWPCJvzzvYYw_l-X/view), preservada no arquivo histórico |
| Auditorias | https://drive.google.com/drive/folders/1al5FkJdvWHEEjZEOYFEtlBa4-m42O-DE | Fechamentos e cópias identificadas |
| Auditoria oficial novembro | https://docs.google.com/spreadsheets/d/1771EgS293NIugw5nAg6yK-ifEz48bX40U3CzKLL976s/edit | Referência vigente para preparar dezembro. Novembro encerrado e gravado pelo conector do Sheets em 04/12 |
| Auditoria oficial outubro | https://docs.google.com/spreadsheets/d/1vpL5fEmzyy5c3grf4ZNiDNpDepLYVtTGcPuztwQwt8A/edit | Arquivo correto para consultar outubro. Modelo integrado em 17/11 |
| Teste Apps Script v3 | https://docs.google.com/spreadsheets/d/16u81q37Nx-yn3UEEwwBykzji14NETN5DHJHQjcemAWo/edit | Contém novembro SIMULADO e revisões sintéticas. Nunca tratar como fonte oficial |
| Teste anterior | https://docs.google.com/spreadsheets/d/1PHWfjDfmiOa7V7qT_WSUKrhHnz7kn3dIB9Q0p3xo74E/edit | Etapa anterior de validação |
| Cópia de recuperação | https://docs.google.com/spreadsheets/d/1Pv93K_nIpsUGzNlD9biqhlBuWv0y-CGbzmMvCRR8vFg/edit | Estado de outubro antes da integração de 17/11 |
| Projeto Apps Script oficial | https://script.google.com/u/0/home/projects/1SHkCyoXThkxBfNZnkRsg-EyApmIcGsmwWjh1ShfvqSzdWcsXAEcO6fMC/edit | Projeto vinculado aberto pela planilha oficial. Nome Fechamento mensal HUB 1746. Função fecharMes |

Se um link do Apps Script não abrir, entre na planilha oficial e use Extensões → Apps Script. As permissões dependem da conta Google.

## Decisão sobre o histórico

Em 17/11/2026 Greicy aprovou a republicação de 16/11/2026 como referência oficial, incluindo janeiro a setembro recalculados. A aprovação está na aba Aprovação do histórico da auditoria oficial. O commit 5c7f6d1 publicou os seis módulos. A versão de 05/11, commit 149324f, permanece como versão anterior para rastreabilidade.

Exemplos da revisão já incorporada e aprovada:

| Indicador | Versão anterior | Referência aprovada |
|---|---:|---:|
| Chamados outubro/2026 | 24.116 | 24.120 |
| Ouvidorias operacionais outubro/2026 | 2.213 | 2.267 |
| Variação das Ouvidorias de outubro contra 2025 | −17,9% | −15,9% |
| Chamados jan–out/2026 | 278.888 | 278.807 |
| Ouvidorias jan–out/2026 | 32.562 | 32.587 |

Os arquivos de corte informam 11/11/2026. A data real da extração de Chamados ainda precisa de comprovante próprio. A data de alteração no Drive não prova a data da extração.

## Regra para revisões futuras

Cada fechamento publicado fica congelado em todos os recortes, inclusive bairro, serviço, subtipo, AP e gerência. O acumulado oficial soma os meses congelados com o novo mês.

Toda nova extração deve ser comparada com os meses fechados. Registrar qualquer diferença e seu efeito sobre indicadores, taxas, rankings, tendências, prioridades e metas aplicáveis. Revisões com saldo municipal zero também devem aparecer, pois podem mudar bairros e serviços.

Exemplo — outubro publicado com 1.200 e extração de novembro com 1.210. Outubro e o acumulado oficial usam 1.200. Registrar +10 como revisão de outubro. Se houver impacto na leitura publicada, apresentar a revisão à Greicy para decisão. Após aprovação formal, atualizar de forma consistente todos os recortes e registrar a versão anterior, a nova, a fonte, a data e a aprovação. Não usar limiar percentual fixo como único critério.

## O que a Greicy faz

Atualiza os dois arquivos oficiais de Chamados e Ouvidorias e identifica competência e data de corte. O período parcial precisa estar distinguido do fechamento oficial. Uma base pronta pode ser auditada internamente; a comparação final depende dos valores publicados do mesmo período.

## Rotina completa para quem executar

1. Ler este documento e conferir arquivos oficiais, competência, corte e última auditoria. Identificar se houve nova extração nos mesmos arquivos. Ignorar cópias de teste como fontes.
2. Preparar a auditoria da competência no padrão Auditoria HUB 1746 - AAAA-MM. Preservar o arquivo do fechamento anterior e sua referência. Verificar se já existe auditoria da mesma competência para evitar duplicação.
3. Importar as duas fontes, conservar os campos originais e aplicar os catálogos aprovados. Informar os números dos meses em todas as linhas novas, inclusive na coluna auxiliar O. Essa coluna precisa estar preenchida antes de calcular os dados oficiais.
4. As abas Fechado Chamados e Fechado Ouvidorias guardam as linhas publicadas como valores. As abas Dados combinam os meses anteriores guardados com a competência atual. Congelados registra os totais publicados. Parâmetros define o mês analisado.
5. Conferir Mensal, Serviços, Bairros e taxas, Território e Decomposição. Os detalhes devem somar o mesmo total oficial. Um serviço novo deve ser sinalizado e incluído após validar a classificação.
6. Registrar revisões de todos os meses anteriores, incluindo mudanças de conteúdo com saldo zero. Na planilha, Revisões compara os totais e Registro de revisões guarda o resultado detalhado da rotina. Revisões não incorporadas é o conceito de governança. A aba de totais isolada não detecta todas as mudanças de recorte.
7. Capturar valores publicados com fonte, caminho ou chave, data e competência. Atualizar a competência da referência em Conferência e Bairros e taxas. Quando houver referência de outro mês, mostrar Pendente.
8. Consultar Placar. Separar comparações com o HUB, controles internos, pendências e repetições. Uma pendência precisa de explicação. Confirmar que a contagem fecha. Não apresentar todas as linhas como evidências independentes.
9. Depois de reconciliar o publicado, guardar as linhas do mês, registrar os totais em Congelados e criar um único registro de fechamento. Conferir conteúdo e totais antes de avançar a competência.
10. Em interrupções, conferir o estado já gravado e retomar sem duplicar. O script v3.1 trata retomada por conteúdo das linhas em A:O, desconsiderando sua ordem. Meses já concluídos não devem ser regravados com uma revisão posterior sem aprovação.
11. Entregar link da auditoria, resultado dos controles, revisões e limitações. Em ausência de nova extração, nenhuma nova auditoria deve ser criada.

## Sustentação técnica dos insights de cada fechamento

Antes da homologação executiva, arquivar no Drive restrito de auditoria, por módulo, ano e competência:

- Uma planilha de memória de cálculo com uma linha de índice para cada afirmação quantitativa do boletim, dos cartões e dos quadros. Registrar a frase, o período comparado, a fonte oficial, a data de corte, o recorte, o intervalo de comprovação e a situação da validação.
- Na mesma planilha, guardar a referência à aba e às linhas ou à chave de origem, os volumes dos dois períodos, os denominadores, as fórmulas, os filtros e as exclusões. Incluir as tabelas completas e os rankings quando a frase destacar liderança, concentração, aumento ou redução.
- Um documento de fundamentação com a evidência, a justificativa, os limites da conclusão e um link direto para o intervalo de cálculo de cada insight.
- A conciliação entre os valores recontados nas fontes oficiais e os valores do boletim. Registrar diferenças e pendências antes de qualquer alteração editorial e conferir o texto servido após a publicação.

No 1746, registrar os links da planilha e da fundamentação na aba Fechamento da auditoria da competência. Identificar Chamados e Ouvidorias operacionais, aplicar os critérios homologados e usar o histórico congelado nos meses encerrados. Aplicar o mesmo procedimento aos demais módulos analíticos com as fontes e regras de cada módulo. Manter as evidências e os links internos no Drive restrito.

## Histórico mensal do Boletim Executivo

Após confirmar a publicação da competência, arquivar na pasta restrita do mês uma cópia autônoma do Boletim Executivo 1746 em HTML, com opção de impressão, e a versão em PDF. Identificar ambos pelo ano e mês do boletim, manter o corte visível e conferir texto, números e legibilidade. Em republicações, guardar uma nova versão identificada e preservar a anterior.

Usar `Boletim_Executivo_1746_AAAA-MM.html` e `Boletim_Executivo_1746_AAAA-MM.pdf`. Conferir se os dois arquivos já existem antes de gerar. Registrar os links na aba Fechamento da auditoria mensal.

## Regras de dados

- Chamados excluem registros com marcação OUV conforme catálogo. Ouvidorias operacionais excluem PCO.
- Tipo original determina o serviço. Preservar os campos originais e o mapeamento.
- Limpeza agrega LIMPEZA e LIMPEZA (DLU).
- Instalação ou retirada de papeleira é distinta de limpeza de papeleira, contêiner e caçamba.
- Campo Grande inclui os registros de OG18G dentro do bairro. Evitar dupla contagem.
- Nos dois canais, Engenho Novo, Jacaré, Riachuelo, Sampaio, Rocha e São Francisco Xavier com AP nula na fonte devem receber AP3 no campo tratado, preservando o campo original. Jabour pertence à AP5. Outros casos sem AP exigem conciliação territorial antes de publicação. O validador rejeita AP fora de AP1–AP5 em todos os recortes, inclusive serviço e subtipo.
- Chamados por 10 mil moradores = Chamados do bairro ÷ moradores do bairro no Censo 2022 do IBGE × 10.000. A população do bairro não representa toda a cobertura de uma gerência.
- As bases são exportações agregadas. A conciliação não comprova cada protocolo individual.

## Automação e Apps Script

Existem duas rotinas distintas.

A tarefa Auditoria mensal do 1746 no ChatGPT verifica as bases diariamente, por volta das 15h25 de Brasília, e compara com o HUB. Suas instruções incluem esta governança, aprovação da referência de 16/11 e uso do modelo validado. A configuração agendada não prova que um fechamento futuro já foi executado.

O Apps Script fecharMes está salvo no projeto oficial, conforme tela apresentada pela Greicy em 17/11. Nenhum acionador de execução automática foi confirmado no projeto oficial. Salvar o código não cria agendamento. Não é necessário usar Implantar para a rotina vinculada à planilha. A primeira autorização e execução oficial continuam pendentes. O conector do Drive pode ler e gravar planilhas, mas não executa por si só o Apps Script. Uma simulação pela API deve ser descrita como simulação.

O script não importa sozinho as duas fontes do Drive nem publica os seis painéis. Esses passos pertencem ao processamento mensal descrito acima. Evitar prometer publicação automática por apenas colar dados nas fontes.

## Validações concluídas em 17/11

O roteiro v3.1 foi executado no Apps Script da cópia de teste e mostrou ROTEIRO COMPLETO: PASSOU em 117,5 segundos. Cenários executados — interrupção após Chamados, retomada e repetição. Foram guardadas 2.721 linhas de Chamados e 1.563 de Ouvidorias no novembro simulado. As revisões sintéticas incluíram Portuguesa +2 e Zumbi −2 em agosto, +5 Chamados em setembro e +2 Ouvidorias em outubro. Esses números são exclusivamente do teste.

A integração da estrutura na auditoria oficial de outubro foi conferida pelo conector. Resultado — 135 comparações com o HUB e 20 controles internos aprovados, zero divergências, cinco pendências e 61 repetições à parte. Total de 221 linhas de teste. Os 162 bairros fecharam com o total oficial. Acumulados oficiais — Chamados 245.647 em 2025 e 278.807 em 2026; Ouvidorias 28.192 e 32.587.

A migração preservou as bases reais de outubro. A estrutura foi transferida sem incorporar os registros sintéticos de novembro. O projeto oficial recebeu apenas o código de fechamento; o roteiro sintético pertence à cópia de teste.

## Pendências e próximo passo

**Dezembro de 2026.** Usar a API do Google Sheets pelo conector para a gravação do fechamento, após receber as extrações finais, validar o candidato e obter a aprovação de publicação. Verificar o estado antes de escrever, registrar a competência uma única vez e conferir depois o congelado, o registro e os totais publicados. A primeira gravação de uma competência nova pelo Apps Script deve ser testada em cópia com dados reais antes de trocar a rota de produção.

| Item | Situação e ação |
|---|---|
| Primeiro fechamento real com o novo modelo | Concluído em novembro de 2026 pelo conector do Sheets. A rotina de gravação de uma nova competência pelo Apps Script continua sem validação |
| Autorização e primeira execução oficial do Apps Script | Pendente. Conferir competência e controles antes de executar e guardar log e tempos |
| Agendamento no Apps Script | Nenhum acionador confirmado. A tarefa do ChatGPT já faz a verificação diária. Avaliar necessidade antes de criar outra rotina |
| Data real da extração de Chamados | Não comprovada. Obter registro de extração da COMLURB |
| Cinco pendências da planilha | Referências de decomposição de outubro sem comprovação como publicação. O cálculo fecha; registrar como pendência de referência, sem convertê-la em aprovação |
| Conferência visual dos cartões do Histórico | Inspeções de desktop e móvel registradas em 07/12/2026, conforme evidências abaixo |
| Rótulos antigos nas páginas | Tratados nas regularizações de novembro e nas revisões de 07/12. Conferir o texto da competência candidata em cada novo fechamento |
| Documento antigo RASTREABILIDADE.md | Mantém números anteriores de 05/11. Consultar o aviso de versão e este documento para a referência de 16/11 |
| Virada 2026 → 2027 | O modelo compara colunas 2025 e 2026 e o script não avança dezembro para janeiro. Adaptar parâmetros, colunas, assinaturas e registros para incluir o ano antes de usar em 2027 |
| Desempenho | Acompanhar o tempo real das novas competências e as abas de dados que replicam a base |

## Como deixar a continuidade registrada

Ao concluir uma alteração, atualizar este arquivo com data, ação, evidência, resultado e pendência. Registrar a fonte e a versão utilizadas. Guardar snapshots e decisões aprovadas. Diferenciar publicado, calculado, testado e efetivamente executado. Ler o estado atual dos arquivos antes de afirmar que algo continua válido.

## Organização da pasta AUDITORIA — atualizada em 17/11/2026

Na [pasta AUDITORIA](https://drive.google.com/drive/folders/1al5FkJdvWHEEjZEOYFEtlBa4-m42O-DE), os arquivos de consulta são os fechamentos oficiais, com nome Auditoria HUB 1746 - AAAA-MM. Outubro é a planilha oficial já vinculada neste guia. A aba Leia primeiro explica essa organização.

| Local | Conteúdo | Quando consultar |
|---|---|---|
| Pasta principal AUDITORIA | Auditorias oficiais mensais | Consultar, conferir e continuar o trabalho |
| [Arquivo de versões](https://drive.google.com/drive/folders/1s-vCGYYIfKhblwL-qCDyZuUoSog9znF7) | ARQUIVO - Auditoria outubro antes da integração - 17-11-2026 | Recuperar o estado anterior ou comparar versões |
| [Testes](https://drive.google.com/drive/folders/1X4XxvyQYKxBnVIlQ5X87a3vMuYK32hwU) | Teste Apps Script v3 e teste anterior de fórmulas por critério | Consultar evidências técnicas e repetir testes em cópias |

A cópia v3 contém novembro simulado e alterações artificiais. Esses dados não pertencem ao fechamento oficial. As três planilhas auxiliares foram movidas para as subpastas, mantendo seus IDs e links. Nunca escolher a fonte somente pela data da última modificação ou por ser o arquivo maior. Usar a função e os links registrados neste documento.

## Controle de candidatos no CI — etapa 7

Executar `node automacao/validar-1746.cjs` no checkout candidato. Confere fechamento comum, totais por AP, gerência, bairro, serviço, mensal e acumulado, além de presença explícita de PCO nas dimensões operacionais. Relatório no CI, sem autorização automática de publicação. Não substitui a exclusão de PCO na base original, a comparação granular dos meses congelados nem a execução autorizada do Apps Script fecharMes. Não usa novembro simulado. Modelo ainda limitado a 2026. Candidatos reais devem passar pela branch homologacao e revisão de histórico.

## Geração de cubos candidatos a partir do fechamento exportado

Exporte a auditoria oficial em XLSX depois de conferir a competência e o corte na planilha. Em ambiente privado com Python e openpyxl, use o checkout que contém a versão publicada como referência. A saída deve ser um diretório novo fora desse checkout. Exemplo de reprodução de outubro:

```sh
python automacao/conciliar-1746.py /privado/auditoria.xlsx . --gerar /privado/candidato --competencia 2026-10 --corte 2026-11-11
node automacao/validar-1746.cjs /privado/candidato
```

A rotina aceita a competência publicada ou a imediatamente seguinte no esquema 2025–2026. Recalcula o mês e o acumulado das abas Dados, usando exclusivamente as linhas com tratamento Incluído. Antes de gravar o candidato, compara os meses congelados com as abas Fechado, recompõe os recortes publicados e interrompe em divergência. A saída contém os dois cubos e seus arquivos de corte marcados como candidatos. A exportação autenticada, a execução de fecharMes, as demais bases derivadas e a publicação continuam como etapas próprias. Registrar o resultado dos validadores e a aprovação antes de incorporar um novo fechamento.

## Fechamento de novembro de 2026

- Corte de Chamados e Ouvidorias: 04/12/2026. A [auditoria de novembro](https://docs.google.com/spreadsheets/d/1771EgS293NIugw5nAg6yK-ifEz48bX40U3CzKLL976s/edit) usa o modelo oficial de outubro. Foram registradas 1.246 diferenças por recorte e os fechamentos de janeiro a outubro foram preservados.
- Novembro de 2025/2026: Chamados 22.724 / 30.819; Ouvidorias operacionais 2.656 / 2.757. Janeiro a novembro de 2025/2026: Chamados 268.371 / 309.626; Ouvidorias operacionais 30.848 / 35.344.
- Os seis painéis foram preparados no [PR de homologação](https://github.com/urbanflowrio/COMLURB/pull/20). Foram aprovadas 70 verificações do validador dos cubos, 297 verificações de histórico e agregações e 12 testes de navegação dos painéis em Chromium, em larguras de 1.440 e 390 px. O teste local serviu as versões declaradas de Chart.js e Leaflet a partir dos respectivos pacotes.
- Publicação aprovada por Greicy em 04/12/2026. O PR #20 foi integrado no commit `b573b6d`. Os seis painéis públicos e os 162 bairros foram conciliados com a planilha. O fechamento de novembro foi registrado uma vez, com 2.778 linhas de Chamados e 1.606 de Ouvidorias congeladas e os quatro totais conferidos. A gravação usou a API do Google Sheets. As 1.246 diferenças históricas permanecem no registro de revisões.

## Retificação territorial de novembro — 04/12/2026

A regra homologada em outubro foi reaplicada às ouvidorias: 557 linhas na Base Ouvidorias e 43 no fechamento de novembro (41 operacionais e 2 PCO) corrigidas exclusivamente na coluna M; origem preservada. Novembro: 75/56 ouvidorias operacionais transferidas de Nulo para AP3, que passa a 1.022/1.057. Totais municipais inalterados. Janeiro a outubro congelados preservados. Cubo e dados derivados corrigidos em branch. Cruzamentos da Linha do Tempo particionados por competência devido ao limite de transferência do arquivo único; a página carrega as partes em ordem. Não reutilizar o arquivo monolítico legado sem regenerar a classificação. Validação integrada e publicação devem ser confirmadas antes de encerrar a retificação.

## Reauditoria da retificação territorial — 04/12/2026

- PR #21 integrado em `fabd8480d226ad40f0daf167ce3425e85cddb601`; CI pós-merge 47357761355 aprovado. Boletim Executivo atualizado em `982df9ea041dbcfa08cf96a21b903fba739d1b88` com AP5/AP3 (6.247 de 8.095 chamados adicionais, 77,2%) e Engenho Novo (+249); CI 47359502026 aprovado.
- Reprocessamento independente das abas Fechado Chamados e Fechado Ouvidorias da auditoria oficial de novembro: 30.902 e 19.054 linhas respectivamente, 30.888 e 17.395 incluídas, 1.659 linhas PCO excluídas. Nenhuma AP inválida entre as linhas incluídas.
- Comparações com os cubos nos recortes efetivamente disponíveis (setembro, outubro, novembro e acumulado): gerais 1.862 Chamados e 1.836 Ouvidorias; por subtipo e seus recortes de AP, gerência e bairro 29.924 Chamados e 23.386 Ouvidorias. Total 57.008 comparações sem divergência. Não equivale a auditoria de protocolos individuais ou da extração bruta original. Grumari não tem registros em novembro e consta no acumulado.
- Conferência da planilha: 135 referências de outubro ainda misturam controles históricos fixos e fórmulas dependentes da competência; não promover em bloco para novembro. Cinco referências de decomposição de outubro permanecem sem comprovação da publicação; controle de dez meses com revisões não incorporadas deve permanecer sinalizado. Preservar as 1.246 diferenças históricas e a aprovação anterior. Atualizar referências somente mediante correspondência de indicador, período e fonte independente; não copiar o próprio valor calculado como referência.
- Testes automatizados do navegador aprovados no CI; conferência direta do GitHub Pages após a retificação ainda não comprovada. Não confundir integração em main com publicação visual verificada.

## Regularização final da auditoria de novembro — 04/12/2026

**Fontes efetivas da competência:** [chamados_11.26.xlsx](https://drive.google.com/file/d/1yYHSsXQc1wKnN6QqQcYdwhyQzdbYO9sx/view) e [ouvidorias_11.26.xlsx](https://drive.google.com/file/d/1JVkalelPasnTMW_kCWPCJvzzvYYw_l-X/view), corte informado de 04/12/2026. Os links de planilhas históricas no início deste documento são referências anteriores, não fontes do fechamento de novembro. A aba Fontes da auditoria identifica os arquivos corretos.

- Auditoria oficial: catálogo atualizado e controles antigos conciliados individualmente com os arquivos versionados. 177 controles aprovados (136 comparações e 41 controles internos), zero divergências, zero referências antigas sem conciliação, 61 repetições fora do placar. Única sinalização: dez meses com revisões não incorporadas, conforme congelamento aprovado. As comparações são com os dados versionados e não certificam a versão servida pelo GitHub Pages.
- Decomposição por serviço recalculada a partir da Linha do Tempo: outubro demanda +307, composição +145, taxa -931, sem denominador +49, total -430; novembro +946, +99, -981, +37, total +101 (efeitos arredondados). Não houve incorporação de revisões históricas.
- Rótulos de prévia removidos dos metadados do Histórico e Linha do Tempo; os volumes não foram alterados. Commits 17fab93afbd0f228e766e726d62e7365f26e5ec3 e 21f7872ca2c3b4f5e8e4c086aed08d78182d424a.
- A regra territorial e o bloqueio de AP inválida permanecem obrigatórios. Não atribuir AP3 indiscriminadamente. O gerador consome o campo tratado da auditoria; classificação de novas fontes deve preceder a geração e passar pelo validador. O fechamento não depende de reclassificação retroativa.
- Limitação residual: acesso direto aos seis endereços do GitHub Pages indisponível neste ambiente (falha de resolução DNS); não registrar como homologação visual de produção. A validação numérica e a documentação da auditoria estão concluídas; a confirmação da entrega em produção é uma etapa distinta.

## Confirmação de CI e implantação — 04/12/2026

- Commit de referência `3c9d04e7c63f9c8c7f2093885b9f65f269dde54d`: [regressão integrada 47389239032](https://github.com/urbanflowrio/COMLURB/actions/runs/47389239032) concluída com sucesso nos jobs regressao e navegador; 10 testes integrados desktop/celular aprovados. São testes locais, não uma nova inspeção individual dos seis painéis públicos.
- [Implantação Pages 47389239663](https://github.com/urbanflowrio/COMLURB/actions/runs/47389239663) do mesmo commit concluída com sucesso nos jobs build, deploy e report-build-status.
- [Relatório e capturas do navegador](https://github.com/urbanflowrio/COMLURB/actions/runs/47389239032/artifacts/15870285580) disponíveis até 18/12/2026; [controle 1746](https://github.com/urbanflowrio/COMLURB/actions/runs/47389239032/artifacts/15869715040) até 04/03/2027. Os logs mostram tentativas de caminhos alternativos de logo na DAF com 404 seguidas de recuperação 200; não caracterizam falha do 1746.
- Nova tentativa de acesso aos seis endereços públicos indisponível; a home recuperada é uma captura antiga. Não comprova renderização atual. Mantém-se a inspeção visual em produção como pendência, sem reabrir os números homologados. Não alterar congelados, revisões ou placar por causa dessa limitação.


## Inspeção direta e ajustes do Histórico — 07/12/2026

Os seis painéis foram abertos no navegador em produção. Conferidos os totais mensais e acumulados visíveis, troca de período nos canais e no Comparativo, mapa de Chamados, drill-down de novembro no Histórico e abertura do detalhamento na Linha do Tempo. Os cartões sem RG exibiram 147,5 → 133,6 e 144,8 → 137,8. Esta inspeção desktop não equivale a testar todas as combinações de filtros ou a uma nova reauditoria integral.

Correção autorizada: a nota da série exploratória agora distingue outubro parcial e ausência de novembro nessa série do fechamento oficial de novembro. Nas tabelas e detalhes, uma categoria só recebe o selo Taxa válida se ambos os anos tiverem denominador positivo; caso contrário, recebe Só volume. Valores e taxas individuais disponíveis permanecem preservados. Nenhuma base, congelado ou revisão foi alterada. Implementação: commit 3700c780c847bb9c061af3bf68a80569baead770. Confirmação da entrega desta alteração deve ser feita na versão publicada.


## Reprodução da auditoria de novembro — 07/12/2026

A auditoria oficial foi exportada pela conta COMLURB. O gerador de candidatos reproduziu os dois cubos fora do repositório, com 11 meses fechados e 20 recortes conferidos em cada canal. O validador aprovou 601 verificações de Chamados e 801 de Ouvidorias operacionais. Volumes de novembro e acumulados coincidiram com a publicação. O controle passou a validar o corte e o limite congelado em cada manifesto, além de exigir referência de aprovação para a situação publicada.

O teste de virada aceitou corte em janeiro para dezembro fechado e manifesto candidato de janeiro após congelamento de dezembro. A geração do cubo e as páginas ainda usam o esquema 2025–2026. A validação do manifesto, isoladamente, não homologa o fechamento de janeiro/2027. Para migrar, validar em cópia a troca dos anos das abas, o Apps Script, a assinatura do congelamento, os cubos, as bases derivadas, os seletores e a janela móvel de 13 meses. Preservar separadamente as séries já fechadas.
## Tratamento do parecer independente de 07/12/2026

O parecer confirmou os números publicados e classificou a auditoria como aprovada com ressalvas. O registro abaixo incorpora as medidas e limites ao procedimento oficial. Janeiro a outubro permanecem congelados. Novembro mantém o corte de 04/12/2026 e os universos operacionais aprovados.

| Ressalva | Tratamento e evidência |
| --- | --- |
| Dados usava a Base para um mês já concluído | As duas fórmulas A5 da auditoria consultam o Registro de fechamentos, situação Concluído. Em cópia isolada, alterar uma linha de novembro em cada Base de 1 para 1.001 manteve as quatro células de Mensal: 22.724, 30.819, 2.656 e 2.757. A cópia teve os valores de teste revertidos. O gerador conciliou 11 meses com o Fechado em ambos os canais. |
| Artefatos AP3 ↔ Nulo | Revisões não incorporadas ganhou chave por recorte com AP tratada nos seis bairros e classificação por saldo em ambos os anos. Das 1.246 linhas preservadas, 1.020 ficaram identificadas como sem diferença após tratamento. Revisões!J5:J16 sinaliza quatro meses. Junho, agosto e setembro têm alterações de recorte com saldo municipal zero. Outubro conserva −23 chamados e −12 ouvidorias operacionais. |
| Duas chaves de Sampaio e AP de origem | A comparação independente agrega o recorte pela AP tratada, evitando multiplicidade na comparação. As linhas congeladas permanecem preservadas. A autoria da AP de origem e a eventual regularização estrutural de duas chaves no Fechado dependem do histórico da extração de outubro e da validação do Apps Script oficial. |
| Insight de Ouvidorias e Boletim 1746 | Ouvidorias mostra maior alta e queda em números absolutos. As duas fontes originais de novembro confirmam Limpeza +4.320 chamados e +587 ouvidorias, Remoção Gratuita −529 ouvidorias, AP5 +3.174 e AP3 +3.073 de +8.095 chamados e as lideranças de Bangu, Campo Grande e Engenho Novo. O Boletim institucional de outubro é histórico. |
| Histórico: poda, taxas e matriz | O preparador analítico consolida os dois rótulos de poda no drill-down sem alterar os cubos originais. A tabela, o detalhe e o gráfico usam a classificação do mesmo agregado. A matriz inclui novembro e janeiro a novembro. Taxas são descritivas: volume reduzido, ausência de par, quebra de origem ou razão extrema exigem revisão de comparabilidade. Uma razão acima de mil, por si, não implica erro na contagem. |
| Denominador e decomposição | Serviços!I5:I184 passou a usar Mensal!B. Decomposição contempla a união dos serviços dos dois canais, pelas linhas incluídas. O recálculo independente sobre o Fechado confirma demanda/composição/taxa/sem chamados de +720,64/+461,20/−26,84/+92 em agosto, +307,30/+145,05/−931,36/+49 em outubro e +946,15/+98,76/−980,91/+37 em novembro. O fechamento algébrico é controle de consistência, não validação de fonte. |
| Aprovação e inspeção | O registro de republicação histórica foi conciliado com a aprovação de 17/11. A aprovação de novembro de 04/12 e a inspeção publicada de 07/12 em desktop ficaram explicitamente datadas. Aprovações de retificações posteriores exigem o respectivo registro. |
| Placar e fontes | O relatório de extrações originais é evidência separada do placar de coerência planilha/HUB. Os 177 controles legados permanecem para rastreabilidade; o total deles não representa verificações independentes. A contagem de recortes de revisão do script usa o universo operacional e a AP tratada. |
| Apps Script em produção | Versão implantada, autorização, idempotência e registro de revisões pelo procedimento oficial continuam a verificar. Novembro foi escrito via API conforme o registro; a causa da opção pela API não foi comprovada. |
| Papeleira | A série de Chamados chegou a zero em novembro contra 175 em 2025. A auditoria não confirmou mudança de demanda ou regra de registro. O Histórico mantém os volumes e suprime a taxa comparativa do serviço enquanto a quebra não for esclarecida. |

### Procedimento adicional de conferência

Execute `python automacao/auditar-originais-1746.py auditoria.xlsx chamados.xlsx ouvidorias.xlsx` fora da área pública com exportações autenticadas. O programa compara a extração aos recortes congelados, exclui OUV de Chamados e PCO de Ouvidorias, aplica AP3 no recorte autorizado, emite os movimentos de novembro e recalcula a decomposição a partir dos serviços do congelado. Execute também a conciliação de cubos, o teste do Histórico, os testes funcionais e registre commit, URL, data, dispositivo e verificações efetivamente feitas em produção. Depois de gerar um novo agregado para o Histórico, aplique `node automacao/preparar-historico-1746.cjs agregado.js saida.js` e confira as competências e a matriz antes da publicação.

### Complemento à homologação de novembro

O commit 8e82fa4 teve os seis painéis verificados em desktop e em Chromium móvel a 390 × 844. A versão 3.1 de `fecharMes`, verificada no projeto vinculado, foi executada duas vezes na cópia isolada em 07/12. Primeiro reconheceu novembro fechado e avançou o parâmetro da cópia para dezembro. Depois registrou “Já fechado: não gravar nada”. A conferência da cópia confirmou um único fechamento de novembro, os quatro totais congelados e o registro de revisões no intervalo verificado. A evidência consta na aba Aprovação do histórico da auditoria oficial. A abertura de um novo fechamento e a virada de exercício ficam para janeiro, quando dezembro será processado.

## Revisão dos insights da Linha do Tempo a cada fechamento

Após gerar a série mensal da Linha do Tempo e reconciliá-la com os dois cubos e o Histórico, atualizar os seis blocos e o destaque com a leitura da competência. Recalcular as taxas por mil e as variações a partir dos valores absolutos congelados, arredondando somente na exibição. Conferir os extremos, a sequência de altas e quedas e os períodos de comparação. Se a série mudar de direção, revisar a interpretação, os rótulos dos blocos e o destaque.

Atualizar `data-insights-through` somente após revisar o conteúdo e registrar a evidência no dossiê interno. O teste de integração da Linha do Tempo compara essa competência ao manifesto de Chamados e verifica os números e a cascata. Ao mudar a leitura, atualizar no mesmo candidato as verificações numéricas e editoriais correspondentes. Conferir a renderização em desktop e celular antes da publicação e confirmar a versão servida pelo GitHub Pages.


## Avaliação de poda de árvores em logradouro · 15/12/2026

No painel Chamados 1746, consolidar os rótulos da fonte **Avaliação de poda de árvores em logradouro** e **Avaliação de poda de árvores em logradouro (180 dias)** sob o nome **Avaliação de poda de árvores em logradouro**, dentro de Manejo arbóreo. O sufixo de 180 dias identifica a mudança de prazo do mesmo subtipo. Preservar ambos os nomes na extração e no cubo bruto.

Na apresentação, somar os volumes dos dois rótulos por ano, competência, área, gerência e bairro. Recalcular diferenças, variações e participações a partir dos absolutos agregados. Conferir que os totais de Manejo arbóreo e do município permanecem iguais. Referência de conferência: novembro de 2025/2026, 1.666/1.738 (+72; +4,3%). Janeiro a novembro de 2025/2026, 22.087/23.830 (+1.743; +7,9%).

## Apresentação executiva de Chamados · 15/12/2026

Na visão geral, manter o gráfico mensal. Ao selecionar serviço ou subtipo, ocultar o gráfico e apresentar Histórico mensal inicialmente recolhido, com mês, volumes de 2025 e 2026 e variação percentual, utilizando a série acumulada do filtro ativo. Nas comparações por bairro e Área de Planejamento, usar duas barras comparativas de volume em escala comum, com diferença absoluta sinalizada; preservar as leituras prioritárias e a ordenação por magnitude da diferença. Não alterar fontes ou regras de cálculo por motivo visual. Alteração de referência: f4345992960feeb33e0532bdc784a52079b789c9. A conferência visual em produção deve abranger visão geral, serviço e subtipo, em desktop e celular.

### Padronização complementar dos comparativos executivos

Serviço, subtipo, bairro e Área de Planejamento usam o mesmo componente de duas barras horizontais de volume, em escala comum dentro de cada bloco, cores #a7bed4 (2025) e #90c4ed (2026), valores absolutos e diferença sinalizada. As legendas usam marcadores circulares preenchidos nas cores correspondentes e os rótulos dinâmicos do período; não usar nomes de cores como identificação. Não misturar barras de diferença laranja e trilhos com pontos nesses quatro blocos. Preservar filtros, navegação, fontes, histórico mensal e critérios de cálculo. Commit de implementação: 6e551a2e5a11f5bd1085fc7c444798604888090b. Conferência visual em produção pendente.

### Refinamento visual — legendas e histórico expansível

Esta decisão substitui os rótulos dinâmicos das legendas comparativas por marcadores circulares preenchidos identificados apenas pelos anos 2025 e 2026 (atualizar os anos na virada de exercício). O histórico mensal de serviço/subtipo permanece recolhido inicialmente, mas ao expandir exibe gráfico de linhas comparativo seguido da tabela. Reutilizar a configuração do gráfico mensal geral e a série acumulada do filtro. Aplicar o componente execRate às variações do histórico e da tabela de AP, seguindo o padrão existente: aumento em laranja #ffad6f, redução em azul esverdeado #98c8d0, zero ou indisponível neutro. Commit ace34cbfb2691e1f6d6bc18a80dc620135c52b20. Validação visual em produção pendente.

### Consistência visual e acabamento editorial — 15/12/2026

Os comparativos de serviço, subtipo, bairro, AP e evolução mensal devem compartilhar o componente de legenda anual, alinhado à esquerda, com círculos de mesma dimensão e cores consistentes. Alinhar títulos na mesma régua, preservar hierarquia tipográfica, espaçamento título–legenda–conteúdo e separação horizontal e vertical dos blocos. Evitar misturar legendas nativas de gráficos com legendas HTML de estilo diferente. Histórico mensal recolhido inicialmente; ao abrir, apresentar somente gráfico comparativo com resumo do último mês e tooltip de volumes, diferença e variação, sem tabela redundante nem texto explicativo de interação. Separar o histórico dos comparativos com margem de 48 px e divisor discreto. Conferir desktop e celular, alinhamentos, legibilidade, espaços em branco, ausência de duplicações, interações e coerência visual antes de considerar uma alteração homologada. Referência de implementação: 44eae2c3e7ac8c7d709cb115d6126c8c28ba68fd. Conferência visual em produção ainda pendente.

## Correção dos critérios de leituras prioritárias — 15/12/2026

Aplicada em Chamados (9000d3b66d858d7ea16e4709870aa96fe502223f) e Ouvidorias (56f0817f27c56f5720e39076007410ac520c4f1c). Para subtipo, selecionar destaques sobre todos os bairros com volume em pelo menos um ano; nunca limitar aos oito de maior volume. Para movimento absoluto, ordenar pela magnitude da diferença, identificar explicitamente aumento ou redução e excluir zeros. Para destaque territorial de tipo concentrado, escolher a maior diferença na direção do saldo do tipo, inclusive quando o volume atual é zero. Para percentual, exigir denominador positivo em 2025; priorizar recortes cuja base de 2025 alcance max(100, teto de 1% do total de 2026). Se não houver variação elegível nessa faixa, admitir base positiva menor com ressalva explícita; não calcular percentual com base zero. Consolidar coincidência de movimento absoluto e percentual e apresentar outro movimento relevante quando disponível. Empates de seleção são resolvidos por nome (pt-BR), após os critérios numéricos. Ausência de movimento recebe texto de estabilidade, não de aumento. Aplicar consolidação de poda somente em Chamados antes da seleção. Preservar cubos, totais e regras PCO.

Evidência desta execução: teste direto das funções publicadas de seleção e renderização em ambiente JS com DOM simulado, sobre os quatro períodos disponíveis e todos os níveis de ambos os cubos, aplicando a consolidação de poda: 185 recortes de Chamados (1.295 verificações) e 255 de Ouvidorias (1.785 verificações), sem falhas nas sete condições testadas por recorte. Limpeza de ralos em novembro: maior movimento absoluto de Chamados, Botafogo, -34. Foram examinadas cobertura do universo, magnitude, base positiva, direção e magnitude territorial, elegibilidade percentual e ausência de undefined/NaN no HTML. Não equivale a teste de navegador, nem à auditoria dos registros originais. A conferência de publicação, testes CI e renderização em produção deve ser registrada separadamente.


## Norma vigente de apresentação e continuidade dos seis módulos — 15/12/2026

Este capítulo prevalece sobre instruções visuais anteriores incompatíveis neste documento. É a referência para manutenção mensal, inclusive por outro responsável ou assistente. Não reconstruir o layout a partir de versões antigas. As regras de fechamento, congelamento, classificação, PCO, AP3 e auditoria anteriores permanecem vigentes.

### Padrão transversal
- Abrir a competência mensal fechada mais recente; oferecer acumulado do ano até essa competência, comparado ao mesmo intervalo do ano anterior. Exibir referência temporal explícita junto aos seletores, atualizar título, indicadores e textos juntos. Não confundir comparação anual com mês anterior. Não fixar novembro como regra permanente.
- Linguagem executiva: “chamados a mais/a menos”, “registros a mais/a menos”, “Principal aumento”, “Principal redução”, “Maior demanda”, “Maior crescimento percentual”, “Maior redução percentual”, “Destaque de crescimento”, “Destaque de redução”, “Principal movimento territorial”. Evitar “aumento líquido”, “absoluto” e jargão equivalente na interface; preservar a definição matemática internamente. Não confundir maior movimento em magnitude com maior aumento: o sinal determina a descrição. Não preencher cards sem relevância. Explicitar denominador reduzido ou indisponível.
- Manter identidade escura do HUB, alinhamento, hierarquia tipográfica, contraste, espaços uniformes e responsividade. Laranja #ffad6f para aumentos e azul esverdeado #98c8d0 para reduções; neutro para estabilidade/indisponível. Destaques não significam automaticamente desempenho bom ou ruim. Não duplicar gráficos, números ou conclusões sem finalidade distinta.
- Navegação de aprofundamento compacta, sem cards grandes. Comparativo territorial e Histórico continuam preservados, não excluídos, mesmo quando seus links são retirados de uma seção.

### Chamados e Ouvidorias
- Mesmo padrão de visão executiva, cabeçalho, seleção de período e comparativos. Drill-down por tipo/serviço e subtipo, retorno ao nível pai sem perder período; limpar tudo retorna à visão geral. Não reintroduzir abas ou avisos redundantes no cabeçalho de Ouvidorias. Manter informação de corte dinâmica e exclusão PCO na seção de fonte/critérios recolhível; preservar elemento `<div class="sub" id="dataCutoff" hidden></div>` e inicialização carregarCorte, conforme contrato de regressão.
- Visão geral mantém gráfico mensal. Serviço e subtipo exibem histórico mensal recolhido por padrão, expandindo somente gráfico comparativo, sem tabela duplicada ou botão “ver gráfico ampliado”. Preservar a série do filtro ativo, tooltip de ambos os volumes, diferença e percentual. Comparativos de serviço, subtipo, bairro e AP com barras horizontais pareadas, escala comum por bloco, anos em legenda circular à esquerda, #a7bed4 e #90c4ed para os dois anos. Diferença sinalizada ao lado. Separar histórico com divisor e 48 px de respiro.
- Leituras prioritárias antes do detalhamento. Aplicar os critérios de seleção documentados na seção imediatamente anterior; usar todos os bairros, não apenas oito; respeitar direção territorial, base percentual e estabilidade. Unificar coincidência dos dois critérios e selecionar movimento alternativo distinto quando existente. Manter distinção entre volume e percentual. Regra de poda: consolidar os dois rótulos apenas na apresentação de Chamados, antes de calcular destaques, preservando originais; o tratamento analítico anterior do Histórico permanece conforme sua própria metodologia documentada.
- Referências: Chamados drill-up 3f91f959d83f3ab2ec3c21ad3864a3ae7492e703; Ouvidorias padronização 1d6274d4c59ee2db8cd5d16a3f60b2294e5ac620 e contrato de corte 68b5bd2a3be06a7db81534b0675cfcafe927a8e8; nomenclatura executiva 1fe165526d776def3da55a17ee0224ee502ff200 e c2acc8a0a789cbd23c74b3a865e12552f02c98e1.

### Linha do Tempo
- Ordem vigente: título e síntese do período; referência temporal e seletores na mesma linha (empilhados em celular); três indicadores; botão de detalhamento; evolução da taxa com metodologia lateral; evolução mensal anual; título “Principais acontecimentos do ano” e seis blocos cronológicos; aprofundamento; fonte e rodapé.
- Novembro inicial na versão atual. A alternância mensal/acumulado deve atualizar indicadores, texto, referência e botão de detalhamento, sem mudar a série anual de contexto. Preservar a cascata de detalhamento e os cliques nos meses.
- Indicadores: Chamados, Ouvidorias operacionais e Ouvidorias por mil chamados. Mostrar diferenças de volume e percentuais com referência clara. Taxas com uma casa decimal e percentuais com até uma casa decimal, omitindo o zero decimal, em toda a interface, inclusive cards e textos analíticos, por arredondamento convencional; cálculo sem arredondamento intermediário. Volumes inteiros permanecem sem decimais. Régua mensal com valores de chamados maiores em linha própria, rótulo secundário e taxa legível. Acontecimentos cronológicos sem repetir a conclusão da seção de taxa; em novembro, destacar +27,8% de chamados frente a outubro.
- Seção de taxa em duas colunas (2/3 leitura, 1/3 metodologia), divisor vertical discreto, empilhamento em telas estreitas. Destacar somente o número central em laranja, não a frase toda. Manter metodologia visível, secundária mas legível (~14 px), sem fórmula destacada, sem gráfico ou card redundante. Texto vigente: “Em novembro de 2026, foram registradas 89,46 ouvidorias operacionais a cada mil chamados, frente a 116,88 no mesmo mês de 2025. Essa foi a menor taxa registrada em 2026, consolidando cinco meses consecutivos de redução, de julho a novembro.” Explicação: “A taxa é calculada dividindo o total de ouvidorias operacionais pelo total de chamados do mesmo período e multiplicando por mil. Sua redução indica que as ouvidorias passaram a representar uma proporção menor do volume de chamados.” Não inferir queda de quantidade de ouvidorias, qualidade do serviço ou relação causal. Atualizar afirmações sobre extremos e sequência de redução a cada fechamento. Não reintroduzir o detalhe expansível de agosto no rodapé; a decomposição permanece documentada internamente.
- Aprofundamento: Boletim Executivo, Análise de chamados, Análise de ouvidorias, nesta ordem. Fonte/corte preservados.
- Referências: 6b7109a3242f75bbaabb46dbab339a7f507879fe, 4f9b7ee98c110d6c8bc3ed0c866f2404267f24d3, 4c2eed1dce171b064a86f5d438acdc7c47417287, 603e128331d8ed15ab4ed61a591e91580b3fdf31, f062ea036575a619c8c069f98718d5915d53adc0, ff35b91610d31862b2e601639ef946768029ddf9, c6735c7d8c712fde9b9d11172c71b45fa30f6847. Testes atualizados em 7facbc8c06ef95744daacbf3a8ea6ed3a7b1e142 e 88c577a7f95b5b71516825a4dec476535fcbc948.

### Boletim Executivo, Histórico e Comparativo
- Boletim: foco na competência mensal, acumulado contextual, serviços e territórios; explicitar contribuição como proporção dos chamados a mais/a menos, com denominador numérico. Novembro: Limpeza 4.320 de 8.095 (53,4%); AP5+AP3 6.247 de 8.095 (77,2%). Não tratar esses percentuais como participação no volume total. Aprofundamento: Linha do tempo do 1746, Análise de chamados, Análise de ouvidorias. Bloco metodológico visual do rodapé retirado por decisão editorial; manter regras e fontes na documentação interna. Referências 6d1110441b6ca11c7a621f79146c1f026694e179, bcfb4446996ac0861a4670c4762b7e3038982450, f9ef718332e831aa46d838a1fc56ef79b0f4b864.
- Histórico e Comparativo continuam acessíveis diretamente, preservados e obrigatórios na conciliação mensal. Não excluir, descontinuar ou alterar regras de taxa/comparabilidade pelo fato de links terem sido ocultados. Conservar as evidências e ressalvas históricas registradas anteriormente.

### Auditoria e publicação
- Em 15/12, foram executadas 84.752 verificações de fechamento e cálculo dos cubos, 3.816 cruzamentos entre Linha do Tempo e cubos e 169 comparações com Histórico (88.737 no total, sem divergências nos controles executados). Separadamente, 3.080 verificações de seleção/renderização simulada em 440 recortes após correção dos insights, sem falhas nas condições testadas. Não somar como auditorias independentes, não confundir agregados com extrações originais, navegador ou produção. O reprocessamento independente das extrações originais não foi repetido nessa rodada; evidências anteriores permanecem válidas nos limites registrados.
- A cada competência, seguir procedimento de congelamento e aprovação, reprocessar originais, validar cubos, derivados, textos, rankings, percentuais e datas, confrontar os seis módulos, preservar dossiê interno de sustentação dos insights. Atualizar testes no mesmo candidato quando a redação ou o layout aprovado mudar, sem suprimir as verificações numéricas, de acesso ou navegação. Conferir regressão, navegador desktop/celular e publicação Pages para o SHA final; inspeção visual do endereço publicado é uma etapa distinta. Registrar falhas e correções, sem afirmar homologação antes das evidências.
- As mudanças desta sequência foram de apresentação e seleção de leituras; não modificaram os cubos ou os fechamentos. O estado dos testes finais deve ser consultado no GitHub Actions; não presumir aprovação apenas pelo deploy.

### Ajuste de sequência da Linha do Tempo — 15/12/2026

A interpretação da taxa, em duas colunas, deve aparecer logo após os indicadores iniciais e o botão de detalhamento, antes da régua mensal e dos acontecimentos do ano. Decisão aprovada para aproximar a explicação metodológica do indicador apresentado na abertura, sem alterar texto, cálculos ou identidade visual. Commit 50a727bfa90023db714bed36d54d506cb1e0b674.

### Precisão visual obrigatória — 15/12/2026

Padronizar todos os seis módulos do HUB 1746: percentuais com no máximo uma casa decimal (xx,x% quando necessário; suprimir o zero decimal após arredondamento: 30%, 0%, 35,6%), taxas e demais indicadores fracionários com uma casa decimal. Aplicar a cards, gráficos, legendas, tooltips, tabelas, textos e insights. Volumes e contagens de registros permanecem inteiros. Calcular com precisão integral e arredondar apenas na apresentação; manter precisão original nas bases e evidências de auditoria. Esta norma substitui orientações anteriores de exibição com duas casas decimais ou taxas inteiras.

### Referência temporal e concisão editorial — norma transversal de 15/12/2026

Uma referência temporal explícita por seção quando todos os dados utilizarem a mesma comparação, identificando o período atual primeiro e o período de comparação depois (mês e ano, ou intervalos completos). Referência específica no texto somente quando a comparação for diferente daquela indicada na seção. Não repetir mês e ano em cada insight, linha ou gráfico quando o contexto local já for inequívoco; em filtros dinâmicos, atualizar a referência junto com os dados. Evitar “no município” quando o recorte geral da COMLURB já estiver claro; preservar delimitação territorial quando necessária ao significado. No Boletim Executivo 1746, aplicar subtítulo temporal em Resultado, O que explica e Onde ocorreu; manter a referência própria do acumulado, que tem intervalo distinto. Manchete editorial concisa, menor que o título institucional, com contexto complementar em texto secundário. Implementação 2567df766f1a6356593f3a7ebdc9289d5f71f14d. Não altera dados nem critérios de cálculo; validação visual e CI devem ser verificadas.

### Ordem das referências comparativas — 16/12/2026

Norma para todo o HUB: nos títulos e subtítulos de comparação, indicar primeiro a competência atual e depois a competência de referência, por exemplo, **Novembro de 2026 × novembro de 2025**. Esta decisão substitui a orientação anterior de ordem cronológica para esses rótulos. Não inverter séries históricas, eixos, legendas ou setas de evolução de valores: nesses casos manter a ordem temporal e a identificação inequívoca de origem e destino. Alterações nos boletins: 16df0a9dca19a744cf7a6336a6561ee6bb7c3e23 e 64a3c4ec6a95cccc485773e2f5e82f2162a90322.
