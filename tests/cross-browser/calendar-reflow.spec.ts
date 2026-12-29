import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 480}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} calendar reflows with enlarged text (${language})`, async ({page, pagesBase}) => {
    await page.addInitScript(framework => {
      localStorage.setItem('baft.docs.framework', framework);
    }, framework);
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/date-picker`);
    await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    const calendar = preview.locator('.bf-calendar');
    await expect(calendar).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    if (framework === 'Angular') {
      const trigger = calendar.locator('.bf-date-picker__trigger');
      await trigger.click();
      const dialog = page.locator('.bf-date-picker__dialog');
      await expect(dialog).toBeVisible();
      const geometry = await dialog.evaluate(el => {
        const box = el.getBoundingClientRect();
        return {width: box.width, left: box.left, right: box.right,
          overflow: [...el.querySelectorAll('th, .bf-date-picker__days button')]
            .filter(cell => cell.scrollWidth > cell.clientWidth + 1).map(cell => cell.textContent)};
      });
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(320);
      expect(geometry.width).toBeGreaterThanOrEqual(296);
      expect(geometry.overflow).toEqual([]);
      await expect(dialog.locator('.bf-weekday-narrow').first()).toBeVisible();
      await expect(dialog.locator('.bf-weekday-short').first()).toBeHidden();
      await dialog.locator('.bf-date-picker__period-label').first().press('Enter');
      await expect(dialog.locator('.bf-date-picker__period-options')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog.locator('.bf-date-picker__period-options')).toBeHidden();
      await page.keyboard.press('Escape');
      await expect(trigger).toBeFocused();
    } else {
      const geometry = await calendar.evaluate(el => {
        const box = el.getBoundingClientRect();
        return [...el.querySelectorAll('select')].map(control => {
          const r = control.getBoundingClientRect();
          return [r.left - box.left, r.right - box.right];
        });
      });
      expect(geometry.length).toBeGreaterThan(0);
      for (const [left, right] of geometry) {
        expect(left).toBeGreaterThanOrEqual(-1);
        expect(right).toBeLessThanOrEqual(1);
      }
      const month = calendar.getByRole('combobox', {name: language === 'en' ? 'Month' : 'ماه'});
      await month.selectOption('2');
      await expect(month).toHaveValue('2');
    }
  });
}
