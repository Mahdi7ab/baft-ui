import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { QuickAccessMenu } from '../react/navigation/quick-access-menu';

test('shortcuts distinguish destinations, actions and disabled destinations', () => {
  const view = html(<QuickAccessMenu onAction={() => {}} items={[{id:'a', label:'Docs',href:'/docs'}, {id:'b',label:'Create'}, {id:'c',label:'Admin',href:'/admin',disabled:true}]}/>);
  assert.match(view, /href="\/docs"/); assert.match(view, /type="button">Create/);
  assert.match(view, /disabled="">Admin/); assert.doesNotMatch(view, /href="\/admin"/);
});

test('unsupported intents do not expose enabled controls', () => {
  const view = html(<QuickAccessMenu items={[{id:"a",label:"Create"}]}/>);
  assert.match(view, /disabled="">Create/);
});
