import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { NotificationDetailsDialog } from '../react/navigation/notification-details-dialog';

test('details are named, message is text, navigation is conditional', () => {
  const item = {id:'1', title:'Shipment', message:'<img>\nReady', isRead:true};
  const view = html(<NotificationDetailsDialog item={item}/>);
  assert.match(view, /<dialog[^>]+aria-label="Shipment"/); assert.match(view, /&lt;img&gt;/);
  assert.doesNotMatch(view, /مشاهده بخش مرتبط/);
  assert.match(view, /<form method="dialog"><button type="submit"/);
  assert.doesNotMatch(html(<NotificationDetailsDialog item={{...item,targetUrl:"/orders"}}/>), /مشاهده بخش مرتبط/);
  assert.match(html(<NotificationDetailsDialog onNavigate={() => {}} item={{...item,targetUrl:'/orders'}}/>), /مشاهده بخش مرتبط/);
});

