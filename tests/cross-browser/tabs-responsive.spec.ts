import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa']) {
  test(`${framework} reveals a changed tab in a narrow strip (${language})`, async ({page, pagesBase}) => {
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/tabs`);
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const preview = page.locator('.ref-docs-example > [role=tabpanel]:not([hidden])');
    if (framework === 'React') await expect(preview.locator('[data-angular-component], [data-vue-component]')).toHaveCount(0);
    else await expect(preview.locator(`[data-${framework.toLowerCase()}-component=tabs]`)).toBeAttached();
    const list = preview.locator('.bf-tabs');
    await expect(list).toBeVisible();
    await page.addStyleTag({content: `
      .ref-docs-example [role=tabpanel] .bf-tabs { inline-size: 112px !important; flex-wrap: nowrap !important; }
      .ref-docs-example [role=tabpanel] .bf-tabs [role=tab] { flex: 0 0 auto !important; }
    `});
    const frames = () => page.evaluate(() => new Promise<void>(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    const selectedVisible = () => list.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      const selected = element.querySelector('[aria-selected=true]')!.getBoundingClientRect();
      return selected.left >= bounds.left - 1 && selected.right <= bounds.right + 1;
    });
    await frames();
    const last = list.locator('[role=tab]:enabled').last();
    await last.evaluate(element => (element as HTMLButtonElement).click());
    await expect(last).toHaveAttribute('aria-selected', 'true');
    await expect.poll(selectedVisible).toBe(true);
    expect(await list.evaluate(element => Math.abs(element.scrollLeft))).toBeGreaterThan(0);
    await list.evaluate(element => {
      (element as HTMLElement).style.overflowAnchor = 'none';
      (element.querySelector('[role=tab]') as HTMLElement).style.minInlineSize = '100px';
    });
    await frames();
    await expect.poll(selectedVisible).toBe(true);
    await list.evaluate(element => {element.scrollLeft = 0;});
    await frames();
    expect(await selectedVisible()).toBe(false);
  });
}
