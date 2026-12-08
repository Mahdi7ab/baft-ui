import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const trigger = '.ref-appearance-trigger';
const dialog = 'dialog[open]:has(.ref-appearance-panel)';
const main = '.ref-app > .bf-shell > .bf-shell-layout > main';

test('appearance dialog keeps route and scroll, applies preferences live, and returns focus',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const viewport = (width: number, height: number) => send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 480});
    const media = (value: string) => send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-color-scheme', value}]});
    const active = (selector: string) => evaluate(`document.activeElement.matches(${JSON.stringify(selector)})`);
    const click = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
    const isOpen = () => evaluate(`!!document.querySelector('${dialog}')`);
    const open = async () => {
      await evaluate(`document.querySelector('${trigger}').focus()`);
      await pressReferenceKey(send, 'Enter');
      await waitFor('appearance dialog', async () => await isOpen() || undefined);
    };
    const closed = () => waitFor('dialog closed and focus returned', async () => !await isOpen() && await active(trigger) || undefined);
    const surface = () => evaluate(`(() => {
      const app = document.querySelector('.ref-app');
      const shell = app.firstElementChild;
      const heading = document.querySelector('main h1');
      return {theme: shell.dataset.theme, palette: shell.dataset.palette, direction: app.dir,
        mode: shell.querySelector('.bf-shell-theme input:checked').value,
        font: getComputedStyle(app).getPropertyValue('--ui-font-fa').trim(),
        headingSize: parseFloat(getComputedStyle(heading).fontSize),
        padding: parseFloat(getComputedStyle(document.querySelector('${main}')).paddingBlockStart)};
    })()`);
    const select = (name: string, value: string) => evaluate(`(() => {
      const select = document.querySelector('${dialog} select[name="${name}"]');
      select.value = '${value}';
      select.dispatchEvent(new Event('change', {bubbles: true}));
    })()`);
    const values = () => evaluate(`Array.from(document.querySelectorAll('${dialog} select'), control => control.value)`);

    await viewport(1280, 540);
    await media('light');
    await send('Page.navigate', {url: base + '#/demo'});
    await waitFor('dashboard layout', async () => await evaluate(`!!document.querySelector('.ref-demo-stats')`) || undefined);
    await waitFor('dashboard fonts', async () => await evaluate(`document.fonts.status === 'loaded'`) || undefined);
    const original = await surface();
    const scroll = await evaluate(`(() => {
      const view = document.querySelector('${main}');
      view.scrollTop = 120;
      window.appearanceView = view;
      return view.scrollTop;
    })()`);
    assert.ok(scroll > 0);
    const context = () => evaluate(`(() => {
      const view = document.querySelector('${main}');
      return [location.hash, scrollY, view.scrollTop, view === window.appearanceView];
    })()`);
    await open();
    assert.deepEqual(await context(), ['#/demo', 0, scroll, true]);
    assert.equal(await active(`${dialog} select[name="palette"]`), true);
    assert.equal(await evaluate(`document.querySelector('${dialog}').getAttribute('aria-label')`), 'تنظیمات ظاهر');
    await evaluate(`document.querySelector('.ref-workspace-help').focus()`);
    assert.equal(await active(`${dialog} select[name="palette"]`), true, 'background controls are inert');
    await pressReferenceKey(send, 'Escape');
    await closed();
    assert.deepEqual(await context(), ['#/demo', 0, scroll, true]);

    await open();
    await select('theme', 'system');
    assert.equal((await surface()).theme, 'light');
    await media('dark');
    await waitFor('system dark theme', async () => (await surface()).theme === 'dark' || undefined);
    assert.equal((await surface()).mode, 'system');
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('${dialog}')).backgroundColor ===
      getComputedStyle(document.querySelector('.ref-content[data-page="demo"]')).backgroundColor`), true);
    await select('palette', 'jade');
    await select('direction', 'ltr');
    await select('font', 'system');
    await select('text-size', 'extra-large');
    await select('density', 'compact');
    const updated = await surface();
    assert.deepEqual([updated.palette, updated.direction, updated.font], ['jade', 'ltr', 'system-ui, sans-serif']);
    assert.ok(updated.headingSize > original.headingSize);
    assert.ok(updated.padding < original.padding);
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('${dialog}')).direction`), 'ltr');
    // Workspace settings can override the system preference even though the quick toggle is hidden.
    await select('theme', 'light');
    await click(`${dialog} .ref-appearance-close`);
    await closed();
    assert.equal((await surface()).theme, 'light');
    await media('light');
    await media('dark');
    assert.equal((await surface()).theme, 'light');

    await viewport(320, 500);
    await send('Page.reload');
    await waitFor('restored preferences', async () => await evaluate(`performance.getEntriesByType('navigation')[0]?.type === 'reload' &&
      !!document.querySelector('${trigger}')`) || undefined);
    await open();
    assert.deepEqual(await values(), ['jade', 'light', 'fa', 'ltr', 'system', 'extra-large', 'compact']);
    const fit = () => evaluate(`(() => {
      const panel = document.querySelector('${dialog}');
      const bounds = panel.getBoundingClientRect();
      const controls = panel.querySelector('.settings');
      const close = panel.querySelector('.ref-appearance-close').getBoundingClientRect();
      return [bounds.left >= 0 && bounds.right <= innerWidth && bounds.top >= 0 && bounds.bottom <= innerHeight,
        controls.scrollWidth <= controls.clientWidth,
        controls.scrollHeight > controls.clientHeight, close.bottom <= bounds.bottom];
    })()`);
    assert.deepEqual(await fit(), [true, true, true, true]);
    await click(`${dialog} .ref-appearance-reset`);
    assert.deepEqual(await values(), ['blue', 'dark', 'fa', 'rtl', 'vazir', 'standard', 'standard']);
    assert.deepEqual((await fit()).slice(0, 2), [true, true]);
    assert.equal(await evaluate(`Object.keys(localStorage).filter(key => key.startsWith('baft.workbench.')).length`), 0);
    await click(`${dialog} .ref-appearance-close`);
    await closed();
    assert.equal(await evaluate('location.hash'), '#/demo');
  }));
