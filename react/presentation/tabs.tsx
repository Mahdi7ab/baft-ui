import React, {useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {focusTab, observeSelectedTab} from '../../shared/tabs';

export interface BaftTabItem { label: string; disabled?: boolean; content?: ReactNode }
export interface BaftTabsProps {
  /** Unique within the document; used to associate each tab with its panel. */
  idPrefix: string;
  tabs: readonly BaftTabItem[];
  label?: string;
  disabled?: boolean;
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
}
export function BaftTabs({idPrefix, tabs, label = 'زبانه‌ها', disabled, selectedIndex, defaultSelectedIndex = 0, onSelectedIndexChange}: BaftTabsProps) {
  const [local, setLocal] = useState(defaultSelectedIndex);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const enabled = tabs.flatMap((t, i) => t.disabled ? [] : [i]);
  const requested = selectedIndex ?? local;
  const active = enabled.includes(requested) ? requested : enabled[0];
  useLayoutEffect(() => {
    const tab = refs.current[active];
    if (list.current && tab) return observeSelectedTab(list.current, tab);
  }, [active]);
  function select(i: number) {
    if (disabled || !enabled.includes(i) || active === i) return;
    if (selectedIndex === undefined) setLocal(i);
    onSelectedIndexChange?.(i);
  }
  function navigate(event: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const pos = enabled.indexOf(i), rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    let next: number;
    switch (event.key) {
      case 'Home': next = enabled[0]; break;
      case 'End': next = enabled[enabled.length - 1]; break;
      case 'ArrowLeft': case 'ArrowRight': {
        const delta = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
        next = enabled[(pos + delta + enabled.length) % enabled.length]; break;
      }
      default: return;
    }
    event.preventDefault();
    if (list.current && refs.current[next]) focusTab(list.current, refs.current[next]!);
    select(next);
  }
  return <><div ref={list} className="bf-tabs" role="tablist" aria-label={label}>
    {tabs.map((tab, i) => <button type="button" role="tab" key={i} id={`${idPrefix}-tab-${i}`}
      aria-controls={`${idPrefix}-panel-${i}`} aria-selected={active === i} tabIndex={!disabled && active === i ? 0 : -1}
      disabled={disabled || tab.disabled} ref={el => {refs.current[i] = el;}}
      onClick={() => select(i)} onKeyDown={e => navigate(e, i)}>{tab.label}</button>)}
  </div>{tabs.map((tab, i) => <div key={i} className="bf-tabpanel" role="tabpanel" id={`${idPrefix}-panel-${i}`} aria-labelledby={`${idPrefix}-tab-${i}`} hidden={active !== i} tabIndex={0}>{tab.content}</div>)}</>;
}
