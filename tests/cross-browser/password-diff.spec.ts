import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: password visibility and text changes at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
    }
    await open('password-input');
    const field = page.locator('.bf-password-input input');
    const show = page.getByRole('button', {name: language === 'en' ? 'Show Password' : 'نمایش رمز عبور'});
    const hide = page.getByRole('button', {name: language === 'en' ? 'Hide Password' : 'پنهان کردن رمز عبور'});
    await expect(field).toHaveAttribute('type', 'password');
    await field.fill('sample passphrase'); await show.press('Enter');
    await expect(field).toHaveAttribute('type', 'text'); await expect(hide).toBeFocused();
    await hide.press('Space'); await expect(field).toHaveAttribute('type', 'password');
    await expect(field).toHaveValue('sample passphrase');

    await open('diff-viewer');
    const region = page.getByRole('region', {name: language === 'en' ? 'Line changes' : 'تغییرات خط‌ها'});
    await expect(region).toBeVisible(); await region.focus(); await expect(region).toBeFocused();
    await expect(region.locator('tr[data-kind=added]')).toHaveCount(1);
    await expect(region.locator('tr[data-kind=removed]')).toHaveCount(1);
    await expect(region.locator('tr[data-kind=unchanged]')).toHaveCount(1);
    expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  });
}
