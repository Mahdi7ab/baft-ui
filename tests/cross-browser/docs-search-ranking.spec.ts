import {expect, test} from '../helpers/pages-fixture';

for (const language of ['en', 'fa'] as const) {
  test(`component search prioritizes the named component (${language})`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs`);
    const search = page.locator('header').getByRole('searchbox', {
      name: language === 'en' ? 'Search components' : 'جست‌وجوی کامپوننت‌ها',
    });
    await search.fill('Range Slider');
    const first = page.locator('.ref-docs-search-results a').first();
    await expect(first).toHaveAttribute('href', '#/docs/components/range-slider');
    await search.press('Enter');
    await expect(first).toBeFocused();
    await first.press('Enter');
    await expect(page).toHaveURL(/#\/docs\/components\/range-slider$/);
    // The hash changes before the documentation view resets its search state.
    await expect(search).toHaveValue('');
    await search.fill('Bullet Chart');
    await expect(page.locator('.ref-docs-search-results a').first()).toHaveAttribute('href', '#/docs/components/bullet-chart');
  });
}
