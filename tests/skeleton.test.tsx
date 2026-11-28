import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftSkeleton} from '../react/skeleton';
import {skeletonLines} from '../shared/skeleton';

test('skeleton is decorative and leaves announcements to the loading region', () => {
  const html = renderToStaticMarkup(<BaftSkeleton />);
  assert.match(html, /aria-hidden="true"/);
  assert.equal(html.match(/<span>/g)?.length, 3);
  assert.doesNotMatch(html, /role=|aria-live|tabindex/i);
});
test('both adapters use a bounded whole number of placeholder lines', () => {
  for (const [input, expected] of [[0,1], [-1,1], [2.5,2], [9999,12], [NaN,3], [Infinity,3]]) {
    assert.equal(skeletonLines(input).length, expected);
  }
});
