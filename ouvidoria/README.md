# Ouvidoria | HUB COMLURB

Painel executivo interativo das ouvidorias operacionais da COMLURB.

## Escopo

- Comparação jan a set/2026 x jan a set/2025
- Recorte setembro/2026 x setembro/2025
- Análise restrita às ouvidorias operacionais
- Exclusão dos registros tratados internamente pela PCO
- Visão executiva, territorial e analítica
- Drill-down por tipo e subtipo
- Mapa por bairro, com AP e gerência no detalhamento

## Corte e atualização

- Competência mais recente: setembro/2026
- Data de corte deste pacote: 05/10/2026
- Regra histórica: janeiro a agosto permanece congelado conforme os fechamentos anteriores; setembro foi incorporado como nova competência.
- Retificações retroativas devem ser registradas e autorizadas separadamente, sem reprocessamento silencioso do histórico fechado.

## Publicação

O arquivo `index.html` é autônomo e deve ser publicado nesta pasta no GitHub Pages.

URL esperada:

`https://urbanflowrio.github.io/COMLURB/ouvidoria/`

Para atualizar o módulo, publique em conjunto `index.html`, `ouvidoria_data.js`, `ouvidoria_cube.js` e `data-cutoff.json`.

## Arquitetura dos dados

- `ouvidoria_cube.js`: fonte analítica canônica dos totais, séries, tipos, subtipos, gerências, áreas de planejamento e bairros.
- `ouvidoria_data.js`: contém exclusivamente o GeoJSON utilizado pelo mapa.
- `data-cutoff.json`: registra competência, corte, congelamento histórico e ressalvas de qualidade.

## Qualidade conhecida

Os totais e a série operacional oficial de setembro foram preservados. Setembro/2026 possui cobertura de AP de 100%. No acumulado, os registros de agosto sem AP permanecem congelados e são representados como `SEM AP (AGO)`. O PCO permanece na base institucional e é excluído somente das análises operacionais. Revisões retroativas permanecem documentadas fora da série oficial.

A exclusão dos registros tratados internamente pela PCO está declarada no escopo, mas não pode ser reexecutada ou auditada somente com os arquivos agregados deste pacote. A comprovação exige a base bruta e a regra de exclusão aplicada.

## Referência vigente — 03/12/2026
As notas anteriores de setembro são históricas. Competência vigente outubro/2026, corte registrado 11/11, republicação aprovada 17/11, congelamento até outubro. Consultar [continuidade](../auditoria/1746/CONTINUIDADE_E_FECHAMENTO_MENSAL.md) e [revisão integrada](../auditoria/1746/REVISAO_INTEGRADA_2026-12-03.md) para controles, APs por gerência e ressalvas. Nenhuma nova competência incorporada nesta revisão.
