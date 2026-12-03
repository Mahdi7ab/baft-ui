import {expect, test} from '@playwright/test';
import {assertPagesRevision} from '../helpers/pages-revision';
import {startPagesServer} from '../helpers/pages-server';

let pages: Awaited<ReturnType<typeof startPagesServer>> | undefined;
test.beforeAll(async () => {
  pages = await startPagesServer();
  if (process.env.BAFT_REQUIRE_PAGES_REVISION === '1') await assertPagesRevision(pages.base);
});
test.afterAll(async () => { await pages?.close(); });
const docs = (component: string) => `${pages!.base}#/docs/components/${component}`;

test('loads the built grid docs under the Pages prefix', async ({page}) => {
  const assetFailures: string[] = [];
  page.on('response', response => {
    if (new URL(response.url()).pathname.includes('/assets/') &&
      (!response.url().startsWith(`${pages!.base}assets/`) || response.status() >= 400)) {
      assetFailures.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.addInitScript(() => {
    localStorage.setItem('baft.workbench.theme', 'light');
    localStorage.setItem('baft.workbench.direction', 'ltr');
  });
  await page.goto(docs('data-grid'));
  await expect(page.locator('.ref-app')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('.ref-app > .bf-shell')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('heading', {name: 'گرید داده', level: 1})).toBeVisible();
  const example = page.locator('.ref-docs-example');
  const table = example.getByRole('table', {name: 'مرسوله‌های نمونه'});
  await expect(table).toContainText('تهران');
  await example.locator('.bf-grid-filter').fill('رشت');
  await expect(table).toContainText('رشت');
  await expect(table).not.toContainText('تهران');
  expect(assetFailures).toEqual([]);
});

test('Escape closes the destructive dialog and returns focus', async ({page}) => {
  await page.goto(docs('confirm-dialog'));
  const example = page.locator('[data-example="confirm-dialog"]');
  const opener = example.locator('[data-dialog-trigger]');
  await opener.press('Enter');
  const dialog = page.getByRole('dialog', {name: 'حذف پیش‌نویس سفارش'});
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(example.getByRole('status')).toContainText('حذف پیش‌نویس لغو شد');
});

test.describe('narrow RTL', () => {
  test.use({viewport: {width: 390, height: 844}});
  test('moves focus and selection through the docs tabs by keyboard', async ({page}) => {
    await page.goto(docs('crud-form'));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('.ref-app > .bf-shell')).toHaveAttribute('data-theme', 'dark');
    const example = page.locator('.ref-docs-example');
    const preview = example.getByRole('tab', {name: 'پیش‌نمایش'});
    const code = example.getByRole('tab', {name: 'کد', exact: true});
    await expect(preview).toHaveCSS('direction', 'rtl');
    await expect(preview).toHaveAttribute('aria-selected', 'true');
    await preview.press('ArrowLeft');
    await expect(code).toBeFocused();
    await expect(code).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('ArrowRight');
    await expect(preview).toBeFocused();
    await expect(example.getByRole('tabpanel', {name: 'پیش‌نمایش'})).toBeVisible();
    await expect(example.getByRole('tabpanel', {name: 'پیش‌نمایش'}).locator('form')).toBeVisible();
  });
});
