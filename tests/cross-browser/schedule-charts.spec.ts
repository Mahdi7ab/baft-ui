import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});
for (const framework of ['React', 'Angular', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: chart data and schedules remain readable at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${lang}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    }
    await open('pareto-chart');
    const chart = page.locator('.ref-docs-example .bf-pareto');
    await expect(chart.getByRole('region')).toBeVisible();
    const plot = chart.locator('.bf-pareto__scroll');
    expect(await plot.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    const alignment = await chart.evaluate(el => {
      const bar = el.querySelector('.bf-pareto__bar')!.getBoundingClientRect();
      const label = el.querySelector('.bf-pareto__labels > span')!.getBoundingClientRect();
      return Math.abs((bar.left + bar.right) / 2 - (label.left + label.right) / 2);
    });
    expect(alignment).toBeLessThan(3);
    await chart.locator('summary').press('Enter');
    await expect(chart.getByRole('row')).toHaveCount(5);
    await expect(chart.getByRole('cell', {name: lang === 'en' ? '100%' : /۱۰۰/})).toBeVisible();
    await open('gantt-chart');
    const schedule = page.locator('.ref-docs-example .bf-gantt');
    await expect(schedule.locator('li')).toHaveCount(3);
    await expect(schedule.locator('time').first()).toHaveAttribute('datetime', '2026-05-02');
    expect(await schedule.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}

test('gallery filters can be cleared without losing keyboard focus', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/gallery`);
  const library = page.locator('.ref-library');
  const category = library.getByRole('group', {name: 'Component categories'});
  await category.getByRole('button', {name: 'Forms'}).press('Enter');
  await expect(category.getByRole('button', {name: 'Forms'})).toHaveAttribute('aria-pressed', 'true');
  await library.getByRole('button', {name: 'Clear filters'}).press('Enter');
  await expect(category.getByRole('button', {name: 'All'})).toBeFocused();
  await expect(category.getByRole('button', {name: 'All'})).toHaveAttribute('aria-pressed', 'true');
});
