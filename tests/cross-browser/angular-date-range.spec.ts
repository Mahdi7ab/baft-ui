import {expect, test} from '../helpers/pages-fixture';

test('Angular date range keeps the civil model across calendars, dismissal and presentation changes', async ({page, docsUrl}) => {
  await page.setViewportSize({width: 1150, height: 800});
  await page.goto(docsUrl('date-range-picker').replace('lang=fa', 'lang=en'));
  const preview = page.locator('[data-angular-component="date-range-picker"]');
  const display = preview.getByRole('combobox', {name: 'Display calendar'});
  const mode = preview.getByRole('combobox', {name: 'Calendar presentation'});
  const model = preview.getByRole('status');
  const picker = preview.locator('baft-date-range-picker');
  const start = picker.locator('#report-range-start');
  const end = picker.getByRole('button', {name: /^End date:/});
  const panel = picker.locator('.bf-date-picker__panel');
  const day = (name: string) => panel.getByRole('button', {name, exact: true});

  await start.press('Enter');
  await expect(panel).toHaveAttribute('popover', 'manual');
  await expect(day('Farvardin 1, 1404')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(day('Esfand 30, 1403')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(start).toBeFocused();
  await expect(panel).toHaveCount(0);
  await display.selectOption('islamic-civil');
  await expect(start).toHaveText('Ramadan 21, 1446');
  await expect(end).toHaveText('Ramadan 25, 1446');
  await display.selectOption('gregorian');
  await expect(start).toHaveText('March 21, 2025');
  await expect(end).toHaveText('March 25, 2025');
  await expect(model).toContainText('2025-03-21');
  await expect(model).toContainText('2025-03-25');

  await mode.selectOption('modal');
  // Wait for the Angular input binding before activating the endpoint.
  await expect(end).toHaveAttribute('aria-haspopup', 'dialog');
  await end.press('Space');
  await expect(picker.getByRole('dialog', {name: 'End date'})).toBeVisible();
  await expect(day('March 25, 2025')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(day('April 1, 2025')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(end).toBeFocused();
  await expect(model).toContainText('2025-04-01');

  await page.setViewportSize({width: 320, height: 720});
  for (const presentation of ['dropdown', 'inline']) {
    await mode.selectOption(presentation);
    await start.click();
    await expect(day('March 21, 2025')).toBeFocused();
    await expect(panel).toHaveCSS('position', presentation === 'dropdown' ? 'fixed' : 'static');
    const box = (await panel.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
    await page.keyboard.press('Escape');
    await expect(start).toBeFocused();
    await expect(model).toContainText('2025-04-01');
  }
  await picker.getByRole('button', {name: 'Clear date range'}).click();
  await expect(model).toContainText('null');
  await expect(start).toHaveText('Choose date');
  await expect(end).toHaveText('Choose date');
});
