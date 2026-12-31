import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftAlert, BaftDataGrid, BaftHeatmap, BaftPagination, BaftSegmentedControl, BaftTagInput, BaftTooltip, Button, Input, Select} from '../react';
import {luminance} from './helpers/form-danger';
import {browser, pressReferenceKey, withChromiumBrowser} from './helpers/reference-browser';

test('shared controls keep selection visible in forced colors and enlarge touch targets', {
  skip: !browser && 'Set CHROME_BIN to run',
}, () => withChromiumBrowser(async ({send, evaluate}) => {
  const styles = ['tokens', 'react', 'presentation', 'accessibility'].map(name =>
    readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')).join('\n');
  const markup = `<style>${styles}</style><button class="bf-button">Save</button>
    <div class="bf-tabs"><button role="tab" aria-selected="true">Active</button><button role="tab" aria-selected="false">Other</button></div>
    <ol class="bf-stepbar"><li><button aria-current="step">Step</button></li></ol>
    <span class="bf-chip"><button aria-label="Remove">×</button></span>
    <nav class="bf-breadcrumb"><a href="#">Home</a></nav>`;
  await evaluate(`document.body.innerHTML = ${JSON.stringify(markup)}`);
  await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
  const targets = await evaluate(`(() => ({coarse: matchMedia('(pointer: coarse)').matches,
    sizes: ['.bf-button', '.bf-tabs button', '.bf-stepbar button', '.bf-chip button', '.bf-breadcrumb a'].map(selector => {
      const rect = document.querySelector(selector).getBoundingClientRect(); return [rect.width, rect.height];
    })}))()`);
  assert.equal(targets.coarse, true);
  for (const [width, height] of targets.sizes) {assert.ok(width >= 44); assert.ok(height >= 44);}
  await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
  const selection = await evaluate(`(() => {
    const selected = getComputedStyle(document.querySelector('[aria-selected=true]'));
    const other = getComputedStyle(document.querySelector('[aria-selected=false]'));
    return [selected.outlineStyle, selected.textDecorationLine, other.textDecorationLine];
  })()`);
  assert.deepEqual(selection, ['solid', 'underline', 'none']);
}));

const sheet = (name: string) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');

test('grid and CRUD controls retain visible keyboard focus in forced colors', {
  skip: !browser && 'Set CHROME_BIN to run',
}, () => withChromiumBrowser(async ({send, evaluate}) => {
  const html = `<style>${sheet('tokens')}\n${sheet('accessibility')}</style>
    <div class="ui-data-grid"><button>Grid action</button></div>
    <div class="baft-crud"><input aria-label="Name"></div><nav class="ui-nav-panel"><a href="#">Page</a></nav>`;
  await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
  for (const forced of [false, true]) {
    await send('Emulation.setEmulatedMedia', {features: forced ? [{name: 'forced-colors', value: 'active'}] : []});
    for (const selector of ['.ui-data-grid button', '.baft-crud input', '.ui-nav-panel a']) {
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
      await pressReferenceKey(send, 'Tab', {shift: true});
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
      const ring = await evaluate(`(() => {const el = document.querySelector(${JSON.stringify(selector)}), style = getComputedStyle(el);
        return [el.matches(':focus-visible'), style.outlineStyle, parseFloat(style.outlineWidth)];})()`);
      assert.equal(ring[0], true, selector); assert.equal(ring[1], 'solid', selector); assert.ok(ring[2] >= 2, selector);
    }
  }
}));

test('shared native form controls provide larger touch targets without resizing checkboxes', {
  skip: !browser && 'Set CHROME_BIN to run',
}, () => withChromiumBrowser(async ({send, evaluate}) => {
  const html = `<style>${sheet('tokens')}\n${sheet('accessibility')}</style>
    <section class="bf-fixture"><button>Run</button><select><option>One</option></select>
      <input type="search"><textarea></textarea><input type="checkbox"><details><summary>Options</summary></details></section>`;
  await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
  await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
  const sizes = await evaluate(`[...document.querySelectorAll('.bf-fixture :is(button,select,input,textarea,summary)')]
    .map(el => [el.tagName, el.getBoundingClientRect().height])`);
  for (const index of [0, 1, 2, 3, 5]) assert.ok(sizes[index][1] >= 44, sizes[index][0]);
  assert.ok(sizes[4][1] < 44, 'checkbox remains native');
}));

test('disabled controls retain system text contrast in forced colors', {skip: !browser && 'Set CHROME_BIN to run'},
  () => withChromiumBrowser(async ({send, evaluate}) => {
    const html = '<style>' + sheet('tokens') + sheet('calendar') + sheet('accessibility') + '</style>' +
      '<div class="bf-calendar"><select disabled><option>Unavailable</option></select></div>';
    await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
    const result = await evaluate(`(() => {const el = document.querySelector('.bf-calendar select'), style = getComputedStyle(el);
      const sample = document.createElement('span'); sample.style.color = 'GrayText'; document.body.append(sample);
      return [style.opacity, style.color === getComputedStyle(sample).color];})()`);
    assert.deepEqual(result, ['1', true]);
  }));

test('reduced motion applies to nested Baft controls and scroll regions', {skip: !browser && 'Set CHROME_BIN to run'},
  () => withChromiumBrowser(async ({send, evaluate}) => {
    const html = '<style>' + sheet('tokens') + sheet('react') + sheet('accessibility') +
      '.bf-fixture, .bf-fixture > div {scroll-behavior:smooth;transition:color .5s}</style>' +
      '<section class="bf-fixture"><div><button class="bf-button">Save</button></div></section>';
    await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
    const read = () => evaluate(`[...document.querySelectorAll('.bf-fixture, .bf-fixture > div, .bf-button')].map(el => {
      const style = getComputedStyle(el); return [style.scrollBehavior, style.transitionDuration];})`);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
    assert.equal((await read())[0][0], 'smooth');
    await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
    assert.deepEqual(await read(), [['auto', '0s'], ['auto', '0s'], ['auto', '0s']]);
  }));

test('scroll regions keep keyboard focus visible inside their clipped edges',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const regions = ['bf-chart-scroll', 'bf-candles__scroll', 'bf-org__scroll', 'bf-code-content', 'ui-data-grid'];
    const markup = '<style>' + sheet('tokens') + sheet('accessibility') + '</style>' +
      regions.map(name => `<div class="${name}" tabindex="0" style="width:100px;height:30px;overflow:auto">Content</div>`).join('');
    for (const forced of [false, true]) {
      await send('Emulation.setEmulatedMedia', {features: forced ? [{name: 'forced-colors', value: 'active'}] : []});
      await evaluate(`document.body.innerHTML = ${JSON.stringify(markup)}`);
      for (const name of regions) {
        await pressReferenceKey(send, 'Tab');
        const focus = await evaluate(`(() => {const el = document.querySelector('.${name}'), style = getComputedStyle(el);
          return [document.activeElement === el, el.matches(':focus-visible'), style.outlineStyle, style.outlineOffset, parseFloat(style.outlineWidth)];})()`);
        assert.deepEqual(focus.slice(0, 4), [true, true, 'solid', '-3px'], name + ' forced=' + forced);
        assert.ok(focus[4] >= 2);
      }
    }
  }));

test('shared labels wrap and scrollbars follow the theme and system contrast', {
  skip: !browser && 'Set CHROME_BIN to run',
}, () => withChromiumBrowser(async ({send, evaluate}) => {
  for (const dir of ['rtl', 'ltr']) for (const theme of ['light', 'dark']) {
    const markup = `<style>${sheet('tokens')}\n${sheet('accessibility')}</style>
      <div class="bf-fixture" dir="${dir}" data-theme="${theme}" style="width:140px">
        <button>${'LongActionLabel'.repeat(8)}</button>
        <div class="bf-scroll" style="width:100px;height:40px;overflow:auto"><div style="width:300px;height:100px">Content</div></div>
      </div>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(markup)}`);
    const result = await evaluate(`(() => {const button = document.querySelector('.bf-fixture button'), scroll = document.querySelector('.bf-scroll');
      return [button.scrollWidth <= button.clientWidth + 1, getComputedStyle(scroll).scrollbarColor, scroll.scrollWidth > scroll.clientWidth];})()`);
    assert.equal(result[0], true, dir + ' ' + theme);
    assert.notEqual(result[1], 'auto');
    assert.equal(result[2], true);
    await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-scroll')).scrollbarColor`), 'auto');
    await send('Emulation.setEmulatedMedia', {features: []});
  }
}));

test('shared disclosure summaries have visible keyboard focus and touch targets',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const markup = '<div class="bf-example"><details><summary>More</summary><p>Details</p></details></div>';
    await evaluate(`document.body.innerHTML = ${JSON.stringify('<style>' + sheet('tokens') + sheet('accessibility') + '</style>' + markup)}`);
    await pressReferenceKey(send, 'Tab');
    const focus = await evaluate(`(() => {const el = document.querySelector('summary'), style = getComputedStyle(el);
      return [document.activeElement === el, el.matches(':focus-visible'), style.outlineStyle, parseFloat(style.outlineWidth)];})()`);
    assert.deepEqual(focus.slice(0, 3), [true, true, 'solid']);
    assert.ok(focus[3] >= 2);
    await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
    const touch = await evaluate(`(() => {const el = document.querySelector('summary'); return [matchMedia('(pointer: coarse)').matches, el.getBoundingClientRect().height];})()`);
    assert.equal(touch[0], true);
    assert.ok(touch[1] >= 44, 'Disclosure touch target should be at least 44px tall');
    await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('summary')).outlineStyle`), 'solid');
  }));

test('interactive edges remain visible and touch controls fit a narrow navigation',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const markup = renderToStaticMarkup(<>
      <BaftAlert title="Notice" onDismiss={() => {}}/>
      <BaftTooltip label="Help" text="More information"/>
      <div id="compact-controls"><Input controlSize="sm" aria-label="Name"/>
        <Select controlSize="sm" aria-label="Status"><option>Active</option></Select>
        <Button size="sm">Save</Button></div>
      <BaftTagInput label="Tags" value={['Design']} locale="en"/>
      <BaftSegmentedControl label="View" value="a" options={[{value: 'a', label: 'A'}, {value: 'b', label: 'B'}]}/>
      <BaftHeatmap label="Activity" columns={['Saturday', 'Sunday']} rows={[{label: 'Morning', values: [4, 8]}]} interactive/>
      <BaftPagination page={5} totalPages={20} locale="en"/>
      <div className="bf-grid-list" id="regular-grid"><BaftDataGrid rows={[{id: 1}]} columns={[{field: 'id', header: 'ID'}]}
        rowKey={row => row.id} sortable renderDetail={() => 'Details'}/></div>
      <div id="virtual-grid"><BaftDataGrid rows={[{id: 1}]} columns={[{field: 'id', header: 'ID'}]}
        rowKey={row => row.id} renderDetail={() => 'Details'} virtual={{rowHeight: 36, viewportHeight: 100}}/></div>
    </>);
    const styles = ['tokens', 'react', 'extra-components', 'heatmap', 'controls-extra', 'data-grid'].map(sheet).join('\n');
    const html = `<style>${styles}\n.bf-pagination { inline-size: 240px; }</style>${markup}`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(html)}`);
    for (const theme of ['light', 'dark']) {
      const edges: string[][] = await evaluate(`(() => {
        document.body.dataset.theme = '${theme}';
        return ['.bf-tooltip button', '.bf-tag-input input', '.bf-segment span', '.bf-pagination button'].map(selector => {
          const el = document.querySelector(selector), style = getComputedStyle(el);
          return [style.borderTopColor, getComputedStyle(document.body).getPropertyValue('--ui-surface').trim()];
        });
      })()`);
      for (const [edge, surface] of edges) {
        const hex = surface.slice(1).match(/../g)!.map(part => parseInt(part, 16));
        const [low, high] = [edge, `rgb(${hex.join(',')})`].map(luminance).sort((a, b) => a - b);
        assert.ok((high + .05) / (low + .05) >= 3, `${theme}: ${edge} against ${surface}`);
      }
    }
    await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
    const touch = await evaluate(`(() => {
      const sizes = ['.bf-alert-close', '.bf-tooltip button', '.bf-tag-list button', '.bf-segment span',
        '.bf-heatmap td button', '.bf-pagination button'].map(selector => {
        const rect = document.querySelector(selector).getBoundingClientRect(); return [selector, rect.width, rect.height];
      });
      const nav = document.querySelector('.bf-pagination');
      const visible = [...nav.querySelectorAll('button')].filter(el => el.getClientRects().length);
      const gridTargets = ['#regular-grid .bf-grid-sort', '#regular-grid .ui-grid-toggle-cell button',
        '#virtual-grid .ui-grid-toggle-cell button'].map(selector => getComputedStyle(document.querySelector(selector)).minBlockSize);
      return {coarse: matchMedia('(pointer: coarse)').matches, sizes, count: visible.length,
        tops: [...new Set(visible.map(el => Math.round(el.getBoundingClientRect().top)))],
        total: nav.querySelector('.bf-page-position').textContent,
        summaryVisible: getComputedStyle(nav.querySelector('.bf-page-position')).display !== 'none',
        summaryHiddenFromAT: nav.querySelector('.bf-page-position').getAttribute('aria-hidden'), gridTargets};
    })()`);
    assert.equal(touch.coarse, true);
    const compact = await evaluate(`Array.from(document.querySelectorAll('#compact-controls :is(input,select,button)'), el => {
      const style = getComputedStyle(el); return [parseFloat(style.minBlockSize), parseFloat(style.fontSize)];
    })`);
    for (const [height, font] of compact) assert.ok(height >= 44, `Compact touch target: ${height}`);
    for (const [, font] of compact.slice(0, 2)) assert.ok(font >= 16, `Editable touch font: ${font}`);
    for (const [selector, width, height] of touch.sizes) {
      assert.ok(height >= 44, `${selector} height ${height}`);
      if (['.bf-alert-close', '.bf-tooltip button', '.bf-tag-list button', '.bf-heatmap td button', '.bf-pagination button'].includes(selector)) {
        assert.ok(width >= 44, `${selector} width ${width}`);
      }
    }
    assert.equal(touch.count, 3);
    assert.equal(touch.tops.length, 1);
    assert.match(touch.total, /20/);
    assert.equal(touch.summaryVisible, true);
    assert.equal(touch.summaryHiddenFromAT, 'true');
    assert.deepEqual(touch.gridTargets.slice(0, 2), ['44px', '44px']);
    assert.notEqual(touch.gridTargets[2], '44px', 'Virtual rows retain their configured height');
  }));
