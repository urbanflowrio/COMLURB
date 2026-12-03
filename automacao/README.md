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
