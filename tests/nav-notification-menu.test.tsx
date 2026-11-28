import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { NotificationMenu } from '../react/navigation/notification-menu';

test('loading replaces rows; total unread count can exceed loaded page', () => {
  const item = {id:'1',title:'Shipment',message:'Arrived',isRead:false};
  assert.doesNotMatch(html(<NotificationMenu loading items={[item]}/>), /Shipment/);
  const view = html(<NotificationMenu items={[item]} unreadCount={150}/>);
  for (const text of ['۹۹+', 'خوانده نشده', 'Shipment', 'Arrived']) assert.ok(view.includes(text));
  assert.doesNotMatch(html(<NotificationMenu/>), /<button/);
});
test('unsupported intents do not expose enabled controls', () => {
  const view = html(<NotificationMenu items={[{id:"1",title:"New",message:"Hello",isRead:false}]}/>);
  assert.match(view, /disabled="" class="ui-nav-notice"/);
});
