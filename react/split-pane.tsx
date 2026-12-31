import React, {useRef, type CSSProperties, type ReactNode} from 'react';
import {splitBounds, splitKeyboardValue, splitPointerValue, splitValue} from '../shared/split-pane';
import {controlLocale} from '../shared/control-locale';

export interface BaftSplitPaneProps {primary: ReactNode; secondary: ReactNode; value: number; onValueChange?: (value: number) => void;
  min?: number; max?: number; label?: string; locale?: string}
export function BaftSplitPane({primary, secondary, value, onValueChange, min = 20, max = 80, label, locale = 'fa'}: BaftSplitPaneProps) {
  const root = useRef<HTMLDivElement>(null), bounds = splitBounds(min, max), size = splitValue(value, bounds.min, bounds.max);
  const name = label || (controlLocale(locale).fa ? 'تغییر اندازهٔ بخش‌ها' : 'Resize panels');
  const style = {'--bf-split-primary': `${size}fr`, '--bf-split-secondary': `${100 - size}fr`} as CSSProperties;
  return <div className="bf-split-pane" ref={root} style={style}>
    <div className="bf-split-panel">{primary}</div>
    <div className="bf-split-handle" role="separator" tabIndex={0} aria-label={name} aria-orientation="vertical"
      aria-valuemin={bounds.min} aria-valuemax={bounds.max} aria-valuenow={size}
      onKeyDown={event => {const next = splitKeyboardValue(size, event.nativeEvent, bounds.min, bounds.max, getComputedStyle(root.current!).direction === 'rtl');
        if (next !== undefined) {event.preventDefault(); onValueChange?.(next);}}}
      onPointerDown={event => {if (event.button !== 0) return; event.preventDefault(); event.currentTarget.focus(); event.currentTarget.setPointerCapture(event.pointerId);}}
      onPointerMove={event => {if (event.currentTarget.hasPointerCapture(event.pointerId) && root.current) onValueChange?.(splitPointerValue(root.current, event.clientX, bounds.min, bounds.max));}}
      onPointerUp={event => {if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);}}/>
    <div className="bf-split-panel">{secondary}</div>
  </div>;
}
