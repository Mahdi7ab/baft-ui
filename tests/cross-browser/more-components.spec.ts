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
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(language === 'en' ? /already been added/ : /قبلاً اضافه/);
    await input.fill(''); await input.press('Backspace');
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    await expect(tags.getByRole('button', {name: /New tag/})).toHaveCount(0);
    await input.fill('Blurred tag');
    await page.locator('header select[name="docs-framework"]').focus();
    const blurred = tags.getByRole('button', {name: /Blurred tag/});
    await expect(blurred).toBeVisible();
    await blurred.focus(); await blurred.press('Enter');
    await expect(blurred).toHaveCount(0);
    await expect(tags.getByRole('button', {name: language === 'en' ? /Remove/ : /حذف/}).last()).toBeFocused();

    const tooltip = await open('tooltip');
    const trigger = tooltip.getByRole('button');
    await trigger.focus(); await expect(tooltip.getByRole('tooltip')).toBeVisible();
    await page.keyboard.press('Escape'); await expect(tooltip.getByRole('tooltip')).toBeHidden();
    await trigger.blur(); await trigger.hover(); await expect(tooltip.getByRole('tooltip')).toBeVisible();
    await page.evaluate(() => {
      const input = document.createElement('input'); input.setAttribute('aria-label', 'Other search');
      Object.assign(input.style, {position: 'fixed', left: '0', bottom: '0'});
      input.addEventListener('keydown', event => {if (event.key === 'Escape') {input.value = ''; event.stopPropagation();}});
      document.body.append(input);
    });
    const search = page.getByRole('textbox', {name: 'Other search'});
    await search.fill('query'); await page.keyboard.press('Escape');
    await expect(search).toHaveValue(''); await expect(tooltip.getByRole('tooltip')).toBeHidden();
    await search.evaluate(input => input.remove());
    await trigger.click(); await expect(trigger).toBeFocused();
    await expect(tooltip.getByRole('tooltip')).toBeVisible();
    await trigger.evaluate(button => {
      const wrapper = button.closest<HTMLElement>('.bf-tooltip')!;
      Object.assign(wrapper.style, {position: 'fixed', right: '4px', top: 'calc(100vh - 45px)'});
      window.dispatchEvent(new Event('resize'));
    });
    const tip = tooltip.getByRole('tooltip');
    await expect(tip).toHaveAttribute('data-side', 'top');
    const bounds = await tip.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(7);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(313);

    const alert = await open('alert');
    await expect(alert.getByRole('status')).toBeVisible();
    await alert.getByRole('button').press('Enter');
    await expect(alert.locator('.bf-alert')).toHaveCount(0);
  });
}
