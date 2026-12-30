import React, {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {observeTooltip, type TooltipPlacement} from '../shared/tooltip';
export interface BaftTooltipProps { label: string; text: string; placement?: TooltipPlacement }
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export function BaftTooltip({label, text, placement = 'bottom'}: BaftTooltipProps) {
  const id = useId(), [hover, setHover] = useState(false), [focus, setFocus] = useState(false), [dismissed, setDismissed] = useState(false);
  const open = (hover || focus) && !dismissed;
  const isOpen = useRef(open);
  const trigger = useRef<HTMLButtonElement>(null), tooltip = useRef<HTMLSpanElement>(null);
  isOpen.current = open;
  useBrowserLayoutEffect(() => {
    if (open && trigger.current && tooltip.current) return observeTooltip(trigger.current, tooltip.current, placement);
  }, [open, placement]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen.current) { event.stopPropagation(); setDismissed(true); }
    };
    document.addEventListener('keydown', escape, true);
    return () => document.removeEventListener('keydown', escape, true);
  }, []);
  return <span className="bf-tooltip" data-placement={placement} onMouseEnter={() => { setHover(true); if (!focus) setDismissed(false); }}
    onMouseLeave={() => { setHover(false); if (!focus) setDismissed(false); }}>
    <button ref={trigger} type="button" aria-label={label} aria-describedby={id}
      onClick={event => { setDismissed(false); event.currentTarget.focus(); }}
      onFocus={() => { setFocus(true); if (!hover) setDismissed(false); }} onBlur={() => { setFocus(false); if (!hover) setDismissed(false); }}
      onKeyDown={e => { if (e.key === 'Escape' && open) { e.stopPropagation(); setDismissed(true); } }}>
      <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M7 7a3 3 0 0 1 6 0c0 2-3 2.5-3 5m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
    </button>
    <span ref={tooltip} id={id} className="bf-tooltip-text" role="tooltip" hidden={!open}>{text}</span>
  </span>;
}
