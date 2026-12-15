const { test, expect } = require('@playwright/test');

test('Linha do Tempo 1746: insights da competência, grade e cascata', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/1746-timeline/');
  const insights = page.locator('.turns');
  const cutoff = await page.request.get('/chamados-1746/data-cutoff.json');
  expect(cutoff.ok()).toBeTruthy();
  await expect(insights).toHaveAttribute('data-insights-through', (await cutoff.json()).competencia_mais_recente);
  await expect(insights.locator('.turn')).toHaveCount(6);
  await expect(insights.locator('.n')).toHaveText(['Jan–Fev', 'Mar', 'Abr–Jun', 'Jul–Ago', 'Set–Out', 'Nov']);
  const columns = await insights.evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  expect(columns).toBe(page.viewportSize().width <= 760 ? 1 : 3);

  const monthly = await page.evaluate(() => window.TIMELINE1746_DATA.monthly);
  await expect(page.locator('#timeline .month')).toHaveCount(monthly.length);
  const [jan, fev, mar, , , jun, , ago, , out, nov] = monthly;
  const rate = month => 1000 * month.o2026 / month.c2026;
  const variation = (current, previous) => 100 * (current / previous - 1);
  const pt = (value, digits = 0) => value.toLocaleString('pt-BR', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
  expect(mar.c2026).toBe(Math.max(...monthly.map(month => month.c2026)));
  expect(mar.o2026).toBe(Math.max(...monthly.map(month => month.o2026)));
  expect(jun.c2026).toBe(Math.min(...monthly.map(month => month.c2026)));
  expect(rate(jun)).toBe(Math.max(...monthly.map(rate)));
  expect(rate(nov)).toBe(Math.min(...monthly.map(rate)));
  expect(monthly.slice(6).every((month, index) => rate(month) < rate(monthly[index + 5]))).toBeTruthy();

  for (const [index, values] of [
    [0, [pt(variation(fev.c2026, jan.c2026), 1) + '%']],
    [1, [pt(mar.c2026), pt(mar.o2026)]],
    [2, [pt(rate(jun), 2)]],
    [3, [pt(variation(ago.c2026, jun.c2026), 1) + '%']],
    [4, [pt(rate(out), 2)]],
    [5, [pt(variation(nov.c2026, out.c2026), 1) + '%']],
  ]) {
    for (const value of values) await expect(insights.locator('.turn').nth(index)).toContainText(value);
  }
  await expect(page.locator('.timelineEventsHeading')).toHaveText('Principais acontecimentos do ano');
  await expect(page.locator('.timelinePeriodRow #timelineMonthBtn')).toBeVisible();
  await expect(page.locator('.timelinePeriodRow #timelineAccumBtn')).toBeVisible();
  const statement = page.locator('.statement');
  await expect(statement).toContainText(pt(rate(nov), 2) + ' ouvidorias operacionais a cada mil chamados');
  await expect(statement).toContainText('frente a ' + pt(1000 * nov.o2025 / nov.c2025, 2) + ' no mesmo mês de 2025');
  await expect(statement).toContainText('menor taxa registrada em 2026');
  await expect(statement).toContainText('cinco meses consecutivos de redução, de julho a novembro');
  const methodology = page.locator('p.timeline-methodology').filter({ hasText: 'Como interpretar esse indicador' });
  await expect(methodology).toBeVisible();
  await expect(methodology).toContainText('multiplicando por mil');
  await expect(methodology).toContainText('proporção menor do volume de chamados');
  const related = page.locator('.timeline-related a');
  await expect(related).toHaveCount(3);
  await expect(related).toHaveText(['Boletim Executivo', 'Análise de chamados', 'Análise de ouvidorias']);
  for (const [index, href] of ['../1746-resumo-executivo/', '../chamados-1746/', '../ouvidoria/'].entries()) {
    await expect(related.nth(index)).toHaveAttribute('href', href);
  }
  await expect(page.locator('#timeline .month .val strong')).toHaveText(monthly.map(month => pt(month.c2026)));
  await expect(page.locator('#timelineMonthBtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#timelinePeriodReference')).toHaveText('Novembro de 2026 comparado a novembro de 2025');
  await page.locator('#timelineAccumBtn').click();
  await expect(page.locator('#timelinePeriodReference')).toHaveText('Janeiro a novembro de 2026 comparado ao mesmo período de 2025');
  await expect(page.locator('#topMetrics')).toContainText(pt(monthly.reduce((sum, month) => sum + month.c2026, 0)));
  await page.locator('#timelineMonthBtn').click();
  await expect(page.locator('#topMetrics')).toContainText(pt(nov.c2026));

  await page.getByRole('button', { name: 'Detalhar novembro' }).click();
  await expect(page.locator('#drawerTitle')).toHaveText('Novembro/2026');
  for (const step of ['subtipo', 'Área de Planejamento', 'gerência', 'bairro', 'Bairro selecionado']) {
    await page.locator('#cascadeContent .choice').first().click();
    await expect(page.locator('#stepTitle')).toContainText(step);
  }
  await expect(page.locator('#cascadeContent .finalCard')).toBeVisible();
  await page.locator('.close').click();
  await expect(page.locator('#overlay')).not.toHaveClass(/open/);
  expect(errors).toEqual([]);
});
