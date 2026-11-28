import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { CartMenu } from '../react/navigation/cart-menu';

test('empty cart has no checkout; populated cart retains zero prices and quantity count', () => {
  assert.doesNotMatch(html(<CartMenu />), /<button/);
  const view = html(<CartMenu items={[{id:'p', name:'Pen', quantity:3, price:'$0'}]} total="$0" />);
  assert.match(view, /\(3\)/); assert.match(view, /3 × \$0/); assert.match(view, /حذف: Pen/);
});
test('unsupported intents do not expose enabled controls', () => {
  const view = html(<CartMenu items={[{id:"p",name:"Paper",quantity:1,price:"1"}]}/>);
  assert.match(view, /disabled=""[^>]*>مشاهده سبد خرید/);
});
