import React from 'react';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { FormField } from '../react';
test('field action is outside the native label and does not change its accessible name',()=>{
 const markup=renderToStaticMarkup(<FormField id="code" label="Code" labelAction={<button type="button">Lookup</button>}>{attrs=><input {...attrs}/>}</FormField>);
 assert.match(markup,/<label for="code">Code<\/label><button type="button">Lookup<\/button>/);
});
