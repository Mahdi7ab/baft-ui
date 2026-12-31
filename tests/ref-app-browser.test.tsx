import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import test from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {browser, chooseDocsFramework, docsFrameworkSelector, waitFor, withReferenceBrowser} from './helpers/reference-browser';
import {componentCatalog, componentCategories, componentCount, formatCatalogCount, type ComponentCategory} from '../examples/component-catalog';
import {dispatchHref} from '../examples/routes';
import {actionRequiredStatus, featuredOrder, orderStatuses, sampleDestinations, sampleOrders, sampleShipments} from '../examples/demo-data';

test('reference app restores deep links and history and displays consistent demo data',
  // This journey reloads every form and editing guide in a cold development server.
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 180_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
        async function expectPage(suffix: string, heading: string, focused = false) {
          const url = base + suffix;
          await waitFor(`${url} → ${heading}`, async () => {
            const state = await evaluate(`(() => {
              const h1 = document.querySelector('main h1');
              return [location.href, h1?.textContent, document.title, document.activeElement === h1];
            })()`);
            return state?.[0] === url && state[1] === heading && state[2] === `${heading} | برنامهٔ مرجع بافت` && (!focused || state[3])
              ? true : undefined;
          });
          assert.equal(await evaluate(`document.querySelector('.bf-shell-header .ref-appearance-trigger').getAttribute('aria-haspopup')`), 'dialog');
          const parsed = new URL(url);
          if (parsed.hash !== '#/gallery' || !parsed.searchParams.has('poster')) {
            assert.deepEqual(await evaluate(`(() => {
              const header = document.querySelector('.bf-shell-header');
              const actions = header.querySelectorAll('.bf-shell-actions :is(.ref-workspace-help, .ref-appearance-trigger, ' +
                '.ref-app-launcher-trigger, .ref-workspace-profile-trigger)');
              return [Array.from(actions, action => [action.getAttribute('aria-label'), action.checkVisibility()]),
                !!header.querySelector('.ref-site-nav'), header.querySelector('.bf-shell-theme').checkVisibility(),
                !!header.querySelector('.bf-shell-mode-desktop'), !!document.querySelector('.bf-shell-side > .bf-shell-mode-desktop')];
            })()`), [[['راهنما', true], ['تنظیمات', true], ['برنامه‌های بافت', true], ['نمایه', true]],
              false, false, false, true], 'Workbench pages share the Drive header and sidebar disclosure');
          }
        }
        const keyCodes = {Tab: 9, Enter: 13, Escape: 27, ' ': 32, End: 35, Home: 36, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40};
        async function press(key: keyof typeof keyCodes) {
          const params = {key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: keyCodes[key]};
          await send('Input.dispatchKeyEvent', {type: 'keyDown', ...params, text: key === 'Enter' ? '\r' : key === ' ' ? key : undefined});
          await send('Input.dispatchKeyEvent', {type: 'keyUp', ...params});
        }
        async function open(suffix: string, heading: string) {
          const result = await send('Page.navigate', {url: base + suffix});
          assert.ok(!result.errorText, result.errorText);
          await expectPage(suffix, heading);
        }

        async function clickHeader(href: string) {
          const launcher = '.ref-app-launcher-trigger';
          await evaluate(`document.querySelector('${launcher}').click()`);
          await evaluate(`document.querySelector('.ref-app-launcher-panel:not([hidden]) a[href="${href}"]').click()`);
        }
        async function openAppearance() {
          await evaluate(`document.querySelector('.ref-appearance-trigger').click()`);
          await waitFor('open appearance dialog', async () => await evaluate(`!!document.querySelector('dialog[open] .settings')`) || undefined);
        }
        async function closeAppearance() {
          await evaluate(`document.querySelector('dialog[open] .ref-appearance-close').click()`);
          await waitFor('dismissed appearance dialog', async () => await evaluate(`!document.querySelector('dialog[open] .settings')`) || undefined);
        }
        async function expectAppearance(theme: string, palette: string, direction: string, fontStack: string) {
          assert.deepEqual(await evaluate(`(() => {
            const app = document.querySelector('.ref-app');
            const shell = app.firstElementChild;
            return [shell.dataset.theme, shell.dataset.palette, getComputedStyle(app).direction,
              getComputedStyle(app).getPropertyValue('--ui-font-fa').trim(),
              shell.querySelector('.bf-shell-header .bf-shell-theme input:checked').value];
          })()`), [theme, palette, direction, fontStack, theme]);
        }
        async function selectSetting(name: string, value: string) {
          await evaluate(`(() => {
            const select = document.querySelector('select[name="${name}"]');
            select.value = '${value}';
            select.dispatchEvent(new Event('change', {bubbles: true}));
          })()`);
        }
        async function expectSidebar(label: string, links: string[], active: string[] = []) {
          const state = await evaluate(`(() => {
            const nav = document.querySelector('.bf-shell-side nav');
            return [nav.getAttribute('aria-label'), Array.from(nav.querySelectorAll('a'), a => a.getAttribute('href')),
              Array.from(nav.querySelectorAll('[aria-current="page"]'), a => a.getAttribute('href'))];
          })()`);
          assert.equal(state[0], label);
          assert.deepEqual(state[1].sort(), [...links].sort());
          assert.deepEqual(state[2], active);
          assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.bf-shell-side nav [aria-current="page"]'), link => {
            for (let group = link.closest('details'); group; group = group.parentElement.closest('details')) {
              if (!group.open) return false;
            }
            return true;
          })`), active.map(() => true));
        }
        const preview = '.ref-landing-preview';
        const featuredStatus = orderStatuses[featuredOrder.status];
        const searchInput = `${preview} input[name="order"]`;
        const searchResult = `${preview} [role="status"]`;
        async function searchFromHome(query: string) {
          await evaluate(`(() => {
            const input = document.querySelector(${JSON.stringify(searchInput)});
            input.focus(); input.select();
          })()`);
          await send('Input.insertText', {text: query});
          await press('Enter');
        }
        async function expectFeaturedOrder(number: string, orderStatus = featuredStatus.label as string) {
          await searchFromHome(number);
          await waitFor('featured order in the live preview', async () =>
            await evaluate(`document.querySelector('${searchResult} strong')?.textContent`) === featuredOrder.recipient || undefined);
          assert.equal(await evaluate(`document.querySelector('${searchResult} .bf-badge').textContent`), orderStatus);
        }
        async function expectNoHeavyRoutes() {
          assert.equal(await evaluate(`document.querySelector('.catalog, .bf-editor') === null`), true);
          const loadedPaths: string[] = await evaluate(`performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname)`);
          assert.deepEqual(loadedPaths.filter(path => /\/(?:examples\/gallery\.tsx|(?:react|shared)\/editor\/|styles\/editor\.css)/.test(path)), []);
        }
        const filteredOrdersHref = '#/orders?status=needs-scheduling';
        const needsAction = sampleOrders.filter(order => order.status === actionRequiredStatus);
        const demoLinks = ['#/demo', '#/orders', '#/dispatch', '#/editor'];
        const docsCategories = Object.entries(componentCategories);
        const docsLinks = docsCategories.map(([category]) => `#/docs/categories/${category}`);
        const members = (category: ComponentCategory) => componentCatalog.filter(item => item.category === category);
        const docsSidebarLinks = [...docsLinks, ...componentCatalog.map(({id}) => `#/docs/components/${id}`), '#/docs/icons', '#/docs/tokens', '#/docs/layout'];
        const componentSidebarLinks = docsSidebarLinks.filter(href => !href.startsWith('#/docs/categories/'));
        const docsCount = (category: ComponentCategory) => members(category).length.toLocaleString('fa');
        const dataCategoryHref = '#/docs/categories/data';
        const dataGridHref = '#/docs/components/data-grid';
        const directory = '.ref-docs-directory a';
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});

        await open('', 'از کد تا رابط فارسی');
        await expectSidebar('منوی فضای کار', ['#/', '#/demo', '#/docs', '#/gallery', '#/drive'], ['#/']);
        await expectAppearance('dark', 'blue', 'rtl', "'Baft Vazir', Tahoma, sans-serif");
        const landingActions = '.ref-landing-actions a';
        assert.equal(await evaluate(`document.querySelector('.ref-landing-count').textContent`),
          `${componentCount.toLocaleString('fa')} کامپوننت در کاتالوگ بافت`);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${landingActions}'), a =>
          [a.textContent, a.getAttribute('href')])`), [['شروع کار', '#/get-started'], ['مشاهدهٔ دمو', '#/demo']]);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.studio-highlights a'), a => a.hash)`),
          ['#/docs/components/data-grid', '#/docs/components/date-picker', '#/docs/components/text-editor']);
        const source = '.studio-source';
        const guide = '.studio-guide-link';
        assert.equal(await evaluate(`document.querySelector('${guide}').hash`), '#/get-started/angular');
        assert.match(await evaluate(`document.querySelector('${source} code').textContent`), /app-input/);
        assert.deepEqual(await evaluate(`(() => {
          const select = document.querySelector('${docsFrameworkSelector}');
          return [select.value, Array.from(select.options, option => option.value)];
        })()`), ['Angular', ['Angular', 'React', 'Vue']]);
        await chooseDocsFramework(evaluate, 'React');
        assert.equal(await evaluate(`document.querySelector('${guide}').hash`), '#/get-started/react');
        assert.match(await evaluate(`document.querySelector('${source} code').textContent`), /<Input /);
        await expectFeaturedOrder('۱۰۲۴');
        await expectFeaturedOrder('١٠٢٤');
        await searchFromHome('9999');
        assert.match(await evaluate(`document.querySelector('${searchResult}').textContent`), /پیدا نشد/);
        assert.equal(await evaluate('location.href'), base);
        await expectNoHeavyRoutes();
        assert.equal(await evaluate(`(() => {
          const copy = document.querySelector('.ref-landing-copy').getBoundingClientRect();
          const workbench = document.querySelector('${preview}').getBoundingClientRect();
          const source = document.querySelector('.studio-source').getBoundingClientRect();
          const live = document.querySelector('.studio-live').getBoundingClientRect();
          return workbench.top >= copy.bottom && source.right === live.left && source.top === live.top;
        })()`), true);
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 568, deviceScaleFactor: 1, mobile: true});
        assert.deepEqual(await evaluate(`(() => {
          const [primary, demo] = Array.from(document.querySelectorAll('${landingActions}'), a => a.getBoundingClientRect());
          const workbench = document.querySelector('${preview}').getBoundingClientRect();
          const source = document.querySelector('.studio-source').getBoundingClientRect();
          const live = document.querySelector('.studio-live').getBoundingClientRect();
          return [innerWidth, document.documentElement.scrollWidth === document.documentElement.clientWidth,
            primary.left >= 0 && primary.right <= innerWidth && primary.top >= 0 && primary.bottom <= innerHeight,
            primary.height >= 44 && demo.height >= 44,
            Math.max(primary.bottom, demo.bottom) <= workbench.top && workbench.left >= 0 && workbench.right <= innerWidth,
            live.bottom <= source.top];
        })()`), [320, true, true, true, true, true]);
        await evaluate(`document.querySelector('.ref-landing h1').focus()`);
        for (const [selector, href] of [[`${landingActions}:first-child`, '#/get-started'],
          [`${landingActions}:last-child`, '#/demo']]) {
          await press('Tab');
          assert.deepEqual(await evaluate(`[document.activeElement.matches('${selector}'), document.activeElement.getAttribute('href')]`),
            [true, href]);
        }
        await press('Enter');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await expectNoHeavyRoutes();
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-stats .bf-widget'), card =>
          [card.getAttribute('aria-label'), card.querySelector('.bf-value').textContent])`), [
          ['نیازمند اقدام', needsAction.length.toLocaleString('fa')],
          ['سفارش‌های نمونه', sampleOrders.length.toLocaleString('fa')],
          ['ارسال‌های نمونه', sampleShipments.length.toLocaleString('fa')],
        ]);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-queue tbody tr'), row =>
          [row.cells[0].textContent, row.cells[1].textContent, row.cells[2].textContent, row.querySelector('.bf-badge').dataset.tone])`),
          needsAction.map(order => [order.id, order.recipient, featuredStatus.label, featuredStatus.tone]));
        assert.deepEqual(await evaluate(`(() => {
          const card = document.querySelector('.ref-demo-priority');
          const link = card.querySelector('a');
          card.scrollIntoView({block: 'nearest'});
          const bounds = card.getBoundingClientRect();
          return [document.documentElement.scrollWidth, ...Array.from(document.querySelectorAll('.ref-demo-queue .ui-data-grid'), grid => grid.scrollWidth === grid.clientWidth), link.getAttribute('href'),
            link.getBoundingClientRect().height >= 44,
            document.elementFromPoint(bounds.x + 8, bounds.y + 8) === link];
        })()`), [320, true, filteredOrdersHref, true, true]);
        for (const selector of ['main a[href="#/drive"]', 'select[name="demo-scenario"]', '.ref-demo-scenario button[type="submit"]',
          '.ref-demo-scenario button[type="button"]', '.ref-drive-shortcuts a[href="#/orders"]',
          '.ref-drive-shortcuts a[href="#/dispatch"]', '.ref-demo-queue .ui-data-grid', '.ref-demo-filter-link']) {
          await press('Tab');
          assert.equal(await evaluate(`document.activeElement.matches(${JSON.stringify(selector)})`), true);
        }
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13});
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        const visibleOrderIds = `Array.from(document.querySelectorAll('.order-grid tbody tr:has(.ui-grid-toggle-cell)'), row => row.cells[2].textContent)`;
        const orderStatusSelect = `document.querySelector('select[name="order-status"]')`;
        assert.equal(await evaluate(`${orderStatusSelect}.value`), actionRequiredStatus);
        assert.deepEqual(await evaluate(visibleOrderIds), needsAction.map(order => order.id));
        await expectSidebar('منوی دمو', demoLinks, ['#/orders']);
        assert.equal(await evaluate(`document.querySelector('.ref-app-launcher-panel a[data-menu-section]:not([aria-current])')?.hash`), '#/demo');
        await evaluate('history.back()');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate('history.forward()');
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        assert.deepEqual(await evaluate(visibleOrderIds), needsAction.map(order => order.id));
        await evaluate('history.back()');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate(`document.querySelector('.ref-shortcuts a[href="#/orders"]').click()`);
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);

        const recordFields = `record => Object.fromEntries(Array.from(record.querySelectorAll('.bf-record-details-field'),
          field => [field.querySelector('dt').textContent, field.querySelector('dd').textContent]))`;
        const gridRows: string[][] = [];
        const orderDetails: Record<string, Record<string, string>> = {};
        async function readOrderPage() {
          const rows: string[][] = await evaluate(`Array.from(document.querySelectorAll('.order-grid tbody tr:has(.ui-grid-toggle-cell)'),
            row => Array.from(row.cells).slice(2, 5).map(cell => cell.textContent))`);
          gridRows.push(...rows);
          for (const [id] of rows) {
            assert.ok(!Object.hasOwn(orderDetails, id), `Order ${id} repeated across pages`);
            await evaluate(`document.querySelector('button[aria-label="باز کردن جزئیات سفارش ${id}"]').click()`);
            orderDetails[id] = await evaluate(`(${recordFields})(document.querySelector('.order-grid .bf-record-details'))`);
          }
        }
        const nextPage = `Array.from(document.querySelectorAll('.order-grid .bf-grid-pager button'))
          .find(button => button.textContent === 'صفحه بعد')`;
        await readOrderPage();
        while (await evaluate(`!(${nextPage}).disabled`)) {
          await evaluate(`(${nextPage}).click()`);
          await readOrderPage();
        }
        assert.deepEqual(gridRows, sampleOrders.map(order => [order.id, order.recipient, order.quantity.toLocaleString('fa')]));
        for (const order of sampleOrders) {
          assert.equal(orderDetails[order.id]['شماره سفارش'], order.id);
          assert.equal(orderDetails[order.id]['وضعیت'], orderStatuses[order.status].label);
        }
        assert.equal(orderDetails[featuredOrder.id]['ارسال'], 'هنوز هماهنگ نشده است');

        const numberInput = 'input[name="order-number"]';
        const recipientInput = 'input[aria-label="فیلتر گیرنده"]';
        const clearOrderFilters = `Array.from(document.querySelectorAll('main button.bf-button'))
          .find(button => button.textContent === 'پاک کردن فیلترها')`;
        const filterOrdersBy = async (selector: string, value: string) => {
          await evaluate(`(() => {
            const field = document.querySelector(${JSON.stringify(selector)});
            field.focus(); field.select();
          })()`);
          await send('Input.insertText', {text: value});
        };
        assert.deepEqual(await evaluate(`(() => {
          const field = document.querySelector(${JSON.stringify(numberInput)});
          return [field.labels[0].textContent, field.type, field.inputMode,
            document.getElementById(field.getAttribute('aria-describedby')).textContent];
        })()`), ['شماره سفارش', 'search', 'numeric', 'با رقم فارسی یا لاتین؛ مثل ۱۰۲۴ یا 1024.']);
        assert.equal(await evaluate(`${clearOrderFilters}.disabled`), true);
        assert.equal(await evaluate(`document.querySelector('input[aria-label="فیلتر شماره سفارش"]') === null`), true);
        // Search the entire dataset from page two, using Persian, Latin, and mixed digits.
        for (const term of ['۱۰۲۴', ' 1024 ', '1۰٢۴']) {
          await filterOrdersBy(numberInput, term);
          assert.deepEqual(await evaluate(visibleOrderIds), [featuredOrder.id]);
          assert.equal(await evaluate(`(${nextPage}).disabled`), true);
        }
        await filterOrdersBy(numberInput, '9999');
        assert.deepEqual(await evaluate(visibleOrderIds), []);
        assert.match(await evaluate(`document.querySelector('.order-grid tbody [role="status"]').textContent`),
          /شمارهٔ سفارش را بررسی کنید یا فیلترها را پاک کنید/);

        // The dashboard status filter, order number, and a grid column filter are combined.
        await selectSetting('order-status', actionRequiredStatus);
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(numberInput)}).value`), '');
        await filterOrdersBy(numberInput, '۱۰۲');
        await evaluate(`document.querySelector('.order-grid .bf-grid-filters summary').click()`);
        await filterOrdersBy(recipientInput, 'آبان');
        const markedInput = 'input[name="marked-orders"]';
        await evaluate(`document.querySelector(${JSON.stringify(markedInput)}).click()`);
        const openOrder = `document.querySelector('button[aria-label="باز کردن جزئیات سفارش ${featuredOrder.id}"]')`;
        assert.deepEqual(await evaluate(visibleOrderIds), [featuredOrder.id]);
        await evaluate(`${openOrder}.focus()`);
        await press('Enter');
        await waitFor('focus on the open order detail', async () => await evaluate(
          `document.activeElement.matches('.ref-order-detail h3')`) || undefined);
        assert.deepEqual(await evaluate(`(() => {
          const toggle = document.querySelector('.order-grid button[aria-expanded="true"][aria-controls]');
          const detail = document.getElementById(toggle.getAttribute('aria-controls'));
          const viewport = document.querySelector('.order-grid .ui-data-grid');
          const panel = detail.firstElementChild.getBoundingClientRect();
          const bounds = viewport.getBoundingClientRect();
          return [detail.contains(document.activeElement), document.activeElement.textContent,
            panel.left >= bounds.left && panel.right <= bounds.right, document.documentElement.scrollWidth];
        })()`), [true, `جزئیات سفارش ${featuredOrder.id}`, true, 320]);
        assert.equal(await evaluate(`(${recordFields})(document.querySelector('.order-grid .bf-record-details'))['گیرنده']`), featuredOrder.recipient);
        await press('Tab');
        assert.equal(await evaluate('document.activeElement.textContent'), 'یادداشت تحویل');
        await press('Tab');
        assert.equal(await evaluate('document.activeElement.textContent'), 'بازگشت به نتایج');
        await press('Enter');
        assert.equal(await evaluate(`document.querySelector('.ref-order-detail') === null && document.activeElement === ${openOrder}`), true);
        assert.deepEqual(await evaluate(visibleOrderIds), [featuredOrder.id]);
        assert.deepEqual(await evaluate(`[location.hash, ${orderStatusSelect}.value, ...${JSON.stringify([numberInput, recipientInput])}
          .map(selector => document.querySelector(selector).value), document.querySelector(${JSON.stringify(markedInput)}).checked]`),
          [filteredOrdersHref, actionRequiredStatus, '۱۰۲', 'آبان', true]);

        await evaluate('history.back()');
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(numberInput)}).value`), '9999');
        await evaluate(`${clearOrderFilters}.focus()`);
        await press('Enter');
        assert.equal(await evaluate(`document.activeElement.matches(${JSON.stringify(numberInput)})`), true);
        assert.deepEqual(await evaluate(visibleOrderIds), sampleOrders.slice(0, 2).map(order => order.id));
        await evaluate('history.back()');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate(`document.querySelector('.ref-shortcuts a[href="#/dispatch"]').click()`);
        await expectPage('#/dispatch', 'هماهنگی ارسال', true);
        const dispatchDetails: Record<string, string>[] = await evaluate(`Array.from(
          document.querySelectorAll('.dispatch-records .bf-record-details'), ${recordFields})`);
        assert.deepEqual(dispatchDetails.map(record => record['شماره سفارش']), sampleShipments.map(shipment => shipment.orderId));
        for (const [index, shipment] of sampleShipments.entries()) {
          const record = dispatchDetails[index];
          assert.equal(record['مقصد ارسال'], sampleDestinations.find(destination => destination.key === shipment.destinationKey)?.label);
          for (const label of ['مقصد ارسال', 'تاریخ تحویل', 'ساعت تحویل']) {
            assert.ok(record[label]);
            assert.equal(record[label], orderDetails[shipment.orderId][label]);
          }
        }
        assert.deepEqual(await evaluate(`Array.from(document.querySelector('#dispatch-order').options).slice(1).map(option => option.value)`),
          needsAction.map(order => order.id));
        assert.deepEqual(await evaluate(`Array.from(document.querySelector('#dispatch-destination').options).slice(1).map(option => option.textContent)`),
          sampleDestinations.map(destination => destination.label));
        await evaluate(`document.querySelector('.dispatch-options button[type="submit"]').click()`);
        await waitFor('general form error summary focus', async () => await evaluate(
          `document.activeElement.matches('.bf-error-summary')`) || undefined);
        assert.equal(await evaluate(`document.querySelectorAll('.bf-error-summary__action').length`), 4);
        await evaluate(`document.querySelector('.bf-error-summary__action').click()`);
        assert.equal(await evaluate(`document.activeElement.id`), 'dispatch-order');
        assert.equal(await evaluate(`document.querySelectorAll('.dispatch-records li').length`), sampleShipments.length);
        assert.equal(await evaluate('document.documentElement.scrollWidth'), 320);
        assert.deepEqual(await evaluate(`performance.getEntriesByType('resource').filter(entry =>
          ['fetch', 'xmlhttprequest'].includes(entry.initiatorType) || new URL(entry.name).origin !== location.origin
        ).map(entry => entry.name)`), []);
        await evaluate('history.back()');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate('history.back()');
        await expectPage('', 'از کد تا رابط فارسی', true);

        // Dispatch from the same filtered order detail, with no option to choose a different order.
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate(`document.querySelector('.ref-demo-filter-link').click()`);
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        assert.deepEqual(await evaluate(visibleOrderIds), [featuredOrder.id]);
        await evaluate(`${openOrder}.click()`);
        const dispatchLink = '.ref-order-detail a[data-variant="primary"]';
        const boundDispatchHref = dispatchHref(featuredOrder.id);
        assert.equal(await evaluate(`document.querySelector('${dispatchLink}').getAttribute('href')`), boundDispatchHref);
        await evaluate(`document.querySelector('${dispatchLink}').focus()`);
        await press('Enter');
        await expectPage(boundDispatchHref, 'هماهنگی ارسال', true);
        await expectSidebar('منوی دمو', demoLinks, ['#/dispatch']);
        const assertBoundForm = async () => assert.deepEqual(await evaluate(`[
          document.querySelector('.dispatch-order-context bdi').textContent,
          document.querySelector('#dispatch-order') === null, document.documentElement.scrollWidth
        ]`), [featuredOrder.id, true, 320]);
        await assertBoundForm();
        await evaluate('history.back()');
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        assert.deepEqual(await evaluate(visibleOrderIds), [featuredOrder.id]);
        await evaluate('history.forward()');
        await expectPage(boundDispatchHref, 'هماهنگی ارسال', true);
        await assertBoundForm();

        const submit = `document.querySelector('.dispatch-options button[type="submit"]')`;
        const selectDispatchPart = (selector: string, value: string) => evaluate(`(() => {
          const field = document.querySelector(${JSON.stringify(selector)});
          field.value = ${JSON.stringify(value)};
          field.dispatchEvent(new Event('change', {bubbles: true}));
        })()`);
        // An incomplete date/time has no canonical value. A failed submit must not write even a partial shipment.
        await selectDispatchPart('#dispatch-date', '1405');
        await selectDispatchPart('#dispatch-time', '9');
        await evaluate(`${submit}.focus()`);
        await press('Enter');
        await waitFor('bound form error summary focus', async () => await evaluate(
          `document.activeElement.matches('.bf-error-summary')`) || undefined);
        assert.equal(await evaluate(`document.querySelectorAll('.bf-error-summary__action').length`), 3);
        await evaluate(`document.querySelectorAll('.bf-error-summary__action')[1].focus()`);
        await press('Enter');
        assert.deepEqual(await evaluate(`(() => {
          const field = document.activeElement;
          return [field.id, field.value, field.getAttribute('aria-invalid'),
            document.getElementById(field.getAttribute('aria-describedby')).textContent];
        })()`), ['dispatch-date', '1405', 'true', 'سال، ماه و روز تحویل را انتخاب کنید.']);
        assert.equal(await evaluate(`document.querySelectorAll('.dispatch-records li').length`), sampleShipments.length);
        assert.equal(await evaluate(`document.documentElement.scrollWidth`), 320);
        await selectDispatchPart('#dispatch-destination', 'north');
        await selectDispatchPart('fieldset:has(#dispatch-date) label:nth-child(2) select', '9');
        await selectDispatchPart('fieldset:has(#dispatch-date) label:nth-child(3) select', '10');
        await selectDispatchPart('fieldset:has(#dispatch-time) label:nth-child(2) select', '5');
        assert.equal(await evaluate(`document.querySelector('.bf-error-summary') === null`), true);
        await evaluate(`${submit}.focus()`);
        await press('Enter');
        await waitFor('shipment confirmation focus', async () => await evaluate(
          `document.activeElement.textContent === 'زمان و مقصد ارسال ثبت شد'`) || undefined);
        const submittedFields = {'مقصد ارسال': 'انبار شمال', 'تاریخ تحویل': '۱۰ آذر ۱۴۰۵', 'ساعت تحویل': '۰۹:۰۵'};
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.dispatch-records .bf-record-details'), ${recordFields}).at(-1)`),
          {'شماره سفارش': featuredOrder.id, ...submittedFields});
        assert.equal(await evaluate(`document.querySelectorAll('.dispatch-records li').length`), sampleShipments.length + 1);
        assert.equal(await evaluate(`document.querySelector('.dispatch-order-context .bf-badge').textContent`), orderStatuses['ready-to-ship'].label);
        assert.equal(await evaluate(`document.documentElement.scrollWidth`), 320);
        await evaluate(`document.querySelector('.dispatch-actions a[href="#/demo"]').click()`);
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-stats .bf-value'), value => value.textContent)`), ['۱', '۴', '۳']);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-chart tbody td'), cell => cell.textContent)`), ['۱', '۲', '۱']);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-queue tbody tr'), row => row.cells[0].textContent)`),
          needsAction.filter(order => order !== featuredOrder).map(order => order.id));
        await evaluate(`document.querySelector('.ref-demo-filter-link').click()`);
        await expectPage(filteredOrdersHref, 'پیگیری سفارش‌ها', true);
        assert.deepEqual(await evaluate(visibleOrderIds), []);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(recipientInput)}).value`), 'آبان');
        await evaluate(`${clearOrderFilters}.click()`);
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);
        await evaluate(`${openOrder}.click()`);
        assert.deepEqual(await evaluate(`(() => {
          const detail = document.querySelector('.ref-order-detail');
          return [detail.querySelector('a') === null, (${recordFields})(detail.querySelector('.bf-record-details'))];
        })()`), [true, {'شماره سفارش': featuredOrder.id, 'گیرنده': featuredOrder.recipient,
          'تعداد': featuredOrder.quantity.toLocaleString('fa'), 'وضعیت': orderStatuses['ready-to-ship'].label, ...submittedFields}]);

        for (const [href, heading] of [[boundDispatchHref, 'وضعیت هماهنگی سفارش'],
          [dispatchHref('missing'), 'سفارش پیدا نشد']]) {
          await evaluate(`location.hash = ${JSON.stringify(href)}`);
          await expectPage(href, 'هماهنگی ارسال', true);
          assert.deepEqual(await evaluate(`[document.querySelector('.dispatch-panel h2').textContent,
            document.querySelector('.dispatch-options') === null, document.querySelectorAll('.dispatch-records li').length]`),
            [heading, true, sampleShipments.length + 1]);
        }
        assert.deepEqual(await evaluate(`performance.getEntriesByType('resource').filter(entry =>
          ['fetch', 'xmlhttprequest'].includes(entry.initiatorType) || new URL(entry.name).origin !== location.origin
        ).map(entry => entry.name)`), []);
        await evaluate(`document.querySelector('.dispatch-actions a[href="#/dispatch"]').click()`);
        await expectPage('#/dispatch', 'هماهنگی ارسال', true);
        const remainingOrder = needsAction.find(order => order.id !== featuredOrder.id)!;
        assert.deepEqual(await evaluate(`Array.from(document.querySelector('#dispatch-order').options).slice(1).map(option => option.value)`),
          [remainingOrder.id]);
        await selectDispatchPart('#dispatch-order', remainingOrder.id);
        await selectDispatchPart('#dispatch-destination', 'west');
        await selectDispatchPart('#dispatch-date', '1405');
        await selectDispatchPart('fieldset:has(#dispatch-date) label:nth-child(2) select', '9');
        await selectDispatchPart('fieldset:has(#dispatch-date) label:nth-child(3) select', '11');
        await selectDispatchPart('#dispatch-time', '0');
        await selectDispatchPart('fieldset:has(#dispatch-time) label:nth-child(2) select', '0');
        await evaluate(`${submit}.click()`);
        await waitFor('second shipment confirmation', async () => await evaluate(
          `document.activeElement.textContent === 'زمان و مقصد ارسال ثبت شد'`) || undefined);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.dispatch-records .bf-record-details'), ${recordFields}).at(-1)`),
          {'شماره سفارش': remainingOrder.id, 'مقصد ارسال': 'انبار غرب', 'تاریخ تحویل': '۱۱ آذر ۱۴۰۵', 'ساعت تحویل': '۰۰:۰۰'});
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-demo-stats .bf-value'), value => value.textContent)`), ['۰', '۴', '۴']);
        await evaluate(`document.querySelector('.ref-shortcuts a[href="#/dispatch"]').click()`);
        await expectPage('#/dispatch', 'هماهنگی ارسال', true);
        assert.equal(await evaluate(`document.querySelector('.dispatch-panel h2').textContent`), 'سفارشی در انتظار هماهنگی نیست');
        assert.equal(await evaluate(`document.querySelector('.dispatch-options') === null`), true);
        await clickHeader('#/');
        await expectPage('#/', 'از کد تا رابط فارسی', true);
        await expectFeaturedOrder('1024', orderStatuses['ready-to-ship'].label);

        // Simulated results are repeatable, shared by the order routes, and preserve session edits until reset.
        await evaluate(`location.hash = '#/editor'`);
        await expectPage('#/editor', 'ویرایشگر متن', true);
        await waitFor('the editor before demo reset', async () => await evaluate(`Boolean(document.querySelector('.bf-editor-content'))`) || undefined);
        const editor = '.bf-editor-content';
        const initialNote = await evaluate(`document.querySelector('${editor}').innerHTML`);
        await evaluate(`(() => {
          const field = document.querySelector('${editor}');
          field.focus(); getSelection().selectAllChildren(field);
        })()`);
        await send('Input.insertText', {text: 'یادداشت آزمایشی جدید'});
        assert.equal(await evaluate(`document.querySelector('${editor}').textContent`), 'یادداشت آزمایشی جدید');
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        const stateSelector = '.ref-demo-data-state';
        const scenarioSelect = 'select[name="demo-scenario"]';
        const scenarioRun = '.ref-demo-scenario button[type="submit"]';
        const scenarioReset = '.ref-demo-scenario button[type="button"]';
        const statValues = `Array.from(document.querySelectorAll('.ref-demo-stats .bf-value'), value => value.textContent)`;
        async function clickScenarioButton(selector: string) {
          await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
          await press('Enter');
        }
        async function expectScenarioState(state: string, title: string) {
          await waitFor(`demo state ${state}`, async () => await evaluate(`document.querySelector('${stateSelector}')?.dataset.state`) === state || undefined);
          assert.deepEqual(await evaluate(`[document.querySelector('${stateSelector} h2').textContent,
            document.querySelector('.ref-demo-announcement').textContent,
            document.querySelector('.ref-demo-stats, .order-grid, .dispatch-controls') === null,
            document.documentElement.scrollWidth]`), [title, title, true, 320]);
        }
        await selectSetting('demo-scenario', 'empty');
        assert.deepEqual(await evaluate(statValues), ['۰', '۴', '۴']);
        await clickScenarioButton(scenarioRun);
        await expectScenarioState('loading', 'در حال بارگذاری سفارش‌ها');
        assert.deepEqual(await evaluate(`[document.querySelector('${stateSelector}').getAttribute('aria-busy'),
          document.querySelector('${stateSelector} .bf-skeleton').getAttribute('aria-hidden')]`), ['true', 'true']);
        await expectScenarioState('empty', 'در این سناریو سفارشی وجود ندارد');
        await evaluate(`location.hash = '#/orders'`);
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);
        await expectScenarioState('empty', 'در این سناریو سفارشی وجود ندارد');
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await selectSetting('demo-scenario', 'error');
        await clickScenarioButton(scenarioRun);
        await expectScenarioState('loading', 'در حال بارگذاری سفارش‌ها');
        await expectScenarioState('error', 'بارگذاری سفارش‌ها ناموفق بود');
        await evaluate(`location.hash = ${JSON.stringify(boundDispatchHref)}`);
        await expectPage(boundDispatchHref, 'هماهنگی ارسال', true);
        await expectScenarioState('error', 'بارگذاری سفارش‌ها ناموفق بود');
        const recover = `${stateSelector} button`;
        assert.equal(await evaluate(`document.querySelector('${recover}').textContent`), 'تلاش مجدد');
        await clickScenarioButton(recover);
        await expectScenarioState('loading', 'در حال بارگذاری سفارش‌ها');
        assert.equal(await evaluate(`document.activeElement.matches('main h1')`), true);
        await waitFor('the recovered dispatch route', async () => await evaluate(
          `document.querySelectorAll('.dispatch-records li').length === 4`) || undefined);
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        assert.deepEqual(await evaluate(statValues), ['۰', '۴', '۴']);
        assert.equal(await evaluate(`document.querySelector('${scenarioSelect}').value`), 'ready');

        // Reset during a pending simulation: the old result must not arrive after the fixtures return.
        await evaluate(`location.hash = '#/orders'`);
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);
        await filterOrdersBy(numberInput, '9999');
        await openAppearance();
        await selectSetting('palette', 'plum');
        await closeAppearance();
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await selectSetting('demo-scenario', 'error');
        await clickScenarioButton(scenarioRun);
        await expectScenarioState('loading', 'در حال بارگذاری سفارش‌ها');
        await clickScenarioButton(scenarioReset);
        assert.equal(await evaluate(`document.activeElement.matches('${scenarioReset}')`), true);
        assert.match(await evaluate(`document.querySelector('.ref-demo-announcement').textContent`), /به حالت اولیه برگشتند/);
        await delay(900);
        assert.deepEqual(await evaluate(statValues), ['۲', '۴', '۲']);
        assert.equal(await evaluate(`document.querySelector('${scenarioSelect}').value`), 'ready');
        await expectAppearance('dark', 'plum', 'rtl', "'Baft Vazir', Tahoma, sans-serif");
        await evaluate(`document.querySelector('.ref-shortcuts a[href="#/orders"]').click()`);
        await expectPage('#/orders', 'پیگیری سفارش‌ها', true);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(numberInput)}).value`), '');
        assert.deepEqual(await evaluate(visibleOrderIds), sampleOrders.slice(0, 2).map(order => order.id));
        await evaluate(`${openOrder}.click()`);
        assert.equal(await evaluate(`document.querySelector('${dispatchLink}').getAttribute('href')`), boundDispatchHref);
        await evaluate(`document.querySelector('${dispatchLink}').click()`);
        await expectPage(boundDispatchHref, 'هماهنگی ارسال', true);
        await assertBoundForm();
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.dispatch-records .bf-record-details'), ${recordFields})`), dispatchDetails);
        await evaluate(`location.hash = '#/editor'`);
        await expectPage('#/editor', 'ویرایشگر متن', true);
        await waitFor('the editor after demo reset', async () => await evaluate(`document.querySelector('${editor}')?.innerHTML`) === initialNote || undefined);
        await evaluate(`location.hash = '#/demo'`);
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await selectSetting('demo-scenario', 'error');
        await clickScenarioButton(scenarioRun);
        await expectScenarioState('error', 'بارگذاری سفارش‌ها ناموفق بود');
        await clickScenarioButton(scenarioReset);
        assert.deepEqual(await evaluate(statValues), ['۲', '۴', '۲']);
        await clickHeader('#/');
        await expectPage('#/', 'از کد تا رابط فارسی', true);
        await expectFeaturedOrder('1024');
        assert.deepEqual(await evaluate(`performance.getEntriesByType('resource').filter(entry =>
          ['fetch', 'xmlhttprequest'].includes(entry.initiatorType) || new URL(entry.name).origin !== location.origin
        ).map(entry => entry.name)`), []);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate('document.querySelector(\'.ref-content a[href="#/get-started"]\').click()');
        await expectPage('#/get-started', 'شروع کار', true);
        assert.deepEqual(await evaluate(`(() => {
          const guide = document.querySelector('.ref-guide');
          const terminal = guide.querySelector('pre');
          const frameworks = [...guide.querySelector('.ref-guide-frameworks').children];
          return {
            direction: getComputedStyle(terminal).direction,
            frameworkRows: new Set(frameworks.map(card => card.getBoundingClientRect().top)).size,
            commands: terminal.textContent.split('\\n'),
            frameworks: frameworks.map(framework => [framework.querySelector('h3').textContent,
              ...Array.from(framework.querySelectorAll('code'), code => code.textContent)]),
          };
        })()`), {
          direction: 'ltr',
          frameworkRows: 1,
          commands: ['git clone https://github.com/Mahdi7ab/baft-ui.git', 'cd baft-ui', 'npm ci', 'npm run dev'],
          frameworks: [
            ['React', 'react/index.tsx', 'styles/tokens.css', 'styles/react.css'],
            ['Angular', 'angular/index.ts', 'styles/tokens.css', 'styles/angular-controls.css'],
            ['Vue', 'vue/index.ts', 'styles/vue.css'],
          ],
        });
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.deepEqual(await evaluate(`(() => {
          const code = document.querySelector('.ref-guide pre');
          return [innerWidth, document.documentElement.scrollWidth === document.documentElement.clientWidth,
            code.scrollWidth === code.clientWidth, new Set([...document.querySelectorAll('.ref-guide-frameworks > *')].map(card => card.getBoundingClientRect().top)).size];
        })()`), [320, true, true, 3]);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate('document.querySelector(\'.ref-content a[href="#/demo"]\').click()');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await evaluate('history.back()');
        await expectPage('#/get-started', 'شروع کار', true);
        await evaluate('history.back()');
        await expectPage('#/', 'از کد تا رابط فارسی', true);
        await evaluate('history.forward()');
        await expectPage('#/get-started', 'شروع کار', true);

        await evaluate(`document.querySelector('.ref-content a[href="#/get-started/react"]').click()`);
        await expectPage('#/get-started/react', 'شروع کار با React', true);
        await waitFor('the React quick-start example', async () => await evaluate(
          `Boolean(document.querySelector('.ref-guide-preview form'))`) || undefined);
        const examplePath = new URL('../examples/first-order-form.tsx', import.meta.url);
        const sameLines = (source: string) => source.replace(/\r\n/g, '\n').trimEnd();
        const compiledSource = await readFile(examplePath, 'utf8');
        assert.equal(sameLines(await evaluate(`document.querySelector('.ref-guide pre code').textContent`)), sameLines(compiledSource));
        assert.deepEqual(await evaluate(`(() => {
          const form = document.querySelector('.ref-guide-preview form');
          const input = form.querySelector('input');
          const label = form.querySelector('label');
          label.click();
          form.querySelector('button').click();
          return [getComputedStyle(form).direction, getComputedStyle(document.querySelector('.ref-guide pre')).direction,
            label.textContent.trim(), label.control === input, document.activeElement === input, input.validity.valueMissing,
            document.getElementById(input.getAttribute('aria-describedby'))?.textContent, form.querySelector('[role="status"]').textContent];
        })()`), ['rtl', 'ltr', 'شمارهٔ سفارش *', true, true, true, 'مثلاً ۱۰۲۴', '']);
        await send('Input.insertText', {text: '۱۰۲۴'});
        await evaluate(`document.querySelector('.ref-guide-preview button').click()`);
        await waitFor('the submitted order number', async () => await evaluate(
          `document.querySelector('.ref-guide-preview [role="status"]').textContent === 'شمارهٔ واردشده: ۱۰۲۴'`) || undefined);
        assert.equal(await evaluate('location.hash'), '#/get-started/react');
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate(`document.querySelector('.ref-content a[href="#/get-started"]').click()`);
        await expectPage('#/get-started', 'شروع کار', true);

        await evaluate(`document.querySelector('.ref-content a[href="#/get-started/angular"]').click()`);
        await expectPage('#/get-started/angular', 'شروع کار با Angular', true);
        const angularSource = await readFile(new URL('../examples/angular-order-alerts.component.ts', import.meta.url), 'utf8');
        const codeBlocks = await evaluate(`Array.from(document.querySelectorAll('.ref-guide pre'), pre =>
          [getComputedStyle(pre).direction, pre.querySelector('code').textContent])`);
        assert.deepEqual(codeBlocks.map(([direction]: [string, string]) => direction), ['ltr', 'ltr']);
        assert.equal(sameLines(codeBlocks[0][1]), "@import '../baft-ui/styles/tokens.css';\n@import '../baft-ui/styles/angular-controls.css';");
        assert.equal(sameLines(codeBlocks[1][1]), sameLines(angularSource));
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate(`document.querySelector('.ref-content a[href="#/get-started"]').click()`);
        await expectPage('#/get-started', 'شروع کار', true);

        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
        await evaluate(`window.demoHeader = document.querySelector('.bf-shell-header'); void 0`);
        await openAppearance();
        await selectSetting('theme', 'light');
        assert.deepEqual(await evaluate(`[
          window.demoHeader.closest('.bf-shell').dataset.theme,
          window.demoHeader.querySelector('.bf-shell-theme input:checked').value,
        ]`), ['light', 'light']);
        await selectSetting('theme', 'dark');
        await selectSetting('palette', 'jade');
        await selectSetting('font', 'system');
        await selectSetting('direction', 'ltr');
        await closeAppearance();
        await clickHeader('#/docs');
        await expectPage('#/docs', 'مستندات', true);
        await expectSidebar('منوی مستندات', docsSidebarLinks);
        assert.match(await evaluate(`document.querySelector('.ref-docs > .ref-lead').textContent`),
          new RegExp(`^${componentCount.toLocaleString('fa')} کامپوننت`));
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${directory}'), a =>
          [a.getAttribute('href'), a.querySelector('strong').textContent, a.querySelector('span').textContent])`),
          docsCategories.map(([category, label], i) => [docsLinks[i], label, `${docsCount(category as ComponentCategory)} کامپوننت`]));
        const categoryGroups = '.bf-shell-side nav > details:first-child > .bf-menu-subgroups > details';
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${categoryGroups}'), group =>
          [group.querySelector('.bf-menu-label').textContent, group.querySelector('.bf-menu-badge').textContent, group.open])`),
          docsCategories.map(([category, label]) => [label, docsCount(category as ComponentCategory), false]));
        assert.equal(await evaluate(`document.querySelector('.ref-docs-footer a').getAttribute('href')`), '#/gallery');
        assert.deepEqual(await evaluate(`[
          document.querySelector('.bf-shell-header') === window.demoHeader,
          window.demoHeader.querySelector('.bf-shell-theme').checkVisibility(),
        ]`), [true, false]);
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
        const searchField = '.bf-shell-header input[name="docs-search"]';
        const searchResults = '.ref-docs-search-results';
        const searchStatus = `${searchResults} [role="status"]`;
        const clearSearch = '.ref-header-search button';
        async function typeDocsQuery(query: string) {
          await evaluate(`(() => {
            const input = document.querySelector('${searchField}');
            input.focus(); input.select();
          })()`);
          await send('Input.insertText', {text: query});
        }
        async function expectDocsResults(hrefs: string[]) {
          assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${searchResults} a'), a => a.getAttribute('href'))`), hrefs);
          const expected = hrefs.length ? `${hrefs.length.toLocaleString('fa')} کامپوننت پیدا شد.` : 'کامپوننتی پیدا نشد.';
          assert.equal(await evaluate(`document.querySelector('${searchStatus}').textContent`), expected);
        }
        assert.deepEqual(await evaluate(`(() => {
          const field = document.querySelector('${searchField}');
          const landmark = field.closest('[role="search"]');
          return [document.querySelectorAll('input[name="docs-search"]').length, field.type,
            field.getAttribute('aria-label'), landmark?.getAttribute('aria-label'),
            document.getElementById(field.getAttribute('aria-controls')) === document.querySelector('main ${searchResults}')];
        })()`), [1, 'search', 'جست‌وجوی کامپوننت‌ها', 'مستندات بافت', true]);
        for (const query of ['گرید داده', 'گريد داده', 'DATA GRID', 'rrg-ng-grid']) {
          await typeDocsQuery(query);
          await expectDocsResults([dataGridHref]);
        }
        await press('Enter');
        assert.equal(await evaluate(`document.activeElement.matches('main ${searchResults} a[href="${dataGridHref}"]')`), true);
        await press('Enter');
        await expectPage(dataGridHref, 'گرید داده', true);
        await expectSidebar('منوی مستندات', componentSidebarLinks, [dataGridHref]);
        assert.equal(await evaluate(`document.querySelector('.ref-app-launcher-panel a[data-menu-section]:not([aria-current])')?.hash`), '#/docs');
        assert.equal(await evaluate(`document.querySelector('${searchField}').value`), '');
        await typeDocsQuery('rrg-ng-grid');
        await expectDocsResults([dataGridHref]);
        await press('Enter');
        await press('Enter');
        assert.deepEqual(await evaluate(`[location.hash, document.activeElement.matches('${searchField}'),
          document.querySelector('${searchField}').value, !!document.querySelector('.ref-docs-component-name')]`),
          [dataGridHref, true, '', true]);
        await typeDocsQuery('دكمه');
        await expectDocsResults(['#/docs/components/button', '#/docs/components/copy-button']);
        await evaluate('history.back()');
        await expectPage('#/docs', 'مستندات', true);
        assert.equal(await evaluate(`document.querySelector('${searchField}').value`), '');
        await evaluate('history.forward()');
        await expectPage(dataGridHref, 'گرید داده', true);
        assert.equal(await evaluate(`document.querySelector('${searchField}').value`), '');
        await clickHeader('#/docs');
        await expectPage('#/docs', 'مستندات', true);
        await evaluate(`document.querySelector('${directory}[href="${dataCategoryHref}"]').click()`);
        await expectPage(dataCategoryHref, 'داده و گردش‌کار', true);
        await expectSidebar('منوی مستندات', docsSidebarLinks, [dataCategoryHref]);
        await typeDocsQuery('دکمه');
        await expectDocsResults(['#/docs/components/button', '#/docs/components/copy-button']);
        await evaluate(`document.querySelector('${clearSearch}').click()`);
        assert.equal(await evaluate(`document.querySelector('.ref-docs h2 + .ref-lead').textContent`), `${docsCount('data')} کامپوننت`);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${directory}'), a =>
          [a.getAttribute('href'), a.querySelector('strong').textContent, a.querySelector('bdi[lang="en"][dir="ltr"]').textContent])`),
          members('data').map(({id, nameFa, nameEn}) => [`#/docs/components/${id}`, nameFa, nameEn]));
        await evaluate(`document.querySelector('${directory}[href="${dataGridHref}"]').focus()`);
        await press('Enter');
        await expectPage(dataGridHref, 'گرید داده', true);
        await expectSidebar('منوی مستندات', componentSidebarLinks, [dataGridHref]);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.bf-breadcrumb a, .bf-breadcrumb [aria-current]'),
          item => [item.getAttribute('href'), item.textContent])`),
          [['#/docs', 'مستندات'], [dataCategoryHref, 'داده و گردش‌کار'], [null, 'گرید داده']]);
        await evaluate(`history.back()`);
        await expectPage(dataCategoryHref, 'داده و گردش‌کار', true);
        await expectSidebar('منوی مستندات', docsSidebarLinks, [dataCategoryHref]);
        await evaluate(`history.forward()`);
        await expectPage(dataGridHref, 'گرید داده', true);
        await expectSidebar('منوی مستندات', componentSidebarLinks, [dataGridHref]);
        await clickHeader('#/demo');
        await expectPage('#/demo', 'میز عملیات سفارش', true);
        await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');

        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        await clickHeader('#/docs');
        await expectPage('#/docs', 'مستندات', true);
        await typeDocsQuery('نام ناشناخته');
        await expectDocsResults([]);
        await press('Enter');
        assert.equal(await evaluate(`document.activeElement.matches('${searchResults} h2')`), true);
        assert.equal(await evaluate(`document.querySelector('#docs-categories-title') === null`), true);
        assert.equal(await evaluate(`document.documentElement.scrollWidth === document.documentElement.clientWidth`), true);
        await evaluate(`document.querySelector('${searchField}').focus()`);
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${clearSearch}')`), true);
        await press('Enter');
        assert.deepEqual(await evaluate(`[document.activeElement.matches('${searchField}'), document.activeElement.value,
          document.querySelector('${searchStatus}').textContent, document.querySelectorAll('${directory}').length]`), [true, '', '', docsLinks.length]);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-shell-side nav')).display`), 'none');
        await evaluate(`document.querySelector('.bf-shell-toggle').focus()`);
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13});
        assert.equal(await evaluate(`document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded')`), 'true');
        const sidebarData = '.bf-shell-side details:has(> ul a[href="#/docs/categories/data"])';
        const sidebarGridTopic = `${sidebarData} .bf-menu-subgroups > details:has(> ul a[href="${dataGridHref}"])`;
        await evaluate(`document.querySelector('${sidebarData} > summary').focus()`);
        await press('Enter');
        await evaluate(`document.querySelector('.bf-shell-side a[href="${dataCategoryHref}"]').focus()`);
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Escape', windowsVirtualKeyCode: 27});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Escape', windowsVirtualKeyCode: 27});
        assert.deepEqual(await evaluate(`(() => {
          const toggle = document.querySelector('.bf-shell-toggle');
          return [toggle.getAttribute('aria-expanded'), document.activeElement === toggle];
        })()`), ['false', true]);
        await evaluate(`document.querySelector('.bf-shell-toggle').click()`);
        await waitFor('expanded docs menu', async () => await evaluate(
          `document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded') === 'true'`) || undefined);
        await evaluate(`document.querySelector('.bf-shell-side a[href="#/docs/categories/data"]').click()`);
        await expectPage(dataCategoryHref, 'داده و گردش‌کار', true);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-shell-side nav')).display`), 'none');
        await evaluate(`document.querySelector('.bf-shell-toggle').focus()`);
        await press('Enter');
        assert.equal(await evaluate(`document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded')`), 'true');
        await evaluate(`document.querySelector('${sidebarGridTopic} > summary').focus()`);
        await press('Enter');
        await evaluate(`document.querySelector('.bf-shell-side a[href="${dataGridHref}"]').focus()`);
        await press('Enter');
        await expectPage(dataGridHref, 'گرید داده', true);
        await expectSidebar('منوی مستندات', componentSidebarLinks, [dataGridHref]);
        assert.deepEqual(await evaluate(`[document.documentElement.scrollWidth === document.documentElement.clientWidth,
          getComputedStyle(document.querySelector('.bf-shell-side nav')).display]`), [true, 'none']);
        await evaluate(`document.querySelector('.bf-breadcrumb a[href="${dataCategoryHref}"]').click()`);
        await expectPage(dataCategoryHref, 'داده و گردش‌کار', true);
        await send('Emulation.clearDeviceMetricsOverride');

        await send('Page.reload');
        await waitFor('a fresh document after reload', async () => await evaluate(
          `document.readyState === 'complete' && !window.demoHeader`) || undefined);
        await expectPage('#/docs/categories/data', 'داده و گردش‌کار');
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
        await openAppearance();
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.settings select[name]'), select => select.value)`),
          ['jade', 'dark', 'fa', 'ltr', 'system', 'standard', 'standard']);
        await selectSetting('theme', 'light');
        await expectAppearance('light', 'jade', 'ltr', 'system-ui, sans-serif');
        await selectSetting('theme', 'dark');

        await closeAppearance();

        // Distinct queries force full document loads rather than only a hash change.
        for (const [hash, heading] of Object.entries({overview: 'میز عملیات سفارش', orders: 'پیگیری سفارش‌ها',
          dispatch: 'هماهنگی ارسال', settings: 'تنظیمات', editor: 'ویرایشگر متن', gallery: 'کتابخانهٔ کامپوننت‌ها',
          'get-started/react': 'شروع کار با React', 'get-started/angular': 'شروع کار با Angular',
          docs: 'مستندات', 'docs/categories/data': 'داده و گردش‌کار', 'docs/components/data-grid': 'گرید داده'})) {
          await open(`?direct=${hash}#/${hash}`, heading);
          if (hash === 'overview') await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
          if (hash === 'gallery') {
            await waitFor('the interactive gallery rows', async () => await evaluate(
              'document.querySelectorAll(".ref-library-items > li").length === ' + componentCount) || undefined);
            assert.equal(await evaluate('document.querySelectorAll(".catalog iframe, .catalog dialog[open]").length'), 0);
          }
          if (hash === 'docs/categories/data') await expectSidebar('منوی مستندات', docsSidebarLinks, [dataCategoryHref]);
          if (hash === 'docs/components/data-grid') {
            await expectSidebar('منوی مستندات', componentSidebarLinks, [dataGridHref]);
            await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
            await waitFor('the data-grid guide on a direct load', async () => await evaluate(
              `!!document.querySelector('.ref-docs-data-example .ui-data-grid')`) || undefined);
          }
        }
        await evaluate(`window.location.hash = '#/docs/components/button'`);
        await expectPage('?direct=docs/components/data-grid#/docs/components/button', 'دکمه', true);
        await expectSidebar('منوی مستندات', componentSidebarLinks, ['#/docs/components/button']);
        const buttonDoc = '#/docs/components/button';
        const example = '.ref-docs-example';
        const waitForButtonGuide = () => waitFor('the Button component guide', async () =>
          await evaluate(`!!document.querySelector('${example} [role="tablist"]')`) || undefined);
        await waitForButtonGuide();
        await chooseDocsFramework(evaluate, 'React');
        async function expectExampleTab(active: number, focused = true) {
          const actual = await evaluate(`(() => {
            const root = document.querySelector('${example}');
            const list = root.querySelector('[role="tablist"]');
            const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
            return [list.getAttribute('aria-label'), tabs.map(tab => {
              const panel = document.getElementById(tab.getAttribute('aria-controls'));
              return [tab.textContent, tab.getAttribute('aria-selected'), tab.tabIndex, panel.hidden,
                panel.getAttribute('role'), panel.getAttribute('aria-labelledby') === tab.id];
            }), tabs.indexOf(document.activeElement)];
          })()`);
          assert.deepEqual(actual.slice(0, 2), ['نمایش نمونه', ['پیش‌نمایش', 'کد'].map((label, i) =>
            [label, String(i === active), i === active ? 0 : -1, i !== active, 'tabpanel', true])]);
          if (focused) assert.equal(actual[2], active);
        }
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-docs section h2'), h => h.textContent)`),
          ['نمونه و کد', 'ویژگی‌های اصلی React', 'دسترس‌پذیری']);
        assert.match(await evaluate(`document.querySelector('.ref-docs-usage').textContent`), /تغییر یک مقدار/);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-docs-api dt'), dt => dt.textContent)`),
          ['variant', 'size', 'type', 'onClick', 'loading', 'disabled', 'fullWidth']);
        assert.match(await evaluate(`document.querySelector('.ref-docs-usage:last-child').textContent`), /aria-label/);
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('.bf-breadcrumb a[href="#/docs"]')`), true);
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('.bf-breadcrumb a[href="#/docs/categories/forms"]')`), true);
        const controls = `${example} .ref-docs-example-controls`;
        const control = (name: string) => `${controls} [name="${name}"]`;
        const previewButton = `${example} .ref-docs-button-example button`;
        for (const name of ['variant', 'size', 'disabled', 'loading', 'fullWidth']) {
          await press('Tab');
          assert.equal(await evaluate(`document.activeElement.matches('${control(name)}')`), true);
        }
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.textContent`), 'بازنشانی');
        await press('Tab');
        await expectExampleTab(0);
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${example} [role="tabpanel"]:not([hidden])')`), true);
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.textContent`), 'افزایش شمارنده');
        await press('Enter');
        await press(' ');
        const exampleStatus = `${example} .ref-docs-button-example [role="status"]`;
        assert.equal(await evaluate(`document.querySelector('${exampleStatus}').textContent`), 'تعداد: ۲');
        await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
        await press('ArrowRight');
        await expectExampleTab(1);
        await press('Home');
        await expectExampleTab(0);
        assert.equal(await evaluate(`document.querySelector('${exampleStatus}').textContent`), 'تعداد: ۲');
        await press('End');
        await expectExampleTab(1);
        const {nodes: buttonDocNodes} = await send('Accessibility.getFullAXTree');
        assert.deepEqual(buttonDocNodes.filter((node: any) => !node.ignored && node.role?.value === 'tab').map((node: any) =>
          [node.name.value, node.properties.find((p: any) => p.name === 'selected')?.value.value]), [['پیش‌نمایش', false], ['کد', true]]);
        assert.deepEqual(buttonDocNodes.filter((node: any) => !node.ignored && node.role?.value === 'tabpanel').map((node: any) =>
          node.name.value), ['کد']);
        const namesByRole = (role: string) => buttonDocNodes.filter((node: any) => !node.ignored && node.role?.value === role)
          .map((node: any) => node.name?.value);
        assert.ok(namesByRole('group').includes('تنظیمات نمونه'));
        assert.deepEqual(namesByRole('combobox'), ['فریم‌ورک', 'ظاهر', 'اندازه']);
        assert.deepEqual(namesByRole('checkbox'), ['غیرفعال', 'در حال بارگذاری', 'تمام‌عرض']);
        const code = `${example} .ref-docs-snippet pre`;
        const selectFramework = (framework: string) => chooseDocsFramework(evaluate, framework);
        const readSnippets = () => evaluate(`Array.from(document.querySelectorAll('${code} code'), block => block.textContent)`);
        async function expectSnippets(expected: string[], message?: string) {
          for (const [index, framework] of ['React', 'Angular'].entries()) {
            await selectFramework(framework);
            assert.deepEqual(await readSnippets(), [expected[index]], message);
          }
        }
        const sources = await Promise.all(['docs-button-example.tsx', 'docs-button-example.component.ts'].map(file =>
          readFile(join('examples', file), 'utf8')));
        await expectSnippets(sources);
        await selectFramework('React');
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${example} [role="tabpanel"]:not([hidden])')`), true);

        // Stub clipboard I/O without changing the clipboard of the machine running the suite.
        await evaluate(`(() => {
          window.docsClipboard = {writes: [], writeText(text) { this.writes.push(text); return Promise.resolve(); }};
          Object.defineProperty(navigator, 'clipboard', {configurable: true, value: window.docsClipboard});
        })()`);
        const snippet = (framework: string) => `${example} [data-framework="${framework}"]`;
        const readCopyStatus = (framework: string) => evaluate(`document.querySelector('${snippet(framework)} .ref-docs-copy-status').textContent`);
        async function expectCopyFocus(framework: string) {
          assert.deepEqual(await evaluate(`(() => {
            const button = document.activeElement;
            return [button.matches('${snippet(framework)} button'), button.getAttribute('aria-label')];
          })()`), [true, `کپی کد ${framework}`]);
        }
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${example} .ref-docs-snippet button')`), true);
        for (const framework of ['React', 'Angular']) {
          await selectFramework(framework);
          await evaluate(`document.querySelector('${snippet(framework)} button').focus()`);
          await expectCopyFocus(framework);
          await press('Enter');
          await waitFor(`${framework} copy success`, async () => await readCopyStatus(framework) === 'کد کپی شد.' || undefined);
        }
        assert.deepEqual(await evaluate('window.docsClipboard.writes'), sources);
        await expectCopyFocus('Angular');
        await evaluate(`window.docsClipboard.writeText = () => new Promise((resolve, reject) => {
          window.docsClipboard.attempts = (window.docsClipboard.attempts || 0) + 1;
          window.rejectDocsCopy = reject;
        })`);
        await press('Enter');
        assert.equal(await readCopyStatus('Angular'), 'در حال کپی…');
        assert.equal(await evaluate(`document.activeElement.getAttribute('aria-disabled')`), 'true');
        await press('Enter');
        assert.equal(await evaluate('window.docsClipboard.attempts'), 1);
        await evaluate(`window.rejectDocsCopy(new DOMException('Denied', 'NotAllowedError')); void 0`);
        const manualCopyMessage = 'کپی خودکار انجام نشد. متن کد را در کادر زیر انتخاب و دستی کپی کنید.';
        await waitFor('clipboard rejection', async () => await readCopyStatus('Angular') === manualCopyMessage || undefined);
        await expectCopyFocus('Angular');
        assert.equal(await evaluate(`document.activeElement.hasAttribute('aria-disabled')`), false);
        await selectFramework('React');
        await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined});
          document.querySelector('${snippet('React')} button').focus();`);
        await press(' ');
        assert.equal(await readCopyStatus('React'), manualCopyMessage);
        await expectCopyFocus('React');
        async function changeOption(name: string, key: 'End' | ' ') {
          await evaluate(`document.querySelector('${control(name)}').focus()`);
          await press(key);
        }
        const readPreview = () => evaluate(`(() => {
          const button = document.querySelector('${previewButton}');
          return [button.dataset.variant, button.dataset.size, button.disabled, button.getAttribute('aria-busy'),
            button.classList.contains('full-width')];
        })()`);

        // The same controls are reachable on the code tab; the hidden preview updates without remounting.
        await changeOption('variant', 'End');
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${control('size')}')`), true);
        await press('End');
        await changeOption('disabled', ' ');
        assert.deepEqual(await readPreview(), ['danger', 'lg', true, null, false]);
        await changeOption('disabled', ' ');
        assert.deepEqual(await readPreview(), ['danger', 'lg', false, null, false]);
        await changeOption('disabled', ' ');
        await changeOption('loading', ' ');
        await changeOption('fullWidth', ' ');
        await expectExampleTab(1, false);
        const changedReactSource = sources[0].replace("variant: 'primary'", "variant: 'danger'").replace("size: 'md'", "size: 'lg'")
          .replace('disabled: false', 'disabled: true').replace('loading: false', 'loading: true').replace('fullWidth: false', 'fullWidth: true');
        assert.deepEqual(await readSnippets(), [changedReactSource]);
        assert.deepEqual(await readPreview(), ['danger', 'lg', true, 'true', true]);
        assert.equal(await readCopyStatus('React'), '');
        await evaluate(`window.docsClipboard.writeText = function(text) { this.writes.push(text); return Promise.resolve(); };
          Object.defineProperty(navigator, 'clipboard', {configurable: true, value: window.docsClipboard});`);
        await evaluate(`document.querySelector('${snippet('React')} button').focus()`);
        await press('Enter');
        await waitFor('React updated copy', async () => await readCopyStatus('React') === 'کد کپی شد.' || undefined);
        assert.deepEqual(await evaluate('window.docsClipboard.writes'), [...sources, changedReactSource]);
        await evaluate(`window.docsClipboard.writeText = () => new Promise(resolve => { window.finishDocsCopy = resolve; });`);
        await press('Enter');
        assert.equal(await readCopyStatus('React'), 'در حال کپی…');
        await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
        await press('Home');
        await expectExampleTab(0);
        assert.equal(await evaluate(`(() => {
          const button = document.querySelector('${previewButton}');
          const count = button.nextElementSibling;
          return button.getBoundingClientRect().bottom <= count.getBoundingClientRect().top;
        })()`), true);
        await press('End');
        await expectExampleTab(1);
        await evaluate(`document.querySelector('${controls} button').focus()`);
        await press('Enter');
        assert.equal(await evaluate(`document.activeElement.textContent`), 'بازنشانی');
        await expectExampleTab(1, false);
        // Keep React selected so its preview and pending copy stay mounted across tab changes.
        assert.deepEqual(await readSnippets(), [sources[0]]);
        assert.deepEqual(await readPreview(), ['primary', 'md', false, null, false]);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${controls} [name]'), el =>
          el.matches('select') ? el.value : el.checked)`), ['primary', 'md', false, false, false]);
        await evaluate(`window.finishDocsCopy(); delete navigator.clipboard; document.querySelector('${example} [aria-selected="true"]').focus();`);
        await waitFor('outdated copy completion', async () => await readCopyStatus('React') === '' || undefined);
        await press('Home');
        await expectExampleTab(0);
        assert.equal(await evaluate(`document.querySelector('${exampleStatus}').textContent`), 'تعداد: ۰');
        await press('Tab');
        await press('Tab');
        assert.equal(await evaluate(`document.activeElement.matches('${previewButton}')`), true);
        await press('Enter');
        assert.equal(await evaluate(`document.querySelector('${exampleStatus}').textContent`), 'تعداد: ۱');
        await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
        await press('End');
        await expectExampleTab(1);
        await press('ArrowLeft');
        await expectExampleTab(0);
        await evaluate(`window.location.hash = '#/docs/components/missing'`);
        await expectPage('?direct=docs/components/data-grid#/docs/components/missing', 'صفحه پیدا نشد', true);
        await evaluate(`document.querySelector('.ref-content a[href="#/"]').click()`);
        await expectPage('?direct=docs/components/data-grid#/', 'از کد تا رابط فارسی', true);

        // Open the documented component directly in narrow RTL, with code kept in LTR.
        await openAppearance();
        await selectSetting('direction', 'rtl');
        await closeAppearance();
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        await open(`?direct=button-mobile${buttonDoc}`, 'دکمه');
        await waitForButtonGuide();
        await expectExampleTab(0, false);
        await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
        await press('ArrowLeft');
        await expectExampleTab(1);
        assert.deepEqual(await evaluate(`(() => {
          const blocks = Array.from(document.querySelectorAll('${code}'), pre =>
            [getComputedStyle(pre).direction, pre.scrollWidth <= pre.clientWidth]);
          const group = document.querySelector('${controls}');
          const bounds = group.getBoundingClientRect();
          const controlsFit = Array.from(group.querySelectorAll('select, label, button'), element => element.getBoundingClientRect())
            .every(rect => rect.left >= bounds.left && rect.right <= bounds.right);
          return [blocks, document.documentElement.scrollWidth === document.documentElement.clientWidth, controlsFit];
        })()`), [[['ltr', true]], true, true]);
        // Exercise all form-guide permalinks in narrow RTL and compare the displayed code to its source.
        const formPreview = `${example} .ref-docs-form-example`;
        const formStatus = `${formPreview} [role="status"], ${formPreview} output`;
        const formText = () => evaluate(`Array.from(document.querySelectorAll('${formStatus}'), item => item.textContent).join(' ')`);
        const focusForm = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(`${formPreview} ${selector}`)}).focus()`);
        async function typeForm(selector: string, text: string) {
          await evaluate(`(() => {
            const field = document.querySelector(${JSON.stringify(`${formPreview} ${selector}`)});
            field.focus(); field.select();
          })()`);
          await send('Input.insertText', {text});
        }
        for (const component of componentCatalog.filter(entry => entry.category === 'forms' && entry.id !== 'button')) {
          await open(`?direct=forms-${component.id}#/docs/components/${component.id}`, component.nameFa);
          await selectFramework('React');
          const control = component.id === 'number-stepper' ? '.bf-stepper-controls button'
            : component.id === 'inline-edit' ? '[data-inline-trigger]'
            : component.id === 'file-list' ? '.bf-file-status-list button'
            : component.id === 'action-bar' ? '.bf-action-bar button' : ':is(input,textarea,select)';
          await waitFor(`${component.id} live form`, async () => await evaluate(`Boolean(document.querySelector('${formPreview} ${control}'))`) || undefined);
          await expectExampleTab(0, false);
          assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-docs section h2'), heading => heading.textContent)`),
            ['نمونه و کد', 'ویژگی‌های اصلی React', 'دسترس‌پذیری'], component.id);
          switch (component.id) {
            case 'action-bar':
              await focusForm('.bf-action-bar button');
              await press('Enter');
              assert.match(await formText(), /save/);
              break;
            case 'file-list':
              await focusForm('.bf-file-status-list li:last-child button');
              await press('Enter');
              await waitFor('file retry progress', async () => await evaluate(
                `document.querySelectorAll('${formPreview} progress').length === 2`) || undefined);
              break;
            case 'inline-edit':
              await focusForm('[data-inline-trigger]');
              await press('Enter');
              await typeForm('[data-inline-input]', 'انبار جدید');
              await press('Enter');
              await waitFor('saved inline edit', async () => await evaluate(
                `document.querySelector('${formPreview} .bf-inline-edit__value')?.textContent === 'انبار جدید'`) || undefined);
              break;
            case 'input':
              await typeForm('input', 'آرزو رضایی');
              assert.match(await formText(), /آرزو رضایی/);
              break;
            case 'textarea':
              await typeForm('textarea', 'آزمایش');
              assert.equal(await evaluate(`document.querySelector('${formPreview} textarea').maxLength`), 120);
              assert.match(await formText(), /[۶6]/);
              break;
            case 'select': {
              const initial = await formText();
              await focusForm('select');
              await press('End');
              assert.notEqual(await formText(), initial);
              break;
            }
            case 'choice': {
              const initial = await formText();
              await focusForm('input[type="checkbox"]');
              await press(' ');
              assert.equal(await evaluate(`document.querySelector('${formPreview} input').checked`), true);
              assert.notEqual(await formText(), initial);
              break;
            }
            case 'number-stepper':
              await focusForm('.bf-stepper-controls button:last-child');
              await press('Enter');
              assert.equal(await evaluate(`document.querySelector('${formPreview} output').textContent`), '۴');
              await focusForm('.bf-stepper-controls button:first-child');
              await press('Enter');
              assert.equal(await evaluate(`document.querySelector('${formPreview} output').textContent`), '۳');
              break;
            case 'form-field':
              await focusForm('button[type="submit"]');
              await press('Enter');
              assert.deepEqual(await evaluate(`(() => {
                const input = document.querySelector('${formPreview} input');
                const alert = document.querySelector('${formPreview} [role="alert"]');
                return [input.getAttribute('aria-invalid'), !!alert && input.getAttribute('aria-describedby').split(' ').includes(alert.id)];
              })()`), ['true', true]);
              break;
            case 'masked-input':
              await typeForm('input', '۰۹۱۲۳۴۵۶۷۸۹');
              assert.equal(await evaluate(`document.querySelector('${formPreview} input').value`), '09123456789');
              assert.match(await formText(), /09123456789/);
              break;
            case 'price-input':
              await typeForm('input', '۱۲۵۰۰۰');
              assert.equal(await evaluate(`document.querySelector('${formPreview} input').value`), '125,000');
              assert.match(await formText(), /125000/);
              break;
            case 'grouped-number-input':
              await typeForm('input', '-۱۲۰۰');
              assert.equal(await evaluate(`document.querySelector('${formPreview} input').value`), '-1,200');
              assert.match(await formText(), /-1200/);
              break;
            case 'file-upload':
              await evaluate(`(() => {
                const input = document.querySelector('${formPreview} input[type=file]');
                function selectFile(name, type) {
                  const data = new DataTransfer();
                  data.items.add(new File(['x'], name, {type}));
                  input.files = data.files;
                  input.dispatchEvent(new Event('change', {bubbles: true}));
                }
                selectFile('not-an-image.txt', 'text/plain');
              })()`);
              await waitFor('file rejection', async () => /نوع فایل مجاز نیست/.test(await formText()) || undefined);
              await evaluate(`(() => {
                const input = document.querySelector('${formPreview} input[type=file]');
                const data = new DataTransfer();
                const png = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jxWcAAAAASUVORK5CYII='), c => c.charCodeAt(0));
                data.items.add(new File([png], 'sample.png', {type: 'image/png'}));
                input.files = data.files;
                input.dispatchEvent(new Event('change', {bubbles: true}));
              })()`);
              await waitFor('selected file', async () => await evaluate(`document.querySelector('${formPreview} .bf-file-list li')?.textContent.includes('sample.png')`) || undefined);
              await focusForm('.bf-file-list button');
              await press('Enter');
              assert.equal(await evaluate(`document.querySelectorAll('${formPreview} .bf-file-list li').length`), 0);
              break;
            case 'multi-select': {
              const before = await evaluate(`document.querySelectorAll('${formPreview} input[type=checkbox]:checked').length`);
              await focusForm('input[type="checkbox"]:enabled:not(:checked)');
              await press(' ');
              assert.equal(await evaluate(`document.querySelectorAll('${formPreview} input[type=checkbox]:checked').length`), before + 1);
              await typeForm('input[type="search"]', 'بدون‌نتیجه');
              assert.match(await formText(), /نتیجه‌ای یافت نشد/);
              break;
            }
            case 'lookup': {
              const initial = await formText();
              await focusForm('select');
              await press('End');
              const selection = await formText();
              assert.notEqual(selection, initial);
              await typeForm('input[type="search"]', 'بدون‌نتیجه');
              assert.match(await formText(), /نتیجه‌ای یافت نشد/);
              assert.ok((await formText()).includes(selection.trim()), 'Filtering preserves the selected entity');
              break;
            }
          }
          assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const expected = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-forms', `${component.id}.${extension}`), 'utf8')));
          await expectSnippets(expected, `${component.id} snippets match source`);
          assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true, `${component.id} code fits`);
        }
        // Every editing guide reads the emitted model, with its exact sources available to copy.
        const editingPreview = `${example} .ref-docs-editing-example`;
        const pickerParts = `${editingPreview} .bf-calendar select`;
        const editingModel = () => evaluate(`Array.from(document.querySelectorAll('${editingPreview} [role="status"] :is(bdi, code)'),
          value => value.textContent)`);
        async function changePickerPart(index: number, value: number | '') {
          await evaluate(`(() => {
            const select = document.querySelectorAll('${pickerParts}')[${index}];
            const value = ${JSON.stringify(String(value))};
            if (select.disabled || !Array.from(select.options).some(option => option.value === value)) throw Error('Unavailable picker option');
            select.value = value;
            select.dispatchEvent(new Event('change', {bubbles: true}));
          })()`);
        }
        for (const component of componentCatalog.filter(entry => entry.category === 'editing')) {
          await open(`?direct=editing-${component.id}#/docs/components/${component.id}`, component.nameFa);
          await selectFramework('React');
          await waitFor(`${component.id} live example`, async () => await evaluate(
            `!!document.querySelector('${editingPreview} :is(.bf-calendar select, .bf-editor-content, .bf-availability, .bf-range-presets, .bf-time-zone, .bf-weekdays, .bf-duration)')`) || undefined);
          await expectExampleTab(0, false);
          assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.ref-docs section h2'), heading => heading.textContent)`),
            ['نمونه و کد', 'ویژگی‌های اصلی React', 'دسترس‌پذیری'], component.id);
          switch (component.id) {
            case 'weekday-picker':
              await evaluate(`document.querySelector('${editingPreview} .bf-weekdays button').click()`);
              await waitFor('all weekdays selected', async () =>
                await evaluate(`document.querySelectorAll('${editingPreview} .bf-weekdays input:checked').length === 7`) || undefined);
              break;
            case 'duration-picker':
              assert.equal(await evaluate(`(() => {
                const select = document.querySelector('${editingPreview} .bf-duration select');
                select.value = '60'; select.dispatchEvent(new Event('change', {bubbles:true})); return select.value;
              })()`), '60');
              break;
            case 'date-range-presets':
              await evaluate(`document.querySelector('${editingPreview} .bf-range-presets input[value="today"]').click()`);
              assert.deepEqual(await editingModel(), ['2026-04-06 – 2026-04-06']);
              break;
            case 'time-zone-picker':
              assert.equal(await evaluate(`(() => {
                const select = document.querySelector('${editingPreview} .bf-time-zone select');
                select.value = 'UTC'; select.dispatchEvent(new Event('change', {bubbles:true})); return select.value;
              })()`), 'UTC');
              break;
            case 'availability-picker': {
              const state = await evaluate(`(() => {
                const group = document.querySelector('${editingPreview} .bf-availability');
                const slots = group.querySelectorAll('input[type=radio]');
                slots[0].click();
                return [slots.length, slots[0].checked, slots[1].disabled,
                  document.getElementById(group.getAttribute('aria-describedby'))?.textContent];
              })()`);
              assert.equal(state[0], 3); assert.equal(state[1], true); assert.equal(state[2], true);
              assert.match(state[3], /تهران/);
              break;
            }
            case 'date-calendar':
              assert.deepEqual(await editingModel(), ['2025-03-21']);
              await evaluate(`document.querySelector('${editingPreview} .bf-date-picker__days button[aria-pressed="true"]').focus()`);
              await press('ArrowLeft');
              await press('Enter');
              assert.deepEqual(await editingModel(), ['2025-03-22']);
              await evaluate(`document.querySelector('${editingPreview} .bf-calendar-clear').focus()`);
              await press('Enter');
              assert.deepEqual(await editingModel(), ['null']);
              break;
            case 'date-picker':
              assert.deepEqual(await editingModel(), ['2025-03-21']);
              await changePickerPart(2, 2);
              assert.deepEqual(await editingModel(), ['2025-03-22']);
              break;
            case 'time-picker':
              assert.deepEqual(await editingModel(), ['09:30']);
              await changePickerPart(1, 45);
              assert.deepEqual(await editingModel(), ['09:45']);
              break;
            case 'date-time-picker':
              assert.deepEqual(await editingModel(), ['2025-03-21T09:30']);
              await changePickerPart(2, 2);
              await changePickerPart(3, 10);
              assert.deepEqual(await editingModel(), ['2025-03-22T10:30']);
              break;
            case 'date-range-picker':
              assert.deepEqual(await editingModel(), ['2025-03-21', '2025-03-25']);
              await changePickerPart(5, 7);
              assert.deepEqual(await editingModel(), ['2025-03-21', '2025-03-27']);
              await changePickerPart(5, '');
              for (const [index, value] of [1404, 1, 2].entries()) await changePickerPart(index, value);
              assert.deepEqual(await editingModel(), ['null'], 'The start date alone is not a range');
              for (const [index, value] of [1404, 1, 6].entries()) await changePickerPart(index + 3, value);
              assert.deepEqual(await editingModel(), ['2025-03-22', '2025-03-26']);
              break;
            case 'time-range-picker':
              assert.deepEqual(await editingModel(), ['09:00', '17:00']);
              await changePickerPart(1, 15);
              assert.deepEqual(await editingModel(), ['09:15', '17:00']);
              break;
            case 'date-time-range-picker':
              assert.deepEqual(await editingModel(), ['2025-03-21T09:00', '2025-03-21T17:00']);
              await changePickerPart(0, 10);
              assert.deepEqual(await editingModel(), ['2025-03-21T10:00', '2025-03-21T17:00']);
              break;
            case 'text-editor': {
              const textbox = `${editingPreview} .bf-editor-content`;
              const html = `${editingPreview} figure pre code`;
              assert.deepEqual(await evaluate(`(() => {
                const field = document.querySelector('${textbox}');
                return [field.getAttribute('aria-label'), field.isContentEditable,
                  getComputedStyle(document.querySelector('${editingPreview} .bf-editor-tools')).display];
              })()`), ['یادداشت سفارش', true, 'flex']);
              assert.match(await evaluate(`document.querySelector('${html}').textContent`), /<strong>نوبت صبح<\/strong>/);
              await evaluate(`(() => {
                const field = document.querySelector('${textbox}');
                field.focus();
                getSelection().collapse(field, field.childNodes.length);
              })()`);
              await send('Input.insertText', {text: 'آمادهٔ تحویل <b>'});
              assert.match(await evaluate(`document.querySelector('${html}').textContent`), /آمادهٔ تحویل &lt;b&gt;/);
              assert.equal(await evaluate(`document.querySelector('${html}').childElementCount`), 0, 'HTML is displayed as text');
              break;
            }
          }
          if (!['text-editor', 'date-calendar', 'availability-picker', 'date-range-presets', 'time-zone-picker', 'weekday-picker', 'duration-picker'].includes(component.id)) {
            await changePickerPart(0, '');
            assert.deepEqual(await editingModel(), ['null'], `${component.id} clear`);
            assert.deepEqual(await evaluate(`performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname)
              .filter(path => path.endsWith('/docs-text-editor.tsx') || path.endsWith('/styles/editor.css'))`), []);
          }
          assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const sourceFiles = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-editing', `${component.id}.${extension}`), 'utf8')));
          const snippetCode = `${example} .ref-docs-snippet pre`;
          await expectSnippets(sourceFiles, `${component.id} snippets match source`);
          assert.deepEqual(await evaluate(`[
            Array.from(document.querySelectorAll('${snippetCode}'), pre => getComputedStyle(pre).direction),
            document.documentElement.scrollWidth === document.documentElement.clientWidth,
          ]`), [['ltr'], true], `${component.id} code fits`);
        }
        // Check every data/workflow permalink in narrow RTL, with copyable source for both frameworks.
        const dataPreview = `${example} .ref-docs-data-example`;
        const dataSelector = (selector: string) => JSON.stringify(`${dataPreview} ${selector}`);
        const dataText = (selector: string) => evaluate(`document.querySelector(${dataSelector(selector)})?.textContent.trim()`);
        const dataCount = (selector: string) => evaluate(`document.querySelectorAll(${dataSelector(selector)}).length`);
        async function triggerDataButton(label: string | RegExp) {
          const pattern = typeof label === 'string' ? `text === ${JSON.stringify(label)}` : `${label}.test(text)`;
          assert.equal(await evaluate(`(() => {
            const button = Array.from(document.querySelectorAll(${dataSelector('button')})).find(button => {
              const text = button.textContent.trim(); return ${pattern};
            });
            button?.focus();
            return !!button && document.activeElement === button;
          })()`), true, `Focus data example button: ${label}`);
          await press('Enter');
        }
        async function typeData(selector: string, text: string) {
          await evaluate(`(() => {
            const field = document.querySelector(${dataSelector(selector)}); field.focus(); field.select();
          })()`);
          await send('Input.insertText', {text});
        }
        for (const component of componentCatalog.filter(entry => entry.category === 'data')) {
          await open(`?direct=data-${component.id}#/docs/components/${component.id}`, component.nameFa);
          await selectFramework('React');
          await waitFor(`${component.id} live workflow`, async () => await evaluate(`!!document.querySelector('${dataPreview}')`) || undefined);
          await expectExampleTab(0, false);
          switch (component.id) {
            case 'data-grid': {
              const filter = 'input[aria-label="فیلتر شهر مقصد"]';
              await evaluate(`document.querySelector(${dataSelector('.bf-grid-filters summary')}).click()`);
              const sourceCount = 'div > p[role="status"]';
              const gridState = 'tbody [role="status"]';
              assert.equal(await dataCount('tbody tr'), 3);
              await typeData(filter, 'رشت');
              assert.equal(await dataCount('tbody tr'), 1);
              assert.match(await dataText('tbody tr'), /رشت/);
              await typeData(filter, 'تبریز');
              assert.match(await dataText(gridState), /با این فیلتر پیدا نشد/);
              assert.match(await dataText(sourceCount), /۳/);
              await triggerDataButton('پاک‌کردن فیلترها');
              assert.equal(await dataCount('tbody tr'), 3);
              await triggerDataButton('نمایش منبع خالی');
              assert.match(await dataText(gridState), /در منبع نیست/);
              assert.match(await dataText(sourceCount), /۰/);
              assert.equal(await evaluate(`document.querySelector(${dataSelector(filter)}).value`), '');
              await triggerDataButton('بازگرداندن داده‌های نمونه');
              assert.equal(await dataCount('tbody tr'), 3);
              break;
            }
            case 'crud-table':
              assert.match(await dataText('tbody tr:first-child td'), /۱۰۲۸/);
              await triggerDataButton(/^شمارهٔ سفارش/);
              assert.match(await dataText('tbody tr:first-child td'), /۱۰۲۱/);
              assert.equal(await evaluate(`document.querySelector(${dataSelector('th[aria-sort]')}).getAttribute('aria-sort')`), 'ascending');
              await typeData('input[type="search"]', 'مریم');
              assert.equal(await dataCount('tbody tr'), 1);
              await triggerDataButton('جزئیات');
              assert.match(await dataText('p[role="status"]'), /مریم کیانی؛ مقصد ارسال: کرج/);
              break;
            case 'crud-form': {
              await triggerDataButton('ذخیره');
              assert.equal(await dataCount('form .baft-crud-field-error'), 2);
              await typeData('form input:not([inputmode])', 'دفتر بافت');
              await typeData('form input[inputmode="decimal"]', '۱۲۰۰۰۰');
              await triggerDataButton('ذخیره');
              assert.deepEqual(JSON.parse(await dataText('pre code')), {productName: 'دفتر بافت', unitPrice: 120000, note: null});
              await triggerDataButton('ثبت کالای دیگر');
              assert.equal(await dataCount('form'), 1);
              assert.equal(await evaluate(`document.querySelector(${dataSelector('form input')}).value`), '');
              break;
            }
            case 'crud-wizard': {
              assert.match(await dataText('form [aria-live]'), /مرحلهٔ ۱ از ۲: مشخصات سفارش/);
              await triggerDataButton('بعدی');
              assert.equal(await dataCount('form .baft-crud-field-error'), 2);
              await typeData('form input:first-of-type', '۱۰۴۲');
              await typeData('form .baft-crud-fields > div:nth-child(2) input', 'نرگس احمدی');
              await triggerDataButton('بعدی');
              assert.match(await dataText('form [aria-live]'), /مرحلهٔ ۲ از ۲: جزئیات ارسال/);
              await evaluate(`document.querySelector(${dataSelector('form select')}).focus()`);
              await press('End');
              await typeData('form textarea', 'رشت، خیابان معلم');
              await triggerDataButton('قبلی');
              assert.equal(await evaluate(`document.querySelector(${dataSelector('form input')}).value`), '۱۰۴۲');
              await triggerDataButton('بعدی');
              await triggerDataButton('ذخیره');
              assert.deepEqual(JSON.parse(await dataText('pre code')), {orderNumber: '۱۰۴۲', recipient: 'نرگس احمدی',
                shippingMethod: 'post', deliveryAddress: 'رشت، خیابان معلم'});
              await triggerDataButton('ثبت ارسال دیگر');
              assert.match(await dataText('form [aria-live]'), /مرحلهٔ ۱ از ۲/);
              break;
            }
            case 'audit-log-table': {
              assert.equal(await dataCount('thead th'), 3);
              const checkboxes = '.docs-audit-options input';
              await evaluate(`document.querySelectorAll(${dataSelector(checkboxes)})[0].focus()`);
              await press(' ');
              assert.equal(await dataCount('thead th'), 4);
              await evaluate(`document.querySelectorAll(${dataSelector(checkboxes)})[1].focus()`);
              await press(' ');
              assert.equal(await dataCount('thead th'), 6);
              assert.match(await dataText('tbody tr:first-child'), /خطا.*عملیات ارسال.*503/);
              assert.equal(await evaluate(`(() => {
                const region = document.querySelector(${dataSelector('.docs-audit-scroll')});
                region.focus(); return document.activeElement === region && region.scrollWidth > region.clientWidth;
              })()`), true);
              break;
            }

            case 'price-tier-display':
              assert.equal(await dataCount('.baft-pattern-tiers dd'), 2);
              await triggerDataButton('نمایش همهٔ پله‌ها');
              assert.equal(await dataCount('.baft-pattern-tiers dd'), 3);
              assert.equal(await dataText('.baft-pattern-tiers dl div:last-child dd'), '۹۸٬۰۰۰ تومان');
              await triggerDataButton('نمایش همهٔ پله‌ها');
              assert.equal(await dataCount('.baft-pattern-tiers dd'), 2);
              break;
            case 'kanban-board': {
              const select = '[data-board-card="1"] select';
              await evaluate(`document.querySelector(${dataSelector(select)}).focus()`);
              await press('End');
              await waitFor('kanban card moves and retains focus', async () => await evaluate(
                `document.activeElement.matches(${dataSelector('[data-board-column="done"] ' + select)})`) || undefined);
              assert.match(await dataText('[role="status"]'), /درخواست انتقال.*بررسی سفارش.*انجام‌شده/);
              break;
            }
          }
          assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const dataSources = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-data', `${component.id}.${extension}`), 'utf8')));
          await expectSnippets(dataSources, `${component.id} snippets match source`);
          if (component.id === 'data-grid') {
            await evaluate(`(() => {
              const writes = window.dataGuideCopies = [];
              Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
                writeText(text) { writes.push(text); return Promise.resolve(); },
              }});
            })()`);
            for (const framework of ['React', 'Angular']) {
              await selectFramework(framework);
              await evaluate(`document.querySelector('${snippet(framework)} button').focus()`);
              await press('Enter');
              await waitFor(`${framework} data grid source copied`, async () => await readCopyStatus(framework) === 'کد کپی شد.' || undefined);
            }
            assert.deepEqual(await evaluate('window.dataGuideCopies'), dataSources);
          }
          assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true, `${component.id} code fits`);
        }
        // Each navigation guide owns a live, RTL preview and exposes the exact checked sources.
        const navPreview = `${example} .ref-docs-navigation-example`;
        const navSelector = (selector: string) => JSON.stringify(`${navPreview} ${selector}`);
        const navText = (selector: string) => evaluate(`document.querySelector(${navSelector(selector)})?.textContent.trim()`);
        const navFocused = (selector: string) => evaluate(`document.activeElement.matches(${navSelector(selector)})`);
        async function focusNav(selector: string) {
          await evaluate(`document.querySelector(${navSelector(selector)}).focus()`);
          assert.equal(await navFocused(selector), true, `Focus navigation control: ${selector}`);
        }
        const fits = () => evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth');
        for (const component of members('navigation')) {
          const suffix = `?direct=navigation-${component.id}#/docs/components/${component.id}`;
          await open(suffix, component.nameFa);
          await selectFramework('React');
          await waitFor(`${component.id} live navigation example`, async () => await evaluate(`!!document.querySelector('${navPreview}')`) || undefined);
          await expectExampleTab(0, false);
          assert.equal(await evaluate(`getComputedStyle(document.querySelector('${navPreview}')).direction`), 'rtl');
          assert.match(await evaluate(`Array.from(document.querySelectorAll('.ref-docs-usage')).at(-1).textContent`), /Tab/, `${component.id} keyboard help`);
          switch (component.id) {
            case 'action-menu':
              await focusNav('.bf-action-menu__trigger');
              await press('Enter');
              assert.equal(await navFocused('[role="menuitem"]:first-child'), true);
              await press('End');
              assert.equal(await navFocused('[role="menuitem"]:last-child'), true);
              await press('Escape');
              assert.equal(await navFocused('.bf-action-menu__trigger'), true);
              break;
            case 'command-palette':
              await focusNav('button');
              await press('Enter');
              await waitFor('command search receives focus', async () => await navFocused('dialog:modal input') || undefined);
              await press('ArrowDown');
              assert.equal(await navFocused('[data-command-id="new"]'), true);
              await press('Enter');
              await waitFor('command selection restores focus', async () => await navFocused('button') && !(await navText('dialog[open]')) || undefined);
              assert.equal(await navText('p[role="status"]'), 'new');
              await press('Enter');
              await waitFor('command dialog reopened', async () => await navFocused('dialog:modal input') || undefined);
              await press('Escape');
              await waitFor('command Escape restores focus', async () => await navFocused('button') || undefined);
              break;
            case 'tabs': {
              const selected = '[role="tab"][aria-selected="true"]';
              const panel = '[role="tabpanel"]:not([hidden])';
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${navSelector('[role="tab"]')}),
                tab => [tab.tabIndex, tab.disabled])`), [[0, false], [-1, true], [-1, false], [-1, false]]);
              await focusNav(selected);
              await press('ArrowLeft');
              assert.equal(await navFocused('[role="tab"]:nth-child(3)[aria-selected="true"]'), true);
              await press('Tab');
              assert.equal(await navFocused(panel), true);
              await focusNav(selected);
              await press('Home');
              assert.equal(await navFocused('[role="tab"]:first-child[aria-selected="true"]'), true);
              await press('ArrowRight');
              assert.equal(await navFocused('[role="tab"]:last-child[aria-selected="true"]'), true);
              break;
            }
            case 'stepbar': {
              const steps = '.bf-stepbar';
              await focusNav(`${steps} [aria-current="step"]`);
              assert.equal(await evaluate(`document.querySelectorAll(${navSelector(`${steps} button:disabled`)}).length`), 2);
              const previous = await navText(`${steps} [aria-current="step"]`);
              await press('Tab');
              assert.equal(await navFocused('button.bf-button'), true, 'Tab skips the two locked steps');
              await press(' ');
              assert.notEqual(await navText(`${steps} [aria-current="step"]`), previous);
              await focusNav(`${steps} li:first-child button`);
              await press('Enter');
              assert.equal(await navText(`${steps} [aria-current="step"]`), previous);
              await press('Tab');
              assert.equal(await navFocused(`${steps} li:nth-child(2) button`), true);
              break;
            }
            case 'breadcrumb': {
              const crumb = '.bf-breadcrumb';
              assert.equal(await evaluate(`document.querySelector(${navSelector(`${crumb} [aria-current="page"]`)}).tagName`), 'SPAN');
              const linkText = await navText(`${crumb} li:first-child a`);
              await focusNav(`${crumb} li:first-child a`);
              await press('Enter');
              assert.equal(await navText(`${crumb} [aria-current="page"]`), 'سفارش ۱۰۴۲');
              assert.match(await navText('p[role="status"]'), new RegExp(linkText));
              break;
            }
            case 'cart-menu':
            case 'quick-access-menu':
            case 'notification-menu': {
              const disclosure = 'details.ui-nav';
              const isOpen = () => evaluate(`document.querySelector(${navSelector(disclosure)}).open`);
              await focusNav(`${disclosure} > summary`);
              await press(' ');
              assert.equal(await isOpen(), true);
              assert.equal(await fits(), true, `${component.id} open panel fits`);
              await press('Tab');
              assert.equal(await navFocused(`${disclosure} .ui-nav-panel :is(button, a)`), true);
              await press('Escape');
              assert.equal(await isOpen(), false, `${component.id} closes on Escape`);
              assert.equal(await navFocused(`${disclosure} > summary`), true, `${component.id} restores summary focus`);
              await press(' ');
              await press('Tab');
              if (component.id === 'quick-access-menu') {
                assert.equal(await navFocused(`${disclosure} .ui-nav-panel a`), true);
                await press('Enter');
                assert.equal(await navFocused('h3[tabindex="-1"]'), true, 'Local shortcut moves focus to its destination');
                await focusNav(`${disclosure} > summary`);
                await press('Tab');
                await press('Tab');
                assert.equal(await navFocused(`${disclosure} .ui-nav-panel button:not(:disabled)`), true);
              }
              const before = await navText('p[role="status"]');
              await press('Enter');
              assert.notEqual(await navText('p[role="status"]'), before, `${component.id} action is announced`);
              if (component.id !== 'quick-access-menu') {
                assert.equal(await navFocused(`${disclosure} > summary`), true, `${component.id} restores focus when removing a control`);
              }
              await focusNav(`${disclosure} > summary`);
              await press('Enter');
              assert.equal(await isOpen(), false);
              break;
            }
            case 'global-search': {
              const field = '.ui-nav input[type="search"]';
              await focusNav(field);
              await send('Input.insertText', {text: 'بدون‌نتیجه'});
              assert.match(await navText('.ui-nav-panel [role="status"]'), /نتیجه/);
              await press('Escape');
              assert.equal(await navFocused(field), true);
              assert.equal(await navText('.ui-nav-panel'), undefined);
              await evaluate(`document.querySelector(${navSelector(field)}).select()`);
              await send('Input.insertText', {text: '1024'});
              assert.match(await navText('.ui-nav-panel button'), /فروشگاه آبان/);
              await press('Tab'); // Clear button, then the matching result.
              await press('Tab');
              assert.equal(await navFocused('.ui-nav-panel button'), true);
              await press('Enter');
              assert.match(await navText('[data-example-status="search-selection"]'), /فروشگاه آبان/);
              assert.equal(await navFocused(field), true);
              assert.equal(await navText('.ui-nav-panel'), undefined);
              break;
            }
            case 'smart-guide-assistant': {
              const button = '.ui-nav-guide > button';
              await focusNav(button);
              await press('Enter');
              await press('Tab');
              assert.equal(await navFocused('.ui-nav-guide header button'), true);
              await press('Escape');
              assert.equal(await navFocused(button), true, 'Escape restores focus to the guide trigger');
              assert.equal(await navText('.ui-nav-guide section.ui-nav-panel'), undefined);
              await press('Enter');
              await press('Tab');
              assert.equal(await navFocused('.ui-nav-guide header button'), true);
              await press('Tab');
              assert.equal(await navFocused('.ui-nav-guide .ui-nav-panel > button:first-of-type'), true);
              await press('Enter');
              assert.match(await navText('.ui-nav-guide [aria-live="polite"] strong'), /سفارش را پیدا کنید/);
              assert.equal(await navFocused('.ui-nav-guide [aria-live="polite"] button:first-of-type'), true);
              await press('Enter');
              assert.match(await navText('.ui-nav-guide [aria-live="polite"] strong'), /زمان تحویل/);
              await focusNav('.ui-nav-guide header button');
              await press('Enter');
              assert.equal(await navText('.ui-nav-guide section.ui-nav-panel'), undefined);
              assert.equal(await navFocused(button), true);
              break;
            }
            case 'workspace-menu': {
              const role = 'input[type="checkbox"]';
              const manage = '[data-workspace-view="access"]';
              assert.equal(await navText(manage), undefined, 'Denied option is absent from the DOM');
              await focusNav(role);
              await press(' ');
              for (const view of ['orders', 'shipments', 'access']) {
                await press('Tab');
                assert.equal(await navFocused(`[data-workspace-view="${view}"]`), true);
              }
              await press('Enter');
              assert.equal(await navFocused(`${manage}[aria-current="true"]`), true);
              assert.match(await navText('[data-example-status="workspace-view"]'), /مدیریت دسترسی‌ها/);
              await focusNav(role);
              await press(' ');
              assert.equal(await navText(manage), undefined);
              assert.match(await navText('[data-example-status="workspace-view"]'), /سفارش‌ها/);
              break;
            }
            case 'theme-toggle': {
              await focusNav('input[value=system]');
              await press('ArrowLeft');
              const selection = () => evaluate(`document.querySelector(${navSelector('input:checked')}).value`);
              assert.notEqual(await selection(), 'system');
              await evaluate(`document.querySelector(${navSelector('input[value=dark]')}).click()`);
              assert.equal(await selection(), 'dark');
              const preview = navSelector('.ref-theme-sample');
              assert.equal(await evaluate(`document.querySelector(${preview}).dataset.theme`), 'dark');
              await evaluate(`document.querySelector(${navSelector('input[value=light]')}).click()`);
              assert.deepEqual(await evaluate(`(() => {
                const shell = document.querySelector('.ref-app > .bf-shell');
                const sample = document.querySelector(${preview});
                return [shell.dataset.theme, sample.dataset.theme,
                  getComputedStyle(shell).getPropertyValue('--ui-page') !== getComputedStyle(sample).getPropertyValue('--ui-page')];
              })()`), ['dark', 'light', true]);
              break;
            }
            case 'app-shell': {
              const frame = `document.querySelector(${navSelector('iframe')})`;
              const frameDoc = `${frame}.contentDocument`;
              const shellTarget = (selector: string) => `${frameDoc}.querySelector(${JSON.stringify(selector)})`;
              const shellFocused = (selector: string) => evaluate(`${frameDoc}.activeElement === ${shellTarget(selector)}`);
              await waitFor('isolated shell example', async () => await evaluate(`!!${shellTarget('.bf-shell-main')}`) || undefined);
              assert.deepEqual(await evaluate(`[document.querySelectorAll('main').length, ${frameDoc}.querySelectorAll('main').length]`), [1, 1]);
              await evaluate(`${shellTarget('.bf-shell-skip')}.focus()`);
              assert.equal(await shellFocused('.bf-shell-skip'), true);
              await press('Enter');
              assert.equal(await shellFocused('.bf-shell-main'), true);
              await evaluate(`${shellTarget('.bf-shell-toggle')}.focus()`);
              await press(' ');
              assert.equal(await evaluate(`${shellTarget('.bf-shell-toggle')}.getAttribute('aria-expanded')`), 'true');
              await press('Tab');
              assert.equal(await shellFocused('nav summary'), true);
              await press('Tab');
              assert.equal(await shellFocused('nav a:first-of-type'), true);
              await press('Escape');
              assert.equal(await shellFocused('.bf-shell-toggle'), true);
              assert.equal(await evaluate(`${shellTarget('.bf-shell-toggle')}.getAttribute('aria-expanded')`), 'false');
              await press('Enter');
              await press('Tab');
              await press('Tab');
              await press('Tab');
              await press('Enter');
              assert.equal(await shellFocused('.bf-shell-main'), true);
              assert.deepEqual(await evaluate(`[${shellTarget('nav [aria-current="page"]')}.textContent,
                ${shellTarget('main h3')}.textContent]`), ['سفارش‌ها', 'سفارش‌ها']);
              const {nodes} = await send('Accessibility.getFullAXTree');
              assert.equal(nodes.filter((node: any) => !node.ignored && node.role?.value === 'main').length, 1);
              break;
            }
            case 'platform-admin-page-shell': {
              const headerOption = 'input[type="checkbox"]';
              await focusNav(headerOption);
              await press('Tab');
              assert.equal(await navFocused('.baft-admin-actions button'), true);
              await press(' ');
              assert.equal(await navFocused('.baft-admin-actions button[aria-pressed="true"]'), true);
              assert.match(await navText('p[role="status"]'), /^۲/);
              await press('Tab');
              assert.equal(await navFocused('.baft-pattern-admin summary'), true);
              await press('Enter');
              assert.match(await navText('.baft-pattern-admin details[open] p'), /مریم کیانی/);
              await focusNav(headerOption);
              await press(' ');
              assert.equal(await navText('.baft-pattern-admin header'), undefined);
              assert.match(await navText('p[role="status"]'), /^۳/);
              assert.equal(await navFocused(headerOption), true);
              break;
            }
          }
          assert.equal(await evaluate('location.href'), base + suffix, `${component.id} demo stays in the docs`);
          assert.equal(await fits(), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} > [role="tablist"] [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const navSources = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-navigation', `${component.id}.${extension}`), 'utf8')));
          await expectSnippets(navSources, `${component.id} snippets match source`);
          if (component.id === 'tabs') {
            await evaluate(`(() => {
              const writes = window.navigationGuideCopies = [];
              Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
                writeText(text) { writes.push(text); return Promise.resolve(); },
              }});
            })()`);
            for (const framework of ['React', 'Angular']) {
              await selectFramework(framework);
              await evaluate(`document.querySelector('${snippet(framework)} button').focus()`);
              await press('Enter');
              await waitFor(`${framework} navigation source copied`, async () => await readCopyStatus(framework) === 'کد کپی شد.' || undefined);
            }
            assert.deepEqual(await evaluate('window.navigationGuideCopies'), navSources);
          }
          assert.equal(await fits(), true, `${component.id} code fits`);
        }
        // Display examples use the same checked sources for both copyable snippets.
        const displayPreview = `${example} .ref-docs-display-example`;
        const displaySelector = (selector: string) => JSON.stringify(`${displayPreview} ${selector}`);
        const displayText = (selector: string) => evaluate(`document.querySelector(${displaySelector(selector)})?.textContent.trim()`);
        const displayFocused = (selector: string) => evaluate(`document.activeElement.matches(${displaySelector(selector)})`);
        async function focusDisplay(selector: string) {
          await evaluate(`document.querySelector(${displaySelector(selector)}).focus()`);
          assert.equal(await displayFocused(selector), true, `Focus display control: ${selector}`);
        }
        async function expectWrappedDisplayText(selector: string, pattern: RegExp = /[\u0600-\u06ff]/) {
          const [text, lines, inBounds] = await evaluate(`(() => {
            const root = document.querySelector('${displayPreview}');
            const target = root.querySelector(${JSON.stringify(selector)});
            const range = document.createRange();
            range.selectNodeContents(target);
            const bounds = root.getBoundingClientRect();
            const box = target.getBoundingClientRect();
            const rects = Array.from(range.getClientRects()).filter(rect => rect.width && rect.height);
            return [target.textContent.trim(), new Set(rects.map(rect => Math.round(rect.top))).size,
              rects.every(rect => rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 &&
                rect.top >= box.top - 1 && rect.bottom <= box.bottom + 1)];
          })()`);
          assert.ok(text.length >= 38, `${selector} has meaningful long text`);
          assert.match(text, pattern);
          assert.ok(lines > 1, `${selector} wraps on a 320px viewport`);
          assert.equal(inBounds, true, `${selector} renders all text inside the preview`);
        }
        await open('?direct=display-category#/docs/categories/display', componentCategories.display);
        await expectSidebar('منوی مستندات', docsSidebarLinks, ['#/docs/categories/display']);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${directory}'), link => link.getAttribute('href'))`),
          members('display').map(({id}) => `#/docs/components/${id}`));
        for (const component of members('display')) {
          const suffix = `?direct=display-${component.id}#/docs/components/${component.id}`;
          await open(suffix, component.nameFa);
          await selectFramework('React');
          await waitFor(`${component.id} live display example`, async () =>
            await evaluate(`!!document.querySelector('${displayPreview}')`) || undefined);
          await expectExampleTab(0, false);
          assert.deepEqual(await evaluate(`(() => {
            const preview = document.querySelector('${displayPreview}');
            return [preview.closest('[lang]').lang, getComputedStyle(preview).direction, window.innerWidth];
          })()`), ['fa', 'rtl', 320]);
          assert.match(await evaluate(`document.querySelector('${displayPreview}').textContent`), /[\u0600-\u06ff]/);
          switch (component.id) {
            case 'key-hint':
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${displaySelector('li:nth-child(2) kbd')}),
                key => [key.textContent, getComputedStyle(key).direction, key.tabIndex])`),
              [['Ctrl', 'ltr', -1], ['Shift', 'ltr', -1], ['F', 'ltr', -1]]);
              break;
            case 'capacity-meter': {
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${displaySelector('meter')}),
                meter => [meter.value, meter.max])`), [[72, 120], [48, 48]]);
              assert.match(await displayText('.bf-capacity:first-child'), /قفسه‌های نگهداری.+72 \/ 120/);
              break;
            }
            case 'avatar': {
              const avatar = 'button.bf-avatar[aria-label="نسترن رضایی"]';
              assert.deepEqual(await evaluate(`(() => {
                const fallback = document.querySelector(${displaySelector('.bf-avatar[role="img"]')});
                const image = document.querySelector(${displaySelector(`${avatar} img`)});
                return [fallback.getAttribute('aria-label'), fallback.textContent, fallback.firstElementChild.getAttribute('aria-hidden'), image.alt];
              })()`), ['سارا احمدی', 'سا', 'true', '']);
              await focusDisplay(avatar);
              await press('Enter');
              assert.equal(await displayFocused(avatar), true);
              await expectWrappedDisplayText('[data-example-status="avatar-profile"]', /با پیک شیفت عصر/);
              break;
            }
            case 'count-badge': {
              const rows = '[data-example="count-badge"] dd';
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${displaySelector(rows)}), row => [
                row.querySelector('bdi[aria-hidden="true"]')?.textContent ?? null,
                row.querySelector('.bf-count-value')?.textContent ?? null,
              ])`), [['12', '12'], ['99+', '132'], [null, null], ['0', '0']]);
              assert.equal(await displayText('[data-example="count-badge"] dl > div:nth-child(3) dd'), 'موردی نیست');
              break;
            }
            case 'chip': {
              const control = '[data-chip-action] button';
              await expectWrappedDisplayText('[data-chip-action] .bf-chip > span', /با مسئول دریافت سفارش$/);
              assert.match(await evaluate(`document.querySelector(${displaySelector(control)}).getAttribute('aria-label')`), /^حذف تحویل در روزهای کاری/);
              await focusDisplay(control);
              await press(' ');
              const status = '[data-example="chip"] [role="status"]';
              await waitFor('chip removal and focus recovery', async () => await displayFocused(control) &&
                await displayText(status) === 'فیلتر زمان تحویل حذف شد.' || undefined);
              assert.equal(await displayText('[data-chip-action] .bf-chip'), undefined);
              assert.equal(await displayText(control), 'بازگردانی فیلتر زمان تحویل');
              await press('Enter');
              await waitFor('chip restoration and focus recovery', async () => await displayFocused(control) &&
                await displayText(status) === 'فیلتر زمان تحویل فعال است.' || undefined);
              assert.match(await displayText('[data-chip-action] .bf-chip'), /تحویل در روزهای کاری/);
              break;
            }
            case 'status-badge':
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${displaySelector('.bf-badge')}),
                badge => [badge.dataset.tone, badge.textContent])`), [
                ['success', 'تحویل شد'], ['info', 'آمادهٔ ارسال'], ['warning', 'در انتظار تأیید نشانی'],
                ['danger', 'ارسال ناموفق'], ['neutral', 'هنوز برنامه‌ریزی نشده'],
              ]);
              break;
            case 'card':
              await expectWrappedDisplayText('.bf-presentation-card h2', /ساختمان مرکزی آبان$/);
              await expectWrappedDisplayText('.bf-presentation-card p', /مسیر جایگزین را اعلام کند/);
              break;
            case 'action-card': {
              const action = 'button.bf-action';
              await expectWrappedDisplayText(`${action} strong`, /نوبت بعدازظهر$/);
              await expectWrappedDisplayText(`${action} .bf-support`, /نه وضعیت سفارش را تغییر می‌دهد/);
              await focusDisplay(action);
              await press('Enter');
              await press(' ');
              assert.match(await displayText('[data-example="action-card"] [role="status"]'), /تعداد بررسی‌ها: ۲$/);
              assert.equal(await displayFocused(action), true);
              break;
            }
            case 'stat-card':
              await expectWrappedDisplayText('.bf-widget h3', /انبار مرکزی تهران$/);
              await expectWrappedDisplayText('.bf-body .bf-support', /در این شمار نیستند/);
              assert.equal(await displayText('.bf-value'), '۲۴');
              assert.match(await displayText('.bf-body > div'), /۲۴ سفارش/);
              break;
            case 'widget-shell': {
              const action = '.bf-widget header button';
              await expectWrappedDisplayText('.bf-widget h3', /انبار مرکزی تهران$/);
              await expectWrappedDisplayText('.bf-widget header .bf-support', /پیگیری نیاز دارند/);
              await focusDisplay(action);
              await press('Enter');
              assert.equal(await displayFocused(action), true);
              assert.equal(await displayText('.bf-widget footer [role="status"]'), 'تعداد بازخوانی‌های محلی: ۱');
              break;
            }
            case 'accordion': {
              const courier = 'details[data-baft-accordion-id="courier-note"]';
              const receipt = 'details[data-baft-accordion-id="receipt-note"]';
              await expectWrappedDisplayText(`${courier} summary span`, /راهنمای ورود پیک/);
              await expectWrappedDisplayText(`${courier}[open] .bf-accordion-panel`, /از ورودی اصلی/);
              await focusDisplay(`${courier} summary`);
              await press('Tab');
              assert.equal(await displayFocused(`${receipt} summary`), true);
              await press('Enter');
              assert.equal(await displayText(`${courier}[open] summary`), undefined);
              assert.match(await displayText(`${receipt}[open] .bf-accordion-panel`), /نام تحویل‌گیرنده/);
              await press(' ');
              assert.equal(await displayText('details[open] summary'), undefined);
              break;
            }
            case 'carousel': {
              await focusDisplay('.bf-carousel__nav button:last-child');
              await press('ArrowLeft');
              assert.match(await displayText('.bf-carousel__status'), /اسلاید ۲ از ۳/);
              await press('End');
              assert.match(await displayText('.bf-carousel__status'), /اسلاید ۳ از ۳/);
              await press('Home');
              assert.match(await displayText('.bf-carousel__status'), /اسلاید ۱ از ۳/);
              break;
            }
            case 'record-details': {
              const field = (index: number) => `.bf-record-details-field:nth-child(${index})`;
              const orderId = `${field(1)} dd bdi`;
              assert.deepEqual(await evaluate(`(() => {
                const id = document.querySelector(${displaySelector(orderId)});
                return [id.textContent, getComputedStyle(id).direction];
              })()`), ['ORD-1042', 'ltr']);
              assert.equal(await displayText(`${field(4)} dd`), 'هنوز ثبت نشده');
              await expectWrappedDisplayText(`${field(3)} dd`, /میز پذیرش واحد تدارکات$/);
              break;
            }
            case 'timeline': {
              const event = '.bf-timeline-event:nth-child(2)';
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${displaySelector('ol > li time')}),
                time => time.dateTime)`), ['2026-11-25T08:30:00+03:30', '2026-11-25T10:15:00+03:30', '2026-11-25T13:45:00+03:30']);
              assert.equal(await displayText(`${event} time`), '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵');
              await expectWrappedDisplayText(`${event} .bf-timeline-title`, /فهرست انبار$/);
              await expectWrappedDisplayText(`${event} .bf-timeline-description`, /برگهٔ همراه بسته‌ها/);
              break;
            }
            case 'calendar-heatmap': {
              assert.match(await displayText('figcaption'), /سال میلادی ۲۰۲۶/);
              await focusDisplay('.bf-calendar-heatmap__data summary');
              await press('Enter');
              assert.equal(await evaluate(`document.querySelector(${displaySelector('.bf-calendar-heatmap__data')}).open`), true);
              assert.ok(await evaluate(`document.querySelectorAll(${displaySelector('tbody tr')}).length > 300`));
              break;
            }
          }
          assert.equal(await evaluate('location.href'), base + suffix, `${component.id} demo stays in the docs`);
          assert.equal(await fits(), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} > [role="tablist"] [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const displaySources = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-display', `${component.id}.${extension}`), 'utf8')));
          await expectSnippets(displaySources, `${component.id} snippets match source`);
          if (component.id === 'record-details') {
            await evaluate(`(() => {
              const writes = window.displayGuideCopies = [];
              Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
                writeText(text) { writes.push(text); return Promise.resolve(); },
              }});
            })()`);
            for (const framework of ['React', 'Angular']) {
              await selectFramework(framework);
              await evaluate(`document.querySelector('${snippet(framework)} button').focus()`);
              await press('Enter');
              await waitFor(`${framework} display source copied`, async () => await readCopyStatus(framework) === 'کد کپی شد.' || undefined);
            }
            assert.deepEqual(await evaluate('window.displayGuideCopies'), displaySources);
          }
          assert.equal(await fits(), true, `${component.id} code fits`);
        }
        // Feedback examples stay local; modal exit must restore the exact opener, not the page body.
        const feedbackPreview = `${example} .ref-docs-feedback-example`;
        const feedbackSelector = (selector: string) => JSON.stringify(`${feedbackPreview} ${selector}`);
        const feedbackText = (selector: string) => evaluate(`document.querySelector(${feedbackSelector(selector)})?.textContent.trim()`);
        const feedbackFocused = (selector: string) => evaluate(`document.activeElement.matches(${feedbackSelector(selector)})`);
        async function focusFeedback(selector: string) {
          await evaluate(`document.querySelector(${feedbackSelector(selector)}).focus()`);
          assert.equal(await feedbackFocused(selector), true, `Focus feedback control: ${selector}`);
        }
        const feedbackDialog = 'dialog[open]';
        const dialogOpener = '[data-dialog-trigger]';
        const openFeedbackCategory = '#/docs/categories/feedback';
        const modalCloseLabels: Partial<Record<string, string>> = {
          dialog: 'بستن',
          drawer: 'بستن',
          'message-box': 'تأیید',
          'confirm-dialog': 'انصراف',
          'notification-details-dialog': 'بستن',
          'setup-prerequisite-dialog': 'بعداً',
          'select-public-product-dialog': 'بستن',
        };
        async function waitForFeedbackDialog(id: string) {
          await waitFor(`${id} opens as a native modal`, async () => await evaluate(`(() => {
            const modal = document.querySelector(${feedbackSelector('dialog:modal')});
            return !!modal?.contains(document.activeElement);
          })()`) || undefined);
        }
        async function activateFeedbackButton(label: string, container: string, exact = true) {
          const focused = await evaluate(`(() => {
            const buttons = document.querySelectorAll(${feedbackSelector(`${container} button`)});
            const label = ${JSON.stringify(label)};
            const button = [...buttons].find(button => ${exact}
              ? button.textContent.trim() === label : button.textContent.trim().startsWith(label));
            button?.focus();
            return document.activeElement === button;
          })()`);
          assert.equal(focused, true, `Keyboard-focusable “${label}” action in ${container}`);
          await press('Enter');
        }
        async function expectFeedbackDialogClosed(id: string, action: string) {
          await waitFor(`${id} restores its original opener after ${action}`, async () =>
            await evaluate(`document.activeElement === window.feedbackDialogOpener && !document.querySelector(${feedbackSelector(feedbackDialog)})`)
              || undefined);
        }
        async function verifyFeedbackDialog(id: string, closeLabel: string) {
          assert.equal(await feedbackText(feedbackDialog), undefined, `${id} waits for the opener`);
          await focusFeedback(dialogOpener);
          await evaluate(`void (window.feedbackDialogOpener = document.activeElement)`);
          for (const dismissWithEscape of [false, true]) {
            await press('Enter');
            await waitForFeedbackDialog(id);
            assert.deepEqual(await evaluate(`(() => {
              const dialog = document.querySelector(${feedbackSelector(feedbackDialog)});
              const bounds = dialog.getBoundingClientRect();
              return [getComputedStyle(document.querySelector('.ref-app')).direction, getComputedStyle(dialog).direction,
                bounds.left >= 0 && bounds.right <= innerWidth && bounds.top >= 0 && bounds.bottom <= innerHeight,
                dialog.scrollWidth <= dialog.clientWidth + 1, /[\u0600-\u06ff]/.test(dialog.getAttribute('aria-label'))];
            })()`), ['ltr', 'rtl', true, true, true], `${id} is a named RTL modal that fits at 320px`);
            await evaluate(`window.feedbackDialogOpener.focus()`);
            assert.equal(await feedbackFocused(`${feedbackDialog} :focus`), true, `${id} blocks background focus`);
            if (dismissWithEscape) await press('Escape');
            else await activateFeedbackButton(closeLabel, feedbackDialog);
            await expectFeedbackDialogClosed(id, dismissWithEscape ? 'Escape' : closeLabel);
          }
        }
        await open('?direct=feedback-settings#/settings', 'تنظیمات');
        await selectSetting('direction', 'ltr');
        await open(`?direct=feedback-category${openFeedbackCategory}`, componentCategories.feedback);
        await expectSidebar('منوی مستندات', docsSidebarLinks, [openFeedbackCategory]);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${directory}'), link => link.getAttribute('href'))`),
          members('feedback').map(({id}) => `#/docs/components/${id}`));
        for (const component of members('feedback')) {
          const suffix = `?direct=feedback-${component.id}#/docs/components/${component.id}`;
          await open(suffix, component.nameFa);
          await selectFramework('React');
          await waitFor(`${component.id} live feedback example`, async () =>
            await evaluate(`!!document.querySelector('${feedbackPreview}')`) || undefined);
          await expectExampleTab(0, false);
          assert.deepEqual(await evaluate(`(() => {
            const preview = document.querySelector('${feedbackPreview}');
            return [preview.closest('[lang]').lang, getComputedStyle(preview).direction, window.innerWidth];
          })()`), ['fa', 'rtl', 320]);
          assert.match(await evaluate(`document.querySelector('${feedbackPreview}').textContent`), /[\u0600-\u06ff]/);
          const closeLabel = modalCloseLabels[component.id];
          if (closeLabel) await verifyFeedbackDialog(component.id, closeLabel);
          switch (component.id) {
            case 'splash':
              await focusFeedback('[data-action="show"]');
              await press('Enter');
              assert.match(await feedbackText('.bf-shell-splash'), /خواندن تنظیمات انبار/);
              await press('Enter');
              assert.equal(await feedbackText('.bf-shell-splash'), undefined);
              break;
            case 'loading-bar':
              await focusFeedback('[data-action="toggle"]');
              await press('Enter');
              assert.equal(await evaluate(`document.querySelector(${feedbackSelector('progress:not([value])')})?.getAttribute('aria-label')`),
                'در حال تازه‌سازی فهرست مرسوله‌ها');
              await press('Enter');
              assert.equal(await feedbackText('progress'), undefined);
              await focusFeedback('[data-action="advance"]');
              for (const completed of [0, 1, 2, 3, 0]) {
                await press('Enter');
                assert.deepEqual(await evaluate(`(() => {
                  const bar = document.querySelector(${feedbackSelector('progress[value]')});
                  return [bar.value, bar.max];
                })()`), [completed, 3]);
              }
              break;
            case 'skeleton':
              assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${feedbackSelector('[aria-busy="true"] .bf-skeleton[aria-hidden="true"]')}), el => el.getAttribute('data-variant') || 'text').sort()`), ['avatar', 'media', 'text']);
              assert.equal(await evaluate(`document.querySelectorAll(${feedbackSelector('[role="status"]')}).length`), 1);
              assert.equal(await evaluate(`document.querySelector(${feedbackSelector('[data-demo="skeleton"] [aria-busy] [role="status"]')}) === null`), true);
              await focusFeedback('[data-action="toggle"]');
              await press('Enter');
              assert.match(await feedbackText('[aria-busy="false"] dl'), /انبار تهران/);
              assert.equal(await evaluate(`document.querySelectorAll(${feedbackSelector('.bf-skeleton')}).length`), 0);
              assert.equal(await feedbackFocused('[data-action="toggle"]'), true);
              break;
            case 'busy-indicator':
              await focusFeedback('[data-action="toggle"]');
              await press('Enter');
              assert.match(await feedbackText('.bf-busy-status'), /آماده‌سازی برچسب‌ها/);
              assert.equal(await evaluate(`!!document.querySelector(${feedbackSelector('.bf-busy-region [inert][aria-busy="true"] [data-action="check"]')})`), true);
              await evaluate(`document.querySelector(${feedbackSelector('[data-action="check"]')}).focus()`);
              assert.equal(await feedbackFocused('[data-action="toggle"]'), true);
              await press('Enter');
              await focusFeedback('[data-action="check"]');
              await press('Enter');
              assert.match(await feedbackText('.bf-support[role="status"]'), /آمادهٔ تحویل به پیک/);
              break;
            case 'data-state':
              for (const [state, message] of [
                ['loading', /در حال دریافت گزارش ارسال/], ['empty', /مرسوله‌ای برای این نوبت ثبت نشده است/],
                ['error', /گزارش ارسال در دسترس نیست/],
              ] as const) {
                await focusFeedback(`[data-action="${state}"]`);
                await press('Enter');
                assert.match(await feedbackText('[data-panel]'), message);
              }
              await activateFeedbackButton('تلاش مجدد', '[data-panel]');
              assert.match(await feedbackText('[data-panel] li'), /سفارش ۱۰۴۲/);
              await waitFor('retry focuses the ready control', async () =>
                await feedbackFocused('[data-action="ready"]') || undefined);
              break;
            case 'error-summary':
              await focusFeedback('[data-error-submit]');
              await press('Enter');
              await waitFor('validation focuses the error summary', async () => await feedbackFocused('.bf-error-summary') || undefined);
              await press('Tab');
              assert.equal(await feedbackFocused('.bf-error-summary__action'), true);
              await press('Enter');
              assert.equal(await feedbackFocused('[data-error-field="phone"][aria-invalid="true"]'), true);
              break;
            case 'notification':
              await activateFeedbackButton('مشاهدهٔ جزئیات', '.bf-notice');
              assert.match(await feedbackText('[data-notification-result]'), /پیش از ارسال ویرایش/);
              await focusFeedback('.bf-notice button[aria-label="بستن"]');
              await press('Enter');
              assert.equal(await feedbackText('.bf-notice'), undefined);
              await waitFor('notification dismissal focuses the restore control', async () =>
                await feedbackFocused('[data-notification-restore]') || undefined);
              await press('Enter');
              assert.match(await feedbackText('.bf-notice strong'), /پیش‌نویس سفارش ذخیره شد/);
              break;
            case 'notification-outlet':
              await focusFeedback('[data-notification-push="success"]');
              await press('Enter');
              await focusFeedback('[data-notification-push="warning"]');
              await press('Enter');
              await activateFeedbackButton('تلاش دوباره', '.bf-notice[data-variant="warning"]');
              assert.match(await feedbackText('[data-notification-result]'), /در تلاش دوم انجام شد/);
              assert.equal(await feedbackText('.bf-notice[data-variant="warning"]'), undefined);
              assert.equal(await feedbackFocused('[data-notification-push="warning"]'), true);
              await focusFeedback('.bf-notice[data-variant="success"] button[aria-label="بستن"]');
              await press('Enter');
              assert.equal(await feedbackText('.bf-notice'), undefined);
              assert.equal(await feedbackFocused('[data-notification-push="success"]'), true);
              break;
            case 'confirm-dialog':
            case 'notification-details-dialog':
            case 'setup-prerequisite-dialog':
            case 'select-public-product-dialog': {
              await press('Enter');
              await waitForFeedbackDialog(component.id);
              if (component.id === 'select-public-product-dialog') {
                await activateFeedbackButton('کاغذ سپید', feedbackDialog, false);
                await activateFeedbackButton('کاغذ چاپ آ۴', feedbackDialog, false);
              } else {
                await activateFeedbackButton(component.id === 'setup-prerequisite-dialog'
                  ? 'تکمیل راه‌اندازی' : component.id === 'confirm-dialog'
                    ? 'حذف پیش‌نویس' : 'مشاهدهٔ سفارش مرتبط', feedbackDialog);
              }
              await expectFeedbackDialogClosed(component.id, 'the primary action');
              assert.match(await feedbackText('[data-example] > [role="status"]'),
                /حذف پیش‌نویس تأیید شد|پیش‌نمایش سفارش ۱۰۴۲|مرحلهٔ بعد در این نمونه: انتخاب انبار ارسال|محصول انتخاب‌شده: کاغذ چاپ آ۴/);
              break;
            }
          }
          assert.equal(await evaluate('location.href'), base + suffix, `${component.id} demo stays in the docs`);
          assert.equal(await fits(), true, `${component.id} preview fits`);
          await evaluate(`document.querySelector('${example} > [role="tablist"] [aria-selected="true"]').focus()`);
          await press('ArrowLeft');
          await expectExampleTab(1);
          const sources = await Promise.all(['tsx', 'component.ts'].map(extension =>
            readFile(join('examples', 'docs-feedback', `${component.id}.${extension}`), 'utf8')));
          await expectSnippets(sources, `${component.id} snippets match source`);
          if (component.id === 'dialog') {
            await evaluate(`(() => {
              const writes = window.feedbackGuideCopies = [];
              Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
                writeText(text) { writes.push(text); return Promise.resolve(); },
              }});
            })()`);
            for (const framework of ['React', 'Angular']) {
              await selectFramework(framework);
              await evaluate(`document.querySelector('${snippet(framework)} button').focus()`);
              await press('Enter');
              await waitFor(`${framework} feedback source copied`, async () => await readCopyStatus(framework) === 'کد کپی شد.' || undefined);
            }
            assert.deepEqual(await evaluate('window.feedbackGuideCopies'), sources);
          }
          assert.equal(await fits(), true, `${component.id} code fits`);
        }
        await send('Emulation.clearDeviceMetricsOverride');

        await open(`?direct=action${filteredOrdersHref}`, 'پیگیری سفارش‌ها');
        assert.equal(await evaluate(`${orderStatusSelect}.value`), actionRequiredStatus);
        assert.deepEqual(await evaluate(visibleOrderIds), needsAction.map(order => order.id));
        await evaluate(`${clearOrderFilters}.click()`);
        await expectPage('?direct=action#/orders', 'پیگیری سفارش‌ها', true);
        assert.equal(await evaluate(`${orderStatusSelect}.value`), '');
        assert.deepEqual(await evaluate(visibleOrderIds), sampleOrders.slice(0, 2).map(order => order.id));

        await open('?direct=lazy-editor#/editor', 'ویرایشگر متن');
        await waitFor('the lazy text editor', async () => await evaluate(`Boolean(document.querySelector('.bf-editor-content'))`) || undefined);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-editor-tools')).display`), 'flex');

        await open('?poster=1#/gallery', 'کتابخانهٔ کامپوننت‌ها');
        assert.equal(await evaluate(`document.querySelector('.bf-shell-header .ref-app-launcher-trigger') === null`), true,
          'The poster does not use the Drive launcher');
        const poster = await waitFor('the lazy gallery poster', async () => await evaluate(`(() => {
          const gallery = document.querySelector('.catalog[data-poster]');
          if (!gallery) return undefined;
          return {
            count: gallery.querySelector(':scope > header > p').textContent,
            specimens: [...gallery.querySelectorAll('.catalog-grid > .specimen > h3')].map(heading => heading.textContent),
          };
        })()`));
        assert.equal(poster.count, formatCatalogCount(componentCount) + ' مستقل');
        assert.deepEqual(poster.specimens, componentCatalog.map(({reactExport}) => reactExport));
        await waitFor('gallery poster dialogs', async () => await evaluate(`(() => {
          const frames = [...document.querySelectorAll('.catalog[data-poster] iframe')];
          const shell = document.querySelector('.bf-shell[data-theme]');
          return frames.length === 8 && frames.every(frame => {
            const doc = frame.contentDocument;
            return doc?.querySelector('dialog[open]') && doc.documentElement.dataset.theme === shell?.dataset.theme &&
              doc.documentElement.dataset.palette === shell?.dataset.palette;
          });
        })()`) || undefined);
    }));
