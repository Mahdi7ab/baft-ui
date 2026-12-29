import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ToastQueue, NotificationOutlet } from '../react/feedback';

test('notifications expire independently; dismissal, action and teardown cancel timers', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const q = new ToastQueue(); let changes = 0, actions = 0;
  const unsubscribe = q.subscribe(() => changes++);
  const first = q.notify('first', {duration:15});
  const second = q.notify('second', {duration:10});
  const third = q.notify('third', {action:{label:'Retry',run:()=>actions++}});
  assert.deepEqual(q.snapshot().map(m=>m.id), [first,second,third]);
  q.dismiss(first); t.mock.timers.tick(20);
  assert.deepEqual(q.snapshot().map(m=>m.id), [third]);
  q.activate(third); q.activate(third); assert.equal(actions,1);
  q.notify('finally'); q.clear(); unsubscribe(); t.mock.timers.tick(5000);
  assert.equal(changes,8); assert.deepEqual(q.snapshot(),[]);
});
test('outlet renders escaped content, variant and named actions', () => {
  const q = new ToastQueue(); q.notify('<oops>', {variant:'error',title:'Failed',action:{label:'Retry',run(){}}});
  const html=renderToStaticMarkup(<NotificationOutlet queue={q} dismissLabel="Dismiss"/>);
  for(const text of ['aria-live="polite"','data-variant="error"','&lt;oops&gt;','Failed','Retry','aria-label="Dismiss"']) assert.ok(html.includes(text));
});

test('removal hooks run before outlet updates and can be released independently', () => {
  const q = new ToastQueue(), events: string[] = [];
  const first = q.notify('First', {duration: 0}), second = q.notify('Second', {duration: 0});
  const stop = q.onRemove(first, () => events.push(`remove first: ${q.snapshot().length}`));
  q.onRemove(second, () => events.push(`remove second: ${q.snapshot().length}`));
  q.subscribe(() => events.push(`update: ${q.snapshot().length}`));
  q.dismiss(first); stop(); q.clear(); q.clear();
  assert.deepEqual(events, ['remove first: 1', 'update: 1', 'remove second: 0', 'update: 0']);
});

test('only the final resume restarts the remaining time, independently for each toast', t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const q = new ToastQueue();
  const id = q.notify('Reading', { duration: 100 });
  q.notify('Other', { duration: 30 });
  t.mock.timers.tick(20);
  q.pause(id, 'hover');
  t.mock.timers.tick(500);
  assert.deepEqual(q.snapshot().map(item => item.id), [id]);
  const snapshot = q.snapshot();
  let changes = 0;
  q.subscribe(() => changes++);
  q.pause(id, 'focus'); q.pause(id, 'focus');
  q.resume(id, 'hover'); q.resume(id, 'hover');
  t.mock.timers.tick(500);
  q.resume(id, 'focus');
  t.mock.timers.tick(50);
  q.pause(id, 'focus');
  t.mock.timers.tick(500);
  q.resume(id, 'focus');
  t.mock.timers.tick(29);
  assert.equal(q.snapshot(), snapshot);
  assert.equal(changes, 0);
  t.mock.timers.tick(1);
  assert.deepEqual(q.snapshot(), []);
  assert.equal(changes, 1);
});

test('persistent and removed toasts never acquire a new timer on resume', t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const q = new ToastQueue();
  for (const remove of ['activate', 'dismiss', 'clear'] as const) {
    const id = q.notify('Timed action', { duration: 10, action: { label: 'Undo', run() {} } });
    q.pause(id, 'focus');
    if (remove === 'clear') q.clear(); else q[remove](id);
    q.resume(id, 'focus');
    assert.deepEqual(q.snapshot(), []);
  }
  q.notify('Action', { action: { label: 'Retry', run() {} } });
  q.notify('Persistent', { duration: 0 });
  const snapshot = q.snapshot();
  for (const { id } of snapshot) { q.pause(id, 'hover'); q.resume(id, 'hover'); }
  t.mock.timers.tick(10000);
  assert.equal(q.snapshot(), snapshot);
});
