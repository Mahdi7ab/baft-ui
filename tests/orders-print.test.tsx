import assert from 'node:assert/strict';
import test from 'node:test';
import {orderStatuses, sampleOrders, type SampleOrder} from '../examples/demo-data';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('orders print the filtered result, not the paginated screen, and restore the working grid',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () =>
    withReferenceBrowser(async ({base, send, evaluate}) => {
      await send('Page.navigate', {url: base + '#/orders'});
      const search = 'input[name="order-number"]', marked = 'input[name="marked-orders"]';
      await waitFor('orders search', async () => await evaluate(`!!document.querySelector('${search}')`) || undefined);

      // Query painted content rather than print-specific classes or hidden DOM text.
      await evaluate(`
        window.visible = selector => [...document.querySelectorAll(selector)].filter(el =>
          el.checkVisibility({visibilityProperty: true, opacityProperty: true}) &&
          el.getBoundingClientRect().width > 1 && el.getBoundingClientRect().height > 1);
        window.printButton = () => visible('button').find(b => /چاپ/.test(b.getAttribute('aria-label') || b.innerText));
        window.headings = () => visible('h1,h2,h3,h4,[role="heading"]').map(h => h.innerText.trim());
        window.printCalls = 0; window.print = () => { window.printCalls++; };
      `);
      assert.equal(await evaluate('!!printButton()'), true, 'a visible Persian print action is available');
      await evaluate('printButton().focus()');
      await pressReferenceKey(send, 'Enter');
      assert.equal(await evaluate('window.printCalls'), 1, 'activating the actual button calls window.print once');

      const media = (media: 'screen' | 'print') => send('Emulation.setEmulatedMedia', {media});
      const screenHeadings: string[] = await evaluate('headings()');
      const printRows = async (expected: readonly SampleOrder[]) => {
        const tables = await evaluate(`visible('table').map(t => [...t.rows].map(r =>
          [...r.cells].map(c => c.innerText.trim())))`) as string[][][];
        assert.equal(tables.length, 1, 'only the report table is printed');
        const rows = tables[0];
        for (const order of expected) {
          const records = rows.filter(cells => cells.includes(order.id));
          assert.equal(records.length, 1, `one report row for ${order.id}`);
          assert.ok(records[0].includes(order.recipient));
          assert.ok(records[0].includes(orderStatuses[order.status].label));
        }
        const text: string = await evaluate('document.body.innerText');
        for (const order of sampleOrders.filter(order => !expected.includes(order))) {
          assert.ok(!text.includes(order.id) && !text.includes(order.recipient), `exclude ${order.id}`);
        }
      };
      const noPrintChrome = async () => assert.deepEqual(await evaluate(`visible(
        'nav,[role="navigation"],button,a[href],input,select,textarea,summary,[role="button"],[role="toolbar"]'
      ).map(el => el.outerHTML.slice(0, 180))`), [], 'no app navigation or grid controls appear on paper');

      await media('print');
      const reportHeadings: string[] = await evaluate('headings()');
      assert.ok(reportHeadings.some(h => /سفارش/.test(h) && !screenHeadings.includes(h)),
        'the printed orders report has a heading not displayed on screen');
      const caption = 'جزئیات سفارش‌های این گزارش';
      assert.deepEqual(await evaluate(`visible('table.bf-print-table > caption').map(c => c.innerText.trim())`),
        [caption], 'the shared print table has a visible native caption');
      assert.equal(await evaluate(`getComputedStyle(visible('table')[0].caption).breakAfter`), 'avoid',
        'the shared print stylesheet keeps the caption with its table');
      assert.ok(!reportHeadings.includes(caption), 'the caption does not repeat the report heading');
      const {nodes} = await send('Accessibility.getFullAXTree');
      type AXNode = {role?: {value: string}; name?: {value: string}};
      assert.deepEqual((nodes as AXNode[]).filter(n => n.role?.value === 'table').map(n => n.name?.value),
        [caption], 'the caption names the printed table');
      await noPrintChrome();
      await printRows(sampleOrders); // Includes records beyond the initial two-row screen page.

      await media('screen');
      await evaluate(`document.querySelector('${marked}').click()`);
      const markedGrid = () => evaluate(`visible('table').map(t => t.innerText)`);
      const filteredScreen: string[] = await markedGrid();
      assert.equal(filteredScreen.length, 1);
      for (const order of sampleOrders.filter(o => o.marked)) assert.ok(filteredScreen[0].includes(order.recipient));
      await media('print');
      await printRows(sampleOrders.filter(o => o.marked));

      await media('screen');
      assert.deepEqual(await markedGrid(), filteredScreen, 'the filtered screen grid survives printing');
      await evaluate(`document.querySelector('${search}').focus()`);
      await send('Input.insertText', {text: '9999'});
      const screenState = () => evaluate(`({query: visible('${search}')[0]?.value,
        marked: visible('${marked}')[0]?.checked, print: !!printButton(),
        tables: visible('table').map(t => t.innerText), headings: headings(), route: location.hash})`);
      const before = await screenState();
      assert.equal(before.query, '9999');
      assert.equal(before.marked, true);
      assert.equal(before.print, true);
      assert.equal(before.tables.length, 1);
      assert.equal(before.route, '#/orders');
      await media('print');
      await noPrintChrome();
      const empty: string = await evaluate('document.body.innerText');
      assert.match(empty, /(?:سفارش|نتیجه|مورد)[^\n]*(?:نیست|نشد|ندارد|نماند|نداشت)/, 'Persian empty-result message');
      for (const order of sampleOrders) assert.ok(!empty.includes(order.recipient));
      await media('screen');
      assert.deepEqual(await screenState(), before, 'leaving print restores the same route, filters, controls and grid');
      assert.equal(await evaluate('window.printCalls'), 1);
    }));
