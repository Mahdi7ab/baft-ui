import assert from 'node:assert/strict';
import test from 'node:test';
import {palettes} from '../examples/palettes';
import {browser, chooseDocsFramework, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const launcherTrigger = '.bf-shell-header .bf-shell-actions button.ref-app-launcher-trigger';
const launcherLink = (hash: string) => `.ref-app-launcher-panel a[href="${hash}"]`;
const modes = ['light', 'dark'] as const;
const directions = ['rtl', 'ltr'] as const;
const viewports = [
  {width: 320, height: 740, mobile: true},
  {width: 769, height: 900, mobile: false}, // The first width with a persistent sidebar.
  {width: 1280, height: 900, mobile: false},
];
const routes = [
  {hash: '#/', ready: '.ref-landing-preview', title: 'از کد تا رابط فارسی', prose: '.ref-landing-intro'},
  {hash: '#/demo', ready: '.ref-order-dashboard', title: 'میز عملیات سفارش', prose: '.ref-demo-intro'},
  {hash: '#/docs', ready: '.ref-docs-directory', title: 'مستندات', prose: '.ref-docs > .ref-lead'},
  {hash: '#/docs/components/button', ready: '.ref-docs-example-controls', title: 'دکمه', prose: '.ref-docs-usage'},
  {hash: '#/docs/components/tabs', ready: '.ref-docs-api', title: 'زبانه‌ها', prose: '.ref-docs-usage'},
];

// DOM sizes alone can miss text that paints past the box, especially on the left in RTL.
const readLayout = `(() => {
  const page = document.documentElement;
  const app = document.querySelector('.ref-app');
  const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
  const textOutside = [];
  const range = document.createRange();
  for (let node; node = walker.nextNode();) {
    if (!/[\u0600-\u06ff]/.test(node.textContent)) continue;
    const element = node.parentElement;
    if (!element.getClientRects().length || element.closest(
      'pre, textarea, select, .bf-shell-skip, .ref-demo-announcement, .ref-docs-copy-announcement, .bf-theme-toggle[data-icons-only] .bf-theme-label'
    )) continue;
    if (getComputedStyle(element).visibility !== 'visible') continue;
    let left = 0, right = page.clientWidth, top = -Infinity, bottom = Infinity;
    for (let parent = element; parent && parent !== app; parent = parent.parentElement) {
      const {overflowX, overflowY} = getComputedStyle(parent);
      const rect = parent.getBoundingClientRect();
      // A scrollable ancestor can intentionally place text outside its visible scrollport.
      if (/^(auto|scroll)$/.test(overflowX) && parent.scrollWidth > parent.clientWidth) {
        left = -Infinity; right = Infinity;
      }
      if (/^(hidden|clip)$/.test(overflowX)) {
        left = Math.max(left, rect.left + parent.clientLeft);
        right = Math.min(right, rect.left + parent.clientLeft + parent.clientWidth);
      }
      // The outer shell clips the viewport, not the contents of its intentional scrollports.
      if (/^(hidden|clip)$/.test(overflowY) && !parent.matches('.ref-app > .bf-shell > .bf-shell-layout, .bf-shell-side')) {
        top = Math.max(top, rect.top + parent.clientTop);
        bottom = Math.min(bottom, rect.top + parent.clientTop + parent.clientHeight);
      }
    }
    range.selectNodeContents(node);
    if ([...range.getClientRects()].some(rect => rect.width > 0 &&
      (rect.left < left - 2 || rect.right > right + 2 || rect.top < top - 2 || rect.bottom > bottom + 2))) {
      textOutside.push(node.textContent.trim());
    }
  }
  return {client: page.clientWidth, scroll: page.scrollWidth, textOutside};
})()`;

// In a Persian sentence the final period belongs immediately to the left of the last word,
// even when the layout and paragraph alignment are LTR.
const proseEndingIsRtl = (selector: string) => `(() => {
  const paragraph = document.querySelector(${JSON.stringify(selector)});
  const node = paragraph.lastChild;
  if (node.nodeType !== Node.TEXT_NODE || !node.textContent.endsWith('.')) return false;
  const end = node.length;
  const range = new Range();
  range.setStart(node, end - 1);
  range.setEnd(node, end);
  const period = range.getBoundingClientRect();
  range.setStart(node, end - 2);
  range.setEnd(node, end - 1);
  const letter = range.getBoundingClientRect();
  return period.left < letter.left && Math.abs(period.right - letter.left) <= 2 && period.top === letter.top;
})()`;

const readApiOverflow = `Array.from(document.querySelectorAll('.ref-docs-api dt code')).flatMap(code => {
  const column = code.closest('dt').getBoundingClientRect();
  const range = new Range();
  range.selectNodeContents(code);
  return [...range.getClientRects()].some(rect => rect.left < column.left - 1 || rect.right > column.right + 1)
    ? [code.textContent] : [];
})`;

const readCode = (selector: string) => `Array.from(document.querySelectorAll(${JSON.stringify(selector)}), element => {
  const {direction, textAlign} = getComputedStyle(element);
  return {direction, textAlign, fits: element.clientWidth > 0 && element.scrollWidth <= element.clientWidth + 1};
})`;

test('reference app keeps Persian text and LTR code readable across widths, directions and themes',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      async function open(hash: string, selector: string, title: string) {
        const result = await send('Page.navigate', {url: base + hash});
        assert.ok(!result.errorText, result.errorText);
        await waitFor(hash, async () => await evaluate(`location.hash === ${JSON.stringify(hash)} &&
          document.querySelector('main h1')?.textContent === ${JSON.stringify(title)} &&
          !!document.querySelector(${JSON.stringify(selector)}) && document.fonts.status === 'loaded'`) || undefined);
      }
      async function checkLayout(context: string) {
        const {client, scroll, textOutside} = await evaluate(readLayout);
        assert.ok(scroll <= client + 1, `${context}: viewport is ${client}px wide but scrolls to ${scroll}px`);
        assert.deepEqual(textOutside, [], `${context}: Persian text extends past a visible boundary`);
      }
      async function checkCode(selector: string, count: number, context: string) {
        const code = await evaluate(readCode(selector));
        assert.deepEqual(code, Array.from({length: count}, () => ({direction: 'ltr', textAlign: 'start', fits: true})), context);
      }
      for (const viewport of viewports) {
        await send('Emulation.setDeviceMetricsOverride', {...viewport, deviceScaleFactor: 1});
        for (const direction of directions) for (const theme of modes) {
          await open('#/settings', 'select[name="direction"]', 'تنظیمات');
          await chooseDocsFramework(evaluate, 'React');
          await evaluate(`for (const [name, value] of ${JSON.stringify([['direction', direction], ['theme', theme]])}) {
            const select = document.querySelector('select[name="' + name + '"]');
            select.value = value;
            select.dispatchEvent(new Event('change', {bubbles: true}));
          }`);
          await waitFor('appearance update', async () => await evaluate(`
            document.querySelector('.ref-app > .bf-shell').dataset.theme === '${theme}' &&
            getComputedStyle(document.querySelector('main')).direction === '${direction}'`) || undefined);

          for (const {hash, ready, title, prose} of routes) {
            const context = `${hash} · ${viewport.width}px · ${direction} · ${theme}`;
            await open(hash, ready, title);
            assert.deepEqual(await evaluate(`[
              innerWidth, getComputedStyle(document.querySelector('main')).direction,
              getComputedStyle(document.querySelector('.ref-app > .bf-shell')).backgroundColor,
              document.fonts.check('16px "Baft Vazir"', 'متن فارسی')
            ]`), [viewport.width, direction, theme === 'light' ? 'rgb(248, 250, 252)' : 'rgb(11, 18, 32)', true], context);
            assert.deepEqual(await waitFor('the themed brand mark', () => evaluate(`(() => {
              const brand = document.querySelector('.bf-shell-header .ref-brand');
              const mark = brand.querySelector('img');
              if (!mark.naturalWidth) return;
              const wordmark = brand.querySelector('span');
              const markBox = mark.getBoundingClientRect();
              const wordBox = wordmark.getBoundingClientRect();
              return {decorative: mark.alt === '' && mark.tabIndex < 0,
                label: wordmark.textContent, scheme: getComputedStyle(mark).colorScheme,
                markFirst: getComputedStyle(brand).direction === 'rtl' ? markBox.left > wordBox.right : markBox.right < wordBox.left};
            })()`)), {decorative: true, label: 'بافت UI', scheme: theme, markFirst: true}, context);
            if (viewport.mobile) {
              await evaluate(`document.querySelector('.ref-app > .bf-shell .bf-shell-toggle').click()`);
              await waitFor('mobile menu', async () => await evaluate(`
                document.querySelector('.ref-app > .bf-shell .bf-shell-toggle').getAttribute('aria-expanded') === 'true'`) || undefined);
            }
            await checkLayout(context);

            assert.equal(await evaluate(proseEndingIsRtl(prose)), true, `${context}: Persian punctuation`);
            if (hash === '#/') {
              await checkCode('.studio-source pre', 1, context);
            }
            if (hash === '#/docs/components/tabs') {
              assert.deepEqual(await evaluate(readApiOverflow), [], `${context}: API names must fit their columns`);
            }

            if (hash === '#/docs/components/button') {
              await evaluate(`document.querySelector('.ref-docs-example [role="tab"]:last-child').click()`);
              await waitFor('visible source', async () => await evaluate(`
                document.querySelector('.ref-docs-snippet pre').clientWidth > 0 && document.fonts.status === 'loaded'`) || undefined);
              await checkCode('.ref-docs-snippet pre', 1, context);
              await checkLayout(`${context} · Code`);

              if (viewport.mobile) {
                await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined});
                  document.querySelectorAll('.ref-docs-snippet button').forEach(button => button.click());`);
                await waitFor('manual copy', async () => await evaluate(`
                  document.querySelectorAll('.ref-docs-copy-fallback textarea').length === 1`) || undefined);
                await checkCode('.ref-docs-copy-fallback textarea', 1, `${context} · manual copy`);
                await checkLayout(`${context} · manual copy`);
              }
            }
          }
        }
      }
    }));


test('shared workspace header and contextual navigation fit in Persian and English',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      const pages = [
        {hash: '#/', ready: '.ref-landing-preview', sidebar: '#/gallery', current: '#/'},
        {hash: '#/docs', ready: '.ref-docs-directory', sidebar: '#/docs/layout', current: '#/docs', docsSearch: true},
        {hash: '#/docs/layout', ready: 'select[name="layout-pattern"]', sidebar: '#/docs/tokens', section: '#/docs'},
        {hash: '#/docs/categories/forms', ready: '.ref-docs-directory', sidebar: '#/docs/categories/forms', section: '#/docs', docsSearch: true},
        {hash: '#/docs/components/button', ready: '.ref-docs-example', sidebar: '#/docs/components/button', section: '#/docs', docsSearch: true},
        {hash: '#/orders', ready: 'input[name="order-number"]', sidebar: '#/dispatch', section: '#/demo'},
        {hash: '#/demo', ready: '.ref-order-dashboard', sidebar: '#/orders', current: '#/demo', workspaceSearch: true},
        {hash: '#/gallery', ready: '.ref-library-items', sidebar: '#/docs/layout', current: '#/gallery', section: '#/docs', workspaceSearch: true},
      ];
      for (const viewport of viewports) {
        await send('Emulation.setDeviceMetricsOverride', {...viewport, deviceScaleFactor: 1});
        for (const lang of ['fa', 'en']) {
          for (const {hash, ready, sidebar, current, section, docsSearch, workspaceSearch} of pages) {
            const context = `${hash} · ${viewport.width}px · ${lang}`;
            const url = `${base}?lang=${lang}${hash}`;
            const result = await send('Page.navigate', {url});
            assert.ok(!result.errorText, result.errorText);
            await waitFor(context, async () => await evaluate(`location.href === ${JSON.stringify(url)} &&
              document.documentElement?.lang === '${lang}' && !!document.querySelector(${JSON.stringify(`main ${ready}`)}) &&
              document.fonts.status === 'loaded'`) || undefined);
            assert.deepEqual(await evaluate(`(() => {
              const header = document.querySelector('.bf-shell-header');
              const selectors = ['.ref-workspace-help', '.ref-header-framework', '.ref-appearance-trigger', '.ref-app-launcher-trigger',
                '.ref-workspace-profile-trigger'];
              const controls = [...header.querySelectorAll(selectors.join(','))];
              return {
                order: controls.map(control => selectors.find(selector => control.matches(selector))),
                visible: controls.map(control => control.checkVisibility()),
                tags: controls.map(control => control.localName),
                labels: controls.map(control => control.getAttribute('aria-label')),
                docsSearch: !!header.querySelector('input[name="docs-search"]')?.checkVisibility(),
                workspaceSearch: !!header.querySelector('.ref-drive-header-search input')?.checkVisibility(),
                sidebarLink: !!document.querySelector('.bf-shell-side a[href="${sidebar}"]'),
                help: header.querySelector('.ref-workspace-help')?.getAttribute('href'),
                siteNav: !!header.querySelector('.ref-site-nav'),
                theme: header.querySelector('.bf-shell-theme')?.checkVisibility(),
                desktopModeVisible: document.querySelector('.bf-shell-side .bf-shell-mode-desktop')?.checkVisibility(),
                launcherExpanded: header.querySelector('${launcherTrigger}')?.getAttribute('aria-expanded'),
                launcherLinksVisible: [...header.querySelectorAll('.ref-app-launcher-panel a')].some(link => link.checkVisibility()),
              };
            })()`), {
              order: ['.ref-workspace-help', '.ref-header-framework', '.ref-appearance-trigger', '.ref-app-launcher-trigger', '.ref-workspace-profile-trigger'],
              visible: [true, true, true, true, true], tags: ['a', 'select', 'button', 'button', 'button'], help: '#/docs',
              labels: lang === 'en' ? ['Help', 'Framework', 'Settings', 'Baft apps', 'Profile'] : ['راهنما', 'فریم‌ورک', 'تنظیمات', 'برنامه‌های بافت', 'نمایه'],
              docsSearch: !!docsSearch, workspaceSearch: !!workspaceSearch && lang === 'en', sidebarLink: true,
              siteNav: false, theme: false, desktopModeVisible: !viewport.mobile, launcherExpanded: 'false', launcherLinksVisible: false,
            }, context);
            await evaluate(`document.querySelector('${launcherTrigger}').click()`);
            assert.deepEqual(await evaluate(`(() => {
              const panel = document.querySelector('.ref-app-launcher-panel');
              const {left, right, top, bottom} = panel.getBoundingClientRect();
              const {clientWidth, scrollWidth} = document.documentElement;
              const links = [...panel.querySelectorAll('a')];
              return {fits: left >= -1 && right <= clientWidth + 1 && top >= -1 && bottom <= innerHeight + 1 &&
                scrollWidth <= clientWidth + 1,
                destinations: links.filter(link => link.checkVisibility()).map(link => link.hash),
                current: panel.querySelector('[aria-current="page"]')?.hash ?? null,
                section: panel.querySelector('[data-menu-section]')?.hash ?? null};
            })()`), {fits: true, destinations: ['#/', '#/demo', '#/docs', '#/gallery', '#/drive'],
              current: current ?? null, section: section ?? null}, context);
          }
        }
      }

      const result = await send('Page.navigate', {url: base + '?poster=1#/gallery'});
      assert.ok(!result.errorText, result.errorText);
      await waitFor('gallery poster', async () => await evaluate(`!!document.querySelector('.catalog[data-poster]')`) || undefined);
      assert.deepEqual(await evaluate(`(() => {
        const layout = document.querySelector('.ref-app[data-poster] > .bf-shell > .bf-shell-layout');
        const header = layout.querySelector(':scope > header');
        return {
          siteNav: header.querySelector('.ref-site-nav')?.checkVisibility(),
          theme: header.querySelector('.bf-shell-theme')?.checkVisibility(),
          appearance: !!header.querySelector('.ref-appearance-trigger')?.textContent.trim(),
          workspaceControls: header.querySelectorAll('.ref-workspace-help, .ref-app-launcher-trigger, .ref-workspace-profile-trigger').length,
          desktopMode: header.querySelector('.bf-shell-mode-desktop')?.checkVisibility(),
          mainOverflow: getComputedStyle(layout.querySelector(':scope > main')).overflowY,
          documentScrolls: document.documentElement.scrollHeight > innerHeight,
        };
      })()`), {siteNav: true, theme: true, appearance: true, workspaceControls: 0, desktopMode: true,
        mainOverflow: 'visible', documentScrolls: true});
    }));


test('reference content and its examples fill the padded main area as navigation changes',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      async function open(hash: string, content: string) {
        await send('Page.navigate', {url: base + hash});
        await waitFor(hash, async () => await evaluate(`location.hash === ${JSON.stringify(hash)} &&
          !!document.querySelector(${JSON.stringify(content)})`) || undefined);
      }
      async function checkWidth(content: string, context: string) {
        const {contentWidth, edges, scroll, client} = await evaluate(`(() => {
          const main = document.querySelector('.ref-app > .bf-shell > .bf-shell-layout > main');
          const {paddingLeft, paddingRight} = getComputedStyle(main);
          const left = main.getBoundingClientRect().left + main.clientLeft;
          const innerLeft = left + parseFloat(paddingLeft), innerRight = left + main.clientWidth - parseFloat(paddingRight);
          const article = main.querySelector('.ref-content');
          const box = article.getBoundingClientRect();
          const example = main.querySelector(${JSON.stringify(content)}).getBoundingClientRect();
          const {paddingLeft: articleLeft, paddingRight: articleRight} = getComputedStyle(article);
          const edges = [
            [Math.abs(box.left - innerLeft), Math.abs(box.right - innerRight)],
            [Math.abs(example.left - box.left - parseFloat(articleLeft)),
              Math.abs(example.right - box.right + parseFloat(articleRight))],
          ];
          const {scrollWidth: scroll, clientWidth: client} = document.documentElement;
          return {contentWidth: innerRight - innerLeft, edges, scroll, client};
        })()`);
        assert.ok(edges.every((pair: number[]) => pair.every(edge => edge <= 1)),
          `${context}: article and ${content} must reach both padded edges of their containers (${JSON.stringify(edges)})`);
        assert.ok(scroll <= client + 1, `${context}: the page must not scroll horizontally`);
        return contentWidth;
      }

      const setViewport = (width: number, mobile: boolean) => send('Emulation.setDeviceMetricsOverride',
        {width, height: 900, deviceScaleFactor: 1, mobile});
      const example = '.ref-docs-example';
      await setViewport(1440, false);
      await open('#/docs/components/button', example);
      let previousWidth = 0;
      for (const mode of ['open', 'icons', 'closed']) {
        await waitFor(`desktop sidebar: ${mode}`, async () => await evaluate(
          `document.querySelector('.bf-shell-side')?.dataset.mode === '${mode}'`) || undefined);
        const width = await checkWidth(example, `1440px · ${mode}`);
        assert.ok(width > previousWidth, `${mode}: content should grow as the sidebar shrinks`);
        previousWidth = width;
        if (mode !== 'closed') await evaluate(`document.querySelector('.bf-shell-mode-desktop').click()`);
      }
      for (const [hash, content] of [
        ['#/docs', '.ref-docs-directory'], ['#/docs/icons', '.ref-icon-grid'],
        ['#/get-started', '.ref-guide pre'], ['#/demo', '.ref-order-dashboard'],
      ]) {
        await open(hash, content);
        await checkWidth(content, `1440px · ${hash}`);
      }
      await setViewport(390, true);
      await open('#/docs/components/button', example);
      for (const mode of ['closed', 'open', 'icons']) {
        await waitFor(`mobile sidebar: ${mode}`, async () => await evaluate(
          `document.querySelector('.bf-shell-side')?.dataset.mode === '${mode}'`) || undefined);
        await checkWidth(example, `390px · ${mode}`);
        if (mode !== 'icons') await evaluate(`document.querySelector('${mode === 'closed'
          ? '.bf-shell-toggle' : '.bf-shell-mode-mobile'}').click()`);
      }
    }));

test('home and demo share the selected appearance across navigation',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      const shell = '.ref-app > .bf-shell';
      const colors = (surface: string) => evaluate(`(() => {
        const style = selector => getComputedStyle(document.querySelector(selector));
        const header = style('.bf-shell-header');
        const panel = style(${JSON.stringify(surface)});
        return {page: style('${shell}').backgroundColor, text: style('${shell}').color,
          header: header.backgroundColor, border: header.borderBlockEndColor,
          accent: style('.ref-brand').color, panel: panel.backgroundColor, panelBorder: panel.borderBlockEndColor};
      })()`);
      async function open(hash: string, ready: string) {
        await evaluate(`document.querySelector('${launcherTrigger}').click()`);
        await evaluate(`document.querySelector('${launcherLink(hash)}').click()`);
        await waitFor(hash, async () => await evaluate(`location.hash === '${hash}' &&
          !!document.querySelector(${JSON.stringify(ready)})`) || undefined);
      }

      const result = await send('Page.navigate', {url: base + '#/settings'});
      assert.ok(!result.errorText, result.errorText);
      await waitFor('appearance settings', async () => await evaluate(`!!document.querySelector('select[name="palette"]')`) || undefined);
      const appearances = new Set<string>();
      for (const theme of modes) for (const palette of Object.keys(palettes)) {
        await evaluate(`for (const [name, value] of ${JSON.stringify(Object.entries({theme, palette}))}) {
          const select = document.querySelector('select[name="' + name + '"]');
          select.value = value;
          select.dispatchEvent(new Event('change', {bubbles: true}));
        }`);
        await waitFor(`${theme} ${palette}`, async () => await evaluate(`
          !!document.querySelector('${shell}[data-theme="${theme}"][data-palette="${palette}"]')`) || undefined);

        const homePanel = '.ref-landing-preview';
        const demoPanel = '.ref-demo-stats > .bf-widget'; // Compare a neutral card, not the warning callout.
        await open('#/', homePanel);
        const home = await colors(homePanel);
        await open('#/demo', demoPanel);
        assert.equal(home.header, home.page, `${theme} · ${palette} · header uses the page surface`);
        assert.equal(home.border, 'rgba(0, 0, 0, 0)', `${theme} · ${palette} · header border is transparent`);
        assert.deepEqual(await colors(demoPanel), home, `${theme} · ${palette}`);
        await open('#/', homePanel);
        assert.deepEqual(await colors(homePanel), home, `${theme} · ${palette} · return home`);
        appearances.add(home.page);
        await evaluate(`location.hash = '#/settings'`);
        await waitFor('legacy appearance route', async () => await evaluate(`!!document.querySelector('main select[name="palette"]')`) || undefined);
      }
      assert.equal(appearances.size, modes.length * Object.keys(palettes).length);
    }));

test('demo and gallery keep the desktop mode control reachable after the sidebar navigation',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      const desktop = '.bf-shell-mode-desktop';
      const detail = '.bf-shell-side .bf-menu-group';
      const viewport = (width: number, mobile: boolean) => send('Emulation.setDeviceMetricsOverride',
        {width, height: 900, deviceScaleFactor: 1, mobile});
      const click = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
      const expectMode = (mode: string) => waitFor(mode, async () => await evaluate(
        `document.querySelector('.bf-shell-side')?.dataset.mode === '${mode}'`) || undefined);
      await viewport(1280, false);
      const result = await send('Page.navigate', {url: base + '#/demo'});
      assert.ok(!result.errorText, result.errorText);
      await expectMode('open');

      async function checkCompactDisclosure() {
        const read = () => evaluate(`(() => {
          const group = document.querySelector('${detail}');
          const summary = group.querySelector('summary');
          const arrow = getComputedStyle(summary, '::after');
          return {open: group.open, arrowPosition: arrow.position, transform: arrow.transform,
            linksVisible: !!group.querySelector('a').getClientRects().length && group.open};
        })()`);
        const open = await read();
        assert.equal(open.arrowPosition, 'static', 'the chevron should sit beside the group icon');
        assert.equal(open.linksVisible, true);
        await click(`${detail} summary`);
        const closed = await read();
        assert.equal(closed.open, false);
        assert.equal(closed.linksVisible, false);
        assert.notEqual(closed.transform, open.transform, 'the chevron flips when the group closes');
        await click(`${detail} summary`);
        assert.deepEqual(await read(), open);
      }

      for (const direction of directions) {
        await click('.ref-appearance-trigger');
        await waitFor('direction settings', async () => await evaluate(`!!document.querySelector('select[name="direction"]')`) || undefined);
        await evaluate(`(() => {
          const select = document.querySelector('select[name="direction"]');
          select.value = '${direction}';
          select.dispatchEvent(new Event('change', {bubbles: true}));
        })()`);
        await click('dialog[open] .ref-appearance-close');
        for (const [hash, ready] of [['#/demo', '.ref-order-dashboard'], ['#/gallery', '.ref-library-items']]) {
          await send('Page.navigate', {url: base + hash});
          await waitFor(hash, async () => await evaluate(`location.hash === '${hash}' && !!document.querySelector('${ready}')`) || undefined);
          for (const mode of ['open', 'icons', 'closed']) {
            await expectMode(mode);
            assert.deepEqual(await evaluate(`(() => {
              const button = document.querySelector('${desktop}');
              const side = document.querySelector('.bf-shell-side');
              const nav = side.querySelector('nav');
              const r = button.getBoundingClientRect();
              const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return {
                afterNav: side.contains(button) && !!(nav.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING),
                controlsNav: document.getElementById(button.getAttribute('aria-controls')) === nav,
                expanded: button.getAttribute('aria-expanded'),
                usable: r.width >= 44 && r.height >= 44 && button.contains(hit),
                direction: getComputedStyle(button).direction,
                navVisible: nav.checkVisibility(),
              };
            })()`), {
              afterNav: true, controlsNav: true, expanded: String(mode !== 'closed'), usable: true,
              direction, navVisible: mode !== 'closed',
            }, `${hash} · ${direction} · ${mode}`);
            if (hash === '#/demo' && mode === 'icons') await checkCompactDisclosure();
            await evaluate(`document.querySelector('${desktop}').focus()`);
            await pressReferenceKey(send, 'Enter');
            assert.equal(await evaluate(`document.activeElement.matches('${desktop}')`), true);
          }
          await expectMode('open');
        }
      }

      await viewport(390, true);
      await expectMode('closed');
      assert.equal(await evaluate(`document.querySelector('${desktop}').getClientRects().length`), 0);
      await click('.bf-shell-toggle');
      await expectMode('open');
      await click('.bf-shell-mode-mobile');
      await expectMode('icons');
      await checkCompactDisclosure();
    }));

test('reference app scrolls the content without moving the header or navigation',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      const frame = '.ref-app > .bf-shell > .bf-shell-layout';
      const read = () => evaluate(`(() => {
        const frame = document.querySelector('${frame}');
        const [header, side, main] = ['header', 'aside', 'main'].map(tag => frame.querySelector(':scope > ' + tag));
        const box = main.getBoundingClientRect();
        return {headerTop: header.getBoundingClientRect().top, sideTop: side.getBoundingClientRect().top,
          menuTop: side.querySelector('nav').getBoundingClientRect().top,
          x: (box.left + box.right) / 2, y: Math.min((box.top + box.bottom) / 2, innerHeight - 20),
          mainScroll: main.scrollTop, documentScroll: scrollY, documentOverflow: document.documentElement.scrollHeight - innerHeight};
      })()`);
      const open = async (hash: string, ready: string) => {
        const result = await send('Page.navigate', {url: base + hash});
        assert.ok(!result.errorText, result.errorText);
        await waitFor(hash, async () => await evaluate(`location.hash === '${hash}' && !!document.querySelector('${ready}')`) || undefined);
      };
      for (const [width, height] of [[1280, 620], [390, 600]]) {
        const mobile = width < 768;
        await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile});
        await open('#/demo', '.ref-order-dashboard');
        if (mobile) {
          await evaluate(`document.querySelector('.bf-shell-toggle').click()`);
          await waitFor('expanded mobile menu', async () => await evaluate(
            `document.querySelector('.bf-shell-side').dataset.mode === 'open'`) || undefined);
        }
        // Measure the fixed shell after the local web fonts and layout have settled.
        await send('Runtime.evaluate', {expression: `document.fonts.ready.then(() =>
          new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))`, awaitPromise: true});
        const before = await read();
        assert.equal(before.mainScroll, 0);
        assert.equal(before.documentOverflow, 0, `${width}px: the document must fit its viewport`);
        await send('Input.dispatchMouseEvent', {type: 'mouseWheel', x: before.x, y: before.y, deltaX: 0, deltaY: 540});
        const after = await waitFor('content scroll', async () => {
          const sample = await read();
          return sample.mainScroll > 0 ? sample : undefined;
        });
        for (const key of ['headerTop', 'sideTop', 'menuTop', 'documentScroll']) {
          assert.equal(after[key], before[key], `${width}px: ${key} stays fixed while the content scrolls`);
        }
        await evaluate(`document.querySelector('${launcherTrigger}').click()`);
        await evaluate(`document.querySelector('${launcherLink('#/docs')}').click()`);
        await waitFor('new page heading at the top of the content', async () => await evaluate(`
          document.activeElement.matches('main h1') && location.hash === '#/docs' &&
          document.querySelector('${frame} > main').scrollTop === 0`) || undefined);
      }

      // On short screens, a long docs menu still lets users reach the last link.
      await open('#/docs/components/dialog', '.ref-docs-example');
      await evaluate(`document.querySelector('.bf-shell-toggle').click()`);
      await waitFor('expanded docs menu', async () => await evaluate(`
        document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded') === 'true'`) || undefined);
      const dimensions = await evaluate(`(() => {
        const frame = document.querySelector('${frame}');
        const menu = frame.querySelector('aside nav');
        const main = frame.querySelector('main');
        menu.scrollTop = menu.scrollHeight;
        return {menuScroll: menu.scrollTop, menuHeight: menu.clientHeight, menuContent: menu.scrollHeight,
          mainHeight: main.clientHeight, mainScroll: main.scrollTop, windowScroll: scrollY};
      })()`);
      assert.ok(dimensions.menuScroll > 0 && dimensions.mainHeight > 0, JSON.stringify(dimensions));
      assert.equal(dimensions.mainScroll, 0);
      assert.equal(dimensions.windowScroll, 0);
    }));

test('docs categories and topics toggle with the keyboard and reveal the deep-linked page',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 30_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      const nav = '.bf-shell-side .bf-menu';
      const directory = `${nav} > details:first-child`;
      const categories = `${directory} > .bf-menu-subgroups > details`;
      const data = `${categories}:nth-child(3)`;
      const topic = `${data} > .bf-menu-subgroups > details:first-child`;
      const link = `${topic} a[href="#/docs/components/data-grid"]`;
      const isOpen = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)}).open`);
      const summary = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector + ' > summary')}).focus()`);
      const route = async (href: string) => {
        await evaluate(`location.hash = ${JSON.stringify(href)}`);
        await waitFor(href, async () => await evaluate(`document.querySelector('main .bf-breadcrumb a[href="#/docs"]') &&
          document.querySelector('${nav} [aria-current="page"]')?.hash === ${JSON.stringify(href)}`) || undefined);
      };
      await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 880, deviceScaleFactor: 1, mobile: false});
      await send('Page.navigate', {url: base + '#/docs'});
      await waitFor('category tree', async () => await evaluate(`!!document.querySelector('${data}')`) || undefined);
      assert.equal(await evaluate(`document.querySelectorAll('${categories}[open]').length`), 0);
      await summary(data);
      await pressReferenceKey(send, ' ');
      assert.equal(await isOpen(data), true);
      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate(`document.activeElement.hash`), '#/docs/categories/data');
      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate(`document.activeElement.matches('${topic} > summary')`), true);
      await pressReferenceKey(send, 'Enter');
      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate(`document.activeElement.matches(${JSON.stringify(link)})`), true);
      await pressReferenceKey(send, 'Enter');
      await waitFor('grid route', async () => await evaluate(`document.querySelector('${nav} [aria-current="page"]')?.hash === '#/docs/components/data-grid'`) || undefined);
      await summary(data);
      await pressReferenceKey(send, 'Enter');
      assert.equal(await isOpen(data), false);
      await evaluate(`document.querySelector('.bf-shell-mode-desktop').click()`);
      assert.equal(await isOpen(data), false);
      assert.equal(await evaluate(`document.querySelector('${data} > summary').title`), 'داده و گردش‌کار');
      await route('#/docs/components/crud-form');
      assert.equal(await isOpen(data), true);
      assert.equal(await isOpen(topic), true, 'unrelated branch keeps its manual open state');
      assert.equal(await isOpen(`${data} > .bf-menu-subgroups > details:nth-child(2)`), true);
      await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: true});
      await waitFor('mobile navigation', async () => await evaluate(`document.querySelector('.bf-shell-toggle').getClientRects().length`) || undefined);
      await evaluate(`document.querySelector('.bf-shell-toggle').click()`);
      assert.equal(await evaluate(`document.querySelector('${nav} [aria-current="page"]').checkVisibility()`), true);
      await summary(directory);
      await pressReferenceKey(send, 'Enter');
      assert.equal(await isOpen(directory), false);
      assert.equal(await evaluate(`document.querySelector('${nav} [aria-current="page"]').checkVisibility()`), false);
    }));
