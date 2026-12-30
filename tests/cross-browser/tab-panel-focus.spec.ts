import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['React', 'Angular', 'Vue']) {
  test(`${framework}: tab panels show a keyboard focus indicator`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=en#/docs/components/tabs`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    const list = preview.locator('.bf-tabs');
    const selected = list.getByRole('tab', {selected: true});
    await selected.focus();
    await selected.press('Tab');
    const panel = preview.locator('.bf-tabpanel:not([hidden])');
    await expect(panel).toBeFocused();
    expect(await panel.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  });
}
