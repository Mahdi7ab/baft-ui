import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup as html} from 'react-dom/server';
import {BaftFileUpload, BaftLookup, BaftMultiSelect} from '../react/fields';

test('option field styles and templates do not reuse the core FormField class', () => {
  const css = readFileSync(new URL('../styles/fields.css',import.meta.url),'utf8');
  assert.doesNotMatch(css, /\.bf-field\b/);
  assert.match(css, /\.bf-option-field\s*\{/);
  const common = {label:'Selection',onChange:()=>{},options:[]};
  for (const field of [<BaftMultiSelect {...common} value={[]}/>, <BaftLookup {...common} value={null}/>, <BaftFileUpload {...common} value={[]}/>]) {
    assert.match(html(field), /^<fieldset class="bf-option-field"/);
  }
  for (const file of ['multiselect','lookup','file-upload']) {
    const source = readFileSync(new URL(`../angular/fields/${file}.ts`,import.meta.url),'utf8');
    assert.match(source, /<fieldset class="bf-option-field"/);
    assert.doesNotMatch(source, /class="bf-field"/);
  }
});
