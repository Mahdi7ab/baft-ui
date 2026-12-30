import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) {
  for (const language of ['en', 'fa'] as const) {
    test(`${framework} ${language}: carousel follows the reading direction`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/carousel`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const carousel = page.locator('.bf-carousel');
      const next = carousel.getByRole('button', {name: language === 'en' ? 'Next' : 'بعدی'});
      const status = carousel.getByRole('status');
      await expect(next).toBeVisible();
      await next.focus();
      await page.keyboard.press(language === 'en' ? 'ArrowRight' : 'ArrowLeft');
      await expect(status).toContainText(language === 'en' ? 'Slide 2 of 3' : 'اسلاید ۲ از ۳');
      await page.keyboard.press('End');
      await expect(next).toHaveAttribute('aria-disabled', 'true');
      await page.keyboard.press('Home');
      await expect(status).toContainText(language === 'en' ? 'Slide 1 of 3' : 'اسلاید ۱ از ۳');
    });

    test(`${framework} ${language}: drawer stays modal and returns focus`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/drawer`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const opener = page.locator('.ref-docs-example').getByRole('button', {
        name: language === 'en' ? /^(Show|View) order details$/ : /^(نمایش|مشاهدهٔ) جزئیات سفارش$/,
      });
      await opener.press('Enter');
      const drawer = page.getByRole('dialog', {name: language === 'en' ? 'Order details' : 'جزئیات سفارش'});
      await expect(drawer).toBeVisible();
      expect(await drawer.evaluate(el => el.matches(':modal') && el.contains(document.activeElement))).toBe(true);
      await page.keyboard.press('Escape');
      await expect(drawer).toBeHidden();
      await expect(opener).toBeFocused();
      await page.keyboard.press('Enter');
      await drawer.getByRole('button', {name: language === 'en' ? 'Close' : 'بستن'}).press('Enter');
      await expect(drawer).toBeHidden();
      await expect(opener).toBeFocused();
    });
  }
}
