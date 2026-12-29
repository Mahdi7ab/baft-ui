import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 480}});

for (const language of ['en', 'fa'] as const) {
  test(`Angular action buttons fit enlarged text (${language})`, async ({page, pagesBase}) => {
    await page.addInitScript(() => { localStorage.setItem('baft.docs.framework', 'Angular'); });
    for (const id of ['message-box', 'skeleton', 'busy-indicator', 'notification-details-dialog', 'notification-menu', 'platform-admin-page-shell']) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
      const preview = page.locator(`.ref-docs-angular-preview[data-angular-component="${id}"]`);
      const button = preview.locator('button[data-variant][data-size]').first();
      await expect(button).toBeVisible();
      const overflow = await button.evaluate(el => {
        const outer = el.closest('.ref-docs-angular-preview')!.getBoundingClientRect();
        const inner = el.getBoundingClientRect();
        return [outer.left - inner.left, inner.right - outer.right];
      });
      expect(Math.max(...overflow), id).toBeLessThanOrEqual(1);
      if (id === 'message-box') {
        await button.click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(button).toBeFocused();
      }
    }
  });
}
