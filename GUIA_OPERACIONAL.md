# HUB COMLURB | Guia operacional vigente

Revisão documental: 02/12/2026. Referência técnica: `fffbfee`. O guia anterior permanece no histórico Git. Esta revisão não altera a arquitetura nem aprova novas funcionalidades.

Central de inteligência operacional do Gabinete da Presidência da COMLURB. Coordenação técnica: Núcleo de Inteligência e Gestão Estratégica Operacional.

## Referências vinculantes

- [Catálogo oficial](MODULE_CATALOG.md): destinos da Home e acesso direto.
- [Matriz de módulos](MATRIZ_OFICIAL_MODULOS.md): fontes, competências e responsabilidades.
- [Dicionário de indicadores](DICIONARIO_INDICADORES.md): inventário inicial de regras e lacunas, sem substituir fontes oficiais.
- [Governança de dados](PADRAO_GOVERNANCA_DADOS.md): origem, qualidade, fechamento, precisão e metas.
- [Identidade visual](PADRAO_IDENTIDADE_VISUAL.md): padrões 11.1 a 11.7.
- [Baseline](BASELINE_HOMOLOGACAO.md): evidências de testes e encerramento geral de 02/12/2026.
- [Boletim](boletim-executivo/METODOLOGIA-E-PADRAO.md) e documentação específica de cada módulo.

## Operação e manutenção

1. Conferir HEAD, fonte oficial, competência e data de corte antes de alterar qualquer módulo.
2. Preservar caminhos, componentes compartilhados e arquiteturas específicas homologadas; não impor migração generalizada para templates antigos. Core v1 congelado conforme IMPLEMENTATION_STATUS.md.
3. Registrar fontes compartilhadas no registro central quando aplicável. Publicação CSV somente para fontes autorizadas; SIPE, desligados e dados individuais permanecem privados. Publicar apenas agregados protegidos conforme pessoas/README.md. Não incorporar laudos médicos nesta etapa.
4. Preservar fechamentos históricos, lacunas, fórmulas, filtros, mapas e contingências. Não substituir competências antigas por fotografias atuais.
5. Aplicar os sete padrões visuais aprovados seletivamente. Não alterar nomenclaturas, modelos ou estrutura funcional sem decisão registrada.
6. Validar totais, filtros, sintaxe e regressão aplicável (npm test integral para mudanças no Core); testar desktop e celular quando houver impacto visual ou funcional. Registrar escopo, limitações, commit e publicação. Não declarar teste não realizado.
7. Para alterações exclusivamente documentais, conferir links, coerência com Home e baseline e diff restrito aos arquivos previstos.

## Território

Cadastro canônico: territorial/data/unidades_comlurb.csv; camadas: assets/geojson/. Consultar territorial/REVISAO_TECNICA.md. Não presumir equivalência entre AP, superintendência, gerência e bairro nem expor localização individual de empregados.

## Atualizações mensais

Consultar rotinas específicas de cada módulo. Registrar retificações, atualizar conjuntamente dependências e preservar competência do Boletim. Em Pessoas, executar os geradores oficiais com fontes privadas e conciliar vínculos antes da publicação. A automação completa e a série histórica permanente permanecem fora desta rodada.

## Publicação

Repositório: https://github.com/urbanflowrio/COMLURB

Portal: https://urbanflowrio.github.io/COMLURB/

Confirmar GitHub Actions/Pages e endereço canônico após mudanças de interface ou dados. Contratos de Prestação de Serviços permanece fora da Home, salvo decisão registrada.

## Consolidação institucional

A homologação geral foi encerrada, mas as demais propostas de consolidação ainda requerem avaliação individual. Não interpretar esta revisão documental como aprovação dessas propostas. Responsáveis funcionais ainda não formalizados permanecem pendentes.

## Auditoria intermodular

Consultar [auditoria de 02/12/2026](AUDITORIA_CONSISTENCIA_INTERMODULAR_2026-12-02.md) antes de retificar indicadores compartilhados.

## Encerramento técnico da etapa institucional 6 — 03/12/2026

Versão verificada: `46432420c00b29a40426e39c830b7f4ee691789b`. [Execução CI 47165171029](https://github.com/urbanflowrio/COMLURB/actions/runs/47165171029): regressão e integração aprovadas; Playwright 8/8 (4 desktop e 4 celular emulado), com capturas e relatório no artifact 15755821811. [Publicação Pages 47165168378](https://github.com/urbanflowrio/COMLURB/actions/runs/47165168378): sucesso. Escopo navegador: Home e três destaques, seis abas do Boletim e links, filtros e detalhamento DAF, indisponibilidade de snapshot, largura e erros de execução. Testes em servidor local do CI, não auditoria manual das capturas nem teste de todas as interações dos módulos publicados.

Integração intermodular tecnicamente encerrada no escopo definido: conciliação 1746, DAF, Home/Boletim, dicionário v0.3 e rastreabilidade. Ressalvas metodológicas permanecem conforme dicionário; não constitui homologação contábil nem validação de fórmulas ainda sem memória oficial. Progresso do programa: 6/7 etapas (85,7%). IPR fora do escopo. Próxima etapa: automação das atualizações, sem publicação automática de novos fechamentos sem controles e aprovação aplicáveis.
