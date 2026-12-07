# Gestão Estratégica de Pessoas V8

## Navegação por assunto (29/10/2026)

O painel usa sete abas: Quadro, Afastamentos, Restrições, Desligamentos,
Renovação, Temporários e Cadastro. Os filtros da estrutura aparecem somente
nas abas que usam o recorte. A seleção permanece ao alternar entre abas.
Cada aba possui endereço por fragmento e navegação de teclado.

Desligamentos apresenta histórico por ano e motivos do ano selecionado,
com a subaba Por unidade para o detalhamento anual da estrutura. A tabela
mensal foi retirada da interface e do agregado de movimentação. Nenhum total
foi alterado nesta reorganização.

## Conciliação de desligados (29/10/2026)

Por decisão da responsável, dois registros presentes simultaneamente na SIPE e
na listagem de desligados são tratados como desligados. A fonte bruta permanece
preservada. A exclusão ocorre antes de calcular todos os agregados do quadro.
Quadro conciliado: 18.513; afastados: 1.742; temporários: 962. Admissões e saídas
históricas permanecem na movimentação, com deduplicação por registro e exercício.

O gerador `gerar_dados_pessoas.py` exige `--desligados` com a listagem privada.
Compara a saída à referência e ao início do vínculo para preservar readmissões
posteriores. Não grave planilhas ou identificadores individuais no repositório.
Use os totais conferidos e as contagens públicas anteriores para a supressão.
O monitoramento existente recebeu a regra de exclusão das duas matrículas.

## Movimentação do quadro (29/10/2026)

Nova seção independente da fotografia cadastral. Fonte: BASE SIPE de 26/10/2026,
Listagem de Desligados recebida em 29/10/2026 (última saída registrada: 23/10/2026)
e Cadastro consolidado de setores. Série observada de 2018 a 2026. Abrange todos
os vínculos presentes nas fontes, inclusive estágios e cargos de confiança.

Entradas combinam `dtexerc` da SIPE e `DTEXERC` dos desligados. Deduplicação por
matrícula e data de exercício preserva diferentes vínculos da mesma matrícula.
Saídas usam `DTVAC`; `FORMAVAC` mantém a classificação original. Nenhuma data
posterior à referência SIPE é incorporada. O saldo observado não reconcilia o
estoque: cobertura e datas de corte precisam ser consideradas. Os registros
conciliados como desligados não entram no quadro atual. A hierarquia é a do
cadastro atual, não uma reconstrução histórica; lotações de admissão não estão
disponíveis para quem permanece. Códigos sem correspondência ficam separados.

2026: 667 entradas identificadas, 1.629 saídas registradas, saldo observado -962.
Contagens positivas menores que 10 e complementos são suprimidos. Descendentes
de totais protegidos também são ocultados. Saldo exige os dois valores visíveis.
Não há nomes, matrículas, CPFs, datas individuais ou microdados nos arquivos JS.

Para atualizar, ler as três fontes de forma autenticada, obter a referência da
SIPE e produzir JSONs privados nos formatos documentados em `gerar-movimentacao.py`.
Executar o gerador passando caminhos privados fora do checkout e a nova referência.
Reconciliar totais, verificar sobreposições e cobertura, testar o navegador e
publicar somente os agregados e o código. A rotina de monitoramento anterior
não executa este novo gerador. A lista de desligados também precisa ser atualizada.

As notas abaixo documentam versões anteriores do módulo.

Fonte: extração funcional em 21/10/2026. Hierarquia: Diretoria → Superintendência → Lotação (código) e NOMESETOR (nome).

18.519 registros únicos; 1.712 classificados como afastados; 21 registros duplicados não contabilizados.

Privacidade: nenhuma linha individual, nome de pessoa, matrícula, CPF ou motivo clínico embarcado. Só são publicados grupos com efetivo >=30, afastados >=10, demais >=10, com supressão complementar de grupos reduzidos e sem drill em categorias agregadas.

Indicador é taxa cadastral, não absenteísmo oficial. A hierarquia vem do cadastro informado e deve ser homologada institucionalmente.


## V9 – complementação executiva (26/10/2026)
Incluídas leituras calculadas diretamente do agregado V8, sem dados pessoais: exposição proporcional, concentração absoluta, desvios da média corporativa e faixa etária 48+. A fonte atual não possui contagem de GARI TEMPORARIO; o painel não estima essa informação. Novo arquivo insights-estrategicos.js. Não homologado para publicação sem conferência visual e institucional.

## Decisão aprovada em 01/12/2026 — Total de garis e identidade visual
- Total de garis = garis efetivos + garis temporários, no mesmo universo e data de referência. Apresentar o total e discriminar ambas as parcelas. Participação dos garis no quadro = total de garis / quadro total de pessoal × 100. Não confundir todos os empregados temporários com garis temporários. Não estimar categoria ausente; se uma parcela não estiver disponível, não apresentar a soma como total validado.
- Garis efetivos com restrição permanece indicador específico: numerador de garis efetivos com registro de restrição / total de garis efetivos × 100. Não ampliar o denominador para temporários. Preservar conciliação dos desligados, categorias cadastrais, privacidade e supressão estatística.
- Padrões visuais 11.1 a 11.7 aprovados e registrados em [PADRAO_IDENTIDADE_VISUAL.md](../PADRAO_IDENTIDADE_VISUAL.md). Aplicação seletiva, sem alterar funcionalidades ou modelos aprovados. Demais propostas da consolidação pendentes de aprovação.
- Registro de decisão não equivale a recálculo da base, alteração dos painéis ou homologação. A incorporação dos agregados de garis e a aplicação visual nos painéis devem ser verificadas na etapa de implementação.

## Atualização SIPE e movimentação de 01/12/2026

A atualização usa BASE SIPE e Listagem de Desligados oficiais. Dos 18.546 registros da SIPE, quatro foram excluídos do quadro pela regra de conciliação de vínculos. A lista tem 4.181 desligamentos históricos, dos quais 1.685 em 2026. A movimentação encontrou 741 admissões de 2026 e preservou a supressão por motivo e unidade. A série publicada mantém o recorte desde 2018.

O gerador reconhece o vínculo Estagiário, o status SEM_FERIAS e a licença médica remunerada de até 15 dias. Quando o campo geral da SIPE indica Ativo e os campos específicos indicam férias sem afastamento ou restrição, o HUB aplica a prioridade cadastral já adotada. A fonte permanece preservada. Na extração de dezembro, isso ocorreu em 1.355 registros.

O total de garis soma efetivos e temporários. O indicador de restrição permanece com os garis efetivos como denominador. O Boletim Executivo de outubro permanece como publicação histórica.


## Revisão de consistência — 03/12/2026
- Conferência dos agregados públicos da referência 01/12/2026: quadro 18.542 (18.546 menos quatro registros conciliados); 11.800 garis efetivos, 973 garis temporários; total 12.773. Situação cadastral: 11.719 ativos, 1.355 férias, 3.653 restrição, 1.815 afastados. 3.307 garis efetivos com restrição; 1.019 afastados há mais de 365 dias. Movimentação 2026: 741 admissões identificadas, 1.685 desligamentos, saldo observado -944 (não reconcilia automaticamente estoque).
- 124 agrupamentos: nenhuma divergência de fechamento em partições de vínculo, família e situação integralmente publicadas, nem hierarquias de contagens visíveis. Não foram reconstruídas células protegidas. Vínculo temporário e família Gari temporário coincidem nas contagens visíveis da referência, mas a aba Temporários passa a usar exclusivamente a família funcional para o numerador e o total de garis para a proporção.
- Perfil etário usa denominadores corporativos publicados de cada família, não soma de células visíveis. Férias usa quadro menos afastados (universo declarado). Zero não ganha barra artificial; gráfico de admissões sem valores positivos evita escala zero. Preservadas estrutura visual, supressão, agregados e fontes.
- Boletim de outubro mantém fotografia de 26/10/2026, sem retroagir a base de dezembro. Taxa cadastral não é absenteísmo ou disponibilidade operacional efetiva.
- Validação limitada aos agregados e funções do código; não houve releitura de microdados privados, regressão integral ou teste visual em navegador. IPR fora do escopo.

## Execução integrada privada — etapa 7

`python3 automacao/preparar_pessoas.py --sipe-xlsx /privado/sipe.xlsx --setores /privado/setores.xlsx --desligados /privado/desligados.xlsx --totais /privado/totais.json --publicado-anterior /privado/anterior.json --referencia AAAA-MM-DD --fonte-desligados "referência oficial" --saida /privado/candidato`.

Executar localmente com pandas, numpy, scipy e openpyxl. Exporte BASE SIPE, Listagem de Desligados e COMLURB - Cadastro consolidado de setores da conta COMLURB no Drive. A rotina usa a mesma exportação XLSX da SIPE para ambos os geradores e converte a aba Setores em arquivo temporário. Entradas legadas em JSON continuam aceitas; se usar `--sipe-json`, comprove que provém da mesma extração. Exige totais independentes e contagens públicas anteriores. Não usa rascunho. Verifica referência, conciliação de desligados, limites de supressão e chaves individuais proibidas. Os geradores originais mantêm suas próprias verificações; o controle adicional não substitui auditoria de privacidade. Nenhum dado bruto deve entrar em GitHub, logs ou artifacts. Saída fora do checkout, somente após sucesso dos dois geradores. Revisar antes de incorporar os agregados em branch candidata. CI verifica os agregados vigentes, não executa geradores com fontes privadas.


Na reprodução de 07/12/2026, a busca na conta COMLURB encontrou BASE SIPE atualizada em 01/12/2026. O orquestrador e os dois geradores produziram 18.542 vínculos após quatro exclusões, com os totais corporativos iguais aos publicados. A movimentação reproduziu a série de 2018 a 2026, inclusive 741 admissões e 1.685 saídas em 2026. Com as contagens públicas de outubro e a proteção da referência vigente, 11 agrupamentos diferiram no candidato em situação ou família por situação. Nenhuma célula analisada que estava suprimida passou a exibir um número. O candidato requer revisão das supressões antes de eventual substituição dos agregados.

A revisão dos 11 agrupamentos confirmou 14 supressões adicionais (13 em situação e uma em família por situação). Nenhum valor protegido foi revelado. O total corporativo e a série de movimentação permanecem os mesmos. Esta revisão incorpora somente o agregado protegido da mesma fotografia de 01/12/2026.
