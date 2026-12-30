import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: range handles and waterfall remain accessible at narrow widths`, async ({page, pagesBase}) => {
    const open = async (id: string) => {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name=docs-framework]').selectOption(framework);
      if (framework !== 'React') await expect(page.locator(`[data-${framework.toLowerCase()}-component="${id}"]`)).toBeAttached();
    };
    await open('range-slider');
    const group = page.locator('.ref-docs-example .bf-range-slider');
    const lower = group.getByRole('slider', {name: language === 'en' ? 'Minimum' : 'حداقل'});
    const upper = group.getByRole('slider', {name: language === 'en' ? 'Maximum' : 'حداکثر'});
    await expect(lower).toHaveValue('20'); await expect(upper).toHaveValue('70');
    await lower.press('End');
    await expect(lower).toHaveValue('70'); await expect(upper).toHaveValue('70');
    await expect(upper).toHaveAttribute('aria-valuemin', '70');
    await lower.press('Home');
    await expect(lower).toHaveValue('0');
    await expect(upper).toHaveAttribute('aria-valuemin', '0');
    await upper.press('Home');
    await expect(upper).toHaveValue('0');
    await expect(lower).toHaveAttribute('aria-valuemax', '0');
    await upper.press('ArrowUp');
    await expect(upper).toHaveValue('5');
    await expect(lower).toHaveAttribute('aria-valuemax', '5');
    await expect(upper).toHaveAttribute('aria-valuemin', '0');
    await expect(upper).toBeFocused();
    expect(await group.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();

    await open('waterfall-chart');
    const chart = page.locator('.ref-docs-example .bf-waterfall');
    await expect(chart.getByRole('listitem')).toHaveCount(4);
    await expect(chart.locator('[data-kind=decrease]')).toContainText(language === 'en' ? 'Shipped' : 'ارسال');
    await expect(chart.getByRole('listitem').last()).toContainText(language === 'en' ? '115' : '۱۱۵');
    expect(await chart.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
  });
}
