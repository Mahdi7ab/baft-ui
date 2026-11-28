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

test('range and local datetime CVAs accept complete models only, including edits in reverse group order', async () => {
  const {BaftDateRangePicker, BaftDateTimePicker} = await import('../angular/calendar');
  const injector = createEnvironmentInjector([], null!);
  try { runInInjectionContext(injector, () => {
    for (const picker of [new BaftDateRangePicker(),new BaftDateTimePicker()]) {
      const changes: unknown[] = []; picker.registerOnChange(v => changes.push(v));
      const range = picker.kind === 'range';
      (range ? ['1404','1','1'] : ['0','0']).forEach((v,i) => picker.select(i+3,v));
      picker.select(0,'1403'); picker.select(1,'12'); assert.deepEqual(changes,[]);
      picker.select(2,'30');
      const expected = range ? {from:'2025-03-20',to:'2025-03-21'} : '2025-03-20T00:00';
      assert.deepEqual(changes,[expected]);
      picker.writeValue(expected); picker.setDisabledState(true); picker.select(4,''); assert.equal(changes.length,1);
      picker.setDisabledState(false); picker.select(4,''); assert.deepEqual(changes,[expected,null]);
      assert.ok(picker.validate(new FormControl(range ? {from:'2025-03-20'} : '2025-03-20T00:00Z')));
    }
  }); } finally { injector.destroy(); }
});
