import {expect, test} from '../helpers/pages-fixture';

test.use({viewport: {width: 320, height: 640}});

for (const framework of ['React', 'Angular', 'Vue']) for (const language of ['en', 'fa'] as const) {
  test(`${framework} ${language}: file actions and member disclosure remain usable`, async ({page, pagesBase}) => {
    async function open(id: string) {
      await page.goto(`${pagesBase}?lang=${language}#/docs/components/${id}`);
      await page.locator('header select[name="docs-framework"]').selectOption(framework);
    }
    await open('file-list');
    const list = page.locator('.bf-file-status-list');
    const retry = list.getByRole('button', {name: language === 'en' ? 'Retry receipt.pdf' : 'تلاش دوباره برای receipt.pdf'});
    const remove = list.getByRole('button', {name: language === 'en' ? 'Remove invoice.pdf' : 'حذف invoice.pdf'});
    await list.evaluate(el => { (el as HTMLElement).style.maxInlineSize = '180px'; });
    const splitWords = await list.locator('button').evaluateAll(buttons => buttons.flatMap(button => {
      const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      const split: string[] = [];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        for (const word of (node.textContent ?? '').matchAll(/\S+/gu)) {
          const range = document.createRange();
          range.setStart(node, word.index!); range.setEnd(node, word.index! + word[0].length);
          if (new Set(Array.from(range.getClientRects(), rect => Math.round(rect.top))).size > 1) split.push(word[0]);
        }
      }
      return split;
    }));
    expect(splitWords).toEqual([]);
    await expect(retry).toBeVisible(); await retry.press('Enter');
    await expect(list.getByRole('progressbar')).toHaveCount(2);
    await expect(list.locator('li').filter({hasText: 'receipt.pdf'})).toBeFocused();
    await remove.press('Space');
    await expect(list.getByText('invoice.pdf', {exact: true})).toHaveCount(0);
    await expect(list.getByRole('button', {name: language === 'en' ? 'Remove receipt.pdf' : 'حذف receipt.pdf'})).toBeFocused();
    await open('avatar-group');
    const summary = page.locator('.bf-avatar-group summary');
    await summary.press('Enter');
    await expect(page.getByText(language === 'en' ? 'Ali Nouri' : 'علی نوری', {exact: true})).toBeVisible();
    await summary.press('Space');
    await expect(page.getByText(language === 'en' ? 'Ali Nouri' : 'علی نوری', {exact: true})).toBeHidden();
  });
}

test('gallery file status preview supports retry and removal', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/gallery`);
  const card = page.locator('.ref-library-items > li').filter({has: page.getByRole('link', {name: 'File Status List', exact: true})});
  await card.locator('summary').scrollIntoViewIfNeeded();
  const list = card.locator('.bf-file-status-list');
  await list.getByRole('button', {name: 'Retry receipt.pdf'}).press('Enter');
  await expect(list.getByRole('progressbar')).toHaveCount(2);
  await list.getByRole('button', {name: 'Remove invoice.pdf'}).press('Space');
  await expect(list.getByText('invoice.pdf', {exact: true})).toHaveCount(0);
});
