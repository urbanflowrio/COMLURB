# Testes da prévia de Engenharia e Operações

- `cenarios.py`: abre a página com as URLs publicadas interceptadas e respondidas pelas fixtures. Cenários: `atual` (leitura de 11/12/2026, desktop e celular), `novo` (novembro completo em todas as fontes), `parcial` (DTE com 3 de 5 estações em novembro e equipamentos completos; frota com novembro parcial real), `falha` (todas as fontes fora; contingência), `falha_dte` (só o DTE fora, sem contingência), `falha_total` (fontes e contingências fora) e `chuva` (INMET fora e Open-Meteo simulada). Cada cenário tem verificações de passa ou falha.
- `fontes_reais.py`: abre a página sem interceptação, com as planilhas publicadas, o INMET e a Open-Meteo reais, e registra fontes, competências, coberturas e precipitação.
- Os dois rodam no workflow `.github/workflows/previa-engenharia.yml` a cada push nesta branch.

Localmente: sirva a raiz do repositório (`python3 -m http.server 8790`) e rode `python3 cenarios.py`. Se a CDN do PapaParse estiver bloqueada, aponte `PREVIA_PAPAPARSE` para uma cópia local.
