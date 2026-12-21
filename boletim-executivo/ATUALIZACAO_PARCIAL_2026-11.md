# Atualização parcial de novembro de 2026

Em 16/12/2026, Greicy solicitou atualizar todos os resultados já disponíveis, inclusive a base corporativa, sem aguardar os indicadores pendentes. Isso autoriza esta atualização parcial; não transforma componentes sem dados em fechamento de novembro.

## Referências utilizadas

- Indicadores corporativos: aba `geral` do SARC nativo, ID `1UY51_jeu1as503ckKOsi_tqHgaBu9innbcMBXKjA_mQ`, leitura em 16/12. São 69 linhas consolidadas COMLURB/2026: 40 têm número em novembro e 29 ainda não. Zero informado é válido; vazio permanece pendente. Acumulado e meta são oficiais, com a competência de cada linha.
- AR: mesma aba geral e catálogo AR_2026. C01, C02 e C03 têm acumulado referenciado até novembro. Praças, recuperação, Poda e RCC conservam o último acumulado confirmado e a referência identificada. Os 12 recortes regionais de Remoção continuam até outubro: novembro não recebe resultado binário a partir do agregado Subprefeituras.
- DTE: extração novembro conciliada e modelo auditado; Tabela 1493 com precisão integral até novembro. O índice de captura segue a fórmula oficial por decisão da responsável.
- 1746: fechamento oficial de novembro dos cubos, 30.819 chamados e 2.757 ouvidorias operacionais; comparativos com novembro de 2025, 22.724 e 2.656. Não reutilizar revisões sintéticas nem revisar os meses congelados.
- Pessoas: somente os agregados públicos protegidos de 01/12/2026. Quadro 18.542; garis 11.800 efetivos + 973 temporários = 12.773. Fotografia cadastral não equivale a absenteísmo mensal nem deve ser datada como novembro.
- DAF: fonte nativa ID `1fWsN8qeTKwbbZJBLykiqvfJAbQ5Bp6Ye8qWX8FhenrI`, aba Valores Faturados 2026, ainda sem valores em novembro na leitura de 16/12. Preservados outubro e valores acumulados já conciliados. Não estimar novembro nem distribuir pagamento acumulado por mês.

## Arquivos

`atualizacao.js` contém somente agregados corporativos e as referências por componente. `atualizacao-view.js` mostra os seis módulos, com valores pendentes explícitos. A Home consome a mesma atualização por um terceiro argumento opcional do derivador; sem atualização, os testes e a reprodução histórica continuam usando o snapshot original.

`snapshot.js` de outubro permanece intacto. A edição anterior do HTML está em `historico/2026-10/index.html`, com base de links apontando para o diretório original. Não sobrescrever esse registro com a atualização parcial.

Governança já consulta a fonte ao vivo; seu cabeçalho passa a informar cobertura mensal da base corporativa. No AR, a competência de um acumulado percentual só é inferida da série mapeada quando o valor coincide com o acumulado oficial, sem recalcular médias ou alterar metas. As ressalvas metodológicas permanecem.

## Rotina seguinte

1. Ler novamente as fontes oficiais. Preservar a referência de cada componente.
2. Para cada indicador, preencher somente o mês confirmado. Manter `null` para ausência, sem converter em zero e sem copiar o mês anterior para o mês novo.
3. Atualizar acumulados e metas apenas conforme as fontes oficiais. Comparações usam valores integrais e o mesmo recorte.
4. Atualizar `atualizacao.js`, os rótulos de competência e a referência de consulta; executar os testes específicos, a regressão e a navegação desktop/celular.
5. Registrar o que está atualizado e o que continua pendente. Só chamar de fechamento completo quando todos os componentes necessários estiverem conciliados.

Limites: esta publicação não comprova a metodologia de origem dos acumulados percentuais nem autoriza alterar os fechamentos anteriores. As diferenças DTE × 1493 e a composição do acumulado de chorume continuam como questões das fontes. Fonte financeira sem novembro continua em outubro, ainda que a planilha tenha sido modificada em dezembro.

## Reprodução técnica desta competência

`node automacao/preparar-atualizacao-novembro.cjs --sarc /privado/geral-unformatted.json --ar /privado/ar2026-unformatted.json --dte-modelo /privado/modelo-dte-conciliado.json --raiz /copia/do/repositorio`

As matrizes devem ser leituras nativas sem formatação, incluindo cabeçalho. O modelo DTE deve ter sido conciliado com as fontes oficiais, nunca com fixtures de teste. O preparador é específico de novembro/2026 e valida as populações da presente auditoria; para nova competência, atualizar e testar o mapeamento explicitamente. Não edita planilhas, não publica e não envia dados individuais ao repositório.
