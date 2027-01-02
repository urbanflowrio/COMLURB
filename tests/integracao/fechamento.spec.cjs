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
 await expect(page.locator('.monthly-stat').first()).toContainText('Taxa de ouvidorias operacionais');
 if(data.d.competencia==='2026-11'){expect(data.x.values).toEqual(['−23,5%','−4,4%','R$ 22,52 mi']);await expect(page.locator('.monthly-stat small').last()).toContainText('Outubro de 2026 · última competência');}
 await fit(page);await capture(page,info,'home');
 await page.locator('.monthly-feature').click();await expect(page).toHaveURL(/boletim-executivo\//);
 await expect(page.locator('h1')).toContainText('Boletim Executivo');
 await expect(page.locator('h1')).toContainText('Novembro de 2026');
 expect(err).toEqual([]);
});
test('Boletim: destaques, cinco abas e destinos',async({page},info)=>{
 const err=errors(page);await page.goto('/boletim-executivo/');await expect(page.getByRole('alert')).toHaveCount(0);
 for(const text of ['30.819','83,6%','11 de 12','R$ 54,42 mi','196.744','42.405 t'])await expect(page.locator('main')).toContainText(text);
 const body=await page.locator('body').innerText();expect(body).not.toMatch(/orçament|custeio|fonte 141|versão interna|simulação/i);
 const tabs=[['Governança Corporativa','indicadores-gerais','18,5%'],['Operação Urbana','engenharia-operacional','259.706 t'],['Pessoas','pessoas','18.542'],['Contratos de Receita','balanco-receita','Outubro de 2026, último fechamento disponível'],['Cidadão (1746)','1746-resumo-executivo','2.757']];
 await expect(page.getByRole('tab')).toHaveCount(tabs.length);
 for(const [name,target,text] of tabs){
  const tab=page.getByRole('tab',{name,exact:true});await tab.click();
  await expect(tab).toHaveAttribute('aria-selected','true');
  const panel=page.getByRole('tabpanel');await expect(panel).toHaveCount(1);await expect(panel).toContainText(text);
  const href=await panel.getByRole('link',{name:'Abrir painel'}).getAttribute('href');expect(href).toContain(target);
  const res=await page.request.get(new URL(href,page.url()).href);expect(res.ok()).toBeTruthy();
  await fit(page);await capture(page,info,'boletim-'+target);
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
 await expect(page.locator('#resultActions, #openResult, #openServiceDebt, #resultDialog')).toHaveCount(0);
 await expect(page.locator('#secretaryFilter, #monthFilter, #clearFilter')).toHaveCount(0);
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
 await expect(page.locator('#inteligencia-daf, #dafExpand, #dafFrame')).toHaveCount(0);
 await fit(page);await capture(page,info,'daf');expect(err).toEqual([]);
});
test('Home e Boletim: falha de carga não exibe fechamento como vigente',async({page})=>{
 await page.route('**/boletim-executivo/snapshot.js*',r=>r.abort());
 await page.goto('/');await expect(page.locator('.monthly-stat strong')).toHaveText(['Sem informação','Sem informação','Sem informação']);
 await page.goto('/boletim-executivo/');await expect(page.getByRole('alert')).toContainText('não correspondem a esse mês');
});
