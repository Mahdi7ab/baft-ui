import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: comparison charts remain readable at narrow widths`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    }
    await open('funnel-chart');
    const funnel = page.locator('.ref-docs-example .bf-funnel');
    await expect(funnel.getByRole('listitem')).toHaveCount(4);
    await expect(funnel.getByRole('listitem').last()).toContainText(language === 'en' ? 'Orders' : 'سفارش');
    await expect(funnel.getByRole('listitem').last()).toContainText(language === 'en' ? '20%' : '۲۰٪');
    const widths = await funnel.locator('.bf-funnel__track').evaluateAll(nodes => nodes.map(node =>
      (node.firstElementChild!.getBoundingClientRect().width / node.getBoundingClientRect().width) * 100));
    expect(widths[0]).toBeGreaterThan(98); expect(widths[3]).toBeGreaterThan(19); expect(widths[3]).toBeLessThan(21);
    expect(await funnel.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();

    await open('bullet-chart');
    const bullet = page.locator('.ref-docs-example .bf-bullet');
    await expect(bullet.getByRole('definition')).toHaveCount(3);
    await expect(bullet.getByRole('listitem')).toHaveCount(3);
    await expect(bullet).toContainText(language === 'en' ? 'Target' : 'هدف');
    await expect(bullet.locator('.bf-bullet__target')).toBeAttached();
    expect(await bullet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}
