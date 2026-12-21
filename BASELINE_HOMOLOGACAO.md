# HUB COMLURB | Baseline e homologação

Baseline de governança: `HUB-2026-09-15-GOV-01`.

Esta baseline organiza o estado recebido no pacote 60. Ela não transforma automaticamente painéis operacionais em painéis homologados.

## Evidências vigentes

| Componente | Estado protegido | Evidência disponível | Situação |
|---|---|---|---|
| UrbanFlow Core | Baseline V1 | `CORE_BASELINE_V1.md` e regressão de 604 casos | Baseline técnica existente |
| Balanço de Receita | Regras financeiras e validador | Validador independente, última conciliação conhecida sem divergência, 9 verificações financeiras isoladas e regressão geral aprovada | Homologação técnica aprovada em 15/09/2026. Validação visual publicada pendente |
| Chamados 1746 | Fechamento até set/2026 | `chamados-1746/HOMOLOGACAO_TECNICA.md` e `chamados-1746/data-cutoff.json` | Homologação técnica aprovada com ressalva de AP. Validação visual publicada pendente |
| Ouvidoria | Fechamento até set/2026 | `ouvidoria/HOMOLOGACAO_TECNICA.md` e `ouvidoria/data-cutoff.json` | Homologação técnica aprovada com ressalvas. Validação visual publicada pendente |
| Engenharia e Operações | Estrutura revisada em 15/09/2026 | `engenharia-operacional/REVISAO_TECNICA.md`, testes e snapshot local de frota | Revisão técnica estrutural aprovada. Conciliação externa e validação visual publicada pendentes |
| Território Operacional | Cadastro e camadas revisados em 15/09/2026 | `territorial/REVISAO_TECNICA.md` e fontes locais | Revisão técnica estrutural aprovada. Validação visual publicada pendente |
| Demais módulos | Estado recebido no pacote 60 | Sem termo formal localizado | Homologação não comprovada |

## Registro obrigatório de homologação

Copiar e preencher uma linha somente depois da aprovação:

| Data | Módulo | Versão | Competência | Testes executados | Responsável funcional | Aprovador | Resultado |
|---|---|---|---|---|---|---|---|
| A preencher | A preencher | A preencher | A preencher | Totais, filtros, drill-down, desktop e celular | A preencher | A preencher | Aprovado ou rejeitado |

## Homologações técnicas registradas

| Data | Módulo | Identificação | Competência | Verificações | Responsável técnico | Resultado |
|---|---|---|---|---|---|---|
| 15/09/2026 | Balanço de Receita | `BAL-2026-09-15-TEC-01` | Conforme Google Sheets. Competência atual não reconsultada nesta execução | Sintaxe, referências HTML, filtros, drill-down anual, retorno, padronização, 9 testes isolados e regressão de 604 casos | Greicy Moreira | Técnica aprovada. Visual publicada pendente |
| 15/09/2026 | Chamados 1746 | `CHA-2026-09-15-TEC-01` | Ago/2026. Corte em 04/09/2026 | Totais, séries, tipos, subtipos, gerências, bairros, referências, sintaxe, acessibilidade estática e regressão geral | Greicy Moreira | Técnica aprovada com ressalva de cobertura de AP em agosto. Visual publicada pendente |
| 15/09/2026 | Ouvidoria | `OUV-2026-09-15-TEC-01` | Ago/2026. Corte em 04/09/2026 | Totais, séries, tipos, subtipos, gerências, bairros, referências, sintaxe, acessibilidade estática e regressão geral | Greicy Moreira | Técnica aprovada com ressalvas de AP e da comprovação da exclusão da PCO. Visual publicada pendente |
| 05/10/2026 | Chamados 1746 | `CHA-2026-10-05-TEC-01` | Set/2026. Corte em 05/10/2026 | Série oficial preservada, AP acumulada reconciliada por `SEM AP (AGO)`, aliases cartográficos, espelhos e rastreabilidade dimensional; aceite independente T1–T10 | Greicy Moreira | Aceite técnico independente aprovado — T1 a T10 |
| 05/10/2026 | Ouvidoria | `OUV-2026-10-05-TEC-01` | Set/2026. Corte em 05/10/2026 | Série operacional preservada, PCO preservado, AP acumulada reconciliada por `SEM AP (AGO)`, aliases cartográficos, espelhos e rastreabilidade dimensional; aceite independente T1–T10 | Greicy Moreira | Aceite técnico independente aprovado — T1 a T10 |
| 15/09/2026 | Engenharia e Operações | `DTE-2026-09-15-REV-01` | Fontes dinâmicas; contingência local de frota até jul/2026 | Sintaxe, acessibilidade estática, navegação, séries nulas, janela móvel, períodos do snapshot e regressão geral | Greicy Moreira | Estrutura técnica aprovada. Conciliação com as fontes publicadas e validação visual pendentes |
| 15/09/2026 | Território Operacional | `TER-2026-09-15-REV-01` | Cadastro local sem data de referência formal | 342 unidades geocodificadas, duas camadas territoriais, filtros, navegação, acessibilidade estática e regressão geral | Greicy Moreira | Estrutura técnica aprovada. Validação visual publicada e data de referência da fonte pendentes |

## Controle de publicação

1. Usar esta baseline como referência antes de alterar um módulo.
2. Entregar os arquivos mantendo os caminhos originais.
3. Conferir o conteúdo depois da compactação.
4. Executar `npm test` quando arquivos do Core ou da integração forem alterados.
5. Registrar toda exclusão no manifesto da entrega.
6. Não declarar homologação apenas porque a página abriu sem erro.

## Arquivos legados mantidos por segurança

Os itens abaixo foram identificados como cópias sem referência ou arquivos antigos da raiz. Por decisão de segurança, permanecem no repositório até a homologação final dos módulos. Não devem ser utilizados nem atualizados.

| Caminho legado | Motivo |
|---|---|
| `app.js` | Aplicação antiga do módulo financeiro, sem referência na Home atual |
| `data.js` | Base estática antiga do financeiro, sem referência na Home atual |
| `receita.css` | Estilo antigo do financeiro, sem referência na Home atual |
| `testar-fase7b.js` | Cópia da suíte mantida corretamente em `testes/testar-fase7b.js` |
| `assets/data/chamados-1746/chamados_data.js` | Divergência histórica detectada na auditoria SET/2026: continha snapshot de Jul/2026. Sincronizada em 05/10/2026 com o arquivo vigente do módulo; manter espelho até decisão formal de exclusão |
| `assets/data/chamados-1746/chamados_cube.js` | Espelho sincronizado em 05/10/2026 com o arquivo vigente do módulo; SHA-256 idêntico |
| `assets/data/ouvidoria/ouvidoria_data.js` | Espelho conferido e sincronizado em 05/10/2026; SHA-256 idêntico ao arquivo vigente do módulo |
| `assets/data/ouvidoria/ouvidoria_cube.js` | Espelho conferido e sincronizado em 05/10/2026; SHA-256 idêntico ao arquivo vigente do módulo |
| `territorial/unidades_comlurb (1).csv` | Cópia idêntica. O painel usa `territorial/data/unidades_comlurb.csv` |


## Pacote de Confiabilidade 1 — aceite em 14/10/2026

| Data | Módulos | Identificação | Evidências | Responsável pela conferência visual | Resultado |
|---|---|---|---|---|---|
| 14/10/2026 | Chamados 1746, Ouvidoria, Engenharia e snapshot | `CONF-2026-10-P1` | Commit `2b11b85`; hashes dos sete arquivos conferidos; regressão 668/668 informada na preparação; GitHub Pages concluído; capturas de desktop de Chamados, Ouvidoria e Ecopontos; confirmação de funcionamento no celular | Greicy Moreira (confirmação em conversa) | **Aceite visual do escopo P1; alerta semanal DTE pendente de execução** |

Observações de controle: (1) os cubos, totais e regras oficiais não foram alterados neste pacote; (2) o gráfico de Ecopontos passou a exibir valores no portal publicado; (3) o alerta de defasagem do snapshot tem teste técnico aprovado, mas sua próxima execução semanal em produção ainda precisa ser conferida no relatório gerado; (4) privacidade do cadastro territorial e das planilhas de hora extra permanece pendente e fora deste escopo; (5) esta evidência não substitui homologação institucional dos demais módulos.

## Verificação publicada em 01/12/2026

Primeira rodada no Chrome em nuvem, desktop 1363 × 936. Foram abertas 15 páginas, abrangendo a Home, os nove módulos e cinco destinos internos adicionais do 1746. O registro abaixo é parcial. A apresentação em celular, os casos completos de interação e a verificação integral dos itens 11.1 a 11.7 seguem pendentes.

| Módulo | Evidência e correção | Pendência |
|---|---|---|
| Home | 11 destinos abertos. Remoção da numeração decorativa dos eixos e da instrução redundante; título do 1746 ajustado. Commit `484dabe9`, renderizado via URL versionada. | URL canônica confirmada na verificação seguinte. Validar celular. |
| Operação Urbana | Aba de frota e abertura do histórico confirmadas. Fontes CSV/JSONP de coleta domiciliar e seletiva falharam na sessão; os snapshots locais carregaram. | Conciliação das fontes ao vivo e validação dos demais gráficos e abas. |
| Acordo de Resultados | Critérios e gráfico de Praças abriram. A referência de 12 subprefeituras apareceu no painel. | Validar demais cenários, cálculo de viabilidade e apuração oficial de bônus. |
| Governança Corporativa | Lista de indicadores expandida. Resumo mostrou 5 avaliados, 3 dentro da meta e 2 críticos. | Testar os detalhes, históricos e sua paridade com o Boletim. |
| Pessoas | Aba Restrições abriu. Total de 12.781 = 11.819 efetivos + 962 temporários. Exemplos da aba usam efetivos como denominador. | Gerador do snapshot, demais abas e atualização independente da SIPE. A base publicada tem referência de 26/10/2026. |
| Contratos de Receita | `node --check` do JavaScript passou. Em produção foram exercitados Anteriores, filtro SME e expansão dos dados. | Combinações de filtros, limpeza do recorte e conciliação financeira com o Boletim. |
| 1746 | Chamados e Ouvidorias responderam à seleção de outubro. Mapa de Chamados, abas e detalhamentos do Histórico e da Linha do Tempo renderizaram. Filtro de outubro e ranking por taxa testados no Comparativo; redação do uso da taxa ajustada no commit `94082a2` e confirmada na publicação versionada. | Demais filtros e interações cartográficas, conciliação dos fechamentos anteriores. |
| IPL | Filtro de janeiro e aba territorial responderam; mapa renderizado. Console registrou avisos de CSV e 12 registros sem atribuição gerencial forçada. | Examinar os avisos e conciliar com o SARC. |
| Território Operacional | Camada Gerências DSU abriu com mapa Leaflet e seis feições. | Demais camadas, hierarquia, filtros e interação com feições. |
| Boletim Executivo | Aba Acordo de Resultados abriu. O painel exibiu o requisito de 12 subprefeituras para Remoção em Logradouro e os mesmos volumes mensais de outubro do 1746. | Conferir os demais eixos, todos os detalhes do Modelo 14 e a conciliação intermodular completa. |

Outubro de 2026 coincidiu nos painéis operacionais, Resumo 1746 e Boletim Executivo: 24.120 chamados e 2.267 ouvidorias operacionais. A série recalculada da extração de 11/11 exibe 24.672 chamados e 2.463 ouvidorias em setembro, contra 24.695 e 2.476 na referência anterior de fechamento. O acumulado publicado de outubro (278.807 e 32.587) difere em 85 chamados e 29 ouvidorias da soma do acumulado anterior de setembro com os volumes publicados de outubro. A segunda rodada conciliou os dois cortes com a versão oficial vigente, conforme o registro abaixo. Os commits de interface preservaram os dados e as fórmulas.

## Continuação da verificação publicada em 01/12/2026

### 1746: conciliação concluída

A aba **Aprovação do histórico**, na planilha **Auditoria HUB 1746 - 2026-10**, registra como referência oficial a republicação de 16/11/2026, aprovada em 17/11/2026, abrangendo os meses anteriores recalculados a partir da extração de 11/11. Os arquivos de corte de Chamados e Ouvidorias registram essa mesma decisão. O histórico publicado deve permanecer congelado até outubro; revisões posteriores exigem registro e avaliação de impacto.

| Período ou versão | Chamados | Ouvidorias operacionais |
|---|---:|---:|
| Jan–Set, fechamento anterior | 254.772 | 30.349 |
| Jan–Set, soma da série republicada de 11/11 | 254.687 | 30.320 |
| Diferença entre versões até setembro | −85 | −29 |
| Outubro na série republicada | 24.120 | 2.267 |
| Jan–Out, soma da série republicada | 278.807 | 32.587 |
| Diferença para o acumulado publicado, no mesmo corte | 0 | 0 |

### Interações adicionais no Chrome em nuvem

- **Receita.** O filtro combinado SME e outubro respondeu. Limpar filtro voltou a todas as secretarias, serviços e meses.
- **Território Operacional.** As camadas Gerências DSU, Bairros DLU e Unidades COMLURB renderizaram mapa. O filtro de diretoria mudou para DLU e a limpeza retornou a Todos.
- **Pessoas.** As sete abas responderam ao acionamento por Enter e refletiram seleção em `aria-selected`.
- **1746.** As abas territoriais de Chamados e Ouvidorias renderizaram feições e tiles. O zoom e a troca para outubro responderam. Limpar filtros permaneceu desabilitado no estado sem filtro adicional.
- **Acordo de Resultados.** Os critérios de Poda e Remoção de Resíduos em Logradouro abriram por Enter. Ambos distinguiram valores mensais de acumulado oficial. Remoção manteve a referência de 12/12 subprefeituras. A ressalva de Poda ainda sinaliza escala de satisfação sem homologação (0,036 frente à meta de nota 4,5).
- **Governança Corporativa.** Explorar indicadores respondeu a Enter e atualizou `aria-expanded` para `true`.
- **Operação Urbana.** As abas Destinação e Biogás, Coleta Seletiva, Equipamentos e Infraestrutura e Resumo Executivo responderam. O gráfico em canvas do Resumo Executivo foi observado. A conferência de todos os gráficos das abas segue pendente.

A primeira abertura do endereço canônico da Home ainda mostrou a versão anterior. Uma verificação posterior confirmou a versão revisada em `/COMLURB/` e `/COMLURB/index.html`, com os 11 destinos mantidos. A sessão de navegador disponível não permitiu executar o teste móvel pretendido. A homologação visual integral permanece pendente.

## Modelo 14, IPL e Operação Urbana

- **Boletim / Modelo 14:** no desktop publicado, a aba Acordo de Resultados exibiu a composição aprovada, compromissos de produção com realizado, meta, média e necessário por mês, desempenho em linhas, ausência de barras dentro da aba e um insight de fechamento. A regra territorial passou de dica para abertura explícita por teclado e clique. Na publicação versionada, Enter abriu e fechou o texto da regra de 12/12 sem compensação. Commit `f08e36f`.
- **IPL:** a aba geral da planilha oficial confirmou que, para DLU em outubro de 2026, o resultado do mês e o acumulado eram ambos 83,3%, com meta de 80,0%, em linha com a publicação. O gráfico passou a conservar lacunas internas e a destacar o último ponto observado. Foi testado com janeiro e março preenchidos, fevereiro nulo e linha de meta de 80% preservada. A série padrão e os valores oficiais renderizaram na publicação versionada. Commit `6c0d280`. O diagnóstico de 1.340 avisos de leitura CSV e a conciliação territorial detalhada seguem pendentes.
- **Operação Urbana:** repetiram-se as falhas CSV e JSONP de coleta domiciliar e seletiva, com 912 e 427 linhas de contingência, respectivamente. Houve também falha na carga de precipitação. O painel de equipamentos e o Boletim mostraram a mesma passagem de 84,7% para 57,4% nos tratores de corte, mas quedas exibidas de 27,3 e 27,2 p.p. O snapshot do Boletim guarda 84,69635627530364% e 57,449392712550605%, cuja diferença arredondada é 27,2 p.p. Falta conferir a precisão da fonte usada pelo DTE antes de unificar a exibição.
- **Celular:** a validação em viewport móvel permanece em aberto. As verificações desta rodada foram feitas em desktop.

### Conciliação de fonte do DTE e diagnóstico CSV do IPL

- **Tratores de corte.** A aba geral do Relatório Mensal DTE, linha 184, entrega por CSV os percentuais formatados de 84,7% e 57,4%, cuja diferença é 27,3 p.p. Os valores integrais da mesma linha, 84,69635627530364% e 57,44939271255061%, dão 27,24696 p.p., arredondados para 27,2 p.p. e em linha com o Boletim. A referência correta para a variação é 27,2 p.p. A saída do CSV do painel continua limitada à precisão do formato de publicação; a unificação depende de uma rota de ingestão pública validada com precisão integral.
- **Frota.** Os identificadores das abas usadas pelo painel correspondem à planilha Utilização da Frota. A leitura autenticada da fonte confirmou registros em outubro para Coleta Domiciliar e Coleta Seletiva. A publicação direta continuou em contingência na rodada de navegador anterior. Fonte acessível na conta institucional e disponibilidade do endpoint público são verificações distintas.
- **IPL.** O commit `736530a` tornou o diagnóstico do parser rastreável por fonte e preservou o processamento. Na publicação, os 1.340 avisos vieram do CSV do SARC: 1.336 `TooFewFields`, três `InvalidQuotes` e um `MissingQuotes`. A base de avaliações territoriais não emitiu avisos do parser nessa sessão. Os 12 registros territoriais sem atribuição gerencial forçada permanecem como ocorrência distinta. A amostra da DLU (83,3%, meta 80,0%) e da LRB (83,2%, meta 81,0%) coincidiu com a aba geral do SARC. A origem específica dos avisos de aspas e a conferência das demais linhas do SARC permanecem em aberto.

### Validação das unidades do IPL

A aba geral da planilha oficial foi lida com valores brutos e comparada com o acumulado e a meta renderizados no navegador em cada recorte da DLU disponível. Os 38 recortes coincidiram: uma diretoria, cinco superintendências e 32 gerências. Todas as unidades oficiais da amostra estavam disponíveis no filtro. Isso comprova a conciliação do acumulado e da meta de outubro, com o recorte temporal em Todos; a série mensal completa permanece fora deste teste.

O subtítulo fixo da DLU foi substituído pela identificação da unidade oficial selecionada no commit `dbde243`. A seleção de filtros continua usando a mesma regra oficial.

A tentativa de ler valores integrais pela rota de visualização pública da planilha do DTE redirecionou para autenticação. Uma rota pública com precisão integral continua sem confirmação; permanecem válidas as ressalvas sobre arredondamento e contingência registradas acima.

### Validação mensal e competências oficiais no IPL

O subtítulo dinâmico do commit `dbde243` foi validado no navegador publicado passando por DLU, LRB, BG16F e retorno a DLU ao limpar os filtros. Os oito meses de janeiro a agosto selecionáveis para a DLU coincidiram com a planilha oficial (81,6%; 84,0%; 80,0%; 80,6%; 84,2%; 83,8%; 84,1%; 84,0%).

O seletor era limitado às competências com avaliações territoriais. O commit `f4e188f` inclui competências, superintendências e gerências com resultado oficial disponível, mantendo o bairro dependente das avaliações territoriais. Para recortes sem avaliações, o painel de concentração informa a ausência de base. O teste isolado confirmou a inclusão de meses com nota oficial, preservação de nota zero, exclusão de mês futuro sem valor, dependência da gerência em relação à superintendência e ausência de bairros no recorte territorial vazio.

### Verificações de produção e contingências

- **IPL:** o commit `f4e188f` foi confirmado na URL canônica. O seletor oficial passou a oferecer setembro e outubro de 2026. A DLU exibiu 87,1% e 83,3%, respectivamente, com aviso de ausência de avaliações territoriais. Em outubro, LRB apresentou 82,4% e BG16F, 81,4%, coerentes com os valores mensais da fonte.
- **DTE, precipitação:** o commit `7f72ff0` aciona a fonte de apoio diante de falha ou ausência de medições válidas do INMET. O teste isolado preservou chuva zero, acionou Open-Meteo com INMET vazio e indicou indisponibilidade quando ambas as fontes vieram vazias. Na revisão publicada, INMET retornou uma resposta que falhou na leitura JSON, Open-Meteo assumiu e o gráfico renderizou com 183 mm em outubro de 2026 no mês de pico de chorume.
- **DTE, frota:** as fontes públicas de Coleta Domiciliar e Coleta Seletiva voltaram a registrar HTTP 404 e falhas JSONP no navegador. O painel usou 912 e 427 registros de contingência. A fonte pública com precisão integral dos tratores de corte continua sem validação.
- **Desktop:** os 11 destinos da Home renderizaram sem rolagem horizontal do documento e sem imagens quebradas na inspeção. As cinco abas do DTE e o histórico de recebimento das ETRs responderam. Esse teste cobre renderização e os controles exercitados. A inspeção visual de todos os rótulos e a interação em viewport móvel permanecem pendentes.

### Revisão de encerramento em desktop

- **DTE / tratores de corte:** o commit `5804fbb` preserva a precisão conferida na linha 184 do Relatório Mensal DTE apenas para setembro e outubro de 2026. A precisão complementar só é usada quando o valor do CSV coincide com o valor arredondado da respectiva competência. Lacunas, valores divergentes e demais meses seguem a série publicada. Na versão publicada, a aba de equipamentos exibiu 84,7% e 57,4%, com queda de 27,2 p.p., em linha com o Boletim. O fornecimento automático de precisão integral para competências futuras segue sem rota pública validada.
- **DTE / frota:** as fontes públicas de coleta domiciliar e seletiva continuaram respondendo HTTP 404 no navegador. O painel usou 912 e 427 registros de contingência. O restabelecimento depende dos endpoints de publicação dessas abas.
- **Desktop:** em 1363 px, os 11 destinos diretos da Home renderizaram com título, configuração de viewport e sem rolagem horizontal do documento. Foram conferidos os nomes e o contexto dos gráficos principais de IPL, Chamados, Ouvidorias e Território. Em Receita, os gráficos foram associados aos respectivos títulos dinâmicos na árvore de acessibilidade pelo commit `ce58269`. A inspeção individual de cada rótulo interno em canvas não está coberta por esse teste.
- **Celular:** a sessão de navegador usada não expõe emulação de viewport. A presença da configuração de viewport foi conferida; a validação de layout e interação em largura móvel permanece em aberto.

### Receita: confirmação na publicação

A versão publicada em `balanco-receita/index.html?v=ce58269` foi testada com 2026 e Anteriores. O gráfico de concentração referenciou “Onde está o débito”; o gráfico de tendência mudou de “Faturamento mês a mês” para “Débito por ano”. Ambos expõem o papel de imagem e acompanham os títulos exibidos. A URL de diretório ainda entregou a versão anterior nesta sessão.

### Inspeção visual de rótulos no navegador

- **Receita:** a URL canônica passou a mostrar os títulos acessíveis dos gráficos.
- **Chamados e Ouvidoria:** as séries mensais foram inspecionadas visualmente em desktop. Em Ouvidoria, a barra negativa de Remoção Gratuita no recorte de outubro encostava o valor no nome da categoria. O commit `e8552f6` limita a posição horizontal do texto à área de plotagem.
- **IPL:** a série de janeiro a outubro exibiu a linha de meta de 80% e o ponto final destacado. O eixo vertical ajustado aparecia com legenda de escala fixa. O commit `a310ccb` corrigiu a legenda para descrever o eixo ajustado ao recorte.

### Confirmação das correções visuais

A versão publicada do IPL exibiu a indicação de eixo ajustado ao recorte e renderizou o gráfico. Na Ouvidoria, a inspeção da versão publicada com outubro selecionado confirmou separação do rótulo −316 e da categoria Remoção Gratuita. As duas correções visuais estão confirmadas em desktop.

As fontes públicas da frota foram retestadas em produção. Coleta domiciliar e seletiva retornaram HTTP 404 e falharam em JSONP; o painel carregou 912 e 427 registros locais de contingência. A recuperação da carga ao vivo depende de uma publicação válida das abas de origem. O navegador em nuvem disponibilizado não oferece emulação de viewport móvel. Esses dois pontos mantêm o aceite geral em aberto.

### Conciliação da contingência de frota

Os arquivos de contingência vigentes no repositório foram conciliados com as abas oficiais de Utilização da Frota, aplicando a regra do painel para competências codificadas e registros com capacidade positiva. As 912 linhas de coleta domiciliar e as 547 linhas válidas de coleta seletiva conferiram por competência, gerência, tipo de veículo, superintendência, peso e capacidade. O commit `0c82188` versiona os dois scripts de contingência para evitar o reaproveitamento de cópias anteriores no navegador. Os endpoints públicos continuam retornando 404 nesta rodada.

A tentativa de validação móvel independente em cópia local do código também ficou bloqueada. O pacote de testes estava disponível, mas os executáveis do Chromium do ambiente estavam ausentes. A homologação móvel continua pendente.

### Reteste da contingência publicada

O HTML publicado na URL versionada confirmou a presença das duas referências de scripts do commit `0c82188`. Ainda assim, o console registrou 427 linhas de coleta seletiva, contra 547 linhas válidas conciliadas na cópia do repositório. Para domiciliar, a contagem de 912 linhas coincidiu. A divergência de 120 linhas da seletiva impede o aceite da contingência em produção. A consulta direta ao conteúdo do script publicado foi bloqueada pelo cliente do navegador, portanto não foi possível confirmar se a divergência provém dos arquivos servidos ou da sua execução. Ambos os endpoints públicos retornaram HTTP 404. A validação móvel permanece aberta.

### Correção da leitura do histórico da coleta seletiva

A divergência de volume foi reproduzida com as funções de produção e os arquivos versionados. O conversor genérico interceptava datas codificadas antes da regra específica de frota. Por exemplo, `21/01/2026` era convertido em janeiro de 2026, embora a fonte o use como janeiro de 2021. Isso deslocava o histórico e fazia registros de anos anteriores serem substituídos pelo complemento de 2026. O commit `7aab729` prioriza a interpretação específica e mantém os demais formatos. O teste das funções de produção passou de 427 para 548 registros brutos de seletiva, dos quais 547 têm capacidade positiva e são usados pelo painel. A domiciliar se manteve com 912 linhas. A disponibilidade da fonte ao vivo e a validação móvel são pendências independentes.

### Validação da frota no endereço oficial em 02/12/2026

O endereço canônico do DTE carregou a correção do histórico da coleta seletiva. O console registrou 548 linhas brutas de contingência de seletiva (547 com capacidade positiva na conciliação) e 912 linhas de domiciliar. No detalhamento da seletiva, o navegador exibiu janeiro de 2021 no filtro de competência e identificou a cópia da planilha com dados até outubro de 2026. A contingência corrigida está validada em produção. Os dois endpoints públicos continuaram retornando HTTP 404; a carga direta e a homologação em largura móvel permanecem abertas.

### Restabelecimento da carga direta de frota em 02/12/2026

As abas Base Coleta Domiciliar e Base Coleta seletiva foram publicadas individualmente em CSV, conforme autorização. A configuração preexistente da aba Base Lixo Público foi preservada. Os links emitidos pelo Planilhas coincidiram com os já configurados no DTE. Na URL canônica do módulo, o console confirmou carga direta de 912 linhas de domiciliar e 548 linhas brutas de seletiva. A homologação em largura móvel permanece em aberto.

## Encerramento da homologação em 02/12/2026

- **Desktop:** verificações da publicação e das correções registradas nas rodadas anteriores.
- **Frota do DTE:** carga direta confirmada no endereço oficial para coleta domiciliar e seletiva.
- **Celular:** Greicy Moreira confirmou em 02/12/2026 que validou o HUB em um celular. O aceite móvel foi informado pela usuária, sem detalhamento de aparelho, resolução ou roteiro nesta conversa. Esse aceite encerra a pendência de validação móvel dos registros anteriores.

**Situação: homologação encerrada com base nas verificações registradas e no aceite móvel informado pela usuária.**

## Revisão pontual das assinaturas de integridade — 03/12/2026

Execução [47130392086](https://github.com/urbanflowrio/COMLURB/actions/runs/47130392086): testes específicos DAF e Home/Boletim aprovados; Fase 7B 144/146, divergências de SHA-256 em dois arquivos. Revisão das referências de integridade em `testes/testar-fase7b.js`, sem eliminar asserções ou alterar arquivos de produção. Não equivale a homologação funcional do AR ou do HUB.

| Arquivo | SHA-256 anterior | SHA-256 observado no CI (cd45e111) | Justificativa |
|---|---|---|---|
| ar/index.html | 23b46d98d62a0c47613a31fac1963ab1e63223213d387b3d365cd9277890c4e7 | a8796d2f289028bc687e6811ad492ff2603faf62c2e2f78501d22df84a438c47 | Evolução registrada do painel AR; histórico inclui 2fbcf50, ffcbe5a e 67c0849; referências mensais, validação de E06 e reconhecimento de grupos estratégicos. |
| package.json | 1b742c3709e2f0ea8c879e00e77b478e25db26d75f2730f1c00936f1477c6558 | b25ea71fafc0089ee52d2b4db2b49902b0dc598f4a74208892dc7d05976c3815 | cd45e111: integração de duas suítes ao npm test, dependência Papa Parse preservada. |

Demais 13 assinaturas da Fase 7B permanecem intactas. Nova regressão integral obrigatória; teste visual ainda pendente. Core V1 congelado, sem alteração de seus arquivos. Esta revisão registra o estado de integridade esperado dos dois arquivos, não aprova metodologias ou valores novos.

## Encerramento técnico da etapa institucional 6 — 03/12/2026

Versão verificada: `46432420c00b29a40426e39c830b7f4ee691789b`. [Execução CI 47165171029](https://github.com/urbanflowrio/COMLURB/actions/runs/47165171029): regressão e integração aprovadas; Playwright 8/8 (4 desktop e 4 celular emulado), com capturas e relatório no artifact 15755821811. [Publicação Pages 47165168378](https://github.com/urbanflowrio/COMLURB/actions/runs/47165168378): sucesso. Escopo navegador: Home e três destaques, seis abas do Boletim e links, filtros e detalhamento DAF, indisponibilidade de snapshot, largura e erros de execução. Testes em servidor local do CI, não auditoria manual das capturas nem teste de todas as interações dos módulos publicados.

Integração intermodular tecnicamente encerrada no escopo definido: conciliação 1746, DAF, Home/Boletim, dicionário v0.3 e rastreabilidade. Ressalvas metodológicas permanecem conforme dicionário; não constitui homologação contábil nem validação de fórmulas ainda sem memória oficial. Progresso do programa: 6/7 etapas (85,7%). IPR fora do escopo. Próxima etapa: automação das atualizações, sem publicação automática de novos fechamentos sem controles e aprovação aplicáveis.

### Revisão de apresentação autorizada — 15/12/2026

AR: commit e9be9dd7a0eaaaeacb01e49c83ee3a3efbda9a03 altera formatação percentual e rótulos, sem mudar os limites numéricos de metas. SHA-256 anterior a8796d2f289028bc687e6811ad492ff2603faf62c2e2f78501d22df84a438c47; novo 7d039bc2c5ea52bdf0ae13fb562e999e441dc377eca11c4245db04a06ec3da08, observado no CI. Atualizar expectativa da suíte 7B mantendo controle de integridade; aprovação da regressão posterior ainda deve ser confirmada.

## Atualização parcial autorizada em 16/12/2026

Solicitação de Greicy: incorporar todos os resultados já disponíveis, com pendências e referências explícitas. AR: competência dos acumulados percentuais identificada somente quando coincide com a linha oficial mapeada; nenhum resultado ou meta recalculado. Nova baseline de `ar/index.html`: SHA-256 `7879da69008f4379695df07a9a1d5fe0f767a545e2ed763b3532201e0377dd22`. O teste mantém verificação exata; demais hashes protegidos não foram alterados. Home e Boletim usam atualização parcial de novembro; snapshot de outubro preservado.
