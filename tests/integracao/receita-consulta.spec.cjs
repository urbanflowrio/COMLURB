const { test, expect } = require('@playwright/test');

test('Receita: participação, filtros e retorno entre níveis', async ({ page }, info) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/balanco-receita/');
  const bars = page.locator('#serviceBars button[data-service]');
  const title = page.locator('#queryTitle');
  const path = page.locator('#queryPath');
  await expect(bars.first()).toBeVisible();

  const debt = await page.evaluate(() => window.DAF_DATA.registros.map(r => ({
    year: r.ano, monthName: r.mes.toLowerCase(),
    secretary: r.secretaria, service: r.servico, unit: standardUnit(r.unidade), cents: Math.round(r.debito * 100)
  })));
  const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
  const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const integerMoney = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const billed = await page.evaluate(() => window.DAF_DATA.faturamentoDetalhado.map(r => {
    const service = standardService(r.servico);
    return { service, month: r.mes, secretary: SERVICE_SECRETARY[service] };
  }));
  const tested = new Set();
  const checkedUnits = new Set();
  const audit = async options => {
    const rows = debt.filter(row => (options.year ? row.year === options.year : row.year < 2026) &&
      (!options.secretary || row.secretary === options.secretary) &&
      (!options.month || row.monthName === months[options.month - 1]));
    const totals = new Map();
    for (const row of rows) totals.set(row.service, (totals.get(row.service) || 0) + row.cents);
    const denominator = rows.reduce((value, row) => value + row.cents, 0);
    const expected = [...totals].filter(([, cents]) => cents > 0).sort((a,b) => b[1] - a[1]);
    const available = new Set(totals.keys());
    if (options.year === 2026) {
      for (const r of billed) {
        if ((!options.secretary || r.secretary === options.secretary) && (!options.month || r.month === options.month)) available.add(r.service);
      }
    }
    await expect(bars).toHaveCount(available.size);
    for (const [index, [service, cents]] of expected.entries()) {
      tested.add(service);
      const bar = bars.nth(index);
      await expect(bar).toHaveAttribute('data-service', service);
      await expect(bar.locator('small')).toHaveText(percent.format(cents / denominator));
      if (!options.drill) continue;
      await bar.click();
      await expect(title).toHaveText(service);
      await expect(bars).toHaveCount(0);
      await expect(page.locator('.queryTotals > div').nth(1)).toContainText(percent.format(cents / denominator));
      await expect(page.locator('#serviceBars .strategyLead h3')).toContainText(`${1 + expected.filter(([, other]) => other > cents).length}º`);
      await expect(page.locator('#serviceBars details[open]')).toHaveCount(0);
      if (!checkedUnits.has(service)) {
        checkedUnits.add(service);
        const grouped = new Map();
        for (const row of rows.filter(r => r.service === service)) {
          const key = JSON.stringify([row.unit, row.secretary]);
          grouped.set(key, (grouped.get(key) || 0) + row.cents);
        }
        const units = [...grouped].filter(([, amount]) => amount > 0).sort((a,b) => b[1] - a[1]);
        await page.getByText('Concentração dos débitos por unidade', { exact: true }).click();
        const buttons = page.locator('[data-unit-index]');
        await expect(buttons).toHaveCount(units.length);
        for (const [i, [key, amount]] of units.entries()) {
          await expect(buttons.nth(i)).toContainText(JSON.parse(key)[0]);
          await expect(buttons.nth(i).locator('strong')).toHaveText(integerMoney.format(amount / 100));
        }
      }
      await path.getByRole('button', { name: 'Visão geral' }).click();
      await expect(title).toHaveText('Visão geral');
    }
  };

  await audit({ year: 2026, drill: true });
  await page.locator('.financeQuery').screenshot({ path: info.outputPath('receita-visao-geral.png') });
  const onlyBilled = 'Gestão de Resíduos Hospitalares';
  await bars.filter({ hasText: onlyBilled }).click();
  await expect(title).toHaveText(onlyBilled);
  await expect(page.locator('.queryTotals')).toContainText('Sem informação');
  await path.getByRole('button', { name: 'Visão geral' }).click();
  tested.add(onlyBilled);
  await page.locator('[data-period="prior"]').click();
  await audit({ drill: true });
  expect(tested.size).toBe(9);
  const exercise = page.locator('#exerciseFilter');
  const secretary = page.locator('#secretaryFilter');
  const month = page.locator('#monthFilter');
  await exercise.selectOption('2025');
  await audit({ year: 2025 });
  await secretary.selectOption('SME');
  await audit({ year: 2025, secretary: 'SME' });
  const firstMonth = await month.locator('option').nth(1).getAttribute('value');
  await month.selectOption(firstMonth);
  await audit({ year: 2025, secretary: 'SME', month: Number(firstMonth), drill: true });
  await bars.first().click();
  await expect(exercise).toHaveValue('2025');
  await expect(secretary).toHaveValue('SME');
  await expect(month).toHaveValue(firstMonth);
  const serviceName = await title.textContent();
  await page.locator('.financeQuery').screenshot({ path: info.outputPath('receita-servico.png') });
  await page.getByText('Concentração dos débitos por unidade', { exact: true }).click();
  await page.locator('[data-unit-index]').first().click();
  const unitName = await title.textContent();
  await page.getByText('Detalhamento por competência', { exact: true }).click();
  await expect(page.locator('[data-competence]')).toHaveCount(1);
  await page.locator('[data-competence]').click();
  await page.getByText('Lançamentos da competência', { exact: true }).click();
  await expect(page.locator('.queryTable tbody tr').first()).toBeVisible();
  await path.getByRole('button', { name: unitName, exact: true }).click();
  await expect(title).toHaveText(unitName);
  await path.getByRole('button', { name: serviceName, exact: true }).click();
  await expect(title).toHaveText(serviceName);
  await path.getByRole('button', { name: 'Visão geral' }).click();
  await expect(exercise).toHaveValue('2025');
  await expect(secretary).toHaveValue('SME');
  await expect(month).toHaveValue(firstMonth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth)
  );

  await page.locator('#clearFilter').click();
  await month.selectOption('10');
  await audit({ year: 2026, month: 10 });
  await bars.first().click();
  await page.getByText('Evolução mensal do faturamento', { exact: true }).click();
  await expect(page.locator('#serviceBars')).toContainText('Valor pago acumulado: Sem informação');
  await expect(page.locator('.strategyMonthly > div')).toHaveCount(1);
  expect(errors).toEqual([]);
});
