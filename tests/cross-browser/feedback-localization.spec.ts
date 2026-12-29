import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) {
  for (const language of ['en', 'fa'] as const) {
    test(`${framework} ${language}: product picker localizes and restores search focus`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/select-public-product-dialog`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const example = page.locator('[data-example="select-public-product-dialog"], [data-vue-component="select-public-product-dialog"]');
      const opener = example.getByRole('button').first();
      await opener.press('Enter');
      const dialog = page.getByRole('dialog');
      const supplierSearch = dialog.getByRole('searchbox', {name: language === 'en' ? 'Search suppliers' : 'جست‌وجوی تأمین‌کننده'});
      await expect(dialog).toHaveAttribute('lang', language);
      await expect(supplierSearch).toBeVisible();
      const supplier = dialog.locator('.baft-catalog-list button').first();
      await supplier.press('Enter');
      const productSearch = dialog.getByRole('searchbox', {name: language === 'en' ? 'Search products' : 'جست‌وجوی محصول'});
      await expect(productSearch).toBeFocused();
      await productSearch.fill('no matching product');
      await expect(dialog.getByRole('status')).toHaveText(language === 'en' ? 'No products found.' : 'محصولی پیدا نشد.');
      await dialog.getByRole('button', {name: language === 'en' ? 'Back to suppliers' : 'بازگشت به تأمین‌کنندگان'}).press('Enter');
      await expect(supplierSearch).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(opener).toBeFocused();
    });

    test(`${framework} ${language}: setup dialog actions match the preview language`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/setup-prerequisite-dialog`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const example = page.locator('[data-example="setup-prerequisite-dialog"], [data-vue-component="setup-prerequisite-dialog"]');
      await example.getByRole('button').first().press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toHaveAttribute('lang', language);
      await expect(dialog.getByRole('button', {name: language === 'en' ? 'Later' : 'بعداً'})).toBeVisible();
      await expect(dialog.getByRole('button', {name: language === 'en' ? 'Complete setup' : 'تکمیل راه‌اندازی'})).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    });
  }
}
