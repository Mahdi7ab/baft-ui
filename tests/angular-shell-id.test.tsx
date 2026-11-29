import '@angular/compiler';
import {APP_ID, DOCUMENT, Injector, runInInjectionContext} from '@angular/core';
import assert from 'node:assert/strict';
import test from 'node:test';
import {injectBaftId} from '../angular/utilities/id';

test('Angular navigation IDs are unique across app instances and isolated across documents', () => {
  const doc = {};
  const makeId = (appId: string, document: object, prefix = 'bf-shell-') => runInInjectionContext(Injector.create({providers: [
    {provide: APP_ID, useValue: appId}, {provide: DOCUMENT, useValue: document},
  ]}), () => injectBaftId(prefix));
  assert.equal(makeId('ng', doc), 'bf-shell-0');
  assert.equal(makeId('ng', doc), 'bf-shell-1');
  assert.equal(makeId('admin', doc), 'bf-shell-admin-0');
  assert.equal(makeId('ng', doc, 'bf-menu-demo-'), 'bf-menu-demo-0');
  assert.equal(makeId('ng', {}), 'bf-shell-0');
});
