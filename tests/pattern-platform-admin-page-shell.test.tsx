import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PlatformAdminPageShell } from '../react/patterns/platform-admin-page-shell';
test('header slots are optional independently of page content', () => {
  const props = {title:'Orders', actions:<button>Export</button>, children:'Order list'};
  assert.match(html(<PlatformAdminPageShell {...props}/>), /Export.*Order list/);
  const s = html(<PlatformAdminPageShell {...props} showHeader={false}/>);
  assert.match(s,/Order list/); assert.doesNotMatch(s,/Orders|Export|header/);
});
