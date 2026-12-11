# Validação da prévia de Engenharia e Operações · 11/12/2026

Branch `engenharia-previa-executiva-out-nov-2026`, commit `39c5659`. Execução no GitHub Actions: https://github.com/urbanflowrio/COMLURB/actions/runs/48857777115 (aprovada).
O painel oficial (`engenharia-operacional/index.html`) não foi alterado.

## 1. Leitor da frota com números como `2.106,00`

### Teste unitário

| Valor na planilha | Leitor oficial (`HUB.format.toNumber`) | Leitor da prévia | Esperado |
|---|---:|---:|---:|
| `2.106,00` | 0 | 2106 | 2106 |
| `1.648,02` | 0 | 1648,02 | 1648,02 |
| `1.234.567,89` | 0 | 1234567,89 | 1234567,89 |
| `-1.234,50` | 0 | −1234,5 | −1234,5 |
| `1684,22` | 1684,22 | 1684,22 | 1684,22 |
| `2658` | 2658 | 2658 | 2658 |
| `0,5` · `97,2` · vazio · `-` | iguais | iguais | iguais |

A planilha só usa dois formatos: `1684,22` e `2.106,00`. Não há valores como `12.345` (ponto sem vírgula), que seriam ambíguos.

### Efeito por serviço e mês (planilha Utilização da Frota de 11/12/2026, 16h; igual às planilhas publicadas lidas no Actions)

No leitor oficial, a linha com capacidade em milhar vira capacidade 0 e é descartada por `mergeFleetMonths`.

| Serviço | Mês | Linhas lidas | Com milhar | Linhas aproveitadas (oficial) | Peso oficial (t) | Capacidade oficial (t) | Utilização oficial | Peso corrigido (t) | Capacidade corrigida (t) | Utilização corrigida | Corrigido x complemento auditado | Diferença |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| Coleta domiciliar | ago/26 | 87 | 0 | 87 | 139.595 | 197.930 | 70,53% | 139.595 | 197.930 | 70,53% | = | 0,00 p.p. |
| Coleta domiciliar | set/26 | 91 | 54 | 37 | 12.847 | 15.620 | 82,25% | 137.958 | 195.924 | 70,41% | = | −11,84 p.p. |
| Coleta domiciliar | out/26 | 93 | 55 | 38 | 11.914 | 14.754 | 80,76% | 144.534 | 204.751 | 70,59% | = | −10,17 p.p. |
| Coleta domiciliar | nov/26 | 91 | 0 | 91 | 140.345 | 188.993 | 74,26% | 140.345 | 188.993 | 74,26% | sem complemento | 0,00 p.p. |
| Coleta seletiva | ago/26 | 9 | 0 | 9 | 1.467 | 2.408 | 60,94% | 1.467 | 2.408 | 60,94% | = | 0,00 p.p. |
| Coleta seletiva | set/26 | 8 | 0 | 8 | 1.510 | 2.350 | 64,25% | 1.510 | 2.350 | 64,25% | = | 0,00 p.p. |
| Coleta seletiva | out/26 | 10 | 0 | 10 | 1.578 | 2.556 | 61,72% | 1.578 | 2.556 | 61,72% | = | 0,00 p.p. |
| Coleta seletiva | nov/26 | 8 | 0 | 8 | 1.521 | 2.384 | 63,80% | 1.521 | 2.384 | 63,80% | sem complemento | 0,00 p.p. |
| Lixo público | ago/26 | 189 | 0 | 189 | 84.480 | 131.000 | 64,49% | 84.480 | 131.000 | 64,49% | = | 0,00 p.p. |
| Lixo público | set/26 | 210 | 42 | 168 | 29.249 | 49.735 | 58,81% | 86.685 | 134.133 | 64,63% | = | +5,82 p.p. |
| Lixo público | out/26 | 195 | 0 | 195 | 86.622 | 132.790 | 65,23% | 86.622 | 132.790 | 65,23% | = | 0,00 p.p. |
| Lixo público | nov/26 | 196 | 0 | 196 | 79.942 | 127.592 | 62,65% | 79.942 | 127.592 | 62,65% | sem complemento | 0,00 p.p. |

Leitura:
- O leitor corrigido reproduz exatamente o complemento auditado (`fleet-snapshot-complemento.js`) em agosto, setembro e outubro, nos três serviços: linhas, peso, capacidade e utilização.
- Sem a correção, a coleta domiciliar perderia 54 de 91 linhas em setembro e 55 de 93 em outubro, e a utilização apareceria cerca de 10 a 12 p.p. acima do real (82,25% e 80,76%, ante 70,41% e 70,59%). O lixo público de setembro perderia 42 de 210 linhas e cairia para 58,81%, ante 64,63%.
- O painel oficial mostra hoje os valores corretos porque agosto a outubro vêm do complemento auditado. Em meses fora do complemento, o mesmo formato seria descartado sem aviso. Novembro não tem números com milhar.

## 2. Cobertura do lixo público em fevereiro e abril de 2026 · pendente de confirmação da DTE

A regra não foi alterada. Unidades que entram e saem da base:

| Unidade | Nome (cadastro territorial) | Meses com lançamento em 2026 |
|---|---|---|
| TGC | Gerência Ecoparque do Caju (DTE) | só janeiro (1 linha, 14 t) |
| SGE | Gerência de Serviços Extraordinários e Pronto Emprego (LRS) | jan, fev, mar, mai, jun, set, nov (1 a 280 t) |
| LDE | Divisão de Manutenção de Equipamentos Urbanos (DLU) | só agosto (1 linha, 1 t) |
| LRB | código de superintendência no campo gerência | só setembro (4 linhas, 60 t) |

- Fevereiro ficou parcial porque a TGC lançou em janeiro e não em fevereiro. Fevereiro só tem janeiro como mês anterior, porque a base começa em janeiro de 2026.
- Abril ficou parcial porque a SGE lançou de janeiro a março e não em abril.

Perguntas para a DTE:
1. TGC, SGE e LDE devem lançar todo mês na base de lixo público, ou só quando há operação?
2. Os lançamentos com o código LRB em setembro pertencem a qual gerência?
3. Existe uma lista oficial de gerências esperadas por mês no lixo público?

## 3. Testes

| Cenário | Resultado |
|---|---|
| Leitor de números, datas da frota e ano das abas da 1493 | aprovado |
| Dados atuais, desktop e celular | aprovado |
| Novo mês completo | aprovado |
| DTE parcial (3 de 5 estações) | aprovado |
| Todas as fontes fora (contingência) | aprovado |
| Só o DTE fora, sem contingência | aprovado |
| Fontes e contingência fora | aprovado |
| Precipitação: INMET responde | aprovado (fonte registrada: INMET A601) |
| Precipitação: INMET fora, Open-Meteo responde | aprovado (fonte registrada: Open-Meteo) |
| Precipitação: as duas fora | aprovado (aviso de indisponibilidade; chorume mantido) |
| Virada para janeiro de 2027 com a aba 2027 configurada | aprovado |
| Virada para janeiro de 2027 sem a aba 2027 | aprovado (aviso; seletiva parada em dezembro de 2026; demais frentes em janeiro de 2027) |
| Fontes reais, local e link de prévia, desktop e celular | aprovado |

Fontes reais (Actions):
- Todas as planilhas esperadas vieram da fonte publicada: DTE, Tabela 1493 2025 e 2026, e as três bases de frota.
- O link de prévia renderizou depois do aviso do githack.
- Precipitação entregue pela Open-Meteo, porque o INMET respondeu vazio: 182,9 mm em outubro de 2026.

O teste estrito reprova quando deve: num ambiente sem acesso às planilhas, apontou DTE, 1493 e frota em contingência e saiu com erro.

## 4. Virada para 2027

- As abas da Tabela 1493 ficam em `ENG_CONFIG.tabelas1493` (`carga.js`): 2025, 2026 e 2027. A de 2027 ainda está sem `gid`.
- Quando a aba 2027 for publicada, basta preencher o `gid`. O ano efetivo é lido do próprio conteúdo ("Total 2027"). Se a aba configurada trouxer outro ano, a página usa o do conteúdo e avisa.
- Sem a aba 2027, a página avisa no topo e na faixa de competência. Volume total da seletiva e índice de captura param em dezembro de 2026, e as demais frentes seguem normalmente.
- Datas: o DTE (`jan./27`) e a frota (`jan.-27`) viram janeiro de 2027 corretamente. Risco no leitor oficial: se a frota passar a usar datas numéricas com o ano no primeiro campo (`27/01/2026`), `fleetDateKey` lerá janeiro de 2026, porque a regra só aceita de 21 a 26. Hoje a planilha publica rótulos como `jan.-27`, que são lidos corretamente.

## 5. Antes de substituir o painel oficial

1. Decidir se a correção do separador de milhar vai também para o `index.html` oficial, onde hoje só o complemento esconde o problema.
2. Resposta da DTE sobre as gerências do lixo público antes de mudar a regra de cobertura.
3. Publicar a aba 2027 da Tabela 1493 e preencher o `gid`, em janeiro de 2027.
4. Avaliar a regra de datas numéricas da frota (`27/01/2026`) para 2027.
