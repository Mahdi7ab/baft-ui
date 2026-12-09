import {expect, test} from '../helpers/pages-fixture';

test('Angular date picker is live by default and keeps its form value across calendars', async ({page, docsUrl}) => {
  await page.setViewportSize({width: 320, height: 720});
  await page.goto(docsUrl('date-picker'));
  const framework = page.locator('header select[name="docs-framework"]');
  await expect(framework).toHaveValue('Angular');
  await expect(page.locator('select[name="docs-framework"]')).toHaveCount(1);
  const preview = page.locator('[data-angular-component="date-picker"]');
  const fields = preview.locator('baft-date-picker select');
  await expect(fields.nth(0)).toHaveValue('1404');
  const model = preview.getByRole('status').filter({hasText: /مقدار مدل|تاریخ کاملی ثبت نشده/});
  await expect(model).toContainText('2025-03-21');
  for (const [calendar, year] of [['gregorian', '2025'], ['islamic-civil', '1446'], ['jalali', '1404']]) {
    await preview.locator('select[app-select]').selectOption(calendar);
    await expect(fields.nth(0)).toHaveValue(year);
    await expect(model).toContainText('2025-03-21');
  }
  await fields.nth(2).selectOption('2');
  await expect(model).toContainText('2025-03-22');
  await preview.getByRole('button', {name: 'پاک کردن تاریخ', exact: true}).click();
  await expect(model).toContainText('null');
  await expect(fields.nth(2)).toBeDisabled();
  await framework.selectOption('Vue');
  await expect(page.locator('[data-vue-component="date-picker"] .bf-calendar')).toBeVisible();
  await expect(preview).toHaveCount(0);
  await page.reload();
  await expect(framework).toHaveValue('Vue');
  await framework.selectOption('React');
  await expect(page.locator('.ref-docs-editing-example .bf-calendar')).toBeVisible();
  await expect(page.locator('[data-vue-component]')).toHaveCount(0);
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
