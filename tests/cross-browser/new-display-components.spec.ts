import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) {
  for (const language of ['en', 'fa'] as const) {
    test(`${framework} ${language}: rating supports native keyboard selection`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/rating`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const rating = page.locator('.bf-rating');
      const radios = rating.getByRole('radio');
      await expect(radios).toHaveCount(5);
      await expect(radios.nth(3)).toBeChecked();
      await radios.first().focus();
      await page.keyboard.press('Space');
      await expect(radios.first()).toBeChecked();
      await page.keyboard.press('ArrowDown');
      await expect(radios.nth(1)).toBeChecked();
    });

    test(`${framework} ${language}: heatmap exposes values and emits cell details`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/heatmap`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const heatmap = page.locator('.bf-heatmap');
      await expect(heatmap.getByRole('columnheader')).toHaveCount(5);
      await expect(heatmap.getByRole('rowheader')).toHaveCount(2);
      const button = heatmap.getByRole('button').first();
      await button.press('Enter');
      await expect(page.locator('[data-example="heatmap"] [role="status"]')).toContainText(language === 'en' ? 'Morning' : 'صبح');
      await expect(heatmap.getByRole('button')).toHaveCount(7);
    });
  }

  test(`${framework}: new chart types render and expose point interactions`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=en#/docs/components/chart`);
    await page.locator('header select[name="docs-framework"]').selectOption(framework);
    const select = page.getByLabel('Chart type');
    for (const type of ['stacked-column', 'stacked-bar', 'step']) {
      await select.selectOption(type);
      const chart = page.locator('.bf-chart');
      await expect(chart).toHaveAttribute('data-type', type);
      await expect(chart.locator('[data-chart-point]').first()).toBeVisible();
      if (type === 'step') await expect(chart.locator('[data-mark="line"]').first()).toHaveAttribute('d', /H[\d.-]+ V[\d.-]+/);
      await chart.locator('[data-chart-point]').first().focus();
      await page.keyboard.press('Enter');
      await expect(chart.locator('[aria-pressed="true"]')).toHaveCount(1);
    }
  });
}
