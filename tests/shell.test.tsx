import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftAppShell, BaftLoadingBar, BaftSplash} from '../react/shell';

test('server render needs no router, identity provider, browser or global theme service', () => {
  const shell = renderToStaticMarkup(<BaftAppShell currentRoute="/a" theme="dark" groups={[
    {label:'Pages', links:[{label:'A',href:'/a'}, {label:'AB',href:'/ab'}]},
  ]}>Content</BaftAppShell>);
  assert.match(shell, /data-theme="dark"/);
  assert.match(shell, /href="\/a" aria-current="page"/);
  assert.equal(shell.match(/aria-current=/g)?.length, 1);
  assert.doesNotMatch(renderToStaticMarkup(<BaftAppShell/>), /<nav\b/);
});
test('standalone loading presentations expose names without inventing percent complete', () => {
  const progress = renderToStaticMarkup(<BaftLoadingBar label="Fetching"/>);
  assert.match(progress, /aria-label="Fetching"/);
  assert.doesNotMatch(progress, /value=/);
  assert.match(renderToStaticMarkup(<BaftSplash>Starting</BaftSplash>), /role="status">Starting/);
});
