import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const css = ['tokens', 'print'].map(name => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')).join('\n');
const options = {skip: !browser && 'Set CHROME_BIN to run'};
const smallTable = (id: string) => `<table id="${id}"><caption>Key</caption>
  <thead><tr><th>Label</th></tr></thead><tbody><tr><td>A</td></tr></tbody><tfoot><tr><td>Z</td></tr></tfoot></table>`;

for (const dir of ['ltr', 'rtl']) {
  test(`.bf-print-table scopes print formatting and wraps narrow ${dir} reports`, options, () =>
    withChromiumBrowser(async ({send, evaluate}) => {
      const fixture = `<style>${css}</style><main dir="${dir}" style="width:240px">
        <table id="report"><caption>Shipments</caption><thead><tr><th>Code</th><th>Units</th></tr></thead>
        <tbody><tr><td id="code">${'QX82'.repeat(80)}</td><td>12</td></tr>
        <tr><td colspan="2">${smallTable('nested')}</td></tr></tbody>
        <tfoot><tr><th>Total</th><td>12</td></tr></tfoot></table>${smallTable('outside')}</main>`;
      await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
      const media = (media: 'screen' | 'print') => send('Emulation.setEmulatedMedia', {media});
      const optIn = (enabled: boolean) => evaluate(`document.getElementById('report').classList.toggle('bf-print-table', ${enabled})`);
      // Compare only each table's own elements. Its position can legitimately move as its host reflows.
      const appearance = (id: string) => evaluate(`(() => {
        const table = document.getElementById('${id}');
        return [table, ...table.querySelectorAll('*')].filter(el => el.closest('table') === table).map(el => {
          const s = getComputedStyle(el);
          return [s.display, s.borderCollapse, s.borderSpacing, s.border, s.padding, s.textAlign,
            s.whiteSpace, s.overflowWrap, s.wordBreak, s.captionSide, s.fontWeight, s.breakInside, s.breakAfter];
        });
      })()`);
      await media('screen');
      const screen = await appearance('report');
      await optIn(true);
      assert.deepEqual(await appearance('report'), screen, 'opting in must not restyle the screen table');

      await media('print');
      await optIn(false);
      const nested = await appearance('nested'), outside = await appearance('outside');
      await optIn(true);
      const printedNested = await appearance('nested');
      assert.deepEqual(await appearance('outside'), outside, 'unclassed sibling keeps its own formatting');

      const report = await evaluate(`(() => {
        const t = document.querySelector('#report'), cell = document.querySelector('#code');
        const rect = el => el.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(cell);
        const lines = [...range.getClientRects()], host = rect(t.parentElement), box = rect(t);
        const [first, second] = t.tHead.rows[0].cells;
        return {
          collapse: getComputedStyle(t).borderCollapse,
          displays: [t, t.caption, t.tHead, t.tBodies[0], t.tFoot].map(el => getComputedStyle(el).display),
          caption: [getComputedStyle(t.caption).captionSide, getComputedStyle(t.caption).textAlign, getComputedStyle(t.caption).breakAfter],
          captionVisible: rect(t.caption).height > 0 && t.caption.checkVisibility({visibilityProperty:true, opacityProperty:true}),
          rows: [...t.rows].map(row => [getComputedStyle(row).display, getComputedStyle(row).breakInside]),
          cells: [...t.rows].flatMap(row => [...row.cells].map(el => {
            const s = getComputedStyle(el);
            return {display: s.display, align: s.textAlign, bordered: parseFloat(s.borderBottomWidth) > 0, padded: parseFloat(s.paddingInlineStart) > 0};
          })),
          direction: getComputedStyle(t).direction, firstColumnOnLeft: rect(first).left < rect(second).left,
          fits: box.left >= host.left - 1 && box.right <= host.right + 1,
          lines: new Set(lines.map(r => r.top)).size,
          textFits: lines.every(r => r.left >= rect(cell).left - 1 && r.right <= rect(cell).right + 1)
        };
      })()`);
      assert.equal(report.collapse, 'collapse');
      assert.deepEqual(report.displays, ['table', 'table-caption', 'table-header-group', 'table-row-group', 'table-footer-group']);
      assert.deepEqual(report.caption.slice(0, 2), ['top', 'start']);
      assert.match(report.caption[2], /^avoid(?:-page)?$/);
      assert.ok(report.captionVisible, 'caption stays visible in print');
      for (const [display, breakInside] of report.rows) {
        assert.equal(display, 'table-row');
        assert.match(breakInside, /^avoid(?:-page)?$/);
      }
      for (const cell of report.cells) assert.deepEqual(cell, {display: 'table-cell', align: 'start', bordered: true, padded: true});
      assert.equal(report.direction, dir);
      assert.equal(report.firstColumnOnLeft, dir === 'ltr', 'dir controls native column order');
      assert.ok(report.fits && report.lines > 1 && report.textFits, 'long identifier wraps inside the narrow report');
      await media('screen');
      assert.deepEqual(await appearance('report'), screen, 'switching back restores screen formatting');
      assert.deepEqual(printedNested, nested, 'nested table keeps its own formatting');
    }));
}
