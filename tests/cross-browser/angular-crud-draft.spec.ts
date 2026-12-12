import {expect, test} from '../helpers/pages-fixture';

// Edit and submit in one browser turn. Separate Playwright actions can let the
// host render between events, masking dropped edits in a controlled form.
test('Angular wizard keeps consecutive edits through immediate Next and Save', async ({page, docsUrl}) => {
  await page.goto(docsUrl('crud-wizard').replace('lang=fa', 'lang=en'));
  const preview = page.locator('[data-angular-component="crud-wizard"]');
  const wizard = preview.locator('baft-crud-wizard');
  await expect(wizard.getByRole('textbox')).toHaveCount(2);
  await wizard.evaluate(node => {
    const [order, recipient] = node.querySelectorAll('input');
    order.value = '001042';
    order.dispatchEvent(new Event('input', {bubbles: true}));
    recipient.value = 'Test Recipient';
    recipient.dispatchEvent(new Event('input', {bubbles: true}));
    node.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
  });
  await expect(wizard.getByText('Step 2 of 2: Shipping details', {exact: true})).toBeFocused();
  await wizard.evaluate(node => {
    const method = node.querySelector('select')!;
    method.selectedIndex = [...method.options].findIndex(option => option.label === 'Post');
    method.dispatchEvent(new Event('change', {bubbles: true}));
    const address = node.querySelector('textarea')!;
    address.value = '12 Test Street';
    address.dispatchEvent(new Event('input', {bubbles: true}));
    node.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
  });
  await expect(preview.locator('pre')).toBeVisible();
  expect(JSON.parse(await preview.locator('pre').innerText())).toEqual({
    orderNumber: '001042', recipient: 'Test Recipient', shippingMethod: 'post', deliveryAddress: '12 Test Street',
  });
});

test('Angular simple form saves the latest text, numeric and multiline values together', async ({page, docsUrl}) => {
  await page.goto(docsUrl('crud-form').replace('lang=fa', 'lang=en'));
  const preview = page.locator('[data-angular-component="crud-form"]');
  const form = preview.locator('baft-crud-simple-form');
  await expect(form.locator('input')).toHaveCount(2);
  await form.evaluate(node => {
    const fields = node.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
    fields.forEach((field, index) => {
      field.value = ['New product', '120000', 'Line 1\nLine 2'][index];
      field.dispatchEvent(new Event('input', {bubbles: true}));
    });
    node.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
  });
  await expect(preview.locator('pre')).toBeVisible();
  expect(JSON.parse(await preview.locator('pre').innerText())).toEqual({
    productName: 'New product', unitPrice: 120000, note: 'Line 1\nLine 2',
  });
});
