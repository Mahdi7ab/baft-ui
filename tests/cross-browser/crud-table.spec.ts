import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 800}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} responsive CRUD table (${language})`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/crud-table`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    if (framework !== 'React') await expect(preview.locator(`[data-${framework.toLowerCase()}-component="crud-table"]`)).toBeAttached();
    const search = preview.getByRole('searchbox', {name: language === 'en' ? 'Search' : 'جست‌وجو'});
    const region = preview.locator('.baft-crud-scroll');
    const sort = region.locator('.baft-crud-sort').first();
    await expect(search).toBeVisible();
    await expect(region).toHaveAttribute('role', 'region');
    await expect(region).toHaveAttribute('tabindex', '0');
    await expect(preview.locator('.baft-crud-scroll-hint')).toBeVisible();
    const before = (await search.boundingBox())!;
    await region.focus();
    await region.press(language === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect.poll(() => region.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0);
    const after = (await search.boundingBox())!;
    expect(after.x).toBeCloseTo(before.x, 0);

    await expect(sort).toHaveAccessibleName(language === 'en' ? /^Sort by / : /^مرتب‌سازی بر اساس /);
    await expect(sort).toHaveCSS('border-top-style', 'none');
    const heading = sort.locator('..');
    await sort.click();
    await expect(heading).toHaveAttribute('aria-sort', 'ascending');
    await sort.click();
    await expect(heading).toHaveAttribute('aria-sort', 'descending');
    await sort.click();
    await expect(heading).not.toHaveAttribute('aria-sort');
    await search.fill('no-matching-record-123');
    await expect(preview.getByRole('status').filter({hasText: language === 'en' ? 'No matching records' : 'رکوردی مطابق جست‌وجو یافت نشد'})).toBeVisible();
    await search.fill('');
    await expect(region).toHaveAttribute('role', 'region');
  });
}
