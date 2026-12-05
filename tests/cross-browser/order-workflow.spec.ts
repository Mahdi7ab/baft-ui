import {expect, test} from '@playwright/test';
import {startOrderWorkflowServer} from '../helpers/order-workflow-server';

let server: Awaited<ReturnType<typeof startOrderWorkflowServer>> | undefined;

test.use({viewport: {width: 360, height: 800}});

test.beforeAll(async ({}, testInfo) => {
  testInfo.setTimeout(60_000);
  server = await startOrderWorkflowServer();
});

test.afterAll(async () => {
  await server?.close();
});

for (const adapter of ['React', 'Angular', 'Vue']) {
  test(`${adapter} standalone RTL order: validate, recover, and register two orders by keyboard`, async ({page}) => {
    await page.goto(`${server!.base}workflows/${adapter.toLowerCase()}/`);
    const main = page.getByRole('main');
    const recipient = main.getByRole('textbox', {name: /^نام گیرنده/});
    const quantity = main.getByRole('textbox', {name: /^تعداد/});
    const summary = main.getByRole('region', {name: 'لطفاً خطاهای فرم را برطرف کنید'});
    const stockMessage = /۵ عدد موجود است؛ تعداد را کم کنید/;
    const stockAction = summary.getByRole('button', {name: stockMessage});
    const recipientName = 'سارا احمدی';
    const failure = main.getByRole('heading', {name: 'ثبت سفارش موقتاً ممکن نیست'});
    const retry = main.getByRole('button', {name: 'تلاش دوباره', exact: true});
    const success = main.getByRole('heading', {name: 'سفارش ثبت شد'});
    const viewReceipt = main.getByRole('button', {name: 'مشاهدهٔ نتیجه', exact: true});
    const receiptTitle = main.getByRole('heading', {name: 'جزئیات سفارش ثبت‌شده'});
    const receipt = main.getByRole('definition');

    async function activateNext(button: typeof retry) {
      await page.keyboard.press('Tab');
      await expect(button).toBeFocused();
      await page.keyboard.press('Enter');
    }

    async function openReceipt() {
      await expect(success).toBeFocused();
      await activateNext(viewReceipt);
      await expect(receiptTitle).toBeFocused();
    }

    await expect(main.getByRole('heading', {name: 'ثبت سفارش', level: 1})).toBeVisible();
    await expect(main).toHaveCSS('direction', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');

    await test.step('Submit an empty form and jump from the summary to the first field', async () => {
      await page.keyboard.press('Tab');
      await expect(recipient).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(summary).toBeFocused();
      await expect(summary.getByRole('listitem')).toHaveCount(2);
      const recipientError = /نام گیرنده باید بین ۲ تا ۸۰ نویسه باشد/;
      await expect(recipient).toHaveAccessibleDescription(recipientError);
      await expect(quantity).toHaveAccessibleDescription(/تعداد را به‌صورت عددی بین ۱ تا ۹۹ وارد کنید/);
      await activateNext(summary.getByRole('button', {name: recipientError}));
      await expect(recipient).toBeFocused();
    });

    await test.step('Submit a valid Persian-digit quantity that exceeds stock', async () => {
      await page.keyboard.insertText(recipientName);
      await page.keyboard.press('Tab');
      await expect(quantity).toBeFocused();
      await page.keyboard.insertText('۶');
      await page.keyboard.press('Enter');

      await expect(summary).toBeFocused();
      await expect(summary.getByRole('listitem')).toHaveCount(1);
      await expect(stockAction).toBeVisible();
      await expect(quantity).toHaveAttribute('aria-invalid', 'true');
      await expect(quantity).toHaveAccessibleDescription(stockMessage);
      await expect(recipient).not.toHaveAttribute('aria-invalid', 'true');
      await expect(recipient).toHaveValue(recipientName);
      await expect(quantity).toHaveValue('۶');
      await expect(recipient).toBeEditable();
      await expect(quantity).toBeEditable();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    });

    await test.step('Activate the summary action and correct the retained draft', async () => {
      await page.keyboard.press('Tab');
      await expect(stockAction).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(quantity).toBeFocused();
      await page.keyboard.press('ControlOrMeta+A');
      await page.keyboard.insertText('۲');
      await expect(quantity).toHaveValue('۲');
      await expect(summary).toBeHidden();
      await expect(quantity).not.toHaveAttribute('aria-invalid', 'true');
      await expect(quantity).not.toHaveAccessibleDescription(stockMessage);
      await page.keyboard.press('Enter');
    });

    await test.step('Keep both values read-only after temporary failure and retry', async () => {
      await expect(failure).toBeFocused();
      await expect(recipient).toHaveValue(recipientName);
      await expect(quantity).toHaveValue('۲');
      for (const field of [recipient, quantity]) {
        await expect(field).toBeEnabled();
        await expect(field).not.toBeEditable();
      }

      await activateNext(retry);
    });

    await test.step('Open the first receipt and verify the submitted order', async () => {
      await openReceipt();
      await expect(receipt).toHaveText(['ORD-1042', recipientName, 'دفتر برنامه‌ریزی هفتگی', '۲']);
    });

    await test.step('Reset the form and register an independent second order', async () => {
      await activateNext(main.getByRole('button', {name: 'ثبت سفارش دیگر', exact: true}));
      await expect(recipient).toBeFocused();
      await expect(receiptTitle).toBeHidden();
      await expect(summary).toBeHidden();
      for (const field of [recipient, quantity]) {
        await expect(field).toHaveValue('');
        await expect(field).toBeEditable();
        await expect(field).not.toHaveAttribute('aria-invalid', 'true');
      }

      const secondRecipient = 'رضا کریمی';
      await page.keyboard.insertText(secondRecipient);
      await page.keyboard.press('Tab');
      await expect(quantity).toBeFocused();
      await page.keyboard.insertText('٣');
      await page.keyboard.press('Enter');
      await expect(failure).toBeFocused();
      await activateNext(retry);
      await openReceipt();
      await expect(receipt).toHaveText(['ORD-1043', secondRecipient, 'دفتر برنامه‌ریزی هفتگی', '۳']);
    });
  });
}
