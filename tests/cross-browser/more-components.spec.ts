import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});
for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: alerts, segments, tags and tooltips`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      return page.locator(`[data-example="${id}"]`);
    }
    const segments = await open('segmented-control');
    const radios = segments.getByRole('radio');
    await expect(radios.first()).toBeChecked();
    await radios.first().focus(); await page.keyboard.press(language === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect(radios.nth(1)).toBeChecked();

    const tags = await open('tag-input');
    const input = tags.getByRole('textbox');
    await input.fill('New tag'); await input.press('Enter');
    await expect(tags.getByRole('button', {name: /New tag/})).toBeVisible();
    await input.fill('new tag'); await input.press('Enter');
    await expect(tags.getByRole('status')).toContainText(language === 'en' ? 'already' : 'قبلاً');
    await input.fill(''); await input.press('Backspace');
    await expect(tags.getByRole('button', {name: /New tag/})).toHaveCount(0);

    const tooltip = await open('tooltip');
    const trigger = tooltip.getByRole('button');
    await trigger.focus(); await expect(tooltip.getByRole('tooltip')).toBeVisible();
    await page.keyboard.press('Escape'); await expect(tooltip.getByRole('tooltip')).toBeHidden();
    await trigger.blur(); await trigger.hover(); await expect(tooltip.getByRole('tooltip')).toBeVisible();
    await page.keyboard.press('Escape'); await expect(tooltip.getByRole('tooltip')).toBeHidden();
    await trigger.click(); await expect(trigger).toBeFocused();
    await expect(tooltip.getByRole('tooltip')).toBeVisible();

    const alert = await open('alert');
    await expect(alert.getByRole('status')).toBeVisible();
    await alert.getByRole('button').press('Enter');
    await expect(alert.locator('.bf-alert')).toHaveCount(0);
  });
}
