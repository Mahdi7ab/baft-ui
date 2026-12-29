import {expect, test} from '../helpers/pages-fixture';

test('loads the built grid docs under the Pages prefix', async ({page, docsUrl, pagesBase}) => {
  const assetFailures: string[] = [];
  page.on('response', response => {
    if (new URL(response.url()).pathname.includes('/assets/') &&
      (!response.url().startsWith(`${pagesBase}assets/`) || response.status() >= 400)) {
      assetFailures.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.addInitScript(() => {
    localStorage.setItem('baft.workbench.theme', 'light');
    localStorage.setItem('baft.workbench.direction', 'ltr');
  });
  await page.goto(docsUrl('data-grid'));
  await expect(page.locator('.ref-app')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('.ref-app > .bf-shell')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('heading', {name: 'گرید داده', level: 1})).toBeVisible();
  const example = page.locator('.ref-docs-example');
  const table = example.getByRole('table', {name: 'مرسوله‌های نمونه'});
  await expect(table).toContainText('تهران');
  await example.locator('.bf-grid-filters summary').click();
  await example.getByRole('searchbox', {name: 'فیلتر شهر مقصد', exact: true}).fill('رشت');
  await expect(table).toContainText('رشت');
  await expect(table).not.toContainText('تهران');
  expect(assetFailures).toEqual([]);
});

test.describe('narrow RTL', () => {
  test.use({viewport: {width: 390, height: 844}});
  test('moves focus and selection through the docs tabs by keyboard', async ({page, docsUrl}) => {
    await page.goto(docsUrl('crud-form'));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('.ref-app > .bf-shell')).toHaveAttribute('data-theme', 'dark');
    const example = page.locator('.ref-docs-example');
    const preview = example.getByRole('tab', {name: 'پیش‌نمایش'});
    const code = example.getByRole('tab', {name: 'کد', exact: true});
    await expect(preview).toHaveCSS('direction', 'rtl');
    await expect(preview).toHaveAttribute('aria-selected', 'true');
    await preview.press('ArrowLeft');
    await expect(code).toBeFocused();
    await expect(code).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('ArrowRight');
    await expect(preview).toBeFocused();
    await expect(example.getByRole('tabpanel', {name: 'پیش‌نمایش'})).toBeVisible();
    await expect(example.getByRole('tabpanel', {name: 'پیش‌نمایش'}).locator('form')).toBeVisible();
  });
});

test('opens the workspace launcher and follows a destination by keyboard', async ({page, pagesBase, browserName}) => {
  await page.goto(`${pagesBase}#/demo`);
  const launcher = page.getByRole('button', {name: 'Baft apps'});
  const panel = page.getByRole('navigation', {name: 'Baft apps'});
  await expect(launcher).toHaveAttribute('aria-expanded', 'false');
  await launcher.click();
  await expect(panel.getByRole('link', {name: 'Demo'})).toHaveAttribute('aria-current', 'page');
  const home = panel.getByRole('link', {name: 'Home'});
  // The headless WebKit keyboard policy can skip links during sequential focus.
  if (browserName === 'webkit') await home.focus();
  else await page.keyboard.press('Tab');
  await expect(home).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(launcher).toBeFocused();
  await expect(panel).toBeHidden();
  await launcher.press('Enter');
  await panel.getByRole('link', {name: 'Components'}).click();
  await expect(page.getByRole('heading', {name: 'Component library', level: 1})).toBeFocused();
  await expect(launcher).toHaveAttribute('aria-expanded', 'false');
});

for (const language of ['en', 'fa'] as const) {
  test(`enlarged text keeps the reference shell and previews usable (${language})`, async ({page, pagesBase}) => {
    await page.setViewportSize({width: 320, height: 480});
    await page.addInitScript(() => {
      localStorage.setItem('baft.docs.framework', 'Angular');
    });
    await page.goto(`${pagesBase}?lang=${language}#/docs/components/date-picker`);
    await page.addStyleTag({content: 'html { font-size: 200% !important; }'});
    await page.evaluate(() => document.fonts.ready);
    const header = page.locator('.ref-app > .bf-shell > .bf-shell-layout > .bf-shell-header');
    const main = page.locator('.ref-app > .bf-shell > .bf-shell-layout > main');
    const geometry = await header.evaluate(el => {
      const box = el.getBoundingClientRect();
      return [...el.querySelectorAll('button, select, a')].filter(control => control.checkVisibility())
        .map(control => { const r = control.getBoundingClientRect(); return [r.left - box.left, r.right - box.right]; });
    });
    for (const [left, right] of geometry) {
      expect(left).toBeGreaterThanOrEqual(-1);
      expect(right).toBeLessThanOrEqual(1);
    }
    expect((await main.boundingBox())!.height).toBeGreaterThanOrEqual(180);
    const launcher = header.locator('.ref-app-launcher-trigger');
    await launcher.click();
    const apps = page.locator('.ref-app-launcher-panel');
    await expect(apps).toBeVisible();
    const panel = (await apps.boundingBox())!;
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.y).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(320);
    expect(panel.y + panel.height).toBeLessThanOrEqual(480);
    await page.keyboard.press('Escape');
    await expect(launcher).toBeFocused();
    const trigger = page.locator('.ref-docs-example .bf-date-picker__trigger');
    await trigger.click();
    await expect(page.locator('.bf-date-picker__dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    // Route changes also reveal the content when the outer shell needs to scroll.
    await page.evaluate(() => { location.hash = '#/docs/components/button'; });
    await expect(page.locator('main h1')).toHaveText(language === 'en' ? 'Button' : 'دکمه');
    await expect(page.locator('main h1')).toBeInViewport();
  });
}
