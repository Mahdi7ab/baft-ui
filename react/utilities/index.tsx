import React from 'react';
import { maskDigits, type BaftInputMask } from '../../shared/utilities/format';
export * from '../../shared/utilities/format';
export interface BaftMaskedInputProps extends Omit<React.ComponentProps<'input'>,'value'|'defaultValue'|'onChange'|'type'> {
  mask: BaftInputMask; value: string; onValueChange(value:string):void;
}
export function BaftMaskedInput({ mask,value,onValueChange,className,...props }:BaftMaskedInputProps) {
  return <input {...props} className={['bf-input',className].filter(Boolean).join(' ')} type="text" inputMode="numeric" value={maskDigits(value,mask).display} onChange={event=>{
    const input=event.currentTarget, next=maskDigits(input.value,mask,input.selectionStart ?? input.value.length);
    input.value=next.display; input.setSelectionRange(next.caret,next.caret); onValueChange(next.raw);
  }}/>;
}
export * from './resize';
