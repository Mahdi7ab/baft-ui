import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { BaftChip } from '../react/fields';

test('chips are passive unless removable, with a named non-submit action', () => {
  assert.doesNotMatch(html(<BaftChip text="Blue" />), /button/);
  const removable = html(<BaftChip text="Blue" onRemove={() => {}} appearance="outlined" disabled />);
  for (const text of ['type="button"', 'aria-label="حذف Blue"', 'data-appearance="outlined"', 'disabled']) assert.ok(removable.includes(text));
});
