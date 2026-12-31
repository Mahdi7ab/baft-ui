import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) for (const lang of ['en', 'fa'] as const) {
  test(`${framework} ${lang}: treemap labels fit narrow tiles`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${lang}#/docs/components/treemap`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const treemap = page.locator('.ref-docs-example .bf-treemap');
    await expect(treemap).toBeVisible();
    const labels = await treemap.locator('.bf-treemap__label > strong').evaluateAll(nodes => nodes
      .filter(node => node.getClientRects().length > 0).map(node => ({width: node.clientWidth, scroll: node.scrollWidth,
        height: node.clientHeight, content: node.scrollHeight})));
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(label.scroll).toBeLessThanOrEqual(label.width + 1);
      expect(label.content).toBeLessThanOrEqual(label.height + 1);
    }
    await treemap.locator('summary').press('Enter');
    await expect(treemap.getByRole('table')).toBeVisible();
  });
}
