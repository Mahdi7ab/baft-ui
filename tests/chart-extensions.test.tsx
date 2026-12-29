import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildChart} from '../shared/chart';
import {chartNavigationTarget} from '../shared/chart/interaction';

const data = {label: 'Orders', locale: 'en', categories: ['A', 'B', 'C'], series: [
  {label: 'First', values: [4, -3, null]}, {label: 'Second', values: [6, -2, 5]},
]};

test('stacked charts accumulate positive and negative values independently', () => {
  for (const type of ['stacked-column', 'stacked-bar'] as const) {
    const chart = buildChart({...data, type});
    assert.equal(chart.empty, null);
    assert.equal(chart.horizontal, type === 'stacked-bar');
    assert.equal(chart.marks.filter(mark => mark.kind === 'shape').length, 5);
    assert.equal(chart.points.get('1:0')?.point.value, 6);
    assert.equal(chart.points.get('1:1')?.point.value, -2);
    assert.ok(chart.ticks.some(tick => tick.text === '10'));
    assert.ok(chart.ticks.some(tick => tick.text === '-5'));
    assert.equal(chartNavigationTarget(chart, '0:0', 'ArrowDown'), '1:0');
  }
});

test('stacked totals that overflow do not produce invalid SVG', () => {
  const chart = buildChart({label: 'Large', locale: 'en', type: 'stacked-column', categories: ['A'],
    series: [{label: 'A', values: [1e308]}, {label: 'B', values: [1e308]}]});
  assert.match(chart.empty ?? '', /numeric range/);
  assert.equal(chart.marks.length, 0);
});

test('step lines hold values between categories and break at missing values', () => {
  const chart = buildChart({...data, type: 'step'});
  const lines = chart.marks.filter(mark => mark.kind === 'line');
  assert.ok(lines.length > 0);
  assert.ok(lines.every(mark => /H[\d.-]+ V[\d.-]+/.test(mark.path)));
  assert.equal(chart.points.has('0:2'), false);
  assert.equal(chart.points.size, 5);
  assert.equal(chartNavigationTarget(chart, '0:1', 'ArrowRight'), '0:1');
});
