import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PriceTierDisplay } from '../react/patterns/price-tier-display';
test('tier preview respects limits and formats only visible prices including zero', () => {
  const tiers = [0,20,40].map((unitPrice,i) => ({minQuantity:i+1,unitPrice}));
  const s = html(<PriceTierDisplay tiers={tiers} formatPrice={n => `USD ${n}`}/>);
  assert.match(s,/USD 0/); assert.match(s,/USD 20/); assert.doesNotMatch(s,/USD 40/); assert.match(s,/۱ قیمت دیگر/);
  assert.equal(html(<PriceTierDisplay tiers={[]}/>),'');
});
