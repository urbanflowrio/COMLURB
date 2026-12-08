# HUB COMLURB | Matriz oficial de módulos

Revisão documental: 02/12/2026, referência `fffbfee`. A homologação geral foi encerrada conforme [BASELINE_HOMOLOGACAO.md](BASELINE_HOMOLOGACAO.md). O encerramento geral não substitui a formalização dos responsáveis funcionais nem elimina ressalvas de dados. Os nomes reproduzem a Home vigente, sem autorizar renomeações.

Esta matriz registra o estado comprovado no repositório. Campo não comprovado não é preenchido por suposição.

## Módulos do portal executivo

| Módulo | Caminho | Área responsável pelo dado | Origem canônica | Competência ou atualização comprovada | Qualidade e auditabilidade | Situação de homologação |
|---|---|---|---|---|---|---|
| Governança Corporativa | `indicadores-gerais/` | A confirmar formalmente | Google Sheets configurado em `indicadores-gerais/data.js` | Dinâmica. A tela usa a última competência encontrada nas fontes | Regras e testes locais documentados | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Acordo de Resultados | `ar/` | COMLURB. O HUB acompanha os resultados e acumulados oficiais publicados no SARC | Registro `assets/components/hub-sources.js`, consumido por `ar/ar-config.js` | Dinâmica. A tela usa as competências publicadas | Coberto pela regressão do Core e por piloto de snapshot | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Desempenho da Operação Urbana | `engenharia-operacional/` | DTE, responsável nominal a confirmar | Registro DTE em `assets/components/hub-sources.js`; Tabela 1493, planilhas de frota e clima declarados no módulo | Dinâmica; contingência de frota até out/2026 | Carga direta de domiciliar e seletiva confirmada em 02/12; precisão integral futura dos equipamentos depende de fonte validada | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Índice Padrão de Limpeza | `ipl/` | DLU · responsável nominal a confirmar | SARC e base de avaliações declarados em `ipl/index.html` | Dinâmica. SARC usa `Acumulado` oficial ou valor mensal; territorial usa a competência selecionada | Acumulado e meta de outubro conciliados em 38 recortes; ressalvas CSV e territoriais na baseline | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Território Operacional | `territorial/` | Área responsável a confirmar | `territorial/data/unidades_comlurb.csv`; camadas em `assets/geojson/` | Cadastro estático. Data de referência não registrada | 342 unidades geocodificadas; 6 feições de Gerências DSU e 215 feições da estrutura territorial DLU. Navegação restaurada | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Gestão Estratégica de Pessoas | `pessoas/` | Diretoria de Gente, responsável pela BASE SIPE | SIPE e Listagem de Desligados privadas; agregados em `pessoas/dados-pessoas.js` e `pessoas/movimentacao-dados.js` | 01/12/2026; extração de 02/12 não verificada | Conciliação de vínculos, supressão estatística; ver `pessoas/README.md` | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Performance dos Contratos de Receita | `balanco-receita/` | DAF, responsável formal pela fonte financeira | Google Sheets declarado em `balanco-receita/balanco-receita.js` | Exercício 2026 e exercícios anteriores conforme a fonte | Validador independente em `balanco-receita/validacao/`. Última conciliação conhecida sem divergência. Verificação técnica registrada em `balanco-receita/HOMOLOGACAO_TECNICA.md` | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Chamados | `chamados-1746/` | Área responsável a confirmar | Cubo analítico em `chamados-1746/chamados_cube.js`. GeoJSON em `chamados-1746/chamados_data.js` | Outubro/2026; corte 11/11/2026, republicação aprovada em 17/11; congelado até outubro | Série oficial preservada. Histórico congelado até ago/2026. AP histórica de agosto representada por `SEM AP (AGO)`. Subtipos de PAPELEIRA com ressalva de homogeneidade. Cobertura cartográfica 2026 acumulada de 99,998% por ausência de polígono rastreado para Imperial de São Cristóvão. Registro histórico de setembro; consultar auditorias posteriores para outubro. | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Ouvidorias | `ouvidoria/` | Área responsável a confirmar | Cubo analítico em `ouvidoria/ouvidoria_cube.js`. GeoJSON em `ouvidoria/ouvidoria_data.js` | Outubro/2026; corte 11/11/2026, republicação aprovada em 17/11; congelado até outubro | Série operacional oficial preservada. Histórico congelado até ago/2026. AP histórica de agosto representada por `SEM AP (AGO)`. PCO mantido institucionalmente e excluído somente da análise operacional. Registro histórico de setembro; consultar auditorias posteriores para outubro. | Abrangido pelo encerramento geral de 02/12; formalização funcional e ressalvas conforme baseline |
| Boletim Executivo Mensal | `boletim-executivo/` | Áreas proprietárias, a formalizar | Snapshot por competência; ver manual do módulo | Outubro/2026 preservado | Fechamento histórico | Abrangido pelo encerramento geral de 02/12 |
| Inteligência Executiva 1746 | `1746-resumo-executivo/` | A confirmar | `1746-resumo-executivo/RASTREABILIDADE.md` | Outubro/2026 | Síntese gerencial; preservar conciliações | Abrangido pelo encerramento geral de 02/12 |

## Fora da Home

| Módulo | Caminho | Situação | Regra |
|---|---|---|---|
| Contratos de Prestação de Serviços | `contratos/` | Acesso direto para avaliação interna | Não inserir na Home sem nova decisão registrada no catálogo oficial |

## Responsabilidade técnica

A COMLURB responde institucionalmente pelas bases do HUB. A coordenação técnica do HUB é de Greicy Moreira. A matriz registra a Diretoria de Gente como responsável pela BASE SIPE e a DAF como responsável formal pela fonte financeira. Para o Acordo de Resultados, o HUB acompanha os resultados e os acumulados oficiais publicados no SARC. Denominações funcionais ainda em aberto ficam indicadas nas respectivas linhas.

## Regra para mudança de situação

Para novos aceites formais individuais, exigir registro com os critérios abaixo. O encerramento geral de 02/12 é registrado separadamente, nos limites da baseline:

1. responsável funcional;
2. competência validada;
3. fonte oficial identificada;
4. teste dos totais e filtros;
5. teste em desktop e celular;
6. data, versão e aprovador;
7. resultado registrado em `BASELINE_HOMOLOGACAO.md`.

## Complemento intermodular de 03/12/2026

Home e Boletim compartilham `boletim-executivo/snapshot.js` (outubro/2026). Receita incorpora pagamentos acumulados por serviço/unidade em `balanco-receita/inteligencia/data.js`; não há pagamento mensal comprovado. A matriz de consumo e as ressalvas estão no [dicionário](DICIONARIO_INDICADORES.md). Não altera a classificação de homologação nem os responsáveis funcionais.
