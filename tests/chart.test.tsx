import assert from 'node:assert/strict';
import test from 'node:test';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftChart, type BaftChartOptions, type BaftChartType} from '../react';
import {BaftChart as VueChart} from '../vue';
import {buildChart} from '../shared/chart';
import {chartInteraction, chartNavigationTarget} from '../shared/chart/interaction';

const sample = {label: 'Dispatches', categories: ['Jan', 'Feb', 'Mar', 'Apr'],
  series: [{label: 'Warehouse A', values: [-4, 2, null, 5]}, {label: 'Warehouse B', values: [6, 0, NaN, Infinity]}],
  locale: 'en', dir: 'ltr'} as const satisfies BaftChartOptions;

const types = ['column', 'bar', 'line', 'area', 'pie', 'donut'] as const satisfies readonly BaftChartType[];

test('Cartesian geometry groups series, positions signed values around zero and does not bridge gaps', () => {
  const column = buildChart(sample);
  const bar = buildChart({...sample, type: 'bar'});
  assert.deepEqual(column.ticks.map(({text}) => text), ['-5', '-2.5', '0', '2.5', '5', '7.5']);
  assert.equal(column.zero, 40);
  assert.equal(bar.horizontal, true);
  assert.deepEqual(bar.categoryTicks.map(({position}) => position), [12.5, 37.5, 62.5, 87.5]);
  assert.equal(column.marks.length, 5);
  assert.match(column.marks[0].path, /^M[\d.]+ 144 L[\d.]+ 220\.8/);
  assert.match(bar.marks[0].path, /^M256 [\d.]+ L51\.2 /);
  assert.equal(column.rows[1].cells[1].text, '0');
  assert.equal(column.rows[2].cells[0].text, '—');
  assert.equal(column.rows[2].cells[1].value, null);
  assert.equal(column.rows[3].cells[1].value, null);
  const line = buildChart({...sample, type: 'line'});
  const area = buildChart({...sample, type: 'area'});
  assert.equal(line.marks.filter(mark => mark.kind === 'line').length, 2);
  assert.equal(line.marks.filter(mark => mark.kind === 'dot').length, 5);
  assert.ok(!line.marks.some(mark => mark.kind === 'line' && mark.path.includes('560')));
  assert.equal(area.marks.filter(mark => mark.kind === 'area' && mark.path.endsWith('Z')).length, 2);
  assert.equal(line.legend[1].dashed, true);
});

test('pie and donut use positive values from only the first series, retaining its raw values in the table', () => {
  for (const type of ['pie', 'donut'] as const) {
    const chart = buildChart({...sample, type});
    assert.equal(chart.radial, true);
    assert.deepEqual(chart.columns, ['Warehouse A']);
    assert.deepEqual(chart.legend.map(({label, detail}) => [label, detail]), [['Feb', '28.6%'], ['Apr', '71.4%']]);
    assert.deepEqual(chart.rows.map(({cells}) => cells[0].value), [-4, 2, null, 5]);
    assert.equal(chart.marks.length, 2);
    assert.ok(chart.marks.every(mark => mark.kind === 'slice' && (type === 'donut') === mark.path.includes('A68 68')));
    const full = buildChart({...sample, type, series: [{label: 'Only', values: [0, 9, -5]}]});
    assert.deepEqual(full.legend.map(item => item.detail), ['100%']);
    assert.equal(full.marks.length, 1);
    assert.equal(full.marks[0].path.match(/A112 112/g)?.length, 2, 'a complete circle needs two SVG arcs');
  }
});

test('distinguishes zero, missing and non-positive radial datasets with localized fallbacks', () => {
  const zero = [{label: 'Count', values: [0]}];
  const noData = [{label: 'Count', values: [null, undefined, NaN, Infinity]}];
  assert.equal(buildChart({...sample, series: zero}).empty, null);
  assert.equal(buildChart({...sample, series: zero, type: 'pie'}).empty, 'At least one positive value is needed to show shares.');
  assert.equal(buildChart({...sample, series: noData}).empty, 'No data to display.');
  assert.equal(buildChart({...sample, series: [], emptyMessage: 'Not measured'}).empty, 'Not measured');
  assert.equal(buildChart({...sample, categories: []}).marks.length, 0);
  assert.equal(buildChart({...sample, locale: 'fa-IR'}).rows[1].cells[0].text, '۲');
  assert.equal(buildChart({...sample, locale: 'no_such_locale'}).rows[1].cells[0].text, '۲');
});

test('extreme finite datasets produce finite, bounded positions and radial shares', () => {
  for (const values of [[-Number.MAX_VALUE, Number.MAX_VALUE], [Number.MIN_VALUE, 0], [Number.MAX_VALUE, Number.MAX_VALUE]]) {
    for (const type of types) {
      const model = buildChart({...sample, type, series: [{label: 'Values', values}]});
      assert.ok(model.ticks.every(tick => tick.position >= 0 && tick.position <= 100));
      assert.ok(model.marks.every(mark => !/NaN|Infinity/.test(mark.path)));
      if (values[0] === values[1] && model.radial) assert.deepEqual(model.legend.map(item => item.detail), ['50%', '50%']);
    }
  }
});

test('React and Vue output the same SVG geometry and native data table on the server', async () => {
  for (const type of types) {
    const props = {...sample, type, description: 'Measured in orders'};
    const react = renderToStaticMarkup(<BaftChart {...props} />);
    const vue = await renderToString(createSSRApp({render: () => h(VueChart, props)}));
    const allPaths = (markup: string) => [...markup.matchAll(/\sd="([^"]+)"/g)].map(([, path]) => path);
    assert.deepEqual(allPaths(vue), allPaths(react));
    assert.ok(allPaths(react).length > 0);
    for (const html of [react, vue]) {
      assert.match(html, /<figure[^>]+dir="ltr"/);
      assert.match(html, /<figcaption[^>]*><strong>Dispatches<\/strong><span>Measured in orders<\/span>/);
      assert.match(html, /<summary>View data<\/summary>/);
      assert.match(html, /<caption>Dispatches<\/caption>/);
      assert.match(html, /<th scope="row"><bdi>Mar<\/bdi><\/th>/);
      assert.match(html, /<div[^>]+aria-hidden="true"/);
    }
  }
});

test('data points retain original indexes, include zero, and omit gaps', () => {
  for (const type of ['column', 'bar', 'line', 'area'] as const) {
    const model = buildChart({...sample, type});
    assert.deepEqual(model.points.get('1:1')?.point, {categoryIndex: 1, seriesIndex: 1, category: 'Feb',
      series: 'Warehouse B', value: 0, formattedValue: '0'});
    assert.ok(model.points.get('1:1')?.hitPath, 'zero bars and line points have a usable hit target');
    assert.equal(model.points.size, 5);
    assert.equal(model.points.has('0:2'), false);
    assert.ok([...model.points.values()].every(({x, y}) => x >= 0 && x <= 100 && y >= 0 && y <= 100));
  }
  const {points} = buildChart({...sample, type: 'donut'});
  assert.deepEqual([...points.keys()], ['0:1', '0:3']);
  assert.equal(points.get('0:3')?.point.share, '71.4%');
});

test('interactive marks are opt-in, and static charts retain native point titles', async () => {
  for (const options of [{}, {showTooltip: true}, {interactive: true, animated: true, showTooltip: true}] as BaftChartOptions[]) {
    const props = {...sample, type: 'line' as const, ...options};
    const react = renderToStaticMarkup(<BaftChart {...props} />);
    const vue = await renderToString(createSSRApp({render: () => h(VueChart, props)}));
    for (const html of [react, vue]) {
      assert.equal((html.match(/role="button"/g) ?? []).length, props.interactive ? 5 : 0);
      assert.equal((html.match(/aria-pressed="false"/g) ?? []).length, props.interactive ? 5 : 0);
      assert.equal((html.match(/tabindex="0"/gi) ?? []).length, props.interactive ? 1 : 0);
      assert.equal(html.includes('data-animated="true"'), !!props.animated);
      assert.equal(html.includes('<title>Jan · Warehouse A: -4</title>'), !props.showTooltip);
      assert.equal(html.includes('class="bf-chart-hit"'), !!props.showTooltip);
    }
  }
});

test('chart navigation skips missing points, follows the category direction and keeps one tab stop', () => {
  const model = buildChart(sample);
  assert.deepEqual(model.pointOrder, ['0:0', '1:0', '0:1', '1:1', '0:3']);
  assert.equal(chartNavigationTarget(model, '0:1', 'ArrowRight'), '0:3');
  assert.equal(chartNavigationTarget(model, '0:1', 'ArrowLeft', true), '0:3');
  assert.equal(chartNavigationTarget(model, '0:0', 'ArrowDown'), '1:0');
  assert.equal(chartNavigationTarget(model, '1:0', 'ArrowDown'), '1:0');
  assert.equal(chartNavigationTarget(model, '1:1', 'ArrowDown'), '1:1');
  assert.equal(chartNavigationTarget(model, '0:1', 'Home'), '0:0');
  assert.equal(chartNavigationTarget(model, '0:1', 'End'), '0:3');
  assert.equal(chartNavigationTarget(model, '0:1', 'Tab'), undefined);
  assert.equal(chartInteraction(model, {model, tabStop: '1:0'}, true, false).tabStop, '1:0');
  assert.equal(chartInteraction(model, {model, tabStop: 'missing'}, true, false).tabStop, '0:0');
  for (const type of ['bar', 'pie', 'donut'] as const) {
    const chart = buildChart({...sample, type});
    const [first, second] = chart.pointOrder;
    assert.equal(chartNavigationTarget(chart, first, 'ArrowDown'), second);
    assert.equal(chartNavigationTarget(chart, first, 'ArrowUp'), first);
  }
});

test('chart bundles use only Baft source and their own framework adapter', async () => {
  for (const [entry, host] of [['shared/chart/index.ts', null], ['react/chart/index.tsx', 'react'],
    ['angular/chart/index.ts', '@angular/core'], ['vue/display/chart.ts', 'vue']] as const) {
    const result = await build({entryPoints: [entry], bundle: true, jsx: 'automatic', format: 'esm', write: false,
      packages: 'external', metafile: true});
    const external = Object.values(result.metafile!.outputs).flatMap(output => output.imports.map(item => item.path));
    for (const path of external) assert.ok(host && (path === host || path === `${host}/jsx-runtime`), `${entry}: unexpected import ${path}`);
  }
});
