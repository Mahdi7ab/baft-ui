import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { ConfirmDialog } from '../react/patterns/confirm-dialog';

test('confirmation describes its primary message separately from optional previews', () => {
  const data = {title: 'Confirm', message: 'Update?', thresholdPercent: 0,
    codeChanges: [{productId: 1, productName: 'Widget', newCode: 'A23'}]};
  const markup = html(<>
    <ConfirmDialog data={data} onResult={() => {}} />
    <ConfirmDialog data={{title: 'Another confirmation', message: 'Proceed?'}} onResult={() => {}} />
  </>);
  const ids = [...markup.matchAll(/aria-describedby="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, 2);
  assert.notEqual(ids[0], ids[1]);
  assert.ok(markup.includes(`<p id="${ids[0]}">Update?</p>`));
  assert.ok(markup.includes(`<p id="${ids[1]}">Proceed?</p>`));
  assert.match(markup, /0٪/);
  assert.match(markup, /A23/);
  assert.match(markup, /بدون کد/);
  assert.doesNotMatch(markup, /قیمت جدید/);
});
