import assert from 'node:assert/strict';
import test from 'node:test';
import {extname} from 'node:path';
import {assertPagesRevision} from './helpers/pages-revision';
import {startPagesServer} from './helpers/pages-server';
import {chooseDocsFramework, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

async function withPagesServer(run: (base: string) => Promise<void>) {
  const pages = await startPagesServer();
  try { await run(pages.base); } finally { await pages.close(); }
}

const entries = [
  {name: 'landing', suffix: '', heading: 'از کد تا رابط فارسی', selector: '.ref-landing-preview', text: 'پیش‌نمایش تعاملی با دادهٔ آزمایشی'},
  {name: 'Vue quick start', suffix: '#/get-started/vue', heading: 'شروع کار با Vue',
    selector: '#vue-order-form[data-v-app]', text: 'شمارهٔ سفارش'},
  {name: 'demo', suffix: '#/demo', heading: 'Order workspace',
    selector: '.ref-order-dashboard table[aria-label="Shipping queue"] tbody tr', text: '1024'},
  {name: 'Orders', suffix: '#/orders', heading: 'پیگیری سفارش‌ها',
    selector: '.ref-order-filters', text: 'شماره سفارش'},
  {name: 'Docs / Data Grid', suffix: '#/docs/components/data-grid', heading: 'گرید داده',
    selector: '[data-angular-component="data-grid"] table[aria-label="مرسوله‌های نمونه"] tbody', text: 'تهران'},
  {name: 'Docs / Chart', suffix: '#/docs/components/chart', heading: 'نمودار داده',
    selector: '.ref-docs-chart-example .bf-chart', text: 'سفارش‌های نیمهٔ اول سال'},
  {name: 'Docs / Navigation Menu', suffix: '#/docs/components/menu', heading: 'منوی ناوبری',
    selector: '.ref-docs-navigation-example .bf-menu', text: 'راهنماها'},
  {name: 'Docs / Theme Toggle', suffix: '#/docs/components/theme-toggle', heading: 'تغییر حالت نمایش',
    selector: '.ref-theme-sample', text: 'مطابق سیستم'},
  {name: 'Docs / Layout', suffix: '#/docs/layout', heading: 'راهنمای چیدمان', selector: 'select[name="layout-pattern"]', text: 'پشتهٔ عمودی'},
  {name: 'Docs / Tokens', suffix: '#/docs/tokens', heading: 'مرجع توکن‌های طراحی', selector: '.ref-token-index', text: '--ui-primary'},
  {name: 'Docs / Material Icons', suffix: '#/docs/icons', heading: 'آیکن‌ها', selector: '.ref-icon-grid', text: 'search'},
] as const;

const readResources = `performance.getEntriesByType('resource').map(({name: url, responseStatus: status}) => ({url, status}))`;

test('GitHub Pages build supports direct entry under /baft-ui/', {timeout: 60_000}, async t => {
  await withPagesServer(async base => {
    assert.equal((await fetch(`${base}assets/missing.js`)).status, 404, 'Missing chunks must not fall back to HTML');

    if (process.env.BAFT_REQUIRE_PAGES_REVISION === '1') {
      await t.test('the release manifest identifies the exact revision in the built page', () => assertPagesRevision(base));
    }

    await withChromiumBrowser(async ({send, evaluate}) => {
      await t.test('woven mark and favicon share a real asset under the mount', async () => {
        await send('Page.navigate', {url: base});
        const {favicon, mark} = await waitFor('the loaded brand mark', () => evaluate(`(() => {
          const icon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
          const image = document.querySelector('header .ref-brand img');
          if (icon && image?.naturalWidth > 0) return {favicon: icon.href, mark: image.currentSrc};
        })()`));
        assert.equal(mark, favicon, 'The tab icon and header should use the same artwork');
        assert.ok(favicon.startsWith(new URL('assets/', base).href), 'The favicon must resolve below the Pages mount');
        const response = await fetch(favicon);
        assert.equal(response.status, 200);
        assert.equal(response.headers.get('content-type'), 'image/svg+xml');
        assert.match(await response.text(), /<svg\b/);
      });
      for (const {name, suffix, heading, selector, text} of entries) {
        await t.test(name, async () => {
          const url = base + (suffix === '#/demo' ? '' : '?lang=fa') + suffix;
          try {
            // Leave the app between entries so even a fragment-only difference needs a new document.
            await send('Page.navigate', {url: 'about:blank'});
            const {loaderId, errorText} = await send('Page.navigate', {url});
            assert.equal(errorText, undefined, `Could not open ${url}`);
            assert.ok(loaderId, `Expected a full document load for ${url}`);

            if (['#/docs/components/chart', '#/docs/components/menu', '#/docs/components/theme-toggle'].includes(suffix)) {
              await chooseDocsFramework(evaluate, 'React');
            }
            const state = await waitFor(`the visible ${name} content at ${url}`, () => evaluate(`(() => {
              const h1 = document.querySelector('main h1');
              const content = document.querySelector(${JSON.stringify(`main ${selector}`)});
              if (location.href !== ${JSON.stringify(url)} || !h1?.checkVisibility() || !content?.checkVisibility()) return;
              return {heading: h1.textContent, content: content.textContent};
            })()`));
            assert.equal(state.heading, heading);
            assert.ok(state.content.includes(text), `${name} should render the sample text ${text}`);
            assert.deepEqual(await evaluate(`(() => {
              const layout = document.querySelector('.ref-app > .bf-shell > .bf-shell-layout');
              const header = layout.querySelector(':scope > header');
              const sidebar = layout.querySelector(':scope > aside');
              const main = layout.querySelector(':scope > main');
              const launcher = header.querySelector('.ref-app-launcher-trigger');
              const pageColor = getComputedStyle(layout.parentElement).backgroundColor;
              return {
                launcherDisplay: launcher && getComputedStyle(launcher).display,
                pageSurface: [header, sidebar, main].every(element => getComputedStyle(element).backgroundColor === pageColor),
                desktopModeInSidebar: !!sidebar.querySelector('.bf-shell-mode-desktop'),
                legacyNav: !!header.querySelector('.ref-site-nav'),
              };
            })()`), {launcherDisplay: 'grid', pageSurface: true, desktopModeInSidebar: true, legacyNav: false},
            'The built stylesheet and shared shell must be applied');
            await waitFor(`the bundled Vazir font on ${name}`, async () => await evaluate(`
              [...document.fonts].some(font => font.family === 'Baft Vazir' && font.status === 'loaded')`) || undefined);

            if (suffix === '#/docs/components/data-grid') {
              await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:last-child').click()`);
              await chooseDocsFramework(evaluate, 'Vue');
              const vueSource = await waitFor('the Vue Data Grid source', () => evaluate(`
                document.querySelector('.ref-docs-example [data-framework="Vue"] pre code')?.textContent`));
              assert.match(vueSource, /<BaftDataGrid/);
              assert.equal(await evaluate(`!!document.querySelector('.ref-vue-mount')`), false);
              await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:first-child').click()`);
              await waitFor('Vue Data Grid in its lazy Pages chunk', async () => await evaluate(`
                document.querySelector('[data-vue-component] .ui-data-grid')?.checkVisibility()`) || undefined);
              await evaluate(`document.querySelector('[data-vue-component] .bf-grid-pager button:nth-of-type(2)').click()`);
              assert.match(await evaluate(`document.querySelector('[data-vue-component] .ui-data-grid tbody').textContent`), /شیراز/);
            }
            if (suffix === '#/docs/components/chart') {
              const select = 'main .ref-docs-chart-example select';
              const chartType = () => evaluate("document.querySelector('main .ref-docs-chart-example figure').dataset.type");
              for (const type of ['bar', 'line', 'area', 'pie', 'donut', 'column']) {
                await evaluate(`(() => {
                  const select = document.querySelector('${select}');
                  select.value = '${type}';
                  select.dispatchEvent(new Event('change', {bubbles: true}));
                })()`);
                assert.equal(await chartType(), type);
              }
              const disclosure = 'main .bf-chart-data';
              await evaluate(`document.querySelector('${disclosure} > summary').focus()`);
              await pressReferenceKey(send, 'Enter');
              assert.equal(await evaluate(`document.querySelector('${disclosure}').open`), true);
            }
            if (suffix === '#/docs/components/menu') {
              const menu = 'main .ref-docs-navigation-example .bf-menu';
              const group = `${menu} > .bf-menu-group:last-child`;
              assert.equal(await evaluate(`document.querySelector('${menu} .bf-menu-subgroups .bf-menu-group').open`), true);
              const isOpen = () => evaluate(`document.querySelector('${group}').open`);
              assert.equal(await isOpen(), false);
              await evaluate(`document.querySelector('${group} > summary').focus()`);
              await pressReferenceKey(send, ' ');
              assert.equal(await isOpen(), true);
              await pressReferenceKey(send, 'Tab');
              assert.equal(await evaluate(`document.activeElement.matches('${group} a[href="#/docs/icons"]')`), true);
              await pressReferenceKey(send, 'Tab', {shift: true});
              await pressReferenceKey(send, 'Enter');
              assert.equal(await isOpen(), false);
              const mode = 'main .ref-docs-navigation-example select';
              const exampleMode = () => evaluate(`(() => {
                const menu = document.getElementById(document.querySelector('${mode}').getAttribute('aria-controls'));
                return [menu.dataset.mode, menu.checkVisibility()];
              })()`);
              await evaluate(`document.querySelector('${mode}').value = 'icons'; document.querySelector('${mode}').dispatchEvent(new Event('change', {bubbles: true}))`);
              assert.deepEqual(await exampleMode(), ['icons', true]);
              await evaluate(`document.querySelector('${mode}').value = 'closed'; document.querySelector('${mode}').dispatchEvent(new Event('change', {bubbles: true}))`);
              assert.deepEqual(await exampleMode(), ['closed', false]);
            }
            if (suffix === '#/docs/components/theme-toggle') {
              const sample = 'main .ref-theme-sample';
              await evaluate(`document.querySelector('${sample} input[value=light]').click()`);
              assert.deepEqual(await evaluate(`[
                document.querySelector('${sample} input:checked').value,
                document.querySelector('${sample}').dataset.theme,
                document.querySelector('.ref-app > .bf-shell').dataset.theme,
              ]`), ['light', 'light', 'dark']);
            }
            if (suffix === '#/docs/icons') {
              await waitFor('the local Material Icons font', async () => await evaluate(`
                [...document.fonts].some(font => font.family === 'Material Icons' && font.status === 'loaded')`) || undefined);
              const license = await evaluate(`document.querySelector('.ref-icon-docs a[download]').href`);
              assert.equal(new URL(license).origin, new URL(base).origin);
              assert.ok(license.startsWith(new URL('assets/', base).href));
              const licenseResponse = await fetch(license);
              assert.equal(licenseResponse.status, 200);
              assert.match(await licenseResponse.text(), /Apache License/);
            }
            const resources: {url: string; status: number}[] = await evaluate(readResources);
            const assets = new Set<string>();
            const assetBase = new URL('assets/', base);
            for (const resource of resources) {
              const asset = new URL(resource.url);
              // Chromium may probe the origin's default favicon independently of the declared icon.
              if (asset.href === new URL('/favicon.ico', base).href && resource.status === 404) continue;
              assert.ok(asset.origin === assetBase.origin && asset.pathname.startsWith(assetBase.pathname),
                `Expected all built resources under ${assetBase.href}, got ${resource.url}`);
              assert.ok(resource.status >= 200 && resource.status < 400, `${resource.url} returned ${resource.status}`);
              assets.add(extname(asset.pathname));
            }
            assert.equal(resources.some(({url, status}) => status === 200 &&
              /\/assets\/MaterialIcons-Regular-[^/]+\.woff2$/.test(new URL(url).pathname)), suffix === '#/docs/icons',
              'Only the icon library should request the Material Icons font');
            for (const extension of ['.js', '.css', '.woff2']) {
              assert.ok(assets.has(extension), `${name} did not load a built ${extension} asset`);
            }
          } catch (cause) {
            const observed = await evaluate(`({url: location.href, title: document.title,
              heading: document.querySelector('main h1')?.textContent, resources: ${readResources}})`)
              .catch(() => undefined);
            throw Error(`${name} failed at ${url}: ${cause instanceof Error ? cause.message : cause}\n` +
              `Browser state: ${JSON.stringify(observed)}`, {cause});
          }
        });
      }
    });
  });
});
