import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['Angular', 'React', 'Vue']) {
  for (const lang of ['en', 'fa'] as const) {
    test(`${framework} grid toolbar controls columns and closed filters (${lang})`, async ({page, docsUrl}) => {
      await page.setViewportSize({width: 320, height: 800});
      await page.addInitScript(framework => localStorage.setItem('baft.docs.framework', framework), framework);
      await page.goto(docsUrl('data-grid').replace('lang=fa', `lang=${lang}`));
      const fa = lang === 'fa';
      const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
      const toolbar = preview.locator('.bf-grid-toolbar');
      const columns = toolbar.locator('.bf-grid-settings');
      const filters = toolbar.locator('.bf-grid-filters');
      const filterButton = filters.locator('summary');
      const city = filters.getByRole('searchbox', {name: fa ? 'فیلتر شهر مقصد' : 'Filter Destination city', exact: true});
      const table = preview.getByRole('table');
      const matched = fa ? 'رشت' : 'Rasht';
      const first = fa ? 'تهران' : 'Tehran';
      await expect(table).toContainText(first);
      await expect(columns.locator('summary')).toHaveText(fa ? 'ستون‌ها' : 'Columns');
      await expect(filterButton).toHaveText(fa ? 'فیلتر' : 'Filter');
      await expect(city).toBeHidden();
      await expect(table.locator('thead input[type=search]')).toHaveCount(0);
      await filterButton.press('Enter');
      await expect(city).toBeVisible();
      const panel = await filters.locator('.bf-grid-tool-panel').boundingBox();
      expect(panel && panel.x >= -1 && panel.x + panel.width <= 321).toBeTruthy();
      await city.fill(matched);
      await expect(table).toContainText(matched);
      await expect(table).not.toContainText(first);
      await city.press('Escape');
      await expect(filterButton).toBeFocused();
      await expect(city).toBeHidden();
      await expect(filterButton.locator('.bf-grid-filter-count')).toHaveText(fa ? '۱' : '1');
      await expect(table).not.toContainText(first);
      await filterButton.press('Enter');
      await expect(city).toHaveValue(matched);
      await filters.getByRole('button', {name: fa ? 'پاک‌کردن فیلترها' : 'Clear filters', exact: true}).press('Enter');
      await expect(city).toHaveValue('');
      await expect(table).toContainText(first);
      await filterButton.press('Escape');
      const columnButton = columns.locator('summary');
      await columnButton.press('Enter');
      const showCity = columns.getByRole('group', {name: fa ? 'شهر مقصد' : 'Destination city', exact: true}).getByRole('checkbox');
      await showCity.press('Space');
      await expect(table).not.toContainText(first);
      await showCity.press('Space');
      await expect(table).toContainText(first);
      await showCity.press('Escape');
      await expect(columnButton).toBeFocused();
      await expect(showCity).toBeHidden();
    });
  }
}
