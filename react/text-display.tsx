import React, {useId, useState} from 'react';
import {baftRelativeTime, baftTextDisplayLabels, baftTextPreview, type BaftTimeValue} from '../shared/text-display';
export type {BaftTimeValue} from '../shared/text-display';

export interface BaftRelativeTimeProps {
  value: BaftTimeValue; now: number; locale?: string; timeZone?: string; showAbsolute?: boolean;
}
export function BaftRelativeTime({value, now, locale = 'fa', timeZone = 'UTC', showAbsolute = false}: BaftRelativeTimeProps) {
  const result = baftRelativeTime(value, now, locale, timeZone);
  if (!result) return <span className="bf-relative-time" lang={locale.toLowerCase().startsWith('en') ? 'en' : 'fa'}>{baftTextDisplayLabels(locale).unavailable}</span>;
  return <span className="bf-relative-time" lang={result.locale}>
    <time dateTime={result.iso} title={result.absolute}>{result.relative}</time>
    <span className={showAbsolute ? 'bf-relative-time__absolute' : 'bf-visually-hidden'}>{result.absolute}</span>
  </span>;
}

export interface BaftExpandableTextProps {
  text: string; maxWords?: number; locale?: string; expanded?: boolean; defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void; moreLabel?: string; lessLabel?: string;
}
export function BaftExpandableText({text, maxWords = 35, locale = 'fa', expanded, defaultExpanded = false,
  onExpandedChange, moreLabel, lessLabel}: BaftExpandableTextProps) {
  const id = useId(), [local, setLocal] = useState(defaultExpanded);
  const open = expanded ?? local, {preview, truncated} = baftTextPreview(text, maxWords), labels = baftTextDisplayLabels(locale);
  function toggle() { if (expanded === undefined) setLocal(!open); onExpandedChange?.(!open); }
  return <div className="bf-expandable-text">
    <div id={id} dir="auto" className="bf-expandable-text__content">{open ? text : preview}</div>
    {truncated && <button className="bf-expandable-text__toggle" type="button" aria-expanded={open} aria-controls={id} onClick={toggle}>
      {open ? lessLabel || labels.less : moreLabel || labels.more}
    </button>}
  </div>;
}
