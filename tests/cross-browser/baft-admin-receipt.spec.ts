import {expect, test} from '../helpers/pages-fixture';

test('only the simulated tracking ID is copied and only the selected receipt prints', async ({page, pagesBase}) => {
  const writes: string[] = [];
  let prints = 0;
  await page.exposeFunction('captureWrite', (text: string) => { writes.push(text); });
  await page.exposeFunction('capturePrint', () => { prints++; });
  await page.goto(`${pagesBase}?lang=en#/baft-admin/transactions`);
  await page.evaluate(() => {
    const stub = window as Window & typeof globalThis & {captureWrite: Clipboard['writeText']; capturePrint: () => void};
    Object.defineProperty(navigator, 'clipboard', {value: {writeText: stub.captureWrite}});
    window.print = stub.capturePrint;
  });
  const open = page.getByRole('button', {name: 'Receipt for DEMO-1007', exact: true});
  await open.press('Enter');
  const panel = page.getByRole('region', {name: 'Sample receipt', exact: true});
  await expect(panel.getByRole('heading')).toBeFocused();
  await page.keyboard.press('Tab');
  const copy = panel.getByRole('button', {name: 'Copy tracking ID', exact: true});
  await expect(copy).toBeFocused();
  await copy.press('Enter');
  await expect(panel.getByRole('status')).toHaveText('Tracking ID copied.');
  expect(writes).toEqual(['DEMO-1007']);
  await panel.getByRole('button', {name: 'Print receipt', exact: true}).press('Enter');
  await expect.poll(() => prints).toBe(1);

  await page.emulateMedia({media: 'print'});
  await expect(page.locator('body')).toHaveText([
    'Sample receipt', 'BaftAdmin · Simulation only. No money was transferred.',
    'Tracking ID DEMO-1007', 'Date 2026-12-07', 'Status Needs review',
    'Masked destination •••• 0042', 'Amount (IRR) 350000',
  ].join(' '), {useInnerText: true});
  await expect(page.locator('nav:visible, table:visible, button:visible, input:visible, select:visible, a:visible')).toHaveCount(0);
  await page.emulateMedia({media: 'screen'});
  await panel.getByRole('button', {name: 'Close receipt', exact: true}).press('Enter');
  await expect(open).toBeFocused();
  await page.emulateMedia({media: 'print'});
  await expect(page.getByRole('table', {name: 'Transactions', exact: true})).toBeVisible();
});

test('Persian mobile receipts offer a selected, read-only fallback for denied and unavailable clipboard access', async ({page, pagesBase}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(`${pagesBase}?lang=fa#/baft-admin/reports`);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
      writeText: async () => { throw new Error('private clipboard error'); },
    }});
  });
  const panel = page.getByRole('region', {name: 'رسید نمونه', exact: true});
  for (const id of ['DEMO-1008', 'DEMO-1007']) {
    await page.getByRole('button', {name: `رسید برای ${id}`, exact: true}).press('Enter');
    await expect(panel.getByRole('status')).toBeEmpty();
    await panel.getByRole('button', {name: 'کپی شناسه پیگیری', exact: true}).press('Enter');
    const manual = panel.getByRole('textbox', {name: 'شناسه پیگیری برای کپی دستی', exact: true});
    await expect(manual).toBeFocused();
    await expect(manual).toHaveAccessibleDescription(/کپی خودکار انجام نشد/);
    await expect(manual).toHaveValue(id);
    await expect(manual).toHaveAttribute('readonly', '');
    await expect(manual).toHaveAttribute('dir', 'ltr');
    expect(await manual.evaluate((input: HTMLInputElement) => input.value.slice(input.selectionStart!, input.selectionEnd!))).toBe(id);
    await expect(panel).not.toContainText('private clipboard error');
    await expect(panel.getByRole('button', {name: 'چاپ رسید', exact: true})).toBeVisible();
    await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', {value: undefined, configurable: true}); });
  }
  await page.emulateMedia({media: 'print'});
  await expect(page.locator('body')).toHaveText(/رسید آزمایشی است.*DEMO-1007.*نیازمند بررسی.*•••• 0042.*ریال.*350000/s, {useInnerText: true});
  await expect(page.locator('body')).not.toContainText(/DEMO-1008|کپی خودکار|استودیو|کهربا/, {useInnerText: true});
  await expect(page.locator('input:visible, button:visible')).toHaveCount(0);
});

test('a late clipboard error cannot move focus or show feedback on a different receipt', async ({page, pagesBase}) => {
  await page.goto(`${pagesBase}?lang=en#/baft-admin/transactions`);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {
      writeText: () => new Promise<void>((_, reject) => {
        window.addEventListener('deny-copy', () => reject(new Error('Denied')), {once: true});
      }),
    }});
  });
  await page.getByRole('button', {name: 'Receipt for DEMO-1008', exact: true}).press('Enter');
  const panel = page.getByRole('region', {name: 'Sample receipt', exact: true});
  const copy = panel.getByRole('button', {name: 'Copy tracking ID', exact: true});
  await copy.press('Enter');
  await expect(panel.getByRole('status')).toHaveText('Copying tracking ID…');
  await expect(copy).toBeDisabled();
  await page.getByRole('button', {name: 'Receipt for DEMO-1007', exact: true}).press('Enter');
  await expect(panel).toContainText('DEMO-1007');
  await page.evaluate(() => window.dispatchEvent(new Event('deny-copy')));
  await expect(panel.getByRole('heading')).toBeFocused();
  await expect(panel.getByRole('status')).toBeEmpty();
  await expect(panel.getByRole('textbox')).toHaveCount(0);
  await expect(copy).toBeEnabled();
});
