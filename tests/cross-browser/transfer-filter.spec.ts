import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: transfer and filter controls work at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
    }
    await open('transfer-list');
    const available = page.getByRole('region', {name: language === 'en' ? 'Available' : 'در دسترس'});
    const selected = page.getByRole('region', {name: language === 'en' ? 'Selected' : 'انتخاب‌شده'});
    const list = available.getByRole('list', {name: language === 'en' ? 'Available' : 'در دسترس'});
    await expect(list).toHaveAttribute('tabindex', '0');
    await list.evaluate(el => {el.style.minBlockSize = '0'; el.style.maxBlockSize = '32px';});
    await list.focus(); await list.press('ArrowDown');
    await expect.poll(() => list.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    await list.evaluate(el => {el.style.removeProperty('min-block-size'); el.style.removeProperty('max-block-size');});
    const choice = available.getByRole('checkbox').first();
    await choice.press('Space'); await expect(choice).toBeChecked();
    const add = page.getByRole('button', {name: language === 'en' ? 'Add checked items' : 'افزودن موارد انتخابی'});
    await expect(add).toBeEnabled(); await add.press('Enter');
    await expect(available.getByRole('searchbox')).toBeFocused();
    await expect(selected.getByRole('checkbox')).toHaveCount(2);
    await expect(page.locator('.bf-transfer__status')).toHaveText(language === 'en' ? '1 item moved.' : '۱ مورد جابه‌جا شد.');

    await open('filter-bar');
    const bar = page.getByRole('region', {name: language === 'en' ? 'Active filters' : 'فیلترهای فعال'});
    await bar.getByRole('button', {name: language === 'en' ? 'Remove filter Status: Open' : 'حذف فیلتر وضعیت: باز'}).press('Enter');
    const remaining = bar.getByRole('button', {name: language === 'en' ? 'Remove filter Region: West' : 'حذف فیلتر منطقه: غرب'});
    await expect(remaining).toBeFocused();
    await bar.getByRole('button', {name: language === 'en' ? 'Clear all filters' : 'پاک‌کردن همهٔ فیلترها'}).press('Enter');
    await expect(bar).toBeFocused();
    await expect(bar).toContainText(language === 'en' ? 'No active filters' : 'فیلتری فعال نیست');
  });
}
