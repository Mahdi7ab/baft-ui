import assert from 'node:assert/strict';
import test from 'node:test';
import {focusShellContent} from '../shared/menu/shell';

test('skip links leave modified, secondary, and already handled clicks to the host', () => {
  const main = {focus: () => assert.fail('must not move focus')};
  const event = {button: 0, ctrlKey: false, altKey: false, metaKey: false, shiftKey: false,
    defaultPrevented: false, preventDefault: () => assert.fail('must not cancel native navigation')};
  for (const change of [{button: 1}, {ctrlKey: true}, {altKey: true}, {metaKey: true}, {shiftKey: true}, {defaultPrevented: true}]) {
    focusShellContent({...event, ...change}, main);
  }
  focusShellContent(event, null);
});
