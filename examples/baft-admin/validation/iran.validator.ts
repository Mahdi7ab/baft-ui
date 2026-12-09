import type {ValidatorFn} from '@angular/forms';
import {validateIran, type IranAccountPolicy, type IranValidationKind} from './iran';

export interface IranValidatorOptions {
  /** Blank and whitespace-only values are allowed unless required is true. */
  readonly required?: boolean;
  readonly accountPolicy?: IranAccountPolicy;
}

/** Reactive Forms adapter. Identifier values must remain strings to preserve leading zeroes. */
export function iranValidator(kind: IranValidationKind, {required = false, accountPolicy}: IranValidatorOptions = {}): ValidatorFn {
  return control => {
    if (control.disabled) return null;
    const value: unknown = control.value;
    if (value == null || (typeof value === 'string' && value.trim() === '')) return required ? {required: true} : null;
    return typeof value === 'string' && validateIran(kind, value, accountPolicy) ? null : {iranFormat: {kind}};
  };
}
