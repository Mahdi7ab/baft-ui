import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: command search preserves text selection and restores focus`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${lang}#/docs/components/command-palette`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const commands = page.locator('.ref-docs-example');
    const trigger = commands.getByRole('button', {name: lang === 'en' ? 'Open commands' : 'باز کردن فرمان‌ها'});
    await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.press('Enter');
    const dialog = commands.getByRole('dialog'), search = dialog.getByRole('searchbox');
    await expect(search).toBeFocused();
    await search.fill(lang === 'en' ? 'order' : 'سفارش');
    await page.keyboard.press('Shift+ArrowDown');
    await expect(search).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(dialog.getByRole('button', {name: /New order|سفارش جدید/})).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden(); await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
}
