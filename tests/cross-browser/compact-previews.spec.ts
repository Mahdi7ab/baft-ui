import {expect, test} from '../helpers/pages-fixture';
import type {Locator} from '@playwright/test';
import {componentCatalog} from '../../examples/component-catalog';

// Keep a real local image so the measured row includes a loaded thumbnail.
const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

async function fitsPreview(element: Locator) {
  await expect(element).toBeVisible();
  const bounds = await element.evaluate(async node => {
    await document.fonts.ready;
    const panel = node.closest('[role=tabpanel]')!;
    const outer = panel.getBoundingClientRect();
    const inner = node.getBoundingClientRect();
    return {start: outer.left - inner.left, end: inner.right - outer.right, overflow: panel.scrollWidth - panel.clientWidth};
  });
  expect(Math.max(bounds.start, bounds.end, bounds.overflow), JSON.stringify(bounds)).toBeLessThanOrEqual(1);
}

test.use({viewport: {width: 320, height: 800}, hasTouch: true});
for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} narrow file, option and menu controls (${language})`, async ({page, pagesBase}) => {
    const route = (id: string) => `${pagesBase}?lang=${language}#/docs/components/${id}`;
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    await page.goto(route('file-upload'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const picker = preview.locator('input[type=file]');
    await fitsPreview(picker);
    const name = `${language === 'fa' ? 'پیوست' : 'attachment'}-${'1234567890'.repeat(7)}.png`;
    await picker.setInputFiles({name, mimeType: 'image/png', buffer: image});
    const files = preview.locator('.bf-file-list');
    await expect(files.locator('img')).toHaveJSProperty('naturalWidth', 1);
    const remove = files.getByRole('button');
    await expect(remove).toHaveAccessibleName(new RegExp(name));
    await fitsPreview(remove);
    await remove.press('Space');
    await expect(files.locator('li')).toHaveCount(0);

    await page.goto(route('lookup'));
    const query = preview.getByRole('searchbox');
    const select = preview.getByRole('combobox');
    await fitsPreview(query);
    await fitsPreview(select);
    expect((await query.boundingBox())!.width).toBeCloseTo((await select.boundingBox())!.width, 0);
    await page.goto(route('multi-select'));
    const option = preview.locator('fieldset fieldset label').first();
    await fitsPreview(option);
    expect((await option.boundingBox())!.height).toBeGreaterThanOrEqual(40);

    await page.goto(route('tabs'));
    const tabs = preview.getByRole('tab');
    await fitsPreview(tabs.last());
    await tabs.first().press('End');
    await expect(preview.locator('[role=tab]:enabled').last()).toBeFocused();
    await fitsPreview(tabs.first());

    for (const id of ['cart-menu', 'quick-access-menu', 'notification-menu']) {
      await page.goto(route(id));
      // All three menus have the same selector. Wait for the new route before using it.
      const entry = componentCatalog.find(component => component.id === id)!;
      await expect(page.locator('main h1')).toHaveText(language === 'en' ? entry.nameEn : entry.nameFa);
      const menu = preview.locator('details.ui-nav');
      const trigger = menu.locator('summary');
      await expect(trigger).toBeVisible();
      await trigger.focus();
      await expect(trigger).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(menu, id).toHaveJSProperty('open', true);
      await fitsPreview(menu.locator('.ui-nav-panel'));
      await fitsPreview(menu.locator('.ui-nav-panel :is(button:enabled,a[href])').first());
    }
  });
}
