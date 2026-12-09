import {readFile} from 'node:fs/promises';
import type {Locator, Page} from '@playwright/test';
import {test, expect} from '../helpers/angular-host-fixture';

async function openHistory(page: Page, angularHostUrl: string) {
  await page.goto(angularHostUrl);
  const history = page.getByRole('region', {name: 'Practice transaction history', exact: true});
  const table = history.getByRole('table', {name: 'Sample transactions', exact: true});
  await expect(table).toBeVisible();
  const button = (name: string) => history.getByRole('button', {name, exact: true});
  const details = table.getByRole('button', {name: /^View details for /});
  const expectPage = async (...ids: string[]) => {
    await expect(details).toHaveCount(ids.length);
    for (const [index, id] of ids.entries()) {
      await expect(details.nth(index)).toHaveAccessibleName(`View details for ${id}`);
    }
  };
  return {history, table, button, expectPage, previous: button('Previous page'), next: button('Next page'),
    from: history.getByLabel('From date', {exact: true}), to: history.getByLabel('To date', {exact: true}),
    status: history.getByRole('combobox', {name: 'Status', exact: true})};
}

// Expected references are from transaction-history-data.ts, not derived from the
// query implementation: TX-005 is seeded twice and must appear on only one page.
test('transaction history pages unique records and returns keyboard focus after details', async ({page, angularHostUrl}) => {
  await page.setViewportSize({width: 320, height: 800});
  const {history, table, expectPage, previous, next} = await openHistory(page, angularHostUrl);
  await expectPage('TX-006', 'TX-005');
  expect(await history.evaluate(region => region.scrollWidth)).toBe(await history.evaluate(region => region.clientWidth));
  await expect(previous).toBeDisabled();
  const usd = table.getByRole('row').filter({hasText: 'TX-005'});
  await expect(usd.getByRole('cell', {name: '-42.50', exact: true})).toBeVisible();
  await expect(usd.getByRole('cell', {name: 'USD', exact: true})).toBeVisible();

  await next.click();
  await expectPage('TX-004', 'TX-003');
  const jpy = table.getByRole('row').filter({hasText: 'TX-004'});
  await expect(jpy.getByRole('cell', {name: '-1200', exact: true})).toBeVisible();
  await expect(jpy.getByRole('cell', {name: 'JPY', exact: true})).toBeVisible();
  const opener = jpy.getByRole('button', {name: 'View details for TX-004', exact: true});
  await opener.focus();
  await page.keyboard.press('Enter');
  const detail = history.getByRole('region', {name: 'Transaction details', exact: true});
  await expect(detail.getByRole('heading', {name: 'Transaction details', exact: true})).toBeFocused();
  await expect(detail.getByText('TX-004', {exact: true})).toBeVisible();
  await expect(detail.getByText('-1200 JPY', {exact: true})).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(detail.getByRole('button', {name: 'Close details', exact: true})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(detail).toHaveCount(0);
  await expect(opener).toBeFocused();

  await next.click();
  await expectPage('TX-002', 'TX-001');
  await expect(next).toBeDisabled();
  await previous.click();
  await expectPage('TX-004', 'TX-003');
});

test('transaction history distinguishes empty results from failure and retries the applied page', async ({page, angularHostUrl}) => {
  const {history, from, to, status, button, expectPage, next, previous} = await openHistory(page, angularHostUrl);
  const empty = history.getByText('No transactions match these filters.', {exact: true});
  const failure = history.getByRole('alert').filter({hasText: 'Could not load sample transactions.'});
  const retry = button('Retry loading transactions');
  const simulate = button('Simulate load failure');
  const apply = button('Apply filters');

  await from.fill('2026-04-04');
  await to.fill('2026-04-04');
  await status.selectOption({label: 'Pending'});
  await apply.click();
  await expect(empty).toBeVisible();
  await expect(failure).toHaveCount(0);
  await expect(retry).toHaveCount(0);
  await expectPage();
  await expect(next).toBeDisabled();
  await expect(button('Export all matching transactions')).toBeDisabled();

  await status.selectOption({label: 'Posted'});
  await apply.click();
  await expectPage('TX-005', 'TX-004'); // Both transactions on the inclusive date boundary.
  await to.fill('2026-04-05');
  await apply.click();
  await expectPage('TX-006', 'TX-005');
  await next.click();
  await expectPage('TX-004');

  await to.fill('2026-04-03');
  await apply.click();
  await expect(to).toBeFocused();
  await expect(to).toHaveAttribute('aria-invalid', 'true');
  await expect(to).toHaveAccessibleDescription('To date must be on or after From date.');
  await expectPage('TX-004');
  await to.fill('2026-04-05');
  await apply.click();
  await expect(to).not.toHaveAttribute('aria-invalid', 'true');
  await expectPage('TX-006', 'TX-005');
  await next.click();
  await expectPage('TX-004');

  await simulate.click();
  await expect(failure).toBeVisible();
  await expect(empty).toHaveCount(0);
  await expectPage();
  await expect(previous).toBeDisabled();
  await expect(button('Export current page')).toBeDisabled();
  await expect(retry).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(failure).toHaveCount(0);
  await expectPage('TX-004');
  await expect(simulate).toBeFocused();
  await expect(from).toHaveValue('2026-04-04');
  await expect(to).toHaveValue('2026-04-05');
  await expect(status.locator('option:checked')).toHaveText('Posted');

  await button('Reset filters').click();
  await expect(from).toHaveValue('');
  await expect(to).toHaveValue('');
  await expect(status.locator('option:checked')).toHaveText('All statuses');
  await expectPage('TX-006', 'TX-005');
  await expect(previous).toBeDisabled();
});

async function readStatement(page: Page, trigger: Locator, filename: string) {
  const [download] = await Promise.all([page.waitForEvent('download'), trigger.click()]);
  expect(download.suggestedFilename()).toBe(filename);
  const content = await readFile(await download.path(), 'utf8');
  // Baft quotes each CSV field. These fixture records contain no embedded newlines.
  const [header, ...records] = content.replace(/^\uFEFF/, '').trimEnd().split(/\r?\n/).map(line =>
    Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), ([, field]) => field.replace(/""/g, '"')));
  expect(header).toEqual(expect.arrayContaining(['Reference', 'Status', 'Currency', 'Direction', 'Amount']));
  return records.map(fields => {
    expect(fields).toHaveLength(header.length);
    return Object.fromEntries(header.map((name, index) => [name, fields[index]]));
  });
}

test('transaction history exports the visible page separately from all filtered matches', async ({page, angularHostUrl}) => {
  const {status, button, expectPage, next} = await openHistory(page, angularHostUrl);
  await status.selectOption({label: 'Posted'});
  await button('Apply filters').click();
  await expectPage('TX-006', 'TX-005');
  await next.click();
  await expectPage('TX-004');

  const current = await readStatement(page, button('Export current page'), 'transactions-page-2.csv');
  const matching = await readStatement(page, button('Export all matching transactions'), 'transactions-matching.csv');
  expect(current.map(row => row.Reference)).toEqual(['TX-004']);
  expect(matching.map(row => row.Reference)).toEqual(['TX-006', 'TX-005', 'TX-004']);
  expect(current[0]).toEqual(matching[2]);
  expect(matching).toMatchObject([
    {Status: 'Posted', Currency: 'USD', Direction: 'Credit', Amount: '9007199254740993.01'},
    {Status: 'Posted', Currency: 'USD', Direction: 'Debit', Amount: '42.50'},
    {Status: 'Posted', Currency: 'JPY', Direction: 'Debit', Amount: '1200'},
  ]);
  await expectPage('TX-004');
});
