import assert from 'node:assert/strict';
import test from 'node:test';
import '@angular/compiler';
import {createEnvironmentInjector, ElementRef, runInInjectionContext} from '@angular/core';
import {FormControl} from '@angular/forms';
import {ExactAmountDirective} from '../angular/crud/exact-amount.directive';
import type {ExactAmount, ExactAmountPolicy} from '../shared/money/exact-amount';

test('Angular exact amount handles initial writes, policy changes, disabled edits and reset', () => {
  const element = {value: '', disabled: false};
  const injector = createEnvironmentInjector([{provide: ElementRef, useValue: new ElementRef(element)}], null!);
  try {
    const directive = runInInjectionContext(injector, () => new ExactAmountDirective());
    const initial = {unit: 'USD', scale: 2, minorUnits: '25'};
    directive.writeValue(initial); // A CVA write must not read an unbound required input.
    let policy: ExactAmountPolicy = {unit: 'USD', scale: 2};
    Object.defineProperty(directive, 'policy', {value: () => policy});
    const control = new FormControl<ExactAmount | null>(initial);
    const values: (ExactAmount | null)[] = [];
    directive.registerOnChange(value => { values.push(value); control.setValue(value); });
    directive.registerOnTouched(() => control.markAsTouched());
    const errors: unknown[] = [];
    directive.registerOnValidatorChange(() => errors.push(directive.validate(control)));
    directive.ngOnChanges();
    assert.equal(element.value, '0.25');
    assert.deepEqual(values, []);

    element.value = '1.50';
    directive.edit();
    assert.equal(control.value?.minorUnits, '150');
    policy = {...policy, unit: 'IRR', scale: 0};
    directive.ngOnChanges();
    assert.deepEqual(errors, [null, {exactAmount: 'policyChanged'}]);
    assert.equal(element.value, '1.50');

    directive.setDisabledState(true);
    assert.equal(element.disabled, true);
    directive.edit();
    assert.equal(values.length, 1);
    directive.setDisabledState(false);
    directive.touch();
    assert.equal(control.touched, true);
    element.value = '1.50';
    directive.edit();
    assert.equal(control.value, null);
    assert.deepEqual(directive.validate(control), {exactAmount: 'precision'});

    control.reset();
    directive.writeValue(control.value);
    assert.equal(element.value, '');
    assert.equal(directive.validate(control), null);
    control.setValue(initial);
    directive.writeValue(control.value);
    assert.equal(element.value, '');
    assert.deepEqual(directive.validate(control), {exactAmount: 'model'});
  } finally { injector.destroy(); }
});
