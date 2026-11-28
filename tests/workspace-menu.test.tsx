import React from 'react';
import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { WorkspaceMenu } from '../react';

test('workspace menu renders only permitted entries, without changing link semantics', () => {
  const menu = (allowed: boolean) => renderToStaticMarkup(
    <WorkspaceMenu allowed={allowed}><a href="#orders">Orders</a></WorkspaceMenu>,
  );
  assert.equal(menu(false), '');
  assert.equal(menu(true), '<a href="#orders">Orders</a>');
});
