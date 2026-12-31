import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 720}});

for (const framework of ['Angular', 'React', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: tree, code and split pane interactions`, async ({page, pagesBase}) => {
    await page.addInitScript(() => {
      const state = window as unknown as {copied?: string; rejectCopy?: boolean};
      Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
        writeText: async (text: string) => {
          if (state.rejectCopy) throw Error('Clipboard denied');
          state.copied = text;
        },
      }});
    });
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
      return page.locator(`[data-example="${id}"]`);
    }

    const tree = (await open('tree-view')).getByRole('tree');
    const projects = tree.locator('[data-tree-id="projects"]');
    await expect(projects).toHaveAttribute('aria-expanded', 'true');
    await projects.focus();
    await page.keyboard.press('Shift+ArrowDown');
    await expect(projects).toBeFocused();
    await page.keyboard.press(language === 'fa' ? 'ArrowRight' : 'ArrowLeft');
    await expect(projects).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press(language === 'fa' ? 'ArrowLeft' : 'ArrowRight');
    await expect(projects).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(tree.locator('[data-tree-id="reports"]')).toHaveAttribute('aria-selected', 'true');

    const code = await open('code-block');
    const wrap = code.getByRole('button', {name: language === 'fa' ? 'شکستن خط‌ها' : 'Wrap lines'});
    await wrap.press('Enter');
    await expect(wrap).toHaveAttribute('aria-pressed', 'true');
    await expect(code.locator('pre[data-wrap]')).toBeVisible();
    const copy = code.getByRole('button', {name: language === 'fa' ? 'کپی کد' : 'Copy code'});
    await copy.click();
    await expect(code.getByRole('status')).toHaveText(language === 'fa' ? 'کد کپی شد.' : 'Code copied.');
    expect(await page.evaluate(() => (window as unknown as {copied?: string}).copied)).toBe('const shipment = {\n  id: 1042,\n  status: "ready"\n};');
    await page.evaluate(() => { (window as unknown as {rejectCopy: boolean}).rejectCopy = true; });
    await copy.click();
    await expect(code.getByRole('status')).toHaveText(language === 'fa' ? 'کپی ممکن نشد. متن زیر را برای کپی دستی انتخاب کنید.' : 'Copy failed. Select the text below to copy it.');
    const fallback = code.getByRole('textbox', {name: language === 'fa' ? 'متن کد برای کپی دستی' : 'Source code for manual copying'});
    await expect(fallback).toHaveValue('const shipment = {\n  id: 1042,\n  status: "ready"\n};');
    await expect(fallback).toHaveAttribute('readonly', '');

    const split = await open('split-pane');
    const handle = split.getByRole('separator');
    await expect(handle).toHaveAttribute('aria-valuenow', '40');
    await handle.focus();
    const shortcuts = await handle.evaluate(el => [
      {key: 'ArrowRight', ctrlKey: true}, {key: 'ArrowLeft', altKey: true},
      {key: 'Home', metaKey: true}, {key: 'ArrowRight', isComposing: true},
    ].map(key => el.dispatchEvent(new KeyboardEvent('keydown', {...key, bubbles: true, cancelable: true}))));
    expect(shortcuts).toEqual([true, true, true, true]);
    await expect(handle).toHaveAttribute('aria-valuenow', '40');
    await page.keyboard.press('ArrowRight');
    await expect(handle).toHaveAttribute('aria-valuenow', language === 'fa' ? '38' : '42');
    await page.keyboard.press('Shift+ArrowRight');
    await expect(handle).toHaveAttribute('aria-valuenow', language === 'fa' ? '28' : '52');
    await page.keyboard.press('Home');
    await expect(handle).toHaveAttribute('aria-valuenow', '20');
    await page.keyboard.press('End');
    await expect(handle).toHaveAttribute('aria-valuenow', '80');
    await handle.scrollIntoViewIfNeeded();
    const box = (await split.locator('.bf-split-pane').boundingBox())!;
    const grip = (await handle.boundingBox())!;
    await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * (language === 'fa' ? .4 : .6), grip.y + grip.height / 2);
    await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBeLessThan(70);
    await page.mouse.up();
    const resized = Number(await handle.getAttribute('aria-valuenow'));
    expect(resized).toBeGreaterThan(50);
    expect(resized).toBeLessThan(70);
  });
}
