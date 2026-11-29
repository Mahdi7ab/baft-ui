import {strict as assert} from 'node:assert';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup as html} from 'react-dom/server';
import {BaftCapacityMeter,BaftKeyHint} from '../react/indicators';
test('capacity bounds and bidirectional keyboard chords',()=>{
  assert.match(html(<BaftCapacityMeter label="ظرفیت" value={150}/>),/value="100"/);
  assert.match(html(<BaftKeyHint keys={['Ctrl','S']} label="ذخیره"/>),/<bdi dir="ltr"><kbd>Ctrl<\/kbd> \+ <kbd>S<\/kbd>/);
});
