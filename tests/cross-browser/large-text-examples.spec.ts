import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 480}});

for (const language of ['en', 'fa'] as const) {
  test(`Angular model values wrap at enlarged text (${language})`, async ({page, pagesBase}) => {
    await page.addInitScript(() => { localStorage.setItem('baft.docs.framework', 'Angular'); });
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/masked-input`);
    await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
    const masked = page.locator('.ref-docs-angular-preview[data-angular-component="masked-input"]');
    const code = masked.locator('[role=status] code');
    await expect(code).toBeVisible();
    const overflow = await code.evaluate(el => {
      const outer = el.closest('.ref-docs-angular-preview')!.getBoundingClientRect();
      const inner = el.getBoundingClientRect();
      return Math.max(outer.left - inner.left, inner.right - outer.right);
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });

  for (const framework of ['Angular', 'React']) {
    test(`${framework} audit options wrap at enlarged text (${language})`, async ({page, pagesBase}) => {
      await page.addInitScript(framework => { localStorage.setItem('baft.docs.framework', framework); }, framework);
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/audit-log-table`);
      await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
      const options = page.locator('.ref-docs-example [role=tabpanel]:not([hidden]) .docs-audit-options');
      await expect(options).toBeVisible();
      const overflow = await options.evaluate(el => {
        const outer = el.getBoundingClientRect();
        return [...el.querySelectorAll('label')].map(label => {
          const inner = label.getBoundingClientRect();
          return Math.max(outer.left - inner.left, inner.right - outer.right);
        });
      });
      expect(Math.max(...overflow)).toBeLessThanOrEqual(1);
      await options.getByRole('checkbox').last().check();
      await expect(options.getByRole('checkbox').last()).toBeChecked();
    });
  }
}
