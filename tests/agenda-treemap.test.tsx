import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftAgenda, BaftTreemap} from '../react';
import {BaftAgenda as VueAgenda, BaftTreemap as VueTreemap} from '../vue';
import {agendaModel} from '../shared/agenda';
import {treemapModel, type BaftTreemapNode} from '../shared/treemap';

const events = [
  {id: 'b', title: 'Planning', date: '2026-05-19', start: '10:00', end: '11:00'},
  {id: 'a', title: 'Review', date: '2026-05-18', start: '09:00'},
  {id: 'c', title: 'Holiday', date: '2026-05-18'},
];
const nodes: BaftTreemapNode[] = [{id: 'a', label: 'Product', children: [
  {id: 'b', label: 'Design', value: 30}, {id: 'c', label: 'Code', value: 50},
]}, {id: 'd', label: 'Operations', value: 20}, {id: 'e', label: 'Unused', value: 0}];

test('agenda sorts civil dates and times without mutating the input', () => {
  const model = agendaModel(events, 'en');
  assert.equal(model.error, null);
  assert.deepEqual(model.groups?.map(group => [group.date, group.events.map(event => event.id)]),
    [['2026-05-18', ['c', 'a']], ['2026-05-19', ['b']]]);
  assert.equal(model.groups?.[0].events[0].startLabel, null);
  assert.ok(model.groups?.[1].events[0].endLabel);
  assert.equal(events[0].id, 'b');
  assert.deepEqual(agendaModel([], 'en').groups, []);
  assert.ok(agendaModel(events, 'fa').groups?.[0].label);
});

test('agenda rejects invalid dates, times, duplicate IDs and reversed intervals', () => {
  const event = events[0];
  for (const list of [[event, event], [{...event, date: '2026-02-30'}], [{...event, start: '24:00'}],
    [{...event, start: '12:00', end: '11:00'}], [{...event, start: undefined}], [{...event, title: ' '}]]) {
    assert.ok(agendaModel(list, 'en').error);
  }
  assert.equal(agendaModel([{...event, date: '2024-02-29', start: '00:00', end: '23:59'}]).error, null);
});

test('treemap calculates hierarchy, shares and bounded, non-overlapping tile geometry', () => {
  const m = treemapModel(nodes, 'en');
  assert.equal(m.error, null);
  assert.equal(m.total, '100');
  assert.deepEqual(m.rows?.map(row => [row.id, row.depth, row.share]),
    [['a', 0, '80%'], ['b', 1, '30%'], ['c', 1, '50%'], ['d', 0, '20%'], ['e', 0, '0%']]);
  assert.deepEqual(m.tiles?.map(tile => tile.id).sort(), ['b', 'c', 'd']);
  for (const a of m.tiles!) {
    assert.ok(a.left >= 0 && a.top >= 0 && a.width > 0 && a.height > 0);
    assert.ok(a.left + a.width <= 100.000001 && a.top + a.height <= 100.000001);
    for (const b of m.tiles!.filter(tile => tile.id !== a.id)) {
      const overlapX = Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left);
      const overlapY = Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top);
      assert.ok(overlapX < .000001 || overlapY < .000001);
    }
  }
  const flat = treemapModel([{id: 'a', label: 'A', value: 3}, {id: 'b', label: 'B', value: 1}], 'en');
  assert.ok(Math.abs(flat.tiles!.reduce((sum, tile) => sum + tile.width * tile.height, 0) - 10000) < .00001);
  assert.equal(nodes[0].children?.[0].value, 30);
});

test('treemap handles zero, invalid values, duplicate IDs and cycles', () => {
  assert.equal(treemapModel([], 'en').hasArea, false);
  assert.equal(treemapModel([{id: 'a', label: 'A', value: 0}], 'en').tiles?.length, 0);
  const cyclic: BaftTreemapNode = {id: 'a', label: 'A'};
  cyclic.children = [cyclic];
  for (const list of [[cyclic], [nodes[0], nodes[0]], [{id: 'a', label: 'A', value: NaN}],
    [{id: 'a', label: 'A', value: -1}], [{id: 'a', label: 'A', children: []}],
    [{id: 'a', label: 'A', value: 1, children: [{id: 'b', label: 'B', value: 2}]}],
    [{id: 'a', label: 'A', value: Number.MAX_VALUE}, {id: 'b', label: 'B', value: Number.MAX_VALUE}]]) {
    assert.ok(treemapModel(list, 'en').error);
  }
});

test('React and Vue expose native agenda controls and a treemap data table', async () => {
  const agenda = {label: 'Agenda', events, locale: 'en', selectable: true, selectedId: 'a'};
  const tree = {label: 'Storage', nodes, locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftAgenda {...agenda}/>), await renderToString(createSSRApp(() => h(VueAgenda, agenda)))]) {
    assert.match(html, /aria-pressed="true"/);
    assert.match(html, /datetime="2026-05-18T09:00"/i);
    assert.match(html, /All day/);
  }
  for (const html of [renderToStaticMarkup(<BaftTreemap {...tree}/>), await renderToString(createSSRApp(() => h(VueTreemap, tree)))]) {
    assert.match(html, /aria-hidden="true"/);
    assert.match(html, /<summary>View data<\/summary>/);
    assert.match(html, /scope="row"/);
    assert.match(html, /Product \/ Design/);
  }
});
