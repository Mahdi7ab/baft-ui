import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { GlobalSearch } from '../react/navigation/global-search';

test('query and loading gate grouped results; empty groups are omitted', () => {
  const groups = [{id:'v',label:'Vendors',results:[]}, {id:'p',label:'Products',results:[{id:'1',label:'Paper'}]}];
  assert.doesNotMatch(html(<GlobalSearch groups={groups}/>), /Paper/);
  assert.doesNotMatch(html(<GlobalSearch query="pa" loading groups={groups}/>), /Paper/);
  const view = html(<GlobalSearch query="pa" groups={groups}/>);
  assert.match(view, /Products/); assert.match(view, /Paper/); assert.doesNotMatch(view, /Vendors/);
  assert.match(html(<GlobalSearch query="x"/>), /نتیجه‌ای یافت نشد/);
});
test('unsupported intents do not expose enabled controls', () => {
  const view = html(<GlobalSearch query="pa" groups={[{id:"p",label:"Products",results:[{id:"1",label:"Paper"}]}]}/>);
  assert.match(view, /disabled="">Paper/);
});
