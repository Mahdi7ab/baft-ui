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
