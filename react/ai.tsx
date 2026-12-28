import {Button as SDKButton} from '@ui-sdk/react/button';
import {Input as SDKInput} from '@ui-sdk/react/input';
import {Textarea as SDKTextarea} from '@ui-sdk/react/textarea';
import {Switch as SDKSwitch} from '@ui-sdk/react/switch';
import {Select as SDKSelect, SelectTrigger, SelectValue, SelectContent, SelectList, SelectItem} from '@ui-sdk/react/select';
import type {ComponentProps} from 'react';

// These controls expose their state and actions to the UI SDK agent bridge.
export function BaftAgentButton({className, ...props}: ComponentProps<typeof SDKButton>) {
  return <SDKButton {...props} className={['bf-button', className].filter(Boolean).join(' ')} />;
}

export function BaftAgentInput({className, ...props}: ComponentProps<typeof SDKInput>) {
  return <SDKInput {...props} className={['bf-input', className].filter(Boolean).join(' ')} />;
}

export function BaftAgentTextarea({className, ...props}: ComponentProps<typeof SDKTextarea>) {
  return <SDKTextarea {...props} className={['bf-input', className].filter(Boolean).join(' ')} />;
}

export function BaftAgentSwitch({className, ...props}: ComponentProps<typeof SDKSwitch>) {
  return <SDKSwitch {...props} className={['bf-choice', className].filter(Boolean).join(' ')} />;
}

export type BaftAgentSelectProps = {
  label: string;
  items: readonly {value: string; label: string; disabled?: boolean}[];
  value: string;
  onValueChange: (value: string | null) => void;
  disabled?: boolean;
};

export function BaftAgentSelect({label, items, value, onValueChange, disabled}: BaftAgentSelectProps) {
  return <SDKSelect value={value} onValueChange={onValueChange} disabled={disabled}>
    <SelectTrigger aria-label={label} className="bf-input"><SelectValue /></SelectTrigger>
    <SelectContent className="bf-agent-select-content"><SelectList>
      {items.map(item => <SelectItem key={item.value} value={item.value} disabled={item.disabled} className="bf-agent-select-item">{item.label}</SelectItem>)}
    </SelectList></SelectContent>
  </SDKSelect>;
}
