import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 800}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} chart controls remain easy to operate (${language})`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/chart`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    if (framework === 'React') await expect(preview.locator('[data-angular-component], [data-vue-component]')).toHaveCount(0);
    else await expect(preview.locator(`[data-${framework.toLowerCase()}-component=chart]`)).toBeAttached();
    const labels = preview.locator('.ref-docs-chart-controls label');
    await expect(labels).toHaveCount(3);
    for (const label of await labels.all()) {
      expect((await label.boundingBox())!.height).toBeGreaterThanOrEqual(40);
      const checkbox = label.getByRole('checkbox');
      await checkbox.focus();
      await expect(label).toHaveCSS('outline-style', 'solid');
      const checked = await checkbox.isChecked();
      await checkbox.press('Space');
      await expect(checkbox).toBeChecked({checked: !checked});
    }
  });
}

for (const language of ['en', 'fa']) {
  test(`Vue navigation example controls have usable targets (${language})`, async ({page, pagesBase}) => {
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    for (const [id, selector] of [
      ['menu', 'select.bf-input'], ['cart-menu', 'button.bf-button'],
      ['workspace-menu', 'label:has(input.bf-choice)'], ['platform-admin-page-shell', 'button.bf-button'],
    ]) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption('Vue');
      await expect(preview.locator(`[data-vue-component=${id}]`)).toBeAttached();
      const control = preview.locator(selector).first();
      await expect(control).toBeVisible();
      expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(40);
    }
  });
}
