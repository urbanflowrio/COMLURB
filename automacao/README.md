# Automação institucional — controle de competências

Etapa 7, iniciada em 03/12/2026. Não confundir com a Fase 6 histórica de snapshots AR/DTE.

`modulos.json` registra os caminhos canônicos e a natureza da referência. `node automacao/competencias.cjs` lê apenas arquivos versionados e produz JSON com referências, estados, alertas e erros; não consulta fontes privadas, não grava dados ou altera painéis. O CI executa o controle e mantém o relatório como artifact. `node testes/testar-competencias.cjs` testa referências, dependência, divergência e ausência.

## Regras
- Home deriva a referência do Boletim. Pessoas e movimentação devem compartilhar referência; Chamados e Ouvidorias operacionais devem compartilhar fechamento.
- DAF/1746 podem avançar antes do Boletim: diferença gera alerta, não reescreve o Boletim histórico.
- Snapshots auxiliares AR/DTE não comprovam competência do painel ao vivo; verificar ponteiro, intervalo e data de captura separadamente.
- Governança, IPL e Território ficam não verificados quanto à competência até evidência adequada.
- Falhas estruturais geram código de saída 1; alertas de defasagem não significam reprovação contábil. Este controle ocorre no CI após commit e não bloqueia por si só o GitHub Pages.
- Nenhum dado bruto de Pessoas ou 1746 entra no repositório. IPR fora do escopo.

Próxima entrega: validação de candidatos em branch separada antes de merge, seguida de gerador DAF a partir de fonte autorizada. Não publicar novo fechamento sem conciliação e aprovação aplicáveis.

## Validação pré-publicação de candidatos (03/12/2026)

Criar branch `homologacao/<modulo>-<competencia>` a partir do HEAD de main. Gerar somente arquivos agregados autorizados. Abrir pull request para main e conferir diff, competência, corte, totais e eventuais retificações. O workflow Validacao de integracao executa nas branches de homologação e nos PRs destinados a main, com permissões de leitura. Exigir sucesso dos jobs regressao e navegador, inclusive controle de competências, no commit candidato vigente; se a base mudar, atualizar a branch e repetir os testes. A aprovação editorial e de revisões históricas continua humana. Não incorporar mudanças automaticamente. Não carregar dados brutos, segredos ou identificadores pessoais em branches, PRs, logs ou artifacts.

A proteção obrigatória da branch depende da configuração administrativa do repositório: o workflow por si só não impede merge ou push direto. Não alterar configuração do Pages, workflow semanal de snapshots AR/DTE ou regras de proteção nesta entrega. Confirmar que Pages usa main antes de publicar candidatos. Registrar PR, SHA, evidências e decisão. O fluxo é obrigatório para novos fechamentos, não para o snapshot auxiliar AR/DTE já autorizado.

## Consolidação parcial e relatório integrado (etapa 7)

`node automacao/consolidar-boletim.cjs` recalcula os componentes DAF e 1746 a partir dos arquivos versionados da mesma competência e confronta o snapshot histórico. Se as competências diferirem, marca o componente pendente, não substitui dados históricos. Não produz snapshot mensal completo. SARC, AR, DTE, Pessoas histórico, financeiro anterior e textos editoriais permanecem pendentes. `node automacao/relatorio-integrado.cjs` agrega os três relatórios JSON do CI (competencias, 1746, boletim), não autoriza publicação. Testes usam o fechamento outubro/2026 atualmente homologado; atualizar expectativas explicitamente em competência nova. Não há dados privados nos artifacts.

## Monitoramento e homologação candidata

`node automacao/monitorar-fontes.cjs` reutiliza o cálculo de hash e defasagem do snapshot-core, confere ponteiro e último relatório persistido de AR/DTE. Não cria agendamento nem consulta a fonte ao vivo; ciclos sem mudança podem não gravar relatório. Alerta de 10 dias exige consulta ao Actions. DTE auxiliar não comprova competência do painel de produção. O Boletim agora também confere quatro totais históricos de Pessoas com arquivo independente da data exata, sem usar dezembro para outubro. SARC, AR mensal, DTE de outubro e demais campos de Pessoas ainda exigem evidência da competência. Nenhuma publicação autorizada automaticamente.


## Continuidade da etapa 7 em 07/12/2026

O HEAD de referência foi `db69de5`. A reprodução com fontes autenticadas foi registrada nos procedimentos de [Pessoas](../pessoas/README.md), [DAF](../balanco-receita/ROTINA_MENSAL_DAF.md), [1746](../auditoria/1746/CONTINUIDADE_E_FECHAMENTO_MENSAL.md) e [Boletim](../boletim-executivo/METODOLOGIA-E-PADRAO.md). Os candidatos privados são descartáveis e podem ser reproduzidos com as exportações da competência. Para recuperar uma execução, mantenha o fechamento oficial e repita os geradores com as mesmas entradas em novo diretório; se um fechamento publicado exigir retificação, use PR específico com comparação contra o último commit aprovado e evidência da regressão. Preserve o snapshot histórico da competência.

A API de branches do GitHub retornou `protected: false` para `main` no HEAD de referência. Os workflows validam candidatos, mas a exigência administrativa de PR e de checks segue pendente. Nenhuma regra administrativa foi alterada.

O critério institucional versionado confirma seis das sete etapas, ou 85,7% das etapas encerradas. A etapa 7 avançou com os geradores e conciliações, mas ainda exige extração agendada e fechamento integral do 1746, snapshot mensal completo do Boletim, teste real da virada 2026–2027 e controle de publicação obrigatório. As ressalvas de método em AR e Segurança do Trabalho não impedem a continuidade técnica.
