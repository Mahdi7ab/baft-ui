import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftDumbbellChart, BaftNotificationInbox} from '../react';
import {BaftDumbbellChart as VueChart} from '../vue/display';
import {BaftNotificationInbox as VueInbox} from '../vue/feedback';
import {dumbbellModel} from '../shared/dumbbell-chart';
import {inboxModel, type BaftInboxItem} from '../shared/notification-inbox';

const items: readonly BaftInboxItem[] = [
  {id: 'a', title: 'Order', read: false, createdAt: 0},
  {id: 'b', title: 'Report', read: true},
];
test('inbox validates IDs and filters without mutating the supplied items', () => {
  const m = inboxModel(items, 'unread', 10000, 'en');
  assert.equal(m.error, null);
  if (m.error !== null) return;
  assert.deepEqual(m.unreadIds, ['a']);
  assert.deepEqual(m.rows.map(row => row.id), ['a']);
  assert.equal(m.rows[0].time?.iso, '1970-01-01T00:00:00.000Z');
  assert.equal(m.unreadCount, '1');
  assert.equal(items[0].read, false);
  assert.equal(inboxModel([...items, items[0]], 'all', 10000, 'en').error, 'Notification data is invalid.');
  assert.equal(inboxModel([{id: '', title: 'A', read: false}], 'all', 0, 'en').error, 'Notification data is invalid.');
});
test('dumbbell scales signed and extreme values and retains missing observations', () => {
  const m = dumbbellModel([{label: 'A', from: -10, to: 10}, {label: 'B', from: null, to: 0}], 'en');
  assert.equal(m.error, null);
  if (m.error !== null) return;
  assert.deepEqual([m.rows[0].a, m.rows[0].b, m.rows[0].width], [0, 100, 100]);
  assert.deepEqual([m.rows[1].a, m.rows[1].b, m.rows[1].start, m.rows[1].from], [null, 50, null, 'No data']);
  for (const [from, to] of [[-Number.MAX_VALUE, Number.MAX_VALUE], [1, 1 + Number.EPSILON], [0, 0]]) {
    const result = dumbbellModel([{label: 'A', from, to}], 'fa');
    assert.equal(result.error, null);
    if (result.error === null) assert.ok(Number.isFinite(result.rows[0].a) && Number.isFinite(result.rows[0].b));
  }
  assert.equal(dumbbellModel([], 'en').error, 'No data to display.');
  assert.equal(dumbbellModel([{label: 'A', from: NaN, to: 1}], 'en').error, 'The chart data is invalid.');
  assert.equal(dumbbellModel([{label: 'A', from: 1, to: 2}, {label: 'A', from: 3, to: 4}], 'en').error, 'The chart data is invalid.');
});
test('React and Vue render labeled text and native controls for the new components', async () => {
  const chart = {label: 'Orders', fromLabel: 'Before', toLabel: 'After', locale: 'en',
    points: [{label: 'A', from: 1, to: null}]};
  const inbox = {label: 'Inbox', items, now: 10000, locale: 'en', onReadChange: () => {}};
  const vue = (node: ReturnType<typeof h>) => renderToString(createSSRApp(() => node));
  for (const html of [renderToStaticMarkup(<BaftDumbbellChart {...chart}/>), await vue(h(VueChart, chart))]) {
    assert.match(html, /dir="ltr"/);
    assert.match(html, /No data/);
    assert.match(html, /<dt><bdi>Before<\/bdi><\/dt>/);
  }
  for (const html of [renderToStaticMarkup(<BaftNotificationInbox {...inbox}/>), await vue(h(VueInbox, inbox))]) {
    assert.match(html, /aria-pressed="true"/);
    assert.match(html, /Mark as read · Order/);
    assert.match(html, /role="status"/);
  }
});
