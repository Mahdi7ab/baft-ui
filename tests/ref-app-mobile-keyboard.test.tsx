import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, docsFrameworkSelector, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const toggle = '.bf-shell-toggle';
const iconToggle = '.bf-shell-mode-mobile';
const sidebar = '.bf-shell-side nav';
const sidebarLink = (href: string) => `${sidebar} a[href="${href}"]`;
const launcher = 'button.ref-app-launcher-trigger';
const launcherLink = (href: string) => `.ref-app-launcher-panel a[href="${href}"]`;
const help = '.ref-workspace-help';
const settings = '.ref-appearance-trigger';
const profile = '.ref-workspace-profile-trigger';
const headerActions = [help, docsFrameworkSelector, settings, launcher, profile];
const orderSearch = 'main input[name="order-number"]';
const demoTitle = 'میز عملیات سفارش';
const demoMenu = 'منوی دمو';
const browserOptions = {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000};

type AXNode = {
  ignored: boolean;
  name?: {value: string};
  role?: {value: string};
  properties?: {name: string; value: {value: unknown}}[];
};

function mobileReference(run: (page: {
  open: (suffix: string, heading: string) => Promise<void>;
  expectPage: (suffix: string, heading: string) => Promise<void>;
  expectMenu: (name: string, expanded: boolean) => Promise<void>;
  expectLauncher: (expanded: boolean) => Promise<void>;
  expectFocus: (selector: string) => Promise<void>;
  tabTo: (selector: string, shift?: boolean) => Promise<void>;
  press: (key: Parameters<typeof pressReferenceKey>[1]) => Promise<void>;
  typeText: (text: string) => Promise<void>;
}) => Promise<void>) {
  return withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 740, deviceScaleFactor: 1, mobile: true});
    const press = (key: Parameters<typeof pressReferenceKey>[1]) => pressReferenceKey(send, key);

    async function expectPage(suffix: string, heading: string) {
      const title = `${heading} | برنامهٔ مرجع بافت`;
      await waitFor(title, async () => await evaluate(`document.title === ${JSON.stringify(title)}`) || undefined);
      assert.deepEqual(await evaluate(`[location.href, document.querySelector('main h1')?.textContent]`), [base + suffix, heading]);
    }
    async function open(suffix: string, heading: string) {
      const result = await send('Page.navigate', {url: base + suffix});
      assert.ok(!result.errorText, result.errorText);
      await expectPage(suffix, heading);
      assert.equal(await evaluate('innerWidth'), 390);
    }
    async function expectFocus(selector: string) {
      const {matches, active} = await evaluate(`(() => {
        const element = document.activeElement;
        return {matches: element?.matches(${JSON.stringify(selector)}),
          active: [element?.tagName, element?.className, element?.getAttribute('href'), element?.getAttribute('name')]};
      })()`);
      assert.equal(matches, true, `Expected focus on ${selector}; got ${JSON.stringify(active)}`);
    }
    async function tabTo(selector: string, shift = false) {
      await pressReferenceKey(send, 'Tab', {shift});
      await expectFocus(selector);
    }
    async function expectMenu(name: string, expanded: boolean) {
      assert.deepEqual(await evaluate(`(() => {
        const button = document.querySelector('${toggle}');
        const nav = document.querySelector('${sidebar}');
        return [button.getAttribute('aria-expanded'), document.getElementById(button.getAttribute('aria-controls')) === nav,
          nav.getClientRects().length > 0];
      })()`), [String(expanded), true, expanded], `${name} disclosure state and visibility`);

      const {nodes}: {nodes: AXNode[]} = await send('Accessibility.getFullAXTree');
      const exposed = (role: string) => nodes.filter(node => !node.ignored && node.role?.value === role && node.name?.value === name);
      assert.deepEqual(exposed('button').map(node => node.properties?.find(property => property.name === 'expanded')?.value.value),
        [expanded], `${name} button exposes its expanded state`);
      assert.equal(exposed('navigation').length, Number(expanded), `${name} landmark is exposed only when expanded`);
    }

    async function expectLauncher(expanded: boolean) {
      assert.deepEqual(await evaluate(`(() => {
        const button = document.querySelector('.bf-shell-header .bf-shell-actions ${launcher}');
        const panel = document.querySelector('.ref-app-launcher-panel');
        return [!!document.querySelector('.ref-site-nav'), button?.getAttribute('aria-expanded'),
          !!panel && document.getElementById(button?.getAttribute('aria-controls')) === panel,
          !!panel && [...panel.querySelectorAll('a')].some(link => link.checkVisibility())];
      })()`), [false, String(expanded), true, expanded], 'Site navigation is replaced by the launcher disclosure');
    }

    await run({open, expectPage, expectMenu, expectLauncher, expectFocus, tabTo, press,
      typeText: async text => { await send('Input.insertText', {text}); }});
  });
}

test('reference app mobile sidebar follows tab order, restores focus on Escape, and closes on link activation', browserOptions, () =>
  mobileReference(async ({open, expectPage, expectMenu, expectFocus, tabTo, press}) => {
    await open('#/orders', 'پیگیری سفارش‌ها');
    await expectMenu(demoMenu, false);
    for (const selector of ['.bf-shell-skip', ...headerActions, toggle, orderSearch]) {
      await tabTo(selector);
    }

    await tabTo(toggle, true);
    await press(' ');
    await expectFocus(toggle);
    await expectMenu(demoMenu, true);
    await tabTo(iconToggle);
    await press(' ');
    await expectFocus(iconToggle + '[aria-pressed="true"]');
    for (const selector of [`${sidebar}[data-mode="icons"] summary`, ...['#/demo', '#/orders', '#/dispatch', '#/editor'].map(sidebarLink), orderSearch]) {
      await tabTo(selector);
    }
    await tabTo(sidebarLink('#/editor'), true);
    await press('Escape');
    await expectFocus(toggle);
    await expectMenu(demoMenu, false);
    await tabTo(orderSearch);

    await tabTo(toggle, true);
    await press('Enter');
    await expectMenu(demoMenu, true);
    await tabTo(iconToggle);
    await tabTo(`${sidebar} summary`);
    await tabTo(sidebarLink('#/demo'));
    await press('Enter');
    await expectPage('#/demo', demoTitle);
    await expectFocus('main h1');
    await expectMenu(demoMenu, false);
    await tabTo('main a[href="#/drive"]');
    await tabTo('main select[name="demo-scenario"]');
  }));

test('reference app closes the expanded Demo sidebar on launcher navigation to Docs without stealing heading focus', browserOptions, () =>
  mobileReference(async ({open, expectPage, expectMenu, expectLauncher, expectFocus, tabTo, press}) => {
    await open('', 'از کد تا رابط فارسی');
    await expectMenu('منوی فضای کار', false);
    for (const selector of ['.bf-shell-skip', help, docsFrameworkSelector, settings, launcher]) await tabTo(selector);
    await expectLauncher(false);
    await press('Enter');
    await expectLauncher(true);
    for (const href of ['#/', '#/demo']) await tabTo(launcherLink(href));
    await press('Enter');
    await expectPage('#/demo', demoTitle);
    await expectFocus('main h1');
    await expectMenu(demoMenu, false);

    await tabTo(toggle, true);
    await press(' ');
    await expectFocus(toggle);
    await expectMenu(demoMenu, true);
    await tabTo(profile, true);
    await tabTo(launcher, true);
    await tabTo(settings, true);
    await tabTo(docsFrameworkSelector, true);
    await tabTo(help, true);
    await tabTo(docsFrameworkSelector);
    await tabTo(settings);
    await tabTo(launcher);
    await expectLauncher(false);
    await tabTo(profile);
    await tabTo(toggle);
    await tabTo(profile, true);
    await tabTo(launcher, true);
    await press('Enter');
    await expectLauncher(true);
    await expectFocus(launcher);
    for (const href of ['#/', '#/demo', '#/docs']) await tabTo(launcherLink(href));
    await press('Enter');
    await expectPage('#/docs', 'مستندات');
    await expectFocus('main h1');
    await expectMenu('منوی مستندات', false);
  }));

test('mobile keyboard users can reach component search in the header and open a result directly', browserOptions, () =>
  mobileReference(async ({open, expectPage, expectMenu, expectFocus, tabTo, press, typeText}) => {
    const search = '.bf-shell-header input[name="docs-search"]';
    await open('#/docs/components/button', 'دکمه');
    await tabTo('.bf-shell-skip');
    await tabTo(search);
    await typeText('گرید داده');
    await tabTo('.ref-header-search button');
    await press('Enter');
    await expectFocus(search);
    await typeText('Data Grid');
    await press('Enter');
    await expectFocus('main .ref-docs-search-results a[href="#/docs/components/data-grid"]');
    await press('Enter');
    await expectPage('#/docs/components/data-grid', 'گرید داده');
    await expectFocus('main h1');
    await expectMenu('منوی مستندات', false);
  }));
