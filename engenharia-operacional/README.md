# Engenharia e Operações

Painel executivo do HUB COMLURB para destinação e biogás, coleta seletiva, utilização da frota e equipamentos e infraestrutura, no padrão visual e editorial do IPL. Substitui, a partir de dezembro de 2026, o painel anterior (que continua no histórico do Git).

## Arquivos do módulo

- `index.html`: estrutura e estilo da página.
- `carga.js`: leitura das fontes. O bloco 1 copia literalmente as funções de leitura do painel anterior (CSV publicado, rota gviz, JSONP e contingência da frota). O bloco 2 monta o modelo da página e aplica as correções descritas abaixo. **É aqui que se configuram as abas da Tabela 1493.**
- `app.js`: cartões, manchete, comparativos, insights, consulta por indicador e seção "Para aprofundar". Todo número e texto é calculado a cada abertura; não é preciso editar o HTML a cada mês.
- `precisao-dte.js`: valores integrais da aba geral, conciliados com o relatório de novembro em 16/12/2026. `precisao-1493.js` mantém sua leitura própria de 11/12/2026. A precisão só é aplicada quando o publicado coincide com o integral arredondado.
- `contingencia.js`: DTE atualizado até novembro de 2026 em 16/12/2026; a Tabela 1493 conserva a própria leitura. Usado só se a fonte publicada não responder. `dteLidoEm` identifica a data específica do DTE.
- `fleet-snapshot.js` e `fleet-snapshot-complemento.js`: contingência da Utilização da Frota (complemento auditado de agosto a outubro de 2026).
- `testes/`: cenários com fontes simuladas, teste com fontes reais e comparativo do leitor da frota (ver `testes/README.md`).
- `VALIDACAO_2026-12-11.md`: relatório de validação que antecedeu a substituição.
- `REVISAO_TECNICA.md`, `piloto/` e `piloto-snapshot/`: registros técnicos do painel anterior; não integram o menu executivo.

## Fontes

- Relatório Mensal DTE, aba `geral` (`DTE_RELATORIO_GERAL` em `assets/components/hub-sources.js`).
- Tabela 1493, uma aba publicada por ano.
- Utilização da Frota: bases de Coleta Domiciliar, Coleta Seletiva e Lixo Público.
- Precipitação: INMET (estação A601), com Open-Meteo como apoio. A página registra qual das duas respondeu e avisa quando nenhuma responde.

## Regras vigentes

- **Competência por indicador:** um mês entra quando o total e todas as linhas do indicador estão preenchidos. Mês incompleto aparece como aviso e fica fora de comparações e textos.
- **Cobertura da Utilização da Frota:** um mês é parcial quando falta alguma gerência que lançou nos três meses anteriores. Mês parcial mostra a cobertura e não é comparado com o mês completo anterior.
- **Lixo público em fevereiro e abril de 2026:** continuam sinalizados como parciais (falta da TGC em fevereiro e da SGE em abril) até a DTE confirmar quais gerências eram esperadas. A regra de cobertura não muda antes dessa resposta.
- **Coleta seletiva:** a utilização da frota COMLURB usa o DTE quando publicado e, nos meses seguintes, a base Utilização da Frota se estiver completa. O volume total segue a Tabela 1493.
- **Números com separador de milhar na frota:** a planilha publica parte dos pesos e capacidades como `2.106,00`. O leitor comum do HUB (`HUB.format.toNumber`) lê esse formato como 0 e a linha seria descartada. `carga.js` retira o separador de milhar antes da mescla, só nos campos de peso e capacidade da frota. Com isso a leitura das planilhas publicadas coincide com o complemento auditado de agosto a outubro de 2026. `hub-utils.js` não foi alterado.
- **Falhas:** sem fonte publicada, a página usa a contingência e avisa no topo e na consulta. Sem fonte nem contingência, o indicador aparece como indisponível, nunca como zero.
- **Alternativos não cadastrados** (coleta seletiva): terceiros, catadores, pequenos depósitos e cooperativas sem cadastro na COMLURB, medidos por declaração de grandes comercializadores de recicláveis. Não são usados como destaque executivo.

## Virada de ano

### Tabela 1493: onde configurar a aba do novo ano

Em `carga.js`, no objeto `ENG_CONFIG`, a lista `tabelas1493`:

```js
tabelas1493: (window.ENG_TABELAS_1493 || [
  { ano: 2025, gid: "616621942" },
  { ano: 2026, gid: "677183986" },
  { ano: 2027, gid: null }
])
```

Quando a aba de 2027 for publicada na web, copie o número que aparece depois de `gid=` no link publicado e troque `null` por esse número entre aspas, por exemplo `{ ano: 2027, gid: "123456789" }`. Para 2028, acrescente uma linha `{ ano: 2028, gid: null }` no mesmo formato.

- O ano é conferido pelo conteúdo da aba (linha "Total AAAA"). Se o `gid` apontar para a aba de outro ano, a página avisa.
- Enquanto o `gid` for `null`, a página avisa que a aba ainda não foi configurada, mantém o volume da coleta seletiva no último mês publicado e segue normalmente nas demais frentes.
- O teste `virada_2027` simula a aba configurada e o `virada_sem_aba`, a aba ausente.

### Utilização da Frota: formato da data

A coluna de competência das três bases deve manter o formato atual, **mês abreviado com ponto, hífen e ano com dois dígitos**: `jan.-27`, `fev.-27`, `mar.-27`. Também são lidos corretamente `jan/27`, `01/2027` e `2027-01-01`.

Não usar o formato `27/01/2026` (ano no primeiro campo e 2026 no último). O painel herda do snapshot antigo a regra de que `21/01/2026` a `26/07/2026` significam janeiro de 2021 a julho de 2026. Essa regra vale só de 21 a 26: `27/01/2026` seria lido como janeiro de 2026, e não de 2027.

## Testes

Ver `testes/README.md`. O workflow `.github/workflows/previa-engenharia.yml` roda os cenários, o comparativo da frota e o teste com fontes reais no caminho `/engenharia-operacional/`.

## Publicação

### Atualização DTE de novembro de 2026

Fonte: `DTE - RELATÓRIO MENSAL DTE 2611.xlsx`, conciliado com a aba `geral` em 16/12/2026. A janela mantém maio/2025 a novembro/2026. Os cabeçalhos usam competências mensais reais; a ordem dos blocos da aba geral foi preservada. Valores integrais disponíveis de novembro/2025 a novembro/2026 foram atualizados, sem inventar precisão para maio a outubro/2025.

As estações receberam 259.706,434 t em novembro, contra 271.764,07 t em outubro. O total confere com as cinco estações. A frota própria segue com 14 de 74 veículos em operação. Cada indicador das demais fontes conserva sua competência; novembro do DTE não libera comparações de frota operacional incompleta nem altera a cobertura histórica.

Validação local: `node engenharia-operacional/testes/dte-novembro-2026.cjs`. Confere 29 resultados, incluindo novembro, somas das estações com precisão integral e rejeição de precisão antiga quando a fonte muda. Os textos executivos são recalculados por `app.js`, sem números fixados no HTML.

Preservar os caminhos do módulo. O link da Home e do Boletim Executivo aponta para `engenharia-operacional/`.



## Ajustes da auditoria de novembro (16/12/2026)

A auditoria independente da carga confirmou 1.547 números do DTE contra o XLSX e 637 pares série/mês contra o modelo. Os 110 pares da Tabela 1493 de janeiro a novembro apresentaram oito diferenças de precisão em novembro. A leitura integral agora cobre novembro: total 14.074,42 t; frota COMLURB 1.521,12 t; alternativos não cadastrados 12.553,30 t. Diferenças outubro–novembro: +150,29 t no total, −56,47 t na frota e +206,76 t nos alternativos. Arredondar somente depois da diferença: +150, −56 e +207 t. A contingência de 2026 também foi atualizada; 2025 preserva a data própria.

A síntese e o cartão de seletiva distinguem o total (+1,1%) da frota COMLURB (−3,6%). O detalhamento explica por que os alternativos respondem por 138% da diferença: a frota caiu. A utilização sobe de 61,71815095% para 63,79734094% porque a capacidade estimada cai mais que o peso; não atribuir automaticamente ganho de produtividade.

Por decisão da usuária, usar o índice oficial da 1493: 21,76565018% em novembro (21,8% na tela). Na aba 2026: N31=(34,94%*N13)+N21; N32=N21/N31. Inclui frota COMLURB e alternativos. O HUB descreve essa fórmula e identifica a série como coleta seletiva total; não substitui por 34,94%*(domiciliar+seletiva).

Pendências das fontes continuam registradas: DTE × 1493 para ETR (diferença novembro 2.485,718 t), tipos de coleta sem decompor todo o recebimento e composição do acumulado de chorume. Não alterar os valores oficiais por inferência nem atribuir causa à precipitação. A auditoria não dispõe das horas brutas para refazer cada percentual dos equipamentos.
