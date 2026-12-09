import type {Page} from '@playwright/test';
import {test, expect} from '../helpers/angular-host-fixture';

test.use({viewport: {width: 320, height: 720}});

async function exerciseLostResponse(page: Page, angularHostUrl: string, input: 'keyboard' | 'touch') {
  await page.goto(angularHostUrl);
  const transfer = page.getByRole('region', {name: 'Practice transfer', exact: true});
  const source = transfer.getByRole('combobox', {name: 'From account', exact: true});
  const destination = transfer.getByRole('combobox', {name: 'To account', exact: true});
  const amount = transfer.getByRole('textbox', {name: 'Amount (USD)', exact: true});
  const button = (name: string) => transfer.getByRole('button', {name, exact: true});
  const reference = transfer.locator('[data-transfer="reference"]');
  const review = button('Review transfer');
  const retry = button('Retry same mock transfer');
  const expectStage = async (name: string) => {
    const heading = transfer.getByRole('heading', {name, exact: true, level: 3});
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
    return heading;
  };
  const expectCounts = async (attempts: number, registrations: number) => {
    await expect(transfer).toHaveAttribute('data-requests', String(attempts));
    await expect(transfer).toHaveAttribute('data-registrations', String(registrations));
  };
  const expectSummary = async () => {
    await expect(transfer.locator('dd[data-transfer]')).toHaveText([
      'Everyday account', 'Reserve account', '9007199254740993.99 USD', '1.25 USD', '9007199254740995.24 USD',
    ]);
    expect(await transfer.evaluate(node => node.scrollWidth)).toBeLessThanOrEqual(await transfer.evaluate(node => node.clientWidth));
  };
  const activate = async (control: ReturnType<typeof button>) => {
    if (input === 'touch') {
      await control.tap();
    } else {
      await control.focus();
      await page.keyboard.press('Enter');
    }
  };

  await expect(amount).toHaveAccessibleDescription(/enter a positive amount.*sample fee is 1\.25 USD/i);
  await source.selectOption('everyday');
  await destination.selectOption('reserve');
  await amount.fill('9007199254740993.99');
  if (input === 'keyboard') {
    await expect(amount).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(review).toBeFocused();
    await page.keyboard.press('Enter');
  } else {
    await review.tap();
  }
  await expectStage('Review transfer');
  await expectSummary();
  await expectCounts(0, 0);

  await activate(button('Confirm mock transfer'));
  await expectStage('Awaiting mock response');
  await expectCounts(1, 1);
  await expect(reference).toHaveCount(0);
  await activate(button('Simulate a lost response'));

  const unknown = await expectStage('Mock transfer status unknown');
  await expect(unknown).toHaveAccessibleDescription(/no response was received.*may already be recorded.*same transfer/i);
  await expect(transfer.getByRole('button')).toHaveCount(1);
  await expect(retry).toBeEnabled();
  await expect(reference).toHaveCount(0);
  await expectCounts(1, 1);
  await expectSummary();

  if (input === 'keyboard') {
    await page.keyboard.press('Tab');
    await expect(retry).toBeFocused();
    await page.keyboard.press('Enter');
  } else {
    await retry.tap();
  }
  await expectStage('Awaiting mock response');
  await expectCounts(2, 1);
  await expect(retry).toHaveCount(0);
  await expect(reference).toHaveCount(0);
  await expectSummary();

  await activate(button('Deliver mock response'));
  await expectStage('Mock transfer receipt');
  await expect(reference).toHaveText('DEMO-1');
  await expectCounts(2, 1);
  await expectSummary();
}

test('Angular transfer retries a lost response using the keyboard', async ({page, angularHostUrl}) => {
  await exerciseLostResponse(page, angularHostUrl, 'keyboard');
});

test.describe('emulated touch', () => {
  test.use({hasTouch: true});

  test('Angular transfer retries a lost response using taps', async ({page, angularHostUrl}) => {
    await exerciseLostResponse(page, angularHostUrl, 'touch');
  });
});
