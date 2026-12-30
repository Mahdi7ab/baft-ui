import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});
for (const framework of ['React', 'Angular', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: search clears and rating filters toggle by keyboard`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${lang}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    }
    await open('search-input');
    const search = page.locator('.ref-docs-example .bf-search-input');
    const input = search.getByRole('searchbox');
    await input.fill(lang === 'en' ? '1042' : '۱۰۴۲');
    await expect(page.locator('.ref-docs-example li')).toHaveCount(1);
    await input.press('Escape'); await expect(input).toHaveValue(''); await expect(input).toBeFocused();
    await input.fill(lang === 'en' ? '1043' : '۱۰۴۳');
    await search.getByRole('button', {name: lang === 'en' ? 'Clear search' : 'پاک کردن جست‌وجو'}).press('Enter');
    await expect(input).toHaveValue(''); await expect(input).toBeFocused();
    await open('rating-distribution');
    const ratings = page.locator('.ref-docs-example .bf-rating-distribution');
    const row = ratings.getByRole('button', {name: lang === 'en' ? /5 stars.*29 ratings/ : /۵ ستاره/});
    await row.press('Enter'); await expect(row).toHaveAttribute('aria-pressed', 'true');
    await row.press('Space'); await expect(row).toHaveAttribute('aria-pressed', 'false');
    expect(await ratings.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}
