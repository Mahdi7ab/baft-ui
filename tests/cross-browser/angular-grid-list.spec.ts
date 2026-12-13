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

  const tools = preview.getByRole('group', {name: 'Sample shipments: Tools'});
  const clear = tools.getByRole('button', {name: 'Clear selection'});
  const all = tools.getByRole('button', {name: 'Select all results'});
  await expect(clear).toBeDisabled();
  await all.press('Enter');
  await expect(all).toBeDisabled();
  await expect(clear).toBeEnabled();
  await expect(checkbox).toBeChecked();
  await clear.press('Space');
  await expect(checkbox).not.toBeChecked();
  await expect(all).toBeEnabled();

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
  await tools.locator('.bf-grid-filters summary').press('Enter');
  const statusFilter = tools.getByRole('searchbox', {name: 'Filter Status', exact: true});
  await statusFilter.fill('Delivered');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Shiraz');
  await preview.getByRole('button', {name: 'Clear filters', exact: true}).click();
  await expect(rows).toHaveCount(3);
  await expect(statusFilter).toHaveValue('');
});
