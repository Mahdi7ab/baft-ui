import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: new controls support keyboard interaction`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      return page.locator(`[data-example="${id}"]`);
    }
    const toggle = (await open('switch')).getByRole('switch');
    await expect(toggle).not.toBeChecked();
    await toggle.focus(); await page.keyboard.press('Space');
    await expect(toggle).toBeChecked();

    const slider = (await open('slider')).getByRole('slider');
    await expect(slider).toHaveValue('35');
    await slider.focus(); await page.keyboard.press('End');
    await expect(slider).toHaveValue('100');
    await page.keyboard.press('Home'); await expect(slider).toHaveValue('0');

    const pages = await open('pagination');
    const next = pages.getByRole('button', {name: language === 'en' ? 'Next page' : 'صفحهٔ بعد'});
    await next.press('Enter');
    await expect(pages.locator('[aria-current="page"]')).toHaveText(language === 'en' ? '6' : '۶');
    await pages.getByRole('button', {name: language === 'en' ? 'Page 20' : 'صفحهٔ ۲۰', exact: true}).click();
    await expect(pages.locator('[aria-current="page"]')).toHaveText(language === 'en' ? '20' : '۲۰');
    const previous = pages.getByRole('button', {name: language === 'en' ? 'Previous page' : 'صفحهٔ قبل'});
    await previous.press('Enter');
    await expect(pages.locator('[aria-current="page"]')).toHaveText(language === 'en' ? '19' : '۱۹');
    await next.press('Enter');
    await expect(next).toBeFocused(); await expect(next).toBeDisabled();
    await pages.getByRole('button', {name: language === 'en' ? 'Page 1' : 'صفحهٔ ۱', exact: true}).click();
    await expect(pages.locator('[aria-current="page"]')).toHaveText(language === 'en' ? '1' : '۱');
    await next.press('Enter');
    await expect(pages.locator('[aria-current="page"]')).toHaveText(language === 'en' ? '2' : '۲');
    await previous.press('Enter');
    await expect(previous).toBeFocused(); await expect(previous).toBeDisabled();

    const ring = await open('progress-ring');
    await expect(ring.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '65');
    await ring.getByRole('button').press('Enter');
    await expect(ring.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '70');
  });
}
