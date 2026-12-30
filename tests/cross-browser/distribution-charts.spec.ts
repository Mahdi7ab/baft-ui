import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});
for (const framework of ['React', 'Angular', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: distribution charts expose data at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${lang}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    }
    await open('histogram-chart');
    const histogram = page.locator('.ref-docs-example .bf-histogram');
    await histogram.locator('summary').press('Enter');
    await expect(histogram.getByRole('row')).toHaveCount(6);
    await expect(histogram.getByRole('columnheader', {name: lang === 'en' ? 'Count' : 'تعداد'})).toBeVisible();
    expect(await histogram.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    await open('box-plot');
    const box = page.locator('.ref-docs-example .bf-box-plot');
    await expect(box).toContainText(lang === 'en' ? 'Median' : 'میانه');
    await expect(box.getByRole('definition')).toHaveCount(6);
    expect(await box.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}
