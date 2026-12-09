import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {browser, chooseDocsFramework, docsFrameworkSelector, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const browserTest = {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000};
type AXNode = {nodeId: string; ignored: boolean; role: {value: string}; name?: {value: string}; childIds?: string[];
  properties?: {name: string; value: {value: string}}[]};
const mainHeading = 'main h1';
const help = '.ref-workspace-help';
const settings = '.ref-appearance-trigger';
const launcher = '.ref-app-launcher-trigger';
const profile = '.ref-workspace-profile-trigger';
const launcherLink = (hash: string) => `.ref-app-launcher-panel a[href="${hash}"]`;
const desktopControl = '.bf-shell-side .bf-shell-mode-desktop';
const mainLink = (hash: string) => `main a[href="${hash}"]`;

function keyboardJourney({base, send, evaluate}: Parameters<Parameters<typeof withReferenceBrowser>[0]>[0]) {
  const press = (key: Parameters<typeof pressReferenceKey>[1]) => pressReferenceKey(send, key);

  async function expectFocus(selector: string) {
    const actual = await evaluate(`(() => {
      const element = document.activeElement;
      const visibleControl = element.matches('.bf-theme-option input') ? element.nextElementSibling : element;
      const {left, right, top, bottom} = visibleControl.getBoundingClientRect();
      const x1 = Math.max(0, left), x2 = Math.min(document.documentElement.clientWidth, right);
      const y1 = Math.max(0, top), y2 = Math.min(innerHeight, bottom);
      const style = getComputedStyle(visibleControl);
      const hit = x2 > x1 && y2 > y1 && document.elementFromPoint((x1 + x2) / 2, (y1 + y2) / 2);
      return {
        element: element.outerHTML.slice(0, 180),
        matches: element.matches(${JSON.stringify(selector)}),
        visible: !!hit && visibleControl.contains(hit),
        outlined: element.matches(':focus-visible') && style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0,
      };
    })()`);
    assert.equal(actual.matches, true, `Expected focus on ${selector}, found ${actual.element}`);
    assert.equal(actual.visible, true, `${selector} should be in view and unobscured`);
    assert.equal(actual.outlined, true, `${selector} should show a keyboard focus outline`);
  }

  async function tab(...selectors: string[]) {
    for (const selector of selectors) {
      await press('Tab');
      await expectFocus(selector);
    }
  }

  async function reverseTab(...selectors: string[]) {
    for (const selector of selectors) {
      await pressReferenceKey(send, 'Tab', {shift: true});
      await expectFocus(selector);
    }
  }

  async function expectPage(hash: string, heading: string, afterNavigation = true) {
    const title = `${heading} | برنامهٔ مرجع بافت`;
    await waitFor(`${hash || 'home'}: ${title}${afterNavigation ? ' with heading focus' : ''}`, async () =>
      await evaluate(`location.href === ${JSON.stringify(base + hash)} && document.title === ${JSON.stringify(title)} &&
        document.querySelector('main h1')?.textContent === ${JSON.stringify(heading)} &&
        (!${afterNavigation} || document.activeElement === document.querySelector('main h1'))`) || undefined);
    if (afterNavigation) await expectFocus(mainHeading);
  }

  async function openHome(hash = '') {
    await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
    await send('Page.navigate', {url: base + hash});
    await expectPage(hash, 'از کد تا رابط فارسی', false);
  }

  return {press, expectFocus, tab, reverseTab, expectPage, openHome};
}

test('keyboard journey: skip the workspace navigation and open Get Started from Home', browserTest, () =>
  withReferenceBrowser(async session => {
    const {openHome, press, tab, reverseTab, expectPage} = keyboardJourney(session);
    await openHome('#/');
    await tab('.bf-shell-skip');
    await press('Enter');
    await expectPage('#/', 'از کد تا رابط فارسی', false);
    assert.equal(await session.evaluate(`document.activeElement === document.querySelector('main')`), true);
    await tab(mainLink('#/get-started'));
    await press('Enter');
    await expectPage('#/get-started', 'شروع کار');
    await tab(mainLink('#/demo'));
    // The heading is a programmatic stop only; reverse Tab must not land on it.
    await reverseTab(desktopControl);
    const ax: {nodes: AXNode[]} = await session.send('Accessibility.getFullAXTree');
    assert.ok(ax.nodes.some(({ignored, role, name}) =>
      !ignored && role.value === 'heading' && name?.value === 'شروع کار'));
  }));

test('keyboard journey: Home → Demo → Docs → copy the Button example', browserTest, () =>
  withReferenceBrowser(async session => {
    const {send, evaluate} = session;
    const {openHome, press, tab, reverseTab, expectPage, expectFocus} = keyboardJourney(session);
    await openHome();
    // Record clipboard I/O without touching the system clipboard or driving focus via JS.
    await evaluate(`(() => {
      const copies = window.baftKeyboardCopies = [];
      Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
        async writeText(text) { copies.push(text); },
      }});
    })()`);

    const forms = '#/docs/categories/forms', button = '#/docs/components/button';
    await tab('.bf-shell-skip', help, docsFrameworkSelector, settings, launcher);
    await press('Enter');
    await tab(launcherLink('#/'), launcherLink('#/demo'));
    await press('Enter');
    await expectPage('#/demo', 'میز عملیات سفارش');
    const demoSide = 'nav[aria-label="منوی دمو"]';
    await reverseTab(desktopControl, `${demoSide} a[href="#/editor"]`,
      `${demoSide} a[href="#/dispatch"]`, `${demoSide} a[href="#/orders"]`, `${demoSide} a[href="#/demo"]`,
      `${demoSide} summary`, profile, launcher, settings, docsFrameworkSelector, help);
    await press('Enter');
    await expectPage('#/docs', 'مستندات');
    await tab(mainLink(forms));
    await press('Enter');
    await expectPage(forms, 'فرم و ورود اطلاعات');
    await tab(mainLink('#/docs'), mainLink(button));
    await press('Enter');
    await expectPage(button, 'دکمه');
    await waitFor('Button example preview tab', async () =>
      await evaluate(`!!document.querySelector('.ref-docs-example [role="tab"][aria-selected="true"]')`) || undefined);

    await chooseDocsFramework(evaluate, 'React');
    const activeTab = '.ref-docs-example [role="tab"][aria-selected="true"]';
    await tab(mainLink('#/docs'), mainLink(forms), 'main select[name="variant"]', 'main select[name="size"]',
      'main input[name="disabled"]', 'main input[name="loading"]', 'main input[name="fullWidth"]',
      '.ref-docs-example-controls button', activeTab);
    assert.equal(await evaluate(`document.activeElement.textContent`), 'پیش‌نمایش');
    await press('ArrowLeft'); // The site's default direction is RTL.
    await expectFocus(activeTab);
    assert.equal(await evaluate(`document.activeElement.textContent`), 'کد');

    const snippet = '.ref-docs-snippet[data-framework="React"]';
    const copy = `${snippet} button`;
    await tab('.ref-docs-example [role="tabpanel"]:not([hidden])', copy);
    await press(' ');
    const status = `${snippet} .ref-docs-copy-status`;
    await waitFor('copy announcement', async () =>
      await evaluate(`document.querySelector(${JSON.stringify(status)})?.textContent === 'کد کپی شد.'`) || undefined);
    const source = await readFile('examples/docs-button-example.tsx', 'utf8');
    assert.deepEqual(await evaluate('window.baftKeyboardCopies'), [source]);
    await expectFocus(copy);
    assert.equal(await evaluate(`document.querySelector('.ref-docs-copy-announcement').getAttribute('aria-atomic')`), 'true');

    async function expectAnnouncement(message: string) {
      await waitFor(`polite status in the accessibility tree: ${message}`, async () => {
        const {nodes}: {nodes: AXNode[]} = await send('Accessibility.getFullAXTree');
        const exposed = nodes.filter(node => !node.ignored);
        return exposed.some(node => node.role.value === 'status' &&
          node.properties?.some(({name, value}) => name === 'live' && value.value === 'polite') &&
          node.childIds?.some(id => exposed.some(child => child.nodeId === id && child.name?.value === message))) || undefined;
      });
    }
    const {nodes}: {nodes: AXNode[]} = await send('Accessibility.getFullAXTree');
    assert.ok(nodes.some(node => !node.ignored && node.role.value === 'button' && node.name?.value === 'کپی کد React'));
    await expectAnnouncement('React: کد کپی شد.');

    // A delayed copy must still be announced after keyboard users leave the Code tab.
    await evaluate(`window.previousCopyAnnouncement = document.querySelector('.ref-docs-copy-announcement span'); void 0`);
    await evaluate(`navigator.clipboard.writeText = () => new Promise(resolve => { window.finishKeyboardCopy = resolve; })`);
    await press('Enter');
    assert.equal(await evaluate(`document.activeElement.getAttribute('aria-disabled')`), 'true');
    await reverseTab('.ref-docs-example [role="tabpanel"]:not([hidden])', activeTab);
    await press('ArrowLeft');
    await expectFocus(activeTab);
    assert.equal(await evaluate(`document.activeElement.textContent`), 'پیش‌نمایش');
    await evaluate(`window.finishKeyboardCopy()`);
    await waitFor('copy completes while Preview is active', async () =>
      await evaluate(`document.querySelector(${JSON.stringify(status)})?.textContent === 'کد کپی شد.'`) || undefined);
    await waitFor('the copy result is announced again with Preview active', async () =>
      await evaluate(`!window.previousCopyAnnouncement.isConnected`) || undefined);
    await expectAnnouncement('React: کد کپی شد.');
    await expectFocus(activeTab);

    // When the clipboard is unavailable, select the exact source with the keyboard.
    await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined})`);
    await press('ArrowLeft');
    await tab('.ref-docs-example [role="tabpanel"]:not([hidden])', copy);
    await press('Enter');
    await expectFocus(copy);
    const failureMessage = 'React: کپی خودکار انجام نشد. متن کد را در کادر زیر انتخاب و دستی کپی کنید.';
    await expectAnnouncement(failureMessage);
    await evaluate(`window.previousCopyAnnouncement = document.querySelector('.ref-docs-copy-announcement span'); void 0`);
    await press('Enter');
    await waitFor('repeated clipboard failures refresh the same announcement', async () =>
      await evaluate(`!window.previousCopyAnnouncement.isConnected && document.querySelector('.ref-docs-copy-announcement span').textContent === ${JSON.stringify(failureMessage)}`) || undefined);
    const fallback = `${snippet} textarea[readonly]`;
    await tab(fallback);
    await pressReferenceKey(send, 'a', {accelerator: true});
    assert.equal(await evaluate(`(() => {
      const field = document.activeElement;
      return field.value.slice(field.selectionStart, field.selectionEnd);
    })()`), source.replace(/\r\n/g, '\n'));
  }));

test('keyboard journey: open, compact and closed sidebar modes keep navigation usable', browserTest, () =>
  withReferenceBrowser(async session => {
    const {send, evaluate, base} = session;
    const {tab, reverseTab, press, expectFocus} = keyboardJourney(session);
    const sidebar = '.bf-shell-side';
    const search = '.ref-header-search input';
    await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
    await send('Page.navigate', {url: base + '#/docs/components/button'});
    await waitFor('the documentation sidebar', async () => await evaluate("document.querySelector('.bf-shell-side')?.dataset.mode === 'open'") || undefined);
    const header = [search, help, docsFrameworkSelector, settings, launcher, profile];
    await tab('.bf-shell-skip', ...header, sidebar + ' summary');
    await reverseTab(...header.toReversed(), '.bf-shell-skip');
    await press('Enter');
    await reverseTab(desktopControl);
    const mode = () => evaluate("document.querySelector('.bf-shell-side').dataset.mode");
    assert.equal(await mode(), 'open');
    await press('Enter');
    assert.equal(await mode(), 'icons');
    const layoutLink = sidebar + ' a[href="#/docs/layout"]';
    await reverseTab(layoutLink);
    const {nodes}: {nodes: AXNode[]} = await send('Accessibility.getFullAXTree');
    assert.ok(nodes.some(node => !node.ignored && node.role.value === 'link' && node.name?.value.includes('چیدمان')));
    assert.equal(await evaluate("getComputedStyle(document.activeElement.querySelector('.bf-menu-label')).clipPath"), 'none');
    await tab(desktopControl);
    await press(' ');
    assert.equal(await mode(), 'closed');
    await expectFocus(desktopControl + '[aria-expanded="false"]');
    await tab(mainLink('#/docs'));
    await reverseTab(desktopControl, ...header.toReversed(), '.bf-shell-skip');
    await tab(...header, desktopControl);
    await press('Enter');
    assert.equal(await mode(), 'open');
    await reverseTab(layoutLink);
  }));
