import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 800}});

test('narrow RTL grid announces source changes without moving keyboard focus', async ({page, docsUrl}) => {
  await page.addInitScript(() => localStorage.setItem('baft.workbench.direction', 'rtl'));
  await page.goto(docsUrl('data-grid'));

  const preview = page.locator('.ref-docs-example').getByRole('tabpanel', {name: 'پیش‌نمایش', exact: true});
  const table = preview.getByRole('table', {name: 'مرسوله‌های نمونه', exact: true});
  const rows = table.locator('tbody').getByRole('row');
  const filterTool = preview.locator('.bf-grid-filters summary');
  const filter = preview.getByRole('searchbox', {name: 'فیلتر شهر مقصد', exact: true});
  const showEmpty = preview.getByRole('button', {name: 'نمایش منبع خالی', exact: true});
  const restore = preview.getByRole('button', {name: 'بازگرداندن داده‌های نمونه', exact: true});
  // The empty table has its own status; keep the persistent source count separate.
  const sourceStatus = preview.getByRole('status').filter({hasText: /^تعداد ردیف‌های منبع:/});

  await expect(page.locator('.ref-app')).toHaveAttribute('dir', 'rtl');
  await expect(table).toBeVisible();
  await expect(table).toHaveCSS('direction', 'rtl');
  await expect(sourceStatus).toHaveText('تعداد ردیف‌های منبع: ۳');
  const originalStatus = await sourceStatus.evaluateHandle(node => node);

  async function expectSourceCount(count: '۰' | '۳') {
    await expect(sourceStatus).toHaveText(`تعداد ردیف‌های منبع: ${count}`);
    expect(await sourceStatus.evaluate((node, original) => node === original, originalStatus),
      'the source live region must stay mounted across updates').toBe(true);
    // role="status" is implicitly polite unless aria-live overrides it.
    expect((await sourceStatus.getAttribute('aria-live')) ?? 'polite').toBe('polite');
  }

  await test.step('Reach and filter the named table by keyboard', async () => {
    await expect(filter).toBeHidden();
    await filterTool.press('Enter');
    await expect(filter).toBeVisible();
    for (let i = 0; i < 90 && !(await filter.evaluate(node => node === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(filter).toBeFocused();
    await page.keyboard.insertText('رشت');
    await expect(filter).toHaveValue('رشت');
    await expect(rows).toHaveCount(1);
    await expect(rows.getByRole('cell', {name: 'رشت', exact: true})).toBeVisible();
    await expectSourceCount('۳');
  });

  await test.step('Show an empty source and announce zero without moving focus', async () => {
    // Reverse through the grid selection controls; engines can also tab to the scroll container.
    for (let i = 0; i < 12 && !(await showEmpty.evaluate(node => node === document.activeElement)); i++) {
      await page.keyboard.press('Shift+Tab');
    }
    await expect(showEmpty).toBeFocused();
    await page.keyboard.press('Enter');
    await expectSourceCount('۰');
    await expect(table.getByRole('status')).toContainText('هنوز مرسوله‌ای در منبع نیست');
    await expect(restore).toBeFocused();
  });

  await test.step('Restore the sample rows and announce three from the same status', async () => {
    await page.keyboard.press('Enter');
    await expectSourceCount('۳');
    await expect(table).toBeVisible();
    await expect(table.getByRole('columnheader', {name: 'شهر مقصد', exact: true})).toBeVisible();
    await expect(rows).toHaveCount(3);
    for (const city of ['تهران', 'رشت', 'شیراز']) {
      await expect(rows.getByRole('cell', {name: city, exact: true})).toBeVisible();
    }
    await expect(showEmpty).toBeFocused();
  });
});
