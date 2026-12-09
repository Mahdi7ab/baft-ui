import type {Page} from '@playwright/test';
import {test, expect} from '../helpers/angular-host-fixture';

test.use({viewport: {width: 320, height: 800}});

const reference = 'TEST-42';
const pickupLocation = 'Central depot';
const savedDraft = `Saved draft ${reference} (saves: 1)`;

async function openWizard(page: Page, angularHostUrl: string) {
  await page.goto(angularHostUrl);
  const host = page.locator('[data-host-crud-wizard]');
  await expect(host.getByRole('heading', {name: 'Edit delivery draft', exact: true})).toBeVisible();
  const wizard = host.locator('baft-crud-wizard');
  const button = (name: string) => wizard.getByRole('button', {name, exact: true});
  return {
    order: wizard.getByRole('textbox', {name: /^Order reference\s*\*?$/}),
    method: wizard.getByRole('combobox', {name: /^Delivery method\s*\*?$/}),
    pickup: wizard.getByRole('textbox', {name: /^Pickup location\s*\*?$/}),
    next: button('Next'),
    back: button('Back'),
    save: button('Save'),
    orderStep: wizard.getByText('Step 1 of 2: Order', {exact: true}),
    deliveryStep: wizard.getByText('Step 2 of 2: Delivery', {exact: true}),
    summary: host.getByRole('region', {name: 'Fix the following errors', exact: true}),
    status: host.getByRole('status').filter({hasText: 'Saved draft'}),
  };
}

test('Angular CRUD wizard validates required fields, moves focus, and preserves the draft across Back', async ({page, angularHostUrl}) => {
  const {order, method, pickup, next, back, save, orderStep, deliveryStep, summary, status} =
    await openWizard(page, angularHostUrl);
  const error = (label: string) => summary.getByRole('button', {name: `${label}: Required`, exact: true});

  await expect(orderStep).toBeVisible();
  await order.fill('');
  await next.press('Enter');
  await expect(orderStep).toBeVisible();
  await expect(summary).toBeFocused();
  expect(await summary.evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(await summary.evaluate(el => el.clientWidth));
  await error('Order reference').press('Enter');
  await expect(order).toBeFocused();
  await expect(order).toHaveAttribute('aria-invalid', 'true');
  await expect(order).toHaveAccessibleDescription('Required');

  await order.fill(reference);
  await next.press('Enter');
  await expect(deliveryStep).toBeFocused();
  await expect(summary).toBeHidden();
  await method.selectOption({label: 'Choose…'});
  await expect(pickup).toBeHidden();
  await save.press('Enter');
  await expect(summary).toBeFocused();
  await error('Delivery method').press('Enter');
  await expect(method).toBeFocused();
  await expect(method).toHaveAccessibleDescription('Required');
  await expect(error('Pickup location')).toBeHidden();
  await expect(status).toHaveCount(0);

  await method.selectOption({label: 'Courier'});
  await expect(pickup).toBeHidden();
  await method.selectOption({label: 'Pickup'});
  await pickup.fill('');
  await save.press('Enter');
  await expect(deliveryStep).toBeVisible();
  await expect(summary).toBeFocused();
  await error('Pickup location').press('Enter');
  await expect(pickup).toBeFocused();
  await expect(pickup).toHaveAttribute('aria-invalid', 'true');
  await expect(pickup).toHaveAccessibleDescription('Required');
  await expect(status).toHaveCount(0);

  await pickup.fill(pickupLocation);
  await back.press('Enter');
  await expect(orderStep).toBeFocused();
  await expect(order).toHaveValue(reference);
  await expect(summary).toBeHidden();
  await next.press('Enter');
  await expect(deliveryStep).toBeFocused();
  await expect(method.locator('option:checked')).toHaveText('Pickup');
  await expect(pickup).toHaveValue(pickupLocation);
  await expect(status).toHaveCount(0);
});

for (const activation of ['rapid Save clicks', 'Enter in the final field'] as const) {
  test(`Angular CRUD wizard saves exactly once with ${activation}`, async ({page, angularHostUrl}) => {
    const {order, method, pickup, next, back, save, status} = await openWizard(page, angularHostUrl);
    await order.fill(reference);
    await next.press('Enter');
    await method.selectOption({label: 'Pickup'});
    await pickup.fill(pickupLocation);
    await expect(save).toBeEnabled();
    await expect(status).toHaveCount(0);

    if (activation === 'rapid Save clicks') {
      // Queue both activations in one turn, without waiting for the host to render its busy state.
      await save.evaluate((button: HTMLButtonElement) => {
        button.click();
        button.click();
      });
    } else {
      await pickup.press('Enter');
    }

    await expect(save).toBeDisabled();
    await expect(back).toBeDisabled();
    await expect(method).toBeDisabled();
    await expect(pickup).toBeDisabled();
    await expect(status).toHaveText(savedDraft);
    await expect(status).toBeFocused();
  });
}
