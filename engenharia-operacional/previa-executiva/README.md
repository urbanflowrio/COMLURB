# Engenharia e Operações · prévia executiva

Proposta de nova página para o módulo Engenharia e Operações, no padrão visual e editorial do IPL. **Não substitui `engenharia-operacional/index.html`**: a página oficial continua igual até a homologação.

## Carga de dados

A página lê, ao abrir, as mesmas fontes publicadas do painel oficial:

- Relatório Mensal DTE, aba `geral` (registro `DTE_RELATORIO_GERAL` em `assets/components/hub-sources.js`);
- Tabela 1493, abas 2025 e 2026;
- Utilização da Frota, bases de Coleta Domiciliar, Coleta Seletiva e Lixo Público.

`carga.js` traz, no bloco 1, cópia literal das funções de leitura do `index.html` oficial (CSV publicado, rota gviz, JSONP e contingência `fleet-snapshot.js` + complemento). O bloco 2 normaliza tudo para o modelo da página. Cartões, manchete, comparativos, insights, competências e conciliação são calculados a cada abertura: não é preciso editar o HTML a cada mês.

Regras:

- **Competência por indicador:** um mês entra quando o total e todas as linhas do indicador estão preenchidos. Mês com só parte das linhas é parcial: aparece como aviso e fica fora de comparações e textos.
- **Base Utilização da Frota:** um mês é parcial quando falta alguma gerência que lançou nos três meses anteriores.
- **Coleta seletiva:** a utilização da frota COMLURB usa o DTE quando publicado e, nos meses seguintes, a base completa. O volume total segue a Tabela 1493.
- **Precisão:** os CSVs publicados arredondam. `precisao-dte.js` e `precisao-1493.js` guardam os valores integrais lidos em 11/12/2026. Eles só são usados quando o publicado coincide com o integral arredondado, a mesma regra de `TRATOR_CORTE_PRECISAO` no painel oficial.
- **Números com milhar:** parte dos pesos e capacidades da Utilização da Frota vem como `2.106,00`. `HUB.format.toNumber` lê esse formato como 0 e a linha é descartada. A prévia normaliza antes da mescla oficial. O painel oficial tem o mesmo comportamento, que hoje fica oculto pelo complemento auditado de agosto a outubro.
- **Falhas:** se uma fonte publicada não responder, a página usa a contingência (`contingencia.js`, leitura de 11/12/2026, para DTE e 1493; `fleet-snapshot.js` para a frota) e avisa no topo e na consulta. Sem fonte nem contingência, os indicadores aparecem como indisponíveis, nunca como zero.
- **Precipitação:** mesma consulta do painel oficial (INMET A601, com Open-Meteo como apoio).

## Testes

Ver `testes/README.md`. O workflow `.github/workflows/previa-engenharia.yml` roda os cenários e o teste com fontes reais a cada push nesta branch.
