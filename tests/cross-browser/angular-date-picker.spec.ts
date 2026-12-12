import {expect, test} from '../helpers/pages-fixture';

test('Angular date picker is live by default and keeps its form value across calendars', async ({page, docsUrl}) => {
  await page.setViewportSize({width: 320, height: 720});
  await page.goto(docsUrl('date-picker'));
  const framework = page.locator('header select[name="docs-framework"]');
  await expect(framework).toHaveValue('Angular');
  await expect(page.locator('select[name="docs-framework"]')).toHaveCount(1);
  const preview = page.locator('[data-angular-component="date-picker"]');
  const picker = preview.locator('baft-date-picker');
  const trigger = picker.locator('button[aria-expanded]');
  await expect(trigger).toHaveText('۱ فروردین ۱۴۰۴');
  await expect(picker.getByRole('table')).toHaveCount(0);
  const model = preview.getByRole('status').filter({hasText: /مقدار مدل|تاریخ کاملی ثبت نشده/});
  await expect(model).toContainText('2025-03-21');
  for (const [calendar, label] of [['gregorian', '۲۱ مارس ۲۰۲۵'], ['islamic-civil', '۲۱ رمضان ۱۴۴۶'], ['jalali', '۱ فروردین ۱۴۰۴']]) {
    await preview.getByRole('combobox', {name: /تقویم نمایشی/}).selectOption(calendar);
    await expect(trigger).toHaveText(label);
    await expect(model).toContainText('2025-03-21');
  }
  await trigger.press('Enter');
  await expect(picker.getByRole('dialog', {name: 'تاریخ تحویل'})).toBeVisible();
  const grid = picker.getByRole('table');
  await expect(grid).toBeVisible();
  expect(await grid.evaluate(el => el.getBoundingClientRect().right)).toBeLessThanOrEqual(320);
  const selected = grid.getByRole('button', {name: '۱ فروردین ۱۴۰۴', exact: true});
  await expect(selected).toBeFocused();
  await expect(selected).toHaveAttribute('aria-pressed', 'true');
  await selected.press('ArrowLeft');
  const next = grid.getByRole('button', {name: '۲ فروردین ۱۴۰۴', exact: true});
  await expect(next).toBeFocused();
  await expect(model).toContainText('2025-03-21');
  await next.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(grid).toHaveCount(0);
  await trigger.press('Enter');
  await next.click();
  await expect(trigger).toBeFocused();
  await expect(model).toContainText('2025-03-22');
  await preview.getByRole('button', {name: 'پاک کردن تاریخ', exact: true}).click();
  await expect(model).toContainText('null');
  await expect(trigger).toHaveText('انتخاب تاریخ');
  await framework.selectOption('Vue');
  await expect(page.locator('[data-vue-component="date-picker"] .bf-calendar')).toBeVisible();
  await expect(preview).toHaveCount(0);
  await page.reload();
  await expect(framework).toHaveValue('Vue');
  await framework.selectOption('React');
  await expect(page.locator('.ref-docs-editing-example .bf-calendar')).toBeVisible();
  await expect(page.locator('[data-vue-component]')).toHaveCount(0);
});

test('English Angular calendar pages by month and supports LTR keyboard selection', async ({page, docsUrl}) => {
  await page.goto(docsUrl('date-picker').replace('lang=fa', 'lang=en'));
  const preview = page.locator('[data-angular-component="date-picker"]');
  await preview.getByRole('combobox', {name: /Display calendar/}).selectOption('gregorian');
  const picker = preview.locator('baft-date-picker');
  const trigger = picker.getByRole('button', {name: 'March 21, 2025', exact: true});
  await trigger.click();
  const grid = picker.getByRole('table');
  const initialDay = grid.getByRole('button', {name: 'March 21, 2025', exact: true});
  await expect(initialDay).toBeFocused();
  await initialDay.press('ArrowRight');
  await expect(grid.getByRole('button', {name: 'March 22, 2025', exact: true})).toBeFocused();
  await picker.getByLabel('Month', {exact: true}).selectOption('4');
  await expect(grid).toHaveAccessibleName('April 2025');
  await expect(trigger).toHaveText('March 21, 2025');
  await grid.getByRole('button', {name: 'April 22, 2025', exact: true}).click();
  await expect(picker.getByRole('button', {name: 'April 22, 2025', exact: true})).toBeFocused();
  await expect(preview.getByRole('status')).toContainText('2025-04-22');
});

test('Angular calendar supports dropdown, modal and inline presentation without changing the model', async ({page, docsUrl}) => {
  await page.setViewportSize({width: 1150, height: 800});
  await page.goto(docsUrl('date-picker'));
  const preview = page.locator('[data-angular-component="date-picker"]');
  const modes = preview.getByRole('combobox', {name: /نحوهٔ باز شدن تقویم/});
  const picker = preview.locator('baft-date-picker');
  const trigger = picker.locator('button[aria-expanded]');
  const panel = picker.locator('.bf-date-picker__panel');
  const model = preview.getByRole('status');
  await trigger.click();
  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute('popover', 'manual');
  const anchor = (await trigger.boundingBox())!;
  const menu = (await panel.boundingBox())!;
  expect(Math.abs(anchor.x + anchor.width - menu.x - menu.width)).toBeLessThan(3);
  expect(menu.y >= anchor.y + anchor.height || menu.y + menu.height <= anchor.y).toBeTruthy();
  await modes.click();
  await expect(panel).toHaveCount(0);
  await modes.press('Escape');

  await modes.selectOption('modal');
  await trigger.click();
  const dialog = picker.getByRole('dialog');
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el => el.matches(':modal'))).toBe(true);
  const close = dialog.getByRole('button', {name: 'بستن تقویم'});
  await close.click();
  await expect(trigger).toBeFocused();
  await expect(dialog).toHaveCount(0);

  await page.setViewportSize({width: 320, height: 680});
  await modes.selectOption('dropdown');
  await trigger.click();
  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute('popover', 'manual');
  const mobileMenu = (await panel.boundingBox())!;
  expect(mobileMenu.x + mobileMenu.width).toBeLessThanOrEqual(320);
  await picker.getByRole('button', {name: '۱ فروردین ۱۴۰۴', exact: true}).last().press('Escape');
  await expect(panel).toHaveCount(0);
  await modes.selectOption('inline');
  await trigger.click();
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS('position', 'static');
  await expect(model).toContainText('2025-03-21');
});

test('Angular native selects work in the Select demo and through CRUD Wizard submission', async ({page, docsUrl}) => {
  await page.goto(docsUrl('select').replace('lang=fa', 'lang=en'));
  const select = page.locator('[data-angular-component="select"]');
  await select.getByRole('combobox', {name: 'Shipping method'}).selectOption('express');
  await expect(select.getByRole('status').filter({hasText: 'Selected method:'})).toHaveText('Selected method: Express shipping');

  await page.goto(docsUrl('crud-wizard').replace('lang=fa', 'lang=en'));
  const wizard = page.locator('[data-angular-component="crud-wizard"]');
  await wizard.getByRole('textbox', {name: 'Order number'}).fill('1042');
  await wizard.getByRole('textbox', {name: 'Recipient name'}).fill('Test Recipient');
  await wizard.getByRole('button', {name: 'Next', exact: true}).click();
  await wizard.getByRole('combobox', {name: 'Shipping method'}).selectOption({label: 'Post'});
  await wizard.getByRole('textbox', {name: 'Delivery address'}).fill('12 Test Street');
  await wizard.getByRole('button', {name: 'Back', exact: true}).click();
  await expect(wizard.getByRole('textbox', {name: 'Order number'})).toHaveValue('1042');
  await wizard.getByRole('button', {name: 'Next', exact: true}).click();
  await expect(wizard.getByRole('combobox', {name: 'Shipping method'}).locator('option:checked')).toHaveText('Post');
  await wizard.getByRole('button', {name: 'Save', exact: true}).click();
  await expect(wizard.locator('pre')).toContainText('"shippingMethod": "post"');
});

for (const {lang, load, reset, message} of [
  {lang: 'fa', load: 'بارگذاری نمونهٔ نامعتبر', reset: 'بازنشانی بازه', message: /تاریخ آغاز نباید بعد از تاریخ پایان باشد/},
  {lang: 'en', load: 'Load invalid example', reset: 'Reset range', message: /start date must be on or before the end date/},
]) {
  test(`Angular date range explains reversed saved dates and clears the error on reset (${lang})`, async ({page, docsUrl}) => {
    await page.setViewportSize({width: 320, height: 720});
    await page.goto(docsUrl('date-range-picker').replace('lang=fa', `lang=${lang}`));
    const preview = page.locator('[data-angular-component="date-range-picker"]');
    const picker = preview.locator('baft-date-range-picker');
    const fields = picker.locator('button[aria-expanded]');
    const start = picker.locator('#report-range-start');
    const end = fields.last();
    const dialog = picker.getByRole('dialog');
    const error = picker.locator('.bf-calendar-error');
    const loadExample = preview.getByRole('button', {name: load, exact: true});
    await expect(preview.locator('option[value="responsive"]:checked')).toHaveText(lang === 'en' ? 'Responsive' : 'واکنش‌گرا');
    await expect(fields).toHaveCount(2);
    await expect(picker.locator('select')).toHaveCount(0);
    await expect(start).toHaveAccessibleName(lang === 'en' ? 'Start date: Farvardin 1, 1404' : 'تاریخ آغاز: ۱ فروردین ۱۴۰۴');
    await expect(end).toHaveAccessibleName(lang === 'en' ? 'End date: Farvardin 5, 1404' : 'تاریخ پایان: ۵ فروردین ۱۴۰۴');
    await expect(error).toHaveCount(0);
    await expect(preview.getByRole('status')).toContainText('2025-03-21');
    await loadExample.focus();
    await page.keyboard.press('Enter');
    await expect(error).toBeVisible();
    await expect(error).toHaveText(message);
    for (const field of await fields.all()) {
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      await expect(field).toHaveAccessibleDescription(message);
    }
    await expect(fields.first()).toBeEnabled();
    const resetExample = preview.getByRole('button', {name: reset, exact: true});
    await page.keyboard.press('Tab');
    await expect(resetExample).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(error).toHaveCount(0);
    await expect(picker.locator('[aria-invalid], [aria-describedby]')).toHaveCount(0);
    await expect(preview.getByRole('status')).toContainText('null');
    await expect(resetExample).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(start).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(dialog).toHaveAccessibleName(lang === 'en' ? 'Start date' : 'تاریخ آغاز');
    await dialog.getByLabel(lang === 'en' ? 'Year' : 'سال', {exact: true}).selectOption('1404');
    await dialog.getByLabel(lang === 'en' ? 'Month' : 'ماه', {exact: true}).selectOption('1');
    const first = dialog.getByRole('button', {name: lang === 'en' ? 'Farvardin 1, 1404' : '۱ فروردین ۱۴۰۴', exact: true});
    await first.press('Space');
    await expect(start).toBeFocused();
    await expect(preview.getByRole('status')).toContainText('null');
    await page.keyboard.press('Tab');
    await expect(end).toBeFocused();
    await page.keyboard.press('Space');
    await expect(dialog).toHaveAccessibleName(lang === 'en' ? 'End date' : 'تاریخ پایان');
    await expect(first).toBeFocused();
    await expect(first).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press(lang === 'en' ? 'ArrowRight' : 'ArrowLeft');
    await expect(dialog.getByRole('button', {name: lang === 'en' ? 'Farvardin 2, 1404' : '۲ فروردین ۱۴۰۴', exact: true})).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(end).toBeFocused();
    await expect(preview.getByRole('status')).toContainText('2025-03-21');
    await expect(preview.getByRole('status')).toContainText('2025-03-22');
    await expect(error).toHaveCount(0);
  });
}
