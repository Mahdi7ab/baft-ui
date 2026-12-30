import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) {
  for (const language of ['en', 'fa'] as const) {
    test(`${framework} ${language}: combobox filters, selects and preserves free text`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/combobox`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const input = page.getByRole('combobox', {name: language === 'en' ? 'Shipping destination' : 'مقصد ارسال'});
      const list = page.getByRole('listbox');
      await input.focus();
      await expect(list.getByRole('option')).toHaveCount(3);
      await input.press('ArrowDown');
      await expect(list.getByRole('option').first()).toHaveAttribute('aria-selected', 'true');
      await input.press('Enter');
      await expect(input).toHaveValue(language === 'en' ? 'Central warehouse' : 'انبار مرکزی');
      await expect(input).toHaveAttribute('aria-expanded', 'false');
      await input.fill(language === 'en' ? 'Custom destination' : 'مقصد دلخواه');
      await expect(page.getByRole('status').filter({hasText: language === 'en' ? 'No suggestions found' : 'پیشنهادی پیدا نشد'})).toBeVisible();
      await input.press('Escape');
      await expect(input).toBeFocused();
      await expect(input).toHaveAttribute('aria-expanded', 'false');
    });

    test(`${framework} ${language}: popover is nonmodal and restores focus on Escape`, async ({page, pagesBase}) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/popover`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      const trigger = page.getByRole('button', {name: language === 'en' ? 'Shipping information' : 'اطلاعات ارسال'});
      const panel = page.getByRole('dialog', {name: language === 'en' ? 'Delivery window' : 'بازهٔ تحویل'});
      await trigger.press('Enter');
      await expect(panel).toBeVisible();
      await expect(panel).toBeFocused();
      const box = await panel.boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= 320 && box.y >= 0 && box.y + box.height <= 640).toBeTruthy();
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(trigger).toBeFocused();
      await trigger.press('Enter');
      await panel.getByRole('button', {name: language === 'en' ? 'Mark as reviewed' : 'علامت‌گذاری به‌عنوان بررسی‌شده'}).press('Enter');
      await expect(panel.getByRole('status')).toHaveText(language === 'en' ? 'Reviewed.' : 'بررسی شد.');
      await panel.getByRole('button', {name: language === 'en' ? 'Close' : 'بستن'}).press('Enter');
      await expect(panel).toBeHidden();
      await expect(trigger).toBeFocused();
    });
  }
}
