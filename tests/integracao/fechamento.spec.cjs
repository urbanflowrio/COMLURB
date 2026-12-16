const {test,expect}=require('@playwright/test');
function errors(page){const list=[];page.on('pageerror',err=>list.push(err.message));return list;}
async function capture(page,testInfo,name){await page.screenshot({path:testInfo.outputPath(name+'.png'),fullPage:true,animations:'disabled'});}
async function fit(page){const sizes=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));expect(sizes.scroll).toBeLessThanOrEqual(sizes.width+2);}
test('Home e navegação para Boletim, com destaques do fechamento',async({page},info)=>{
 const err=errors(page);await page.goto('/');
 await expect(page.locator('.monthly-stat strong').first()).not.toHaveText('Sem informação');
 const data=await page.evaluate(()=>({d:window.HUB_MONTHLY_SNAPSHOT,x:window.HUB_MONTHLY_DERIVE(window.HUB_MONTHLY_SNAPSHOT,window.HUB_MONTHLY_EDITORIAL)}));
 await expect(page.locator('.monthly-stat strong')).toHaveText(data.x.values);
 await expect(page.locator('.monthly-top span').last()).toHaveText(data.x.competencia);
 await expect(page.locator('.monthly-stat').first()).toContainText('Ouvidorias operacionais');
 if(data.d.competencia==='2026-10')expect(data.x.values).toEqual(['−15,9%','+4,7%','R$ 22,52 mi']);
 await fit(page);await capture(page,info,'home');
 await page.locator('.monthly-feature').click();await expect(page).toHaveURL(/boletim-executivo\//);
 await expect(page.locator('#metrics')).toContainText('Governança Corporativa');
 expect(err).toEqual([]);
});
test('Boletim: seis abas e destinos',async({page},info)=>{
 const err=errors(page);await page.goto('/boletim-executivo/');
 const pairs=[['sarc','Governança Corporativa','indicadores-gerais'],['ar','Acordo de Resultados','ar'],['dte','Desempenho da Operação Urbana','engenharia-operacional'],['people','Gestão Estratégica de Pessoas','pessoas'],['finance','Performance dos Contratos de Receita','balanco-receita'],['citizen','Relacionamento com o Cidadão','1746-resumo-executivo']];
 for(const [id,title,target] of pairs){
  const btn=page.locator('[data-tab="'+id+'"]');await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#metrics')).toContainText(title);
  const link=page.locator('#metrics a').filter({hasText:'Abrir painel'}).first();
  await expect(link).toHaveAttribute('href',new RegExp(target));
  const href=await link.getAttribute('href');const res=await page.request.get(new URL(href,page.url()).href);expect(res.ok()).toBeTruthy();
  if(id==='citizen')await expect(page.locator('#metrics')).toContainText('Ouvidorias operacionais');
  await fit(page);await capture(page,info,'boletim-'+id);
 }expect(err).toEqual([]);
});
test('DAF: filtros, pagamento acumulado e detalhamento',async({page},info)=>{
 const err=errors(page);await page.goto('/balanco-receita/');
 await expect(page.locator('#kpiGrid > *')).toHaveCount(4);
 await expect(page.locator('#dataAlert')).toBeHidden();
 await expect(page.locator('#kpiGrid > *').nth(2)).toContainText('Valor pago acumulado');
 await expect(page.locator('#kpiGrid > *').nth(2)).toContainText('R$ 170,09 mi');
 await expect(page.locator('#historicalSummary')).toContainText('R$ 54,42 mi');
 await expect(page.locator('#historicalSummary')).toContainText('R$ 29,23 mi');
 await expect(page.locator('#kpiGrid > *').first()).toContainText('R$ 22,52 mi');
 await expect(page.locator('#resultDialog')).toBeHidden();
 await page.locator('#openResult').click();
 await expect(page.locator('#monthlyChart')).toBeVisible();
 await page.locator('#closeResult').click();
 await expect(page.locator('#resultDialog')).toBeHidden();
 await page.locator('#secretaryFilter').selectOption('SME');
 await page.locator('#serviceBars button[data-service="APA"]').click();
 await expect(page.locator('#queryTitle')).toHaveText('APA');
 await expect(page.locator('#serviceFilter, #serviceNav')).toHaveCount(0);
 await expect(page.locator('#serviceBars details[open]')).toHaveCount(0);
 await page.getByText('Lançamentos e base analítica', { exact: true }).click();
 await expect(page.locator('#serviceBars .detailTable')).toBeVisible();
 await expect(page.locator('#toggleDetails')).toHaveCount(0);
 await expect(page.locator('#serviceBars .detailTable')).toContainText('Valor pago acumulado');
 const amounts=await page.evaluate(()=>{const r=window.DAF_DATA.pagamentosAcumulados.filter(x=>x.servico==='APA'||x.servico.includes('Preparo de Alimentos'));return r.map(x=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(x.pago));});
 expect(amounts.length).toBeGreaterThan(0);
 for(const amount of amounts)await expect(page.locator('#serviceBars .detailTable')).toContainText(amount);
 const month=await page.locator('#monthFilter option').nth(1).getAttribute('value');
 await page.locator('#monthFilter').selectOption(month);
 await page.getByText('Lançamentos e base analítica', { exact: true }).click();
 await expect(page.locator('#kpiGrid > *').nth(2)).toContainText('Sem informação');
 const cells=await page.locator('#serviceBars .detailTable tbody td:nth-child(4)').allTextContents();
 expect(cells.length).toBeGreaterThan(0);
 expect(cells.every(x=>x==='Sem informação')).toBeTruthy();
 await page.locator('#clearFilter').click();await page.locator('#openServiceDebt').click();
 await expect(page.locator('#queryTitle')).toBeFocused();
 await page.locator('#dafExpand').click();
 const executive=page.frameLocator('#dafFrame');
 await expect(executive.locator('#kpis .kpi')).toHaveCount(4);
 await expect(executive.locator('.tabs, #investigacao, #metodologia, #goInvestigate')).toHaveCount(0);
 await page.locator('#dafExpand').click();
 await fit(page);await capture(page,info,'daf');expect(err).toEqual([]);
});
test('Home e Boletim: falha de carga não exibe fechamento como vigente',async({page})=>{
 await page.route('**/boletim-executivo/snapshot.js*',r=>r.abort());
 await page.goto('/');await expect(page.locator('.monthly-stat strong')).toHaveText(['Sem informação','Sem informação','Sem informação']);
 await page.goto('/boletim-executivo/');await expect(page.locator('#metrics')).toContainText('Fechamento indisponível');
});
