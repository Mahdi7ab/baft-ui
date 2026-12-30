import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});
for (const framework of ['React', 'Angular', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: scatter data and comparison table work on a narrow screen`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${lang}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    }
    await open('scatter-plot');
    const scatter = page.locator('.ref-docs-example .bf-scatter');
    await scatter.locator('summary').press('Enter');
    await expect(scatter.getByRole('row')).toHaveCount(6);
    await expect(scatter.getByRole('columnheader', {name: lang === 'en' ? 'Distance (km)' : 'مسافت (کیلومتر)'})).toBeVisible();
    expect(await scatter.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    await open('comparison-table');
    const region = page.locator('.ref-docs-example .bf-comparison-table__scroll');
    await expect(page.locator('.ref-docs-example .bf-comparison-table__title')).toBeVisible();
    await expect(region.getByRole('row')).toHaveCount(3);
    await expect(region.getByRole('cell', {name: lang === 'en' ? 'No' : 'خیر'})).toBeAttached();
    expect(await region.evaluate(el => el.scrollWidth > el.clientWidth)).toBeTruthy();
    await region.focus(); await expect(region).toBeFocused();
    await page.keyboard.press(lang === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect.poll(() => region.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0);
  });
}
