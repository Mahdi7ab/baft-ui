import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['React', 'Angular', 'Vue']) {
  test(`${framework}: rating hover previews stars without changing the selected value`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=en#/docs/components/rating`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="rating"]`)).toBeAttached();
    const rating = page.locator('.ref-docs-example .bf-rating'), options = rating.locator('.bf-rating-option');
    await expect(rating.getByRole('radio', {name: '4 of 5'})).toBeChecked();
    await options.nth(1).hover();
    const fills = await options.evaluateAll(nodes => nodes.map(node => getComputedStyle(node.querySelector('svg')!).fill));
    expect(fills[0]).toBe(fills[1]); expect(fills[1]).not.toBe('none'); expect(fills[2]).toBe('none');
    await expect(rating.getByRole('radio', {name: '4 of 5'})).toBeChecked();
  });
}
