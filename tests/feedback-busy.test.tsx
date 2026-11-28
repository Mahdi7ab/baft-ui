import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BusyIndicator} from '../react/feedback';

test('busy state blocks only the wrapped content, not its status announcement', () => {
  const render=(busy:boolean)=>renderToStaticMarkup(<BusyIndicator busy={busy} label="Saving"><button>Edit</button></BusyIndicator>);
  assert.match(render(true), /aria-busy="true" inert=""><button>Edit<\/button><\/div><div role="status"[^>]*><span>Saving/);
  const idle=render(false);
  assert.match(idle,/aria-busy="false"><button>Edit/);
  assert.doesNotMatch(idle,/inert|Saving/);
});
