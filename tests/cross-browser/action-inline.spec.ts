import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: action menu and inline editing at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
    }
    await open('action-menu');
    const trigger = page.getByRole('button', {name: language === 'en' ? 'Warehouse actions' : 'عملیات انبار'});
    const shortcuts = await trigger.evaluate(el => [
      {key: 'ArrowDown', shiftKey: true}, {key: 'ArrowUp', ctrlKey: true}, {key: 'ArrowDown', isComposing: true},
    ].map(key => el.dispatchEvent(new KeyboardEvent('keydown', {...key, bubbles: true, cancelable: true}))));
    expect(shortcuts).toEqual([true, true, true]);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.press('ArrowUp');
    const last = page.getByRole('menuitem', {name: language === 'en' ? 'Delete' : 'حذف'});
    await expect(last).toBeFocused();
    expect(await last.evaluate(el => el.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'ArrowDown', shiftKey: true, bubbles: true, cancelable: true,
    })))).toBeTruthy();
    await expect(last).toBeFocused();
    await page.keyboard.press('Home');
    await expect(page.getByRole('menuitem', {name: language === 'en' ? 'View details' : 'مشاهدهٔ جزئیات'})).toBeFocused();
    await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
    await trigger.press('Enter'); await last.press('Enter');
    await expect(page.locator('.ref-docs-example [role=tabpanel]:not([hidden]) p[role=status]')).toHaveText(language === 'en' ? 'Delete' : 'حذف');

    await open('inline-edit');
    const edit = page.getByRole('button', {name: language === 'en' ? 'Edit Warehouse name' : 'ویرایش نام انبار'});
    await edit.press('Enter');
    const input = page.getByRole('textbox', {name: language === 'en' ? 'Warehouse name' : 'نام انبار'});
    await expect(input).toBeFocused(); await input.fill('Updated'); await input.press('Enter');
    await expect(edit).toBeFocused(); await expect(page.locator('.bf-inline-edit__value')).toHaveText('Updated');
    await edit.press('Enter'); await input.fill('Discard'); await input.press('Escape');
    await expect(page.locator('.bf-inline-edit__value')).toHaveText('Updated');
  });
}
