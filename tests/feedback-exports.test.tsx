import test from 'node:test';
import assert from 'node:assert/strict';
import '@angular/compiler';
import * as angular from '../angular/feedback';
import * as react from '../react/feedback';

test('feedback entry points share canonical names without wrapping components or DI tokens', () => {
  for (const name of ['Notification', 'NotificationOutlet', 'Dialog', 'MessageBox', 'BusyIndicator'] as const) {
    assert.equal(react[`Baft${name}`], react[name]);
    assert.equal(angular[`Baft${name}`], angular[`${name}Component`]);
    assert.equal(angular[`Baft${name}Component`], angular[`Baft${name}`]);
  }
  assert.equal(angular.BaftToastQueue, react.BaftToastQueue);
  assert.equal(react.BaftToastQueue, react.ToastQueue);
  assert.equal(angular.BaftToastService, angular.ToastService);
});
