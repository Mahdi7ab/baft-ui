import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: narrow heatmaps and pagination remain readable`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      return page.locator(`[data-example="${id}"]`);
    }

    const heatmap = await open('heatmap');
    const scroll = heatmap.locator('.bf-heatmap-scroll');
    await expect(heatmap.locator('.bf-heatmap-hint')).toBeVisible();
    await expect(scroll).toHaveAttribute('tabindex', '0');
    const labels = await heatmap.locator('th bdi').evaluateAll(nodes => nodes.map(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return [...new Set([...range.getClientRects()].filter(rect => rect.width > 0).map(rect => Math.round(rect.top)))].length;
    }));
    expect(labels.every(lines => lines === 1)).toBe(true);
    await scroll.focus();
    await page.keyboard.press(language === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect.poll(() => scroll.evaluate(node => Math.abs(node.scrollLeft))).toBeGreaterThan(0);

    const pages = await open('pagination');
    const nav = pages.locator('.bf-pagination');
    const current = nav.locator('[aria-current="page"]');
    await expect(current).toHaveAttribute('aria-label', language === 'en' ? 'Page 5 of 20' : 'صفحهٔ ۵ از ۲۰');
    const geometry = await nav.evaluate(node => {
      const buttons = [...node.querySelectorAll('button')].filter(button => button.getClientRects().length > 0);
      return {tops: [...new Set(buttons.map(button => Math.round(button.getBoundingClientRect().top)))],
        minimum: Math.min(...buttons.map(button => button.getBoundingClientRect().height)),
        wideVisible: !!node.querySelector('[data-page-layout="wide"]:not([hidden])') &&
          [...node.querySelectorAll('[data-page-layout="wide"]')].some(item => item.getClientRects().length > 0)};
    });
    expect(geometry.tops).toHaveLength(1);
    expect(geometry.minimum).toBeGreaterThanOrEqual(32);
    expect(geometry.wideVisible).toBe(false);
    const next = nav.getByRole('button', {name: language === 'en' ? 'Next page' : 'صفحهٔ بعد'});
    await next.press('Enter');
    await expect(current).toHaveText(language === 'en' ? '6' : '۶');

    await page.setViewportSize({width: 1280, height: 800});
    await expect(nav.locator('[data-page-layout="wide"]').first()).toBeVisible();
    await expect(current).toHaveAttribute('aria-label', language === 'en' ? 'Page 6 of 20' : 'صفحهٔ ۶ از ۲۰');
  });
}
