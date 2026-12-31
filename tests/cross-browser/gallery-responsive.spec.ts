import {expect, test} from '../helpers/pages-fixture';

test('gallery loads previews as they enter view and retains opened list previews', async ({page, pagesBase}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(`${pagesBase}?lang=en#/gallery`);
  const library = page.locator('.ref-library');
  const cards = library.locator('.ref-library-items > li');
  const first = cards.first().locator('.ref-library-sample');
  const last = cards.last().locator('.ref-library-sample');
  await expect(first.locator('button')).toBeVisible();
  await expect(last).toBeEmpty();
  await cards.last().locator('summary').scrollIntoViewIfNeeded();
  await expect(last.locator('button').first()).toBeVisible();

  await library.getByRole('button', {name: 'List', exact: true}).click();
  const input = cards.filter({has: page.getByRole('link', {name: 'Input', exact: true})});
  const details = input.locator('details');
  const sample = input.locator('.ref-library-sample');
  await expect(sample).toBeEmpty();
  await details.locator('summary').click();
  const field = sample.getByRole('textbox', {name: 'Name'});
  await field.fill('Recipient');
  await details.locator('summary').click();
  await expect(field).toBeHidden();
  await details.locator('summary').click();
  await expect(field).toHaveValue('Recipient');
});

for (const lang of ['en', 'fa'] as const) {
  test(`${lang}: gallery categories adapt to narrow screens and retain selection`, async ({page, pagesBase}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(`${pagesBase}?lang=${lang}#/gallery`);
    const library = page.locator('.ref-library');
    const category = library.getByRole('combobox', {name: lang === 'en' ? 'Category' : 'دسته‌بندی', exact: true});
    const buttons = library.getByRole('group', {name: lang === 'en' ? 'Component categories' : 'دسته‌بندی کامپوننت‌ها'});
    const clear = library.getByRole('button', {name: lang === 'en' ? 'Clear filters' : 'پاک کردن فیلترها'});
    await expect(category).toBeVisible(); await expect(buttons).toBeHidden();
    await category.selectOption('forms');
    await expect(library.getByRole('link', {name: lang === 'en' ? 'Button' : 'دکمه', exact: true})).toBeVisible();
    await page.setViewportSize({width: 1280, height: 800});
    await expect(category).toBeHidden(); await expect(buttons).toBeVisible();
    await expect(buttons.getByRole('button', {name: lang === 'en' ? 'Forms' : 'فرم و ورود اطلاعات'})).toHaveAttribute('aria-pressed', 'true');
    await clear.press('Enter');
    await expect(buttons.getByRole('button', {name: lang === 'en' ? 'All' : 'همه'})).toBeFocused();
    await page.setViewportSize({width: 390, height: 844});
    await category.selectOption('display'); await clear.press('Enter');
    await expect(category).toBeFocused(); await expect(category).toHaveValue('all');
    const link = library.getByRole('link', {name: lang === 'en' ? 'Button' : 'دکمه', exact: true});
    await link.press('Enter');
    const heading = page.locator('.ref-content > h1');
    await expect(heading).toBeFocused();
    await expect(heading).toHaveCSS('outline-style', 'solid');
    const sizes = await heading.evaluate(el => [el.getBoundingClientRect().width, el.parentElement!.clientWidth]);
    expect(sizes[0]).toBeLessThan(sizes[1] * .75);
  });
}
