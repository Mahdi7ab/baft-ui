import {readFile} from 'node:fs/promises';
import type {Page} from '@playwright/test';
import {inquiryFixtures, type InquiryDetails} from '../../examples/baft-admin/people/inquiry';
import {expect, test} from '../helpers/pages-fixture';

const adminUrl = (base: string, route = '', lang = 'en') => `${base}?lang=${lang}#/baft-admin${route ? `/${route}` : ''}`;
const menu = (page: Page) => page.getByRole('navigation', {name: 'BaftAdmin navigation', exact: true});
const openSection = (page: Page, name: string) => menu(page).getByRole('link', {name, exact: true}).click();
const demoAlias = 'Orbit Sample';

const sections = [
  ['', 'Operations overview', 'BaftAdmin'],
  ['customers', 'Customers', 'Customers'],
  ['accounts', 'Accounts & destinations', 'Accounts & destinations'],
  ['transfer', 'New transfer', 'New transfer'],
  ['transactions', 'Transactions', 'Transactions'],
  ['settlement', 'Reconciliation', 'Reconciliation'],
  ['reports', 'Statements', 'Statements'],
  ['validation', 'Iran validation desk', 'Iran validation desk'],
  ['settings', 'Settings & activity', 'Settings & activity'],
] as const;

test('BaftAdmin is discoverable, navigates all nine sections, and reloads a Pages deep link', async ({page, pagesBase}) => {
  const entry = () => page.getByRole('main').getByRole('link', {name: 'Open BaftAdmin', exact: true});
  await page.goto(`${pagesBase}?lang=en#/`);
  await expect(entry()).toHaveAttribute('href', '#/baft-admin');
  await page.goto(`${pagesBase}?lang=en#/demo`);
  await entry().click();
  await expect(page).toHaveURL(adminUrl(pagesBase));
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('banner').getByText('Simulation only', {exact: true})).toBeVisible();
  await expect(page.getByRole('main').getByText('Simulation only', {exact: true})).toBeVisible({timeout: 15000});
  await expect(page.getByText('Recorded amount', {exact: true})).toBeVisible();
  await expect(page.getByRole('figure', {name: 'Daily transaction count', exact: true})).toBeVisible();
  await expect(page.getByRole('figure', {name: /^Daily transfer value\b/})).toBeVisible();
  await expect(page.getByRole('link', {name: 'DEMO-1008', exact: true})).toBeVisible();
  await expect(page.getByRole('heading', {name: 'Reconciliation queue', exact: true})).toBeVisible();
  for (const [route, name, heading] of sections) {
    const link = menu(page).getByRole('link', {name, exact: true});
    const href = `#/baft-admin${route ? `/${route}` : ''}`;
    await expect(link).toHaveAttribute('href', href);
    if (route) await link.click();
    await expect(page).toHaveURL(adminUrl(pagesBase, route));
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('heading', {name: heading, level: 1, exact: true})).toBeVisible();
  }
  await expect(page.getByRole('heading', {name: 'Activity this session', exact: true})).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(adminUrl(pagesBase, 'settings'));
  await expect(menu(page).getByRole('link', {name: 'Settings & activity', exact: true})).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('combobox', {name: 'Recent rows on overview', exact: true})).toHaveValue('3', {timeout: 15000});
  await expect(page.getByText('No actions yet.', {exact: false})).toBeVisible();
});

async function registerCustomer(page: Page, alias: string) {
  const field = page.getByRole('textbox', {name: 'Customer alias', exact: true});
  await field.fill(alias);
  await field.press('Enter');
  const heading = page.getByRole('heading', {name: `Customer profile: ${alias}`, exact: true});
  await expect(heading).toBeFocused();
  return page.getByTestId('customer-profile');
}

const persianDigits = (text: string) => text.replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
async function fillInquiry(page: Page, {national, mobile}: InquiryDetails) {
  await page.getByRole('textbox', {name: 'National ID', exact: true}).fill(persianDigits(national));
  await page.getByRole('textbox', {name: 'Mobile number', exact: true}).fill(persianDigits(mobile));
}

test('an identity mismatch cannot verify a customer, and a timed-out demo inquiry can be retried', async ({page, pagesBase}) => {
  await page.goto(adminUrl(pagesBase, 'customers'));
  const profile = await registerCustomer(page, 'Cobalt Sample');
  const status = profile.getByRole('status');
  const check = () => profile.getByRole('button', {name: 'Check identity', exact: true});
  await check().click();
  const national = profile.getByRole('textbox', {name: 'National ID', exact: true});
  await expect(national).toBeFocused();
  await expect(national).toHaveAccessibleDescription('Enter a valid national ID.');

  await fillInquiry(page, inquiryFixtures.notFound);
  await check().click();
  await expect(status).toContainText('No match.');
  await expect(check()).toBeDisabled();
  await expect(page.getByTestId('customer-list').getByRole('listitem').filter({hasText: 'Cobalt Sample'})).toContainText('Not verified');

  await fillInquiry(page, inquiryFixtures.retry);
  await expect(status).toContainText('Not verified.');
  await check().click();
  await expect(status).toContainText('temporarily unavailable');
  await profile.getByRole('button', {name: 'Retry inquiry', exact: true}).click();
  await expect(status).toHaveText('Demo match confirmed.');
  await expect(profile.getByRole('textbox', {name: 'National ID', exact: true})).toHaveCount(0);
  await expect(page).toHaveURL(adminUrl(pagesBase, 'customers'));
});

test('a destination can be added and renamed; its full number is not shown in the saved list', async ({page, pagesBase}) => {
  await page.goto(adminUrl(pagesBase, 'accounts'));
  const alias = page.getByRole('textbox', {name: 'Destination alias', exact: true});
  const number = page.getByRole('textbox', {name: 'Destination number', exact: true});
  const save = page.getByRole('button', {name: 'Save destination', exact: true});
  const destinations = page.getByTestId('destination-list');
  await expect(destinations).toContainText('•••• 0042');
  await alias.fill('Orbit Destination');
  await page.getByRole('combobox', {name: 'Number type', exact: true}).selectOption('account');
  const fakeAccount = '0000000064';
  await number.fill(persianDigits(fakeAccount));
  await save.click();
  const added = destinations.getByRole('listitem').filter({hasText: 'Orbit Destination'});
  await expect(added).toContainText('•••• 0064');
  await expect(number).toHaveValue('');
  await expect(destinations).not.toContainText(fakeAccount);
  await added.getByRole('button', {name: 'Edit destination: Orbit Destination', exact: true}).click();
  // Editing moves focus to the alias after the form renders.
  await expect(alias).toBeFocused();
  await expect(alias).toHaveValue('Orbit Destination');
  await expect.poll(() => alias.evaluate(el => [(el as HTMLInputElement).selectionStart, (el as HTMLInputElement).selectionEnd]))
    .toEqual([0, 'Orbit Destination'.length]);
  await expect(number).toHaveValue('');
  await alias.fill('Orbit Reserve');
  await expect(alias).toHaveValue('Orbit Reserve');
  await save.click();
  await expect(added).toHaveCount(0);
  await expect(destinations.getByRole('listitem').filter({hasText: 'Orbit Reserve'})).toContainText('•••• 0064');
});

test('the validation desk distinguishes local format checks from verification and can clear all results', async ({page, pagesBase}) => {
  await page.goto(adminUrl(pagesBase, 'validation'));
  const desk = page.getByRole('region', {name: 'Iran validation desk', exact: true});
  const field = (name: string | RegExp) => desk.getByRole('textbox', {name, exact: true});
  const check = desk.getByRole('button', {name: 'Check fields', exact: true});
  await expect(desk).toContainText('it does not verify identities or bank details');
  await check.click();
  await expect(field('National ID')).toBeFocused();
  await expect(field('National ID')).toHaveAttribute('aria-invalid', 'true');
  await expect(field('National ID')).toHaveAccessibleDescription(/This field is required/);

  // Deliberately artificial strings exercising leading zeros, localized digits, and local checksums only.
  for (const [label, value] of [
    ['National ID', '0000000001'], ['Mobile number', inquiryFixtures.verified.mobile],
    ['Postal code', '0000000000'],
    ['Card number', '0000000000000018'], ['Account number', '000001'], ['Amount (IRR)', '9007199254740993'],
  ]) await field(label).fill(persianDigits(value));
  await field('IBAN (Sheba)').fill('IR49' + '0'.repeat(22));
  const date = desk.getByRole('group', {name: 'Date (required)', exact: true});
  await date.getByRole('button', {name: 'Choose date', exact: true}).click();
  await date.getByRole('button', {name: /^Year:/}).click();
  await date.getByRole('group', {name: 'Year', exact: true}).getByRole('button', {name: '1403', exact: true}).click();
  await date.getByRole('button', {name: /^Month:/}).click();
  await date.getByRole('group', {name: 'Month', exact: true}).getByRole('button', {name: 'Esfand', exact: true}).click();
  const day = date.getByRole('table', {name: 'Esfand 1403', exact: true}).getByRole('button', {name: 'Esfand 30, 1403', exact: true});
  await day.click();
  await expect(date.getByRole('button', {name: 'Esfand 30, 1403', exact: true})).toHaveAttribute('aria-expanded', 'false');
  await check.click();
  const status = desk.getByRole('status');
  const localSuccess = 'All fields passed the local checks. Nothing was sent or saved.';
  await expect(status).toHaveText(localSuccess);
  const landline = field(/^Landline number(?: \(optional\))?$/i);
  await expect(landline).toHaveValue('');
  await landline.fill('123');
  await check.click();
  await expect(landline).toBeFocused();
  await expect(landline).toHaveAttribute('aria-invalid', 'true');
  await landline.fill(persianDigits('01000000000'));
  await check.click();
  await expect(status).toHaveText(localSuccess);
  await field('IBAN (Sheba)').fill('IR48' + '0'.repeat(22));
  await check.click();
  await expect(status).toBeEmpty();
  await expect(field('IBAN (Sheba)')).toBeFocused();
  await expect(field('IBAN (Sheba)')).toHaveAccessibleDescription(/valid check digits/);
  await desk.getByRole('button', {name: 'Clear form', exact: true}).click();
  await expect(field('National ID')).toBeFocused();
  await expect(field('National ID')).toHaveValue('');
  await expect(date.getByRole('button', {name: 'Choose date', exact: true})).toHaveAttribute('aria-expanded', 'false');
  await expect(field('IBAN (Sheba)')).not.toHaveAttribute('aria-invalid', 'true');
});

test('registers and verifies a customer, records one exact transfer, tracks it, then resets session data', async ({page, pagesBase}) => {
  await page.goto(adminUrl(pagesBase));
  await page.getByRole('link', {name: 'Register a sample customer', exact: true}).click();
  const profile = await registerCustomer(page, demoAlias);
  await fillInquiry(page, inquiryFixtures.verified);
  await profile.getByRole('button', {name: 'Check identity', exact: true}).click();
  await expect(profile.getByRole('status')).toHaveText('Demo match confirmed.');

  await openSection(page, 'New transfer');
  const form = page.getByTestId('transfer-form');
  const customer = form.getByRole('combobox', {name: 'Verified customer', exact: true});
  await expect(customer.getByRole('option', {name: /Indigo.*not verified/})).toBeDisabled();
  await customer.selectOption({label: demoAlias});
  await form.getByRole('combobox', {name: 'Destination', exact: true}).selectOption('D-001');
  const amount = form.getByRole('textbox', {name: 'Amount (IRR)', exact: true});
  await amount.fill('12.3');
  const submit = form.getByRole('button', {name: 'Review transfer', exact: true});
  await submit.click();
  await expect(amount).toBeFocused();
  await submit.focus();
  await submit.press('Enter');
  await expect(amount).toBeFocused();
  await expect(amount).toHaveAttribute('aria-invalid', 'true');
  await expect(amount).toHaveAccessibleDescription(/whole amount in rials/);
  await expect(page.getByTestId('transfer-review')).toHaveCount(0);
  const exactAmount = '9007199254740993';
  await amount.fill(persianDigits(exactAmount));
  await form.getByRole('button', {name: 'Review transfer', exact: true}).click();

  const review = page.getByRole('region', {name: 'Review transfer', exact: true});
  await expect(review.getByRole('heading', {name: 'Review transfer', exact: true})).toBeFocused();
  await expect(review).toContainText(demoAlias);
  await expect(review).toContainText('•••• 0042');
  await expect(review.getByTestId('transfer-review-amount')).toHaveText(exactAmount);
  await review.getByRole('button', {name: 'Confirm simulated transfer', exact: true}).click();
  const result = page.getByRole('region', {name: 'Simulated transfer recorded', exact: true});
  await expect(result.getByTestId('transfer-result-id')).toHaveText('DEMO-1009');
  await result.getByRole('link', {name: 'View in transactions', exact: true}).click();
  await expect(page).toHaveURL(adminUrl(pagesBase, 'transactions'));
  const filters = page.getByRole('group', {name: 'Ledger filters', exact: true});
  await expect(filters.getByRole('searchbox', {name: 'Tracking ID', exact: true})).toHaveValue('DEMO-1009');
  const ledger = page.getByRole('table', {name: 'Transactions', exact: true});
  await expect(ledger.getByRole('row').filter({hasText: 'DEMO-1009'})).toContainText(exactAmount);
  await expect(ledger.getByRole('button', {name: /^Receipt for /})).toHaveCount(1);
  const receiptTrigger = ledger.getByRole('button', {name: 'Receipt for DEMO-1009', exact: true});
  await receiptTrigger.click();
  const receipt = page.getByRole('region', {name: 'Sample receipt', exact: true});
  await expect(receipt.getByRole('heading', {name: 'Sample receipt', exact: true})).toBeFocused();
  await expect(receipt).toContainText('DEMO-1009');
  await expect(receipt).toContainText(exactAmount);
  await expect(receipt.getByTestId('ledger-receipt-mask')).toHaveText('•••• 0042');
  await receipt.getByRole('button', {name: 'Close receipt', exact: true}).click();
  await expect(receiptTrigger).toBeFocused();

  await openSection(page, 'Settings & activity');
  await expect(page.getByText('Sample customer registered', {exact: false})).toBeVisible();
  await expect(page.getByText('Demo match accepted', {exact: false})).toBeVisible();
  await expect(page.getByText('Simulated transfer recorded', {exact: false})).toBeVisible();
  const limit = page.getByRole('combobox', {name: 'Recent rows on overview', exact: true});
  await limit.selectOption('5');
  await openSection(page, 'Operations overview');
  await expect(page.getByRole('link', {name: /^DEMO-/})).toHaveCount(5);
  await expect(page.getByRole('link', {name: 'DEMO-1009', exact: true})).toBeVisible();

  await page.getByRole('button', {name: 'Reset demo', exact: true}).click();
  await expect(page.getByRole('status').filter({hasText: 'Sample data restored.'})).toBeVisible();
  await expect(page.getByRole('link', {name: /^DEMO-/})).toHaveCount(3);
  await expect(page.getByRole('link', {name: 'DEMO-1009', exact: true})).toHaveCount(0);
  await openSection(page, 'Customers');
  await expect(page.getByRole('button', {name: `Open profile: ${demoAlias}`, exact: true})).toHaveCount(0);
  const search = page.getByRole('searchbox', {name: 'Search customers', exact: true});
  await search.fill('indigo');
  await expect(page.getByRole('button', {name: /Open profile: Indigo/})).toBeVisible();
  await expect(page.getByRole('button', {name: /Open profile: Amber/})).toHaveCount(0);
  await search.clear();
  await expect(page.getByRole('button', {name: /Open profile: Amber/})).toBeVisible();
  await openSection(page, 'Transactions');
  await expect(filters.getByRole('searchbox', {name: 'Tracking ID', exact: true})).toHaveValue('');
  await expect(ledger.getByRole('row').filter({hasText: 'DEMO-1008'})).toBeVisible();
});

test('inspects and resolves a discrepancy, then exports only matching non-sensitive report data', async ({page, pagesBase}) => {
  await page.goto(adminUrl(pagesBase, 'settlement'));
  const queue = page.getByRole('table', {name: 'Settlement queue', exact: true});
  const pending = queue.getByRole('button', {name: 'Resolve DEMO-1007', exact: true});
  await expect(pending).toBeVisible();
  const openDetails = queue.getByRole('button', {name: 'Open details for DEMO-1007', exact: true});
  const details = queue.getByRole('region', {name: 'Discrepancy details', exact: true});
  await expect(openDetails).toHaveAttribute('aria-expanded', 'false');
  await openDetails.click();
  await expect(queue.getByRole('button', {name: 'Close details for DEMO-1007', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(details.locator('dt, dd')).toHaveText([
    'Tracking ID', 'DEMO-1007',
    'Masked destination', '•••• 0042',
    'Expected (IRR)', '351000',
    'Recorded (IRR)', '350000',
    'Expected minus recorded (IRR)', '1000',
  ]);
  await pending.click();
  await expect(details).toHaveCount(0);
  await expect(page.getByTestId('settlement-result')).toHaveText('Resolved DEMO-1007.');
  await expect(pending).toHaveCount(0);
  await expect(queue.getByRole('button', {name: 'Resolve DEMO-1005', exact: true})).toBeVisible();

  await openSection(page, 'Statements');
  const table = page.getByRole('table', {name: 'Report results', exact: true});
  const filters = page.getByRole('group', {name: 'Ledger filters', exact: true});
  const status = filters.getByRole('combobox', {name: 'Status', exact: true});
  const exportCsv = page.getByRole('button', {name: 'Export CSV', exact: true});
  await status.selectOption('settled');
  const start = filters.getByLabel('From date', {exact: true});
  const end = filters.getByLabel('To date', {exact: true});
  await start.fill('2026-12-07');
  await end.fill('2026-12-06');
  await expect(page.getByRole('alert')).toHaveText('The end date must be on or after the start date.');
  await expect(exportCsv).toBeDisabled();
  await end.fill('2026-12-07');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(table.getByRole('cell', {name: 'DEMO-1007', exact: true})).toBeVisible();
  await expect(table.getByRole('cell', {name: 'DEMO-1008', exact: true})).toHaveCount(0);
  const [download] = await Promise.all([page.waitForEvent('download'), exportCsv.click()]);
  expect(download.suggestedFilename()).toBe('baft-demo-ledger.csv');
  const csv = await readFile(await download.path(), 'utf8');
  expect(csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/)).toEqual([
    '"tracking_id","date","status","amount_minor_units","currency"',
    '"DEMO-1007","2026-12-07","settled","350000","IRR"',
  ]);
});

test('Persian mobile navigation closes as routes change and transaction filters and paging remain usable', async ({page, pagesBase}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(adminUrl(pagesBase, 'transactions', 'fa'));
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  const main = page.getByRole('main');
  await expect(main.getByText('محیط آزمایشی', {exact: true})).toBeVisible();
  const toggle = page.getByRole('button', {name: 'منوی BaftAdmin', exact: true});
  const nav = page.getByRole('navigation', {name: 'منوی BaftAdmin', exact: true});
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav.getByRole('link', {name: 'تراکنش‌ها', exact: true})).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', {name: 'تسویه و مغایرت‌گیری', exact: true}).click();
  await expect(page).toHaveURL(adminUrl(pagesBase, 'settlement', 'fa'));
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(main.getByRole('table', {name: 'صف تسویه', exact: true})).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(adminUrl(pagesBase, 'transactions', 'fa'));

  const table = main.getByRole('table', {name: 'تراکنش‌ها', exact: true});
  const cell = (id: string) => table.getByRole('cell', {name: id, exact: true});
  await expect(cell('DEMO-1008')).toBeVisible();
  const pager = main.getByRole('navigation', {name: 'تراکنش‌ها: صفحه‌بندی', exact: true});
  await pager.getByRole('button', {name: 'بعدی', exact: true}).click();
  await expect(cell('DEMO-1001')).toBeVisible();
  const filters = main.getByRole('group', {name: 'فیلترهای دفتر تراکنش', exact: true});
  await expect(filters).toHaveCSS('direction', 'rtl');
  await filters.getByRole('combobox', {name: 'وضعیت', exact: true}).selectOption('review');
  await expect(cell('DEMO-1007')).toBeVisible();
  await expect(cell('DEMO-1005')).toBeVisible();
  await expect(cell('DEMO-1008')).toHaveCount(0);
  const tracking = filters.getByRole('searchbox', {name: 'شناسه پیگیری', exact: true});
  await tracking.fill('demo-1005');
  await expect(cell('DEMO-1005')).toBeVisible();
  await expect(cell('DEMO-1007')).toHaveCount(0);
  await tracking.fill('demo-missing');
  await expect(table.getByText('تراکنش مطابق فیلترها پیدا نشد.', {exact: true})).toBeVisible();
  await filters.getByRole('button', {name: 'پاک کردن فیلترها', exact: true}).click();
  await expect(tracking).toHaveValue('');
  await expect(cell('DEMO-1008')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
