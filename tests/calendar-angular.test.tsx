import assert from 'node:assert/strict';
import test from 'node:test';
import { resolve } from 'node:path';
import { formatDiagnostics, performCompilation, readConfiguration } from '@angular/compiler-cli';
import '@angular/compiler';
import { createEnvironmentInjector, runInInjectionContext } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BaftDatePicker, BaftTimePicker } from '../angular/calendar';

test('standalone picker templates and forms providers compile', () => {
  const { options } = readConfiguration(resolve('angular/tsconfig.json'), { noEmit: true });
  const { diagnostics } = performCompilation({ rootNames: [resolve('angular/calendar/index.ts')], options });
  assert.equal(formatDiagnostics(diagnostics), '');
});
test('CVAs distinguish external writes, partial selections, completed edits and resets', () => {
  const injector = createEnvironmentInjector([], null!);
  try { runInInjectionContext(injector, () => {
    for (const picker of [new BaftDatePicker(), new BaftTimePicker()]) {
      const changes: unknown[] = [];
      picker.registerOnChange(v => changes.push(v));
      picker.writeValue(null);
      const date = picker.kind === 'date';
      picker.select(0, date ? '1403' : '0');
      assert.deepEqual(changes, []);
      picker.select(1, date ? '12' : '5');
      if (date) picker.select(2, '30');
      const value = date ? '2025-03-20' : '00:05';
      assert.deepEqual(changes, [value]);
      picker.writeValue(value);
      picker.setDisabledState(true);
      picker.select(0, '');
      assert.deepEqual(changes, [value]);
      picker.setDisabledState(false);
      picker.select(0, '');
      assert.deepEqual(changes, [value, null]);
      assert.equal(picker.validate(new FormControl(value)), null);
      assert.ok(picker.validate(new FormControl(date ? '2025-02-29' : '25:00')));
    }
  }); } finally { injector.destroy(); }
});
