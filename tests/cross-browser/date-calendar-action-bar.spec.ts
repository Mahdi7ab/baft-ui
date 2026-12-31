import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: calendar keyboard, bounds and clear`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/date-calendar`);
    await page.locator('header select[name="docs-framework"]').selectOption(framework);
    const calendar = page.locator('.ref-docs-example .bf-date-calendar');
    const selected = calendar.locator('button[aria-pressed="true"]');
    await expect(selected).toBeVisible();
    await selected.focus();
    await selected.press(language === 'en' ? 'ArrowRight' : 'ArrowLeft');
    await page.keyboard.press('Enter');
    const status = page.locator('.ref-docs-example p[role="status"]:not(.ref-docs-copy-announcement)');
    await expect(status).toContainText('2025-03-22');
    const month = calendar.getByRole('combobox', {name: language === 'en' ? 'Month' : 'ماه'});
    await month.selectOption(language === 'en' ? '4' : '2');
    await expect(status).toContainText('2025-03-22');
    const day = calendar.locator('.bf-date-picker__days button:enabled').first();
    await day.press('Enter');
    await expect(day).toHaveAttribute('aria-pressed', 'true');
    await expect(status).not.toContainText('2025-03-22');
    await calendar.getByRole('button', {name: language === 'en' ? 'Clear date' : 'پاک کردن تاریخ'}).press('Enter');
    await expect(status).toContainText('null');
    await expect(calendar.locator('button[aria-pressed="true"]')).toHaveCount(0);
    expect(await calendar.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });

  test(`${framework} ${language}: action bar handles actions and prevents busy repeats`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/action-bar`);
    await page.locator('header select[name="docs-framework"]').selectOption(framework);
    const bar = page.locator('.ref-docs-example .bf-action-bar');
    const save = bar.getByRole('button', {name: language === 'en' ? 'Save' : 'ذخیره'});
    const busy = bar.getByRole('button', {name: language === 'en' ? /Sync.*Working/ : /همگام‌سازی.*در حال انجام/});
    const status = page.locator('.ref-docs-example p[role="status"]:not(.ref-docs-copy-announcement)');
    await save.press('Enter');
    await expect(status).toContainText('save');
    await expect(busy).toBeDisabled();
    await busy.press('Space');
    await expect(status).toContainText('save');
    expect(await bar.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}
