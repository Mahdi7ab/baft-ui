import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: vertical chart labels wrap in their own columns`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/chart`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const axis = page.locator('.ref-docs-example .bf-chart-axis-x');
    await expect(axis).toBeVisible();
    await axis.locator('span').first().evaluate((node, language) => {
      node.textContent = language === 'en' ? 'A very long category label' : 'عنوان بلند و چندبخشی دسته‌بندی';
    }, language);
    const labels = await axis.locator('span').evaluateAll(nodes => nodes.map(node => {
      const style = getComputedStyle(node), rect = node.getBoundingClientRect();
      return {position: style.position, whiteSpace: style.whiteSpace, left: rect.left, right: rect.right,
        height: rect.height, lineHeight: parseFloat(style.lineHeight), overflow: node.scrollWidth - node.clientWidth};
    }));
    expect(labels.length).toBeGreaterThan(1);
    expect(labels.every(label => label.position === 'static' && label.whiteSpace === 'normal' && label.overflow <= 1)).toBeTruthy();
    expect(labels[0].height).toBeGreaterThan(labels[0].lineHeight * 1.5);
    const ordered = labels.sort((a, b) => a.left - b.left);
    expect(ordered.every((label, index) => !index || label.left >= ordered[index - 1].right - 1)).toBeTruthy();
  });
}
