import React, {useEffect, useId, useRef, useState} from 'react';
export interface BaftTooltipProps { label: string; text: string; placement?: 'top' | 'bottom' }
export function BaftTooltip({label, text, placement = 'bottom'}: BaftTooltipProps) {
  const id = useId(), [hover, setHover] = useState(false), [focus, setFocus] = useState(false), [dismissed, setDismissed] = useState(false);
  const open = (hover || focus) && !dismissed;
  const isOpen = useRef(open);
  isOpen.current = open;
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen.current) { event.stopPropagation(); setDismissed(true); }
    };
    document.addEventListener('keydown', escape, true);
    return () => document.removeEventListener('keydown', escape, true);
  }, []);
  return <span className="bf-tooltip" data-placement={placement} onMouseEnter={() => { setHover(true); if (!focus) setDismissed(false); }}
    onMouseLeave={() => { setHover(false); if (!focus) setDismissed(false); }}>
    <button type="button" aria-label={label} aria-describedby={id}
      onClick={event => { setDismissed(false); event.currentTarget.focus(); }}
      onFocus={() => { setFocus(true); if (!hover) setDismissed(false); }} onBlur={() => { setFocus(false); if (!hover) setDismissed(false); }}
      onKeyDown={e => { if (e.key === 'Escape' && open) { e.stopPropagation(); setDismissed(true); } }}>?</button>
    <span id={id} className="bf-tooltip-text" role="tooltip" hidden={!open}>{text}</span>
  </span>;
}
