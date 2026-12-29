import {expect, test} from '../helpers/pages-fixture';

for (const language of ['fa', 'en'] as const) {
  const english = language === 'en';
  const search = english ? 'Search' : 'جستجو';
  const select = english ? 'Select' : 'انتخاب';
  const none = english ? 'No results found' : 'نتیجه‌ای یافت نشد';
  const rasht = english ? 'Rasht' : 'رشت';

  test(`Angular Lookup keeps the selected key while filtering (${language})`, async ({page, docsUrl}) => {
    await page.setViewportSize({width: 320, height: 720});
    await page.goto(docsUrl('lookup').replace('lang=fa', `lang=${language}`));
    const control = page.locator('baft-lookup');
    const query = control.getByRole('searchbox', {name: search, exact: true});
    const picker = control.getByRole('combobox', {name: select, exact: true});
    await query.fill(rasht);
    await query.press('Tab');
    await expect(picker).toBeFocused();
    await picker.selectOption({label: rasht});
    await expect(page.locator('[data-angular-component="lookup"] bdi')).toHaveText('rasht');
    await query.fill('zzzz');
    await expect(control.getByRole('status')).toHaveText(none);
    await expect(picker.locator('option:checked')).toHaveText(rasht);
    await picker.selectOption('');
    await expect(page.locator('[data-angular-component="lookup"] bdi')).toHaveCount(0);
  });

  test(`Angular Multi-select only toggles enabled filtered results (${language})`, async ({page, docsUrl}) => {
    await page.setViewportSize({width: 320, height: 720});
    await page.goto(docsUrl('multi-select').replace('lang=fa', `lang=${language}`));
    const control = page.locator('baft-multi-select');
    const query = control.getByRole('searchbox', {name: search, exact: true});
    const selectResults = control.getByRole('button', {name: english ? 'Select results' : 'انتخاب نتایج', exact: true});
    const clearResults = control.getByRole('button', {name: english ? 'Deselect results' : 'لغو انتخاب نتایج', exact: true});
    await query.fill(english ? 'Central' : 'مرکز');
    await expect(control.getByRole('checkbox', {name: english ? 'Qom' : 'قم'})).toBeDisabled();
    await query.press('Tab');
    await expect(selectResults).toBeFocused();
    await selectResults.press('Space');
    const key = page.locator('[data-angular-component="multi-select"] bdi');
    await expect(key).toHaveText('tehran, isfahan');
    await query.fill(rasht);
    await control.getByRole('checkbox', {name: rasht}).check();
    await clearResults.press('Space');
    await expect(key).toHaveText('tehran, isfahan');
    await query.fill('zzzz');
    await expect(control.getByRole('status').filter({hasText: none})).toHaveText(none);
    await expect(selectResults).toBeDisabled();
  });
}
