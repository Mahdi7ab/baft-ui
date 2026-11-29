import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../react';
import {samples} from '../examples/gallery';
test('gallery covers every distinct public React component, without counting aliases, helpers or services',()=>{
  const components=Object.entries(api).filter(([name,value])=>/^[A-Z]/.test(name) && typeof value==='function' && value!==api.ToastQueue);
  const shown=Object.keys(samples).map(name=>api[name as keyof typeof api]);
  assert.equal(new Set(shown).size,shown.length);
  assert.deepEqual(new Set(shown),new Set(components.map(([,value])=>value)));
});
