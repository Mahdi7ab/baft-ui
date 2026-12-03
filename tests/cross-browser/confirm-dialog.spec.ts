import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

const decisions = [
  {name: 'Escape', result: 'حذف پیش‌نویس لغو شد.'},
  {name: 'Cancel', result: 'حذف پیش‌نویس لغو شد.'},
  {name: 'Confirm', result: 'حذف پیش‌نویس تأیید شد.'},
] as const;

for (const {name, result} of decisions) {
  test(`RTL destructive dialog: ${name} restores focus and updates the existing status`, async ({page, docsUrl}) => {
    await page.goto(docsUrl('confirm-dialog'));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    const example = page.locator('[data-example="confirm-dialog"]');
    const opener = example.getByRole('button', {name: 'درخواست حذف پیش‌نویس'});
    const status = example.getByRole('status');
    await expect(status).toHaveText('هنوز تصمیمی گرفته نشده است.');
    const statusBefore = await status.elementHandle();
    await expect(example).toHaveCSS('direction', 'rtl');

    await opener.press('Enter');
    const dialog = page.getByRole('dialog', {name: 'حذف پیش‌نویس سفارش'});
    const cancel = dialog.getByRole('button', {name: 'انصراف', exact: true});
    const confirm = dialog.getByRole('button', {name: 'حذف پیش‌نویس', exact: true});
    await expect(dialog).toContainText('پیش‌نویس سفارش ۱۰۴۲ حذف شود؟');
    await expect(cancel).toBeFocused();
    // Tab can reach the destructive action but background content must stay inert.
    await page.keyboard.press('Tab');
    await expect(confirm).toBeFocused();
    await opener.evaluate(element => element.focus());
    await expect(confirm).toBeFocused();

    if (name === 'Cancel') {
      await page.keyboard.press('Shift+Tab');
      await expect(cancel).toBeFocused();
    }
    await page.keyboard.press(name === 'Escape' ? 'Escape' : 'Enter');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(status).toHaveText(result);
    expect(await status.evaluate((node, original) => node === original, statusBefore)).toBe(true);
    await statusBefore?.dispose();
  });
}
