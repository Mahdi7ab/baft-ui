import {expect, test} from '../helpers/pages-fixture';

for (const framework of ['React', 'Vue', 'Angular']) {
  test(`${framework} code and color controls work on a narrow screen`, async ({page, docsUrl}) => {
    await page.setViewportSize({width: 320, height: 720});
    const preview = (id: string) => framework === 'Angular' ? page.locator(`[data-angular-component="${id}"]`)
      : framework === 'Vue' ? page.locator(`[data-vue-component="${id}"]`) : page.locator('.ref-docs-form-example');
    await page.goto(docsUrl('pin-input').replace('lang=fa', 'lang=en'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const code = preview('pin-input').getByRole('textbox', {name:'Verification code'});
    await code.fill('۰۱۲۳۴۵');
    await expect(code).toHaveValue('012345');
    await code.press('Home'); await code.press('Delete');
    await expect(code).toHaveValue('12345');

    await page.goto(docsUrl('color-picker').replace('lang=fa', 'lang=en'));
    await page.locator('header select[name=docs-framework]').selectOption(framework);
    const color = preview('color-picker');
    const swatch = color.getByRole('button', {name:'Select color #0F766E'});
    await swatch.focus(); await swatch.press('Enter');
    await expect(swatch).toHaveAttribute('aria-pressed', 'true');
    const hex = color.getByRole('textbox', {name: 'Hex color'});
    await expect(hex).toHaveValue('#0F766E');
    const prevented = await hex.evaluate(el => {
      const event = new KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true});
      el.dispatchEvent(event); return event.defaultPrevented;
    });
    expect(prevented).toBeFalsy();
    await hex.fill('invalid'); await hex.press('Tab');
    await expect(color.getByRole('alert')).toHaveText('Enter a valid hex color.');
    await hex.fill('#abc');
    expect(await hex.evaluate(el => {
      const event = new KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true, isComposing: true});
      el.dispatchEvent(event); return event.defaultPrevented;
    })).toBeFalsy();
    await hex.press('Enter');
    await expect(hex).toHaveValue('#AABBCC');
    await expect(color.getByRole('alert')).toHaveCount(0);
  });
}
