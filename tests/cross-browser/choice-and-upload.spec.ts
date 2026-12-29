import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 800}});
const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} labelled choices and file picker (${language})`, async ({page, pagesBase}) => {
    const route = (id: string) => `${pagesBase}?lang=${language}#/docs/components/${id}`;
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    await page.goto(route('choice'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    if (framework !== 'React') await expect(preview.locator(`[data-${framework.toLowerCase()}-component="choice"]`)).toBeAttached();
    const label = preview.locator('label:has(> input:is(.bf-choice, [app-choice]))').first();
    const choice = label.getByRole('checkbox');
    await expect(label).toBeVisible();
    const box = (await label.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(40);
    await label.click({position: {x: 3, y: Math.floor(box.height / 2)}});
    await expect(choice).toBeChecked();
    await choice.press('Space');
    await expect(choice).not.toBeChecked();

    await page.goto(route('file-upload'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    if (framework !== 'React') await expect(preview.locator(`[data-${framework.toLowerCase()}-component="file-upload"]`)).toBeAttached();
    const zone = preview.locator('.bf-file-picker');
    const input = zone.locator('input[type=file]');
    await expect(input).toHaveAccessibleName(language === 'en' ? 'Choose files' : 'انتخاب فایل');
    await expect(zone.locator('.bf-file-picker-hint')).toBeVisible();
    await preview.focus(); await page.keyboard.press('Tab');
    await expect(input).toBeFocused();
    await expect(zone).toHaveCSS('outline-style', 'solid');
    await input.setInputFiles({name: 'receipt.png', mimeType: 'image/png', buffer: image});
    await expect(preview.getByRole('button', {name: language === 'en' ? 'Remove receipt.png' : 'حذف receipt.png'})).toBeVisible();
  });
}
