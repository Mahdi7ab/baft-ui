import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 800}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} grid selection and chart scrolling at narrow widths (${language})`, async ({page, pagesBase}) => {
    const route = (id: string) => `${pagesBase}?lang=${language}#/docs/components/${id}`;
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    await page.goto(route('data-grid'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    if (framework !== 'React') await expect(preview.locator(`[data-${framework.toLowerCase()}-component="data-grid"]`)).toBeAttached();
    const labels = preview.locator('.bf-grid-checkbox');
    const row = labels.nth(1), checkbox = row.getByRole('checkbox');
    await expect(row).toBeVisible();
    const size = (await row.boundingBox())!;
    expect(size.width).toBeGreaterThanOrEqual(40);
    expect(size.height).toBeGreaterThanOrEqual(40);
    await row.click({position: {x: 3, y: Math.floor(size.height / 2)}});
    await expect(checkbox).toBeChecked();
    await expect(labels.first().getByRole('checkbox')).toHaveJSProperty('indeterminate', true);
    await checkbox.press('Space');
    await expect(checkbox).not.toBeChecked();

    await page.goto(route('chart'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    if (framework !== 'React') await expect(preview.locator(`[data-${framework.toLowerCase()}-component="chart"]`)).toBeAttached();
    const scroll = preview.locator('.bf-chart-scroll');
    await expect(scroll).toHaveAttribute('tabindex', '0');
    await expect(scroll).toHaveAttribute('role', 'region');
    await expect(preview.locator('.bf-chart-scroll-hint')).toBeVisible();
    const mark = preview.locator('[data-mark="shape"]').first();
    expect((await mark.boundingBox())!.width).toBeGreaterThanOrEqual(24);
    const point = preview.locator('[data-chart-point]').first();
    await point.focus();
    const shortcuts = await point.evaluate(el => [
      {key: 'Enter', isComposing: true}, {key: ' ', ctrlKey: true}, {key: 'Escape', shiftKey: true},
    ].map(key => el.dispatchEvent(new KeyboardEvent('keydown', {...key, bubbles: true, cancelable: true}))));
    expect(shortcuts).toEqual([true, true, true]);
    await expect(point).toHaveAttribute('aria-pressed', 'false');
    await scroll.focus();
    await page.keyboard.press(language === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect.poll(() => scroll.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0);
  });
}
