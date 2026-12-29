import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {DataState as ReactDataState} from '../react/primitives';
import {DataState as VueDataState} from '../vue/feedback/status';

test('data states expose their visual state while preserving busy and retry semantics', async () => {
  for (const state of ['loading', 'empty', 'error'] as const) {
    const views = [
      renderToStaticMarkup(<ReactDataState state={state} onRetry={() => {}} />),
      await renderToString(createSSRApp({render: () => h(VueDataState, {state, onRetry: () => {}})})),
    ];
    for (const view of views) {
      assert.match(view, new RegExp(`data-state="${state}"`));
      assert.match(view, new RegExp(`aria-busy="${state === 'loading'}"`));
      assert.equal(view.includes('<button'), state === 'error');
    }
  }
});
