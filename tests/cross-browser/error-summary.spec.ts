import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 844}});

test('corrects the RTL error summary form at 320 CSS px using only the keyboard', async ({page, docsUrl}) => {
  await page.goto(docsUrl('error-summary'));
  const form = page.locator('form[data-example="error-summary"]');
  const submit = form.getByRole('button', {name: 'ثبت نشانی ارسال', exact: true});
  const summary = form.getByRole('region', {name: 'لطفاً خطاهای فرم را برطرف کنید'});
  const phone = form.getByRole('textbox', {name: 'شمارهٔ همراه گیرنده', exact: true});
  const address = form.getByRole('textbox', {name: 'نشانی تحویل', exact: true});
  const result = form.getByRole('status').and(form.locator('[data-error-result]'));
  const phoneError = 'شمارهٔ همراه را وارد کنید.';
  const phoneHint = 'مثلاً ۰۹۱۲۳۴۵۶۷۸۹';

  await expect(page.locator('.ref-app')).toHaveCSS('direction', 'rtl');
  await expect(form).toHaveCSS('direction', 'rtl');

  await test.step('Submit the empty form and focus the summary', async () => {
    await expect(submit).toBeVisible();
    const focusedSubmit = submit.and(page.locator(':focus'));
    // The docs shell has different Tab stops across engines; don't focus the submit directly.
    for (let i = 0; i < 90 && !(await focusedSubmit.count()); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(submit).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(summary).toBeFocused();

    const {clientWidth, scrollWidth} = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(scrollWidth, 'the page should not overflow horizontally with the errors shown').toBeLessThanOrEqual(clientWidth);
  });

  await test.step('Activate the first error and read the invalid phone description', async () => {
    await page.keyboard.press('Tab');
    await expect(summary.getByRole('button', {name: phoneError, exact: true})).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(phone).toBeFocused();
    await expect(phone).toHaveAttribute('aria-invalid', 'true');
    await expect(phone).toHaveAccessibleDescription(`${phoneError} ${phoneHint}`);
  });

  await test.step('Correct both fields and submit for a success status', async () => {
    // Insert Persian text into the currently focused field, as with a keyboard IME.
    await page.keyboard.insertText('۰۹۱۲۳۴۵۶۷۸۹');
    await expect(phone).toHaveAccessibleDescription(phoneHint);
    await page.keyboard.press('Tab');
    await expect(address).toBeFocused();
    await page.keyboard.insertText('تهران، ونک');
    await page.keyboard.press('Tab');
    await expect(submit).toBeFocused();
    await page.keyboard.press('Enter');

    await expect(result).toBeVisible();
    await expect(result).toHaveText('نشانی ارسال در این نمونه ثبت شد.');
    await expect(summary).toBeHidden();
    await expect(form.locator('[aria-invalid="true"], [data-field-error]')).toHaveCount(0);
  });
});
