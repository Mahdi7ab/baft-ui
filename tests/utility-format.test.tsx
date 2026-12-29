import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BaftMaskedInput, maskDigits, formatBaftNumber, formatBaftTimestamp } from '../react/utilities';
test('localized input masks preserve phone prefixes, precision and in-progress caret',()=>{
  assert.deepEqual(maskDigits('۰۹١٢-345678901', 'mobile'),{raw:'09123456789',display:'09123456789',caret:11});
  assert.deepEqual(maskDigits('12,۳۴56','grouped',4),{raw:'123456',display:'123,456',caret:3});
  assert.equal(maskDigits('00012345678901234567890','integer').raw,'00012345678901234567890');
  const markup = renderToStaticMarkup(<BaftMaskedInput aria-label="price" className="custom-field" value="۱۲۳۴" mask="grouped" onValueChange={()=>{}}/>);
  assert.match(markup, /value="1,234"/);
  assert.match(markup, /class="bf-input custom-field"/);
});
test('display helpers distinguish missing values from zero and format instants in an explicit zone',()=>{
  assert.equal(formatBaftNumber(null),''); assert.equal(formatBaftNumber(0),'۰'); assert.equal(formatBaftNumber(12345n),'۱۲٬۳۴۵');
  assert.equal(formatBaftTimestamp(NaN),''); const instant=Date.UTC(2024,2,20,21,0);
  assert.notEqual(formatBaftTimestamp(instant,'UTC'),formatBaftTimestamp(instant));
});
import {baftPageRange} from '../shared/utilities/format';
test('paginator labels clamp stale pages and distinguish empty data from the final partial page',()=>{
 assert.equal(baftPageRange(0,20,0),'۰ از ۰');assert.equal(baftPageRange(99,20,24),'۲۱–۲۴ از ۲۴');
 assert.equal(baftPageRange(-1,10,1200),'۱–۱۰ از ۱٬۲۰۰');
});
