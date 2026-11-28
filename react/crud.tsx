import React, { useState } from 'react';
import { formatGroupedNumber, normalizeNumericInput, restoreNumericCaret } from '../angular/crud/numeric-format';

export interface NumericInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  value: number | null;
  onValueChange: (value: number | null) => void;
}
function NumericInput({value, onValueChange, allowNegative, onBlur, ...props}: NumericInputProps & {allowNegative: boolean}) {
  const [edit, setEdit] = useState<ReturnType<typeof normalizeNumericInput> | null>(null);
  // Keep intermediate text such as "1." until blur, but honor external resets.
  if (edit && edit.value !== value) setEdit(null);
  return <input {...props} type="text" inputMode="decimal" value={edit?.value === value ? edit.display : formatGroupedNumber(value, {allowNegative})}
    onBlur={e => { setEdit(null); onBlur?.(e); }} onChange={e => {
      const el = e.currentTarget, raw = el.value, caret = el.selectionStart ?? raw.length;
      const next = normalizeNumericInput(raw, {allowNegative});
      el.value = next.display;
      restoreNumericCaret(el, raw, caret);
      setEdit(next);
      onValueChange(next.value);
    }} />;
}
export function GroupedNumberInput(props: NumericInputProps) { return <NumericInput {...props} allowNegative />; }
export function PriceInput(props: NumericInputProps) { return <NumericInput {...props} allowNegative={false} />; }
