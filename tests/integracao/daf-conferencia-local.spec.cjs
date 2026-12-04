const { test, expect } = require('@playwright/test');

const debt = [
  'BASE PADRONIZADA',
  'SECRETARIA,Serviço,CRE,Contrato,CLASSIFICAÇÃO,Ano Exercício,Mês Competência,Nota Fiscal,Fat. Bruto,INSS,ISS,IR,Valor Líquido Pago,Débito Líquido,Débito Bruto,CRE_Padronizada,Tipo_Unidade,Unidade_Padronizada',
  'SME,APA,NÍVEL CENTRAL,001,Exercício Atual,2026,outubro,01,1000,0,0,0,600,400,400,NÍVEL CENTRAL,Unidade,NÍVEL CENTRAL',
].join('\n');
const billing = [
  'Valores Emitidos por mês de competência - Ano Exercício 2026',
  'Serviço,Local,jan,fev,mar,abr,mai,jun,jul,ago,set,out,nov,dez,total',
  'APA,NÍVEL CENTRAL,0,0,0,0,0,0,0,0,0,1000,0,0,1000',
].join('\n');
const file = (name, data) => ({ name, mimeType: 'text/csv', buffer: Buffer.from(data) });

test('concilia CSVs locais quando a fonte direta está indisponível', async ({ page }) => {
  await page.route('https://docs.google.com/**', route => route.abort());
  await page.goto('/balanco-receita/validacao/');
  await page.getByText('Conferir com CSVs da fonte oficial', { exact: true }).click();
  await page.locator('#localDebt').setInputFiles(file('base.csv', debt));
  await page.locator('#localBilling').setInputFiles(file('faturamento.csv', billing));
  await page.getByRole('button', { name: 'Conferir arquivos', exact: true }).click();
  await expect(page.locator('#status')).toContainText('Conferência local');
  await expect(page.locator('#liveKpis .kpi b').nth(1)).toContainText('400,00');
  await expect(page.locator('#liveKpis .kpi b').nth(3)).toHaveText('0');

  await page.locator('#localDebt').setInputFiles(file('arquivo-trocado.csv', billing));
  await page.getByRole('button', { name: 'Conferir arquivos', exact: true }).click();
  await expect(page.locator('#loadAlert')).toContainText('Cabeçalho de Base_Padronizada não encontrado');
  await expect(page.locator('#liveKpis .kpi b')).toHaveText(['N/D', 'N/D', 'N/D', 'N/D']);
});
