# Inventário dos indicadores SARC | 02/12/2026

Fonte: [SARC, geral](https://docs.google.com/spreadsheets/d/1UY51_jeu1as503ckKOsi_tqHgaBu9innbcMBXKjA_mQ/edit#gid=1044100274), leitura autenticada A2:U2390, e MAPEAMENTO_AR A1:J60. Complementa [Dicionário](DICIONARIO_INDICADORES.md), [Governança](PADRAO_GOVERNANCA_DADOS.md) e [Auditoria SARC](AUDITORIA_SARC_BASES_ESPECIALIZADAS_2026-12-02.md). Escopo integral dos nomes cadastrados na aba geral nesta leitura, não dos indicadores externos ou fontes complementares. IDs locais, não oficiais.

## Cobertura

- 70 nomes distintos; 1337 linhas com indicador, 139 de 2025 e 1198 de 2026.
- 95 linhas 2026 com meta preenchida na aba geral; 1198 com outubro e 1198 com acumulado preenchidos (zero conta como preenchimento, não validação).
- 0 chaves repetidas (ano, indicador, diretoria, superintendência, gerência) em 2026; não deduplicar sem validação.
- Eixos, natureza e módulos são classificação técnica preliminar, não responsabilidade funcional nem comprovação de presença visual. Sentido e unidade reproduzem cadastro. Meta não equivale a elegibilidade. Qualidade: presença de dados verificada; metodologia e totais por série não homologados.

| ID | Nome cadastrado | Eixo proposto | Natureza proposta | Diretorias 2026 | Unidade | Sentido | Linhas 25/26 | Metas 26 | Out/Acum preenchidos 26 | Acumulação | AR | Módulo ou destino provável | Primeira linha 2026 |
|---|---|---|---|---|---|---|---:|---:|---:|---|---|---|---:|
| SARC-001 | Absenteísmo | Pessoas e segurança | Taxa/índice | COMLURB, DAF, DLU, DGG, DJU, DSU, DTE, PRE | % | ↓ | 25/21 | 0 | 21/21 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 141 |
| SARC-002 | Absenteísmo - Gerenciável | Pessoas e segurança | Taxa/índice | PRE, DTE, DSU, DLU, DJU, DGG, DAF, COMLURB | % | ↓ | 114/100 | 0 | 100/100 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 162 |
| SARC-003 | Acidente de Trabalho – Típico | Pessoas e segurança | Fluxo | COMLURB, DAF, DLU, DGG, DJU, DSU, DTE, PRE | Num. | ↓ | 0/102 | 0 | 102/102 | Soma observada no consolidado | — | Governança (catálogo dinâmico; renderização não testada) | 262 |
| SARC-004 | Acidente de Trabalho – Trajeto | Pessoas e segurança | Fluxo | PRE, DTE, DSU, DLU, DJU, DGG, DAF, COMLURB | Num. | ↓ | 0/102 | 0 | 102/102 | Soma observada no consolidado | — | Governança (catálogo dinâmico; renderização não testada) | 364 |
| SARC-005 | Taxa de Frequência de Acidentes | Pessoas e segurança | Taxa/índice | COMLURB, DGG | % | ↓ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 466 |
| SARC-006 | Taxa de Gravidade de Acidentes | Pessoas e segurança | Taxa/índice | DGG, COMLURB | Num. | ↓ | 0/2 | 0 | 2/2 | Zero sob investigação | — | Governança (catálogo dinâmico; renderização não testada) | 468 |
| SARC-007 | Empregados Afastados | Pessoas e segurança | Estoque/fotografia (a confirmar) | DAF, COMLURB, DGG, DLU, DJU, DSU, DTE | Num. | ↓ | 0/7 | 0 | 7/7 | Média observada no consolidado | — | Governança (catálogo dinâmico; renderização não testada) | 470 |
| SARC-008 | Treinamentos Realizados (NR) | Pessoas e segurança | Fluxo | DGG, COMLURB | Num. | ↑ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 477 |
| SARC-009 | Índice Padrão de Limpeza - IPL | Qualidade e produção urbana | Taxa/índice | COMLURB, DLU | % | ↑ | 0/39 | 39 | 39/39 | Oficial; método a comprovar | C01 | AR (vínculo cadastral) | 479 |
| SARC-010 | Desvio Padrão - IPL Setorial | Qualidade e produção urbana | Dispersão | DLU, COMLURB | % | ↓ | 0/2 | 2 | 2/2 | Oficial; método a comprovar | C02 | AR (vínculo cadastral) | 518 |
| SARC-011 | Desvio Padrão - IPL Superintendências | Qualidade e produção urbana | Dispersão | DLU | % | ↓ | 0/1 | 0 | 1/1 | Oficial; método a comprovar | — | IPL; Governança a conferir | 520 |
| SARC-012 | Índice Padrão de Roçada - IPR | Qualidade e produção urbana | Taxa/índice | DLU, COMLURB | % | ↑ | 0/44 | 0 | 44/44 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 521 |
| SARC-013 | Índice de Utilização da Frota de Coleta Domiciliar | Operação e sustentabilidade | Taxa/índice | DLU, COMLURB | % | ↑ | 0/40 | 0 | 40/40 | Oficial; método a comprovar | — | Operação; Governança a conferir | 565 |
| SARC-014 | Índice de Utilização da Frota de Remoção de Lixo Público | Operação e sustentabilidade | Taxa/índice | DLU, COMLURB | % | ↑ | 0/44 | 0 | 44/44 | Oficial; método a comprovar | — | Operação; Governança a conferir | 605 |
| SARC-015 | Ecopontos | Operação e sustentabilidade | Estoque/fotografia (a confirmar) | COMLURB | Num. | ↑ | 0/1 | 0 | 1/1 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 649 |
| SARC-016 | Produção do Serviço de Manejo Arbóreo | Qualidade e produção urbana | Fluxo | COMLURB, DSU | Num. | ↑ | 0/9 | 2 | 9/9 | Oficial; método a comprovar | C03 | AR (vínculo cadastral) | 650 |
| SARC-017 | Praças | Qualidade e produção urbana | Fluxo | DSU, COMLURB | Num. | ↑ | 0/2 | 2 | 2/2 | Oficial; método a comprovar | E01 | AR (vínculo cadastral) | 659 |
| SARC-018 | Resíduos Desviados do Aterro | Operação e sustentabilidade | Fluxo | COMLURB, DTE | Ton | ↑ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Operação; Governança a conferir | 661 |
| SARC-019 | Resíduos Coletados no RJ | Operação e sustentabilidade | Fluxo | DTE, COMLURB | Ton | ↓ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Operação; Governança a conferir | 663 |
| SARC-020 | Solicitações 1746 | Relacionamento e atendimento | Fluxo | DAF, COMLURB, DLU, DSU | Num. | ↓ | 0/53 | 0 | 53/53 | Média observada no consolidado | — | Governança; contraparte 1746 (universo a conferir) | 665 |
| SARC-021 | Solicitações 1746 - Capina | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 718 |
| SARC-022 | Solicitações 1746 - Coleta | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 719 |
| SARC-023 | Solicitações 1746 - Limpeza de Ralos | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 720 |
| SARC-024 | Solicitações 1746 - Remoção de Resíduos | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 721 |
| SARC-025 | Solicitações 1746 - Varrição | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 722 |
| SARC-026 | Solicitações Ouvidoria | Relacionamento e atendimento | Fluxo | DLU, DSU, DAF, COMLURB | Num. | ↓ | 0/53 | 0 | 53/53 | Média observada no consolidado | — | Governança; contraparte 1746 (universo a conferir) | 723 |
| SARC-027 | Solicitações Ouvidoria - Capina | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 724 |
| SARC-028 | Solicitações Ouvidoria - Coleta | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 725 |
| SARC-029 | Solicitações Ouvidoria - Limpeza de Ralos | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 726 |
| SARC-030 | Solicitações Ouvidoria - Remoção de Resíduos | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 727 |
| SARC-031 | Solicitações Ouvidoria - Varrição | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/39 | 0 | 39/39 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 728 |
| SARC-032 | Performance de Atendimento de Remoção de Resíduos - Zona Oeste III | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 740 |
| SARC-033 | Performance de Atendimento de Remoção de Resíduos - Zona Oeste I | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 753 |
| SARC-034 | Performance de Atendimento de Remoção de Resíduos - Centro | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/5 | 5 | 5/5 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 787 |
| SARC-035 | Performance de Atendimento de Remoção de Resíduos - Zona Sul | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/5 | 5 | 5/5 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 801 |
| SARC-036 | Solicitações 1746 - Vetores | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↑ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 816 |
| SARC-037 | Solicitações Ouvidoria - Vetores | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 817 |
| SARC-038 | Tempo Médio de Atendimento - Vetores | Relacionamento e atendimento | Tempo médio | DSU, COMLURB | Num. | ↓ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 818 |
| SARC-039 | Performance de Atendimento de Controle de Roedores e Caramujos | Relacionamento e atendimento | Taxa/índice | DSU, COMLURB | % | ↑ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 829 |
| SARC-040 | Performance de Atendimento de Poda de Árvore | Relacionamento e atendimento | Taxa/índice | DSU, COMLURB | % | ↑ | 0/2 | 2 | 2/2 | Oficial; método a comprovar | E04 | AR (vínculo cadastral) | 830 |
| SARC-041 | Solicitações 1746 - Destoca de Toco e Raiz | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 864 |
| SARC-042 | Solicitações 1746 - Poda de Árvore | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 866 |
| SARC-043 | Solicitações 1746 - Praças | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↑ | 0/3 | 0 | 3/3 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 868 |
| SARC-044 | Solicitações 1746 - Remoção de Árvore | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 870 |
| SARC-045 | Solicitações 1746 - Risco de Queda | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 872 |
| SARC-046 | Solicitações Ouvidoria - Destoca de Toco e Raiz | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 879 |
| SARC-047 | Solicitações Ouvidoria - Poda de Árvore | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 881 |
| SARC-048 | Solicitações Ouvidoria - Praças | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/3 | 0 | 3/3 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 883 |
| SARC-049 | Solicitações Ouvidoria - Remoção de Árvore | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 885 |
| SARC-050 | Solicitações Ouvidoria - Risco de Queda | Relacionamento e atendimento | Fluxo | DSU, COMLURB | Num. | ↓ | 0/9 | 0 | 9/9 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 887 |
| SARC-051 | Resíduos Recebidos no CTR Gericinó | Operação e sustentabilidade | Fluxo | DTE, COMLURB | Ton | ↑ | 0/2 | 2 | 2/2 | Oficial; método a comprovar | C04 | AR (vínculo cadastral) | 947 |
| SARC-052 | Performance de Atendimento de Remoção de Resíduos - Zona Norte I | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/5 | 5 | 5/5 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 959 |
| SARC-053 | Performance de Atendimento de Remoção de Resíduos - Zona Norte III | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/6 | 6 | 6/6 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 960 |
| SARC-054 | Solicitações 1746 - Remoção Gratuita | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↑ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 961 |
| SARC-055 | Solicitações Ouvidoria - Remoção Gratuita | Relacionamento e atendimento | Fluxo | DLU, COMLURB | Num. | ↓ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança; contraparte 1746 (universo a conferir) | 962 |
| SARC-056 | Tempo Médio de Atendimento - Remoção Gratuita | Relacionamento e atendimento | Tempo médio | DLU, COMLURB | Num. | ↓ | 0/6 | 0 | 6/6 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 963 |
| SARC-057 | Performance de Atendimento de Remoção de Resíduos - Ilhas | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/2 | 2 | 2/2 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 975 |
| SARC-058 | Performance de Atendimento de Remoção de Resíduos - Zona Norte II | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 1039 |
| SARC-059 | Performance de Atendimento de Remoção de Resíduos - Zona Oeste II | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 1146 |
| SARC-060 | Performance de Atendimento de Remoção de Resíduos - Jacarepaguá | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 1160 |
| SARC-061 | Performance de Atendimento da Remoção Gratuita | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1161 |
| SARC-062 | Performance de Atendimento de Capina em Logradouro | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/2 | 0 | 2/2 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1162 |
| SARC-063 | Performance de Atendimento de Remoção de Resíduos - Barra da Tijuca | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 1197 |
| SARC-064 | Performance de Atendimento de Remoção de Resíduos - Tijuca | Relacionamento e atendimento | Taxa/índice | DLU, COMLURB | % | ↑ | 0/3 | 3 | 3/3 | Oficial; método a comprovar | E06 | AR (vínculo cadastral) | 1209 |
| SARC-065 | Cadastro de Grandes Geradores | Receita e cadastro | Estoque/fotografia (a confirmar) | DAF, COMLURB | Num. | ↑ | 0/3 | 0 | 3/3 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1312 |
| SARC-066 | Cadastro de Grandes Geradores com segregação de resíduos | Receita e cadastro | Estoque/fotografia (a confirmar) | DAF, COMLURB | Num. | ↑ | 0/3 | 0 | 3/3 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1314 |
| SARC-067 | Índice de Eficiência da Arrecadação - Órgãos Públicos | Receita e cadastro | Taxa/índice | COMLURB | % | ↑ | 0/1 | 0 | 1/1 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1317 |
| SARC-068 | Índice de Eficiência da Arrecadação - Receitas Diversas | Receita e cadastro | Taxa/índice | COMLURB | % | ↑ | 0/1 | 0 | 1/1 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1318 |
| SARC-069 | índice de Recuperação de Resíduos Secos e Orgânicos | Operação e sustentabilidade | Taxa/índice | COMLURB | % | ↑ | 0/1 | 1 | 1/1 | Oficial; método a comprovar | E02 | AR (vínculo cadastral) | 1319 |
| SARC-070 | Performance de Atendimento de Remoção de Resíduos - Subprefeituras | Relacionamento e atendimento | Taxa/índice | COMLURB | % | ↑ | 0/1 | 1 | 1/1 | Oficial; método a comprovar | — | Governança (catálogo dinâmico; renderização não testada) | 1338 |

## Chaves repetidas em 2026

Nenhuma.

## Vínculos AR e limites

- E01: Revitalização de Espaços Públicos | Praças | VALIDAR
- E02: Recuperação de Resíduos | índice de Recuperação de Resíduos Secos e Orgânicos | VALIDAR
- E03: Ranking Nacional de Reciclagem | Sem vínculo direto em geral | EXTERNO
- E04: Atendimento 1746 - Poda | Performance de Atendimento de Poda de Árvore | VALIDAR
- E05: Satisfação - Poda | Sem vínculo direto em geral | EXTERNO
- E06: Atendimento 1746 - Remoção | Performance de Atendimento de Remoção de Resíduos - * | OK
- E07: Satisfação - Remoção | Sem vínculo direto em geral | EXTERNO
- E08: Microdrenagem Urbana | Sem vínculo direto em geral | VALIDAR
- C01: Conformidade IPL | Índice Padrão de Limpeza - IPL | VALIDAR
- C02: Desvio Padrão IPL | Desvio Padrão - IPL Setorial | VALIDAR
- C03: Manejo Arbóreo | Produção do Serviço de Manejo Arbóreo | VALIDAR
- C04: RCC Gericinó | Resíduos Recebidos no CTR Gericinó | VALIDAR
- P01: Performance Institucional CVL | Sem vínculo direto em geral | MANUAL

E06: 12 regiões, excluir agregado Subprefeituras e Remoção Gratuita. O agregado não integra a condição binária. Não inferir método de acumulação a partir de unidade, sentido ou coincidência numérica. Governança exclui AR dinamicamente conforme README; presença individual precisa ser conferida na interface. Horas extras e indicadores externos não estão contabilizados nesta aba. Não confundir quantidade de nomes com famílias: as 12 séries regionais E06 têm nomes distintos.

## Prioridades propostas

1. Validar acumulação de percentuais do AR e gravidade de acidentes; preservar números oficiais.
2. Confirmar unidade de tempos médios, frequência e gravidade; conferir sentidos divergentes de solicitações de Vetores, Praças e Remoção Gratuita e utilização de frota antes de interpretar melhora/piora.
3. Explorar IPR, tempos médios e performances de atendimento não pactuadas como candidatos a aprofundamento, após confirmar cobertura atual e metodologia. Evitar novos módulos sem necessidade.
4. Cruzar catálogo com renderização real, fontes complementares e lista de indicadores avaliados; não declarar ausência de indicador apenas por não constar no boletim.

Nenhuma alteração em planilha, interface, fórmula, meta ou fechamento. Sem homologação de navegador.

## Continuidade

Consultar [Matriz de aproveitamento dos indicadores](MATRIZ_APROVEITAMENTO_INDICADORES_2026-12-02.md), com classificação preliminar dos 70 nomes, evidências, ressalvas e prioridades. Não altera a fonte ou a homologação.
