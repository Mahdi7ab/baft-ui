import {expect, test} from '../helpers/pages-fixture';

test('Angular list keeps selection, row actions, sorting and filters independent', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/docs/components/data-grid`);
  const preview = page.locator('.ref-docs-example').getByRole('tabpanel', {name: 'Preview'});
  const table = preview.getByRole('table', {name: 'Sample shipments'});
  const rows = table.locator('tbody').getByRole('row');
  const tehran = rows.filter({hasText: 'Tehran'});
  const selection = preview.getByRole('status').filter({hasText: /rows? selected/});
  const checkbox = tehran.getByRole('checkbox', {name: 'Select 1', exact: true});
  const details = tehran.getByRole('button', {name: 'Shipment details for Tehran'});

  await tehran.getByRole('cell', {name: 'Tehran', exact: true}).click();
  await expect(checkbox).toBeChecked();
  await expect(selection).toHaveText('1 row selected');
  await expect(tehran).toHaveClass(/bf-grid-record-selected/);
  await details.press('Enter');
  await expect(details).toBeFocused();
  await expect(details).toHaveAttribute('aria-expanded', 'true');
  await expect(preview.getByRole('status').filter({hasText: 'Shipment 1'})).toContainText('Ready to ship');
  await expect(checkbox).toBeChecked();
  await checkbox.press('Space');
  await expect(selection).toHaveText('0 rows selected');

  await table.getByRole('button', {name: 'Destination city'}).click();
  await expect(table.getByRole('columnheader').filter({hasText: 'Destination city'})).toHaveAttribute('aria-sort', 'ascending');
  await expect(rows.first()).toContainText('Rasht');
  await preview.getByRole('combobox', {name: 'Status'}).selectOption('Delivered');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Shiraz');
  await preview.getByRole('button', {name: 'Clear filter'}).click();
  await expect(rows).toHaveCount(3);
  await expect(preview.getByRole('combobox', {name: 'Status'})).toHaveValue('');
});
