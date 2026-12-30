import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['React', 'Vue', 'Angular']) {
  test(`${framework} booking range edits dates and times with the keyboard on a narrow screen`, async ({page, docsUrl}) => {
    await page.setViewportSize({width: 320, height: 720});
    await page.goto(docsUrl('date-time-range-picker').replace('lang=fa', 'lang=en'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const preview = framework === 'Angular' ? page.locator('[data-angular-component="date-time-range-picker"]')
      : framework === 'Vue' ? page.locator('[data-vue-component="date-time-range-picker"]')
      : page.locator('.ref-docs-editing-example');
    const picker = preview.locator('.bf-calendar').first();
    const status = preview.getByRole('status').filter({hasText: /2025-03-21T/});
    await expect(status).toContainText('2025-03-21T09:00');
    const start = picker.locator('.bf-date-picker__trigger').first();
    await start.press('Enter');
    const selected = picker.getByRole('button', {name: 'March 21, 2025', exact: true}).first();
    await expect(selected).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(picker.getByRole('button', {name: 'March 20, 2025', exact: true})).toBeFocused();
    await page.keyboard.press('Enter');
    if (framework === 'Angular') {
      await expect(status).toContainText('2025-03-21T09:00');
      await picker.getByRole('button', {name: 'Apply'}).click();
    }
    await expect(preview.getByRole('status').last()).toContainText('2025-03-20T09:00');
    if (framework === 'Angular') {
      await start.click();
      await picker.locator('.bf-calendar-time-fields select').nth(1).selectOption('15');
      await picker.getByRole('button', {name: 'Apply'}).click();
    } else {
      await picker.getByRole('combobox', {name: 'Start minute'}).selectOption('15');
    }
    await expect(preview.getByRole('status').last()).toContainText('2025-03-20T09:15');
    await picker.getByRole('button', {name: 'Clear date and time range'}).click();
    await expect(preview.getByRole('status').last()).toContainText('null', {timeout: 5000});
  });
}
