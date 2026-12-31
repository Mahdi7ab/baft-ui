import React, {useId, useRef, useState, type CSSProperties, type PointerEvent} from 'react';
import {compareLabels, comparePointerValue, compareValue, type BaftCompareImage} from '../shared/image-compare';
export type {BaftCompareImage} from '../shared/image-compare';

export interface BaftImageCompareProps {
  label: string; before: BaftCompareImage; after: BaftCompareImage; value?: number; defaultValue?: number;
  onValueChange?: (value: number) => void; locale?: string; disabled?: boolean;
}

export function BaftImageCompare({label, before, after, value, defaultValue = 50, onValueChange, locale = 'fa', disabled = false}: BaftImageCompareProps) {
  const id = useId(), range = useRef<HTMLInputElement>(null);
  const [local, setLocal] = useState(defaultValue), [failed, setFailed] = useState<Set<string>>(() => new Set());
  const current = compareValue(value ?? local), t = compareLabels(locale);
  function change(next: number) {
    if (disabled || next === current) return;
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }
  function point(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget, rect = el.getBoundingClientRect();
    change(comparePointerValue(event.clientX, rect.left, rect.width, getComputedStyle(el).direction === 'rtl'));
  }
  function picture(image: BaftCompareImage) {
    return failed.has(image.src) ? <span className="bf-image-compare__failed">{t.failed}{image.alt && ` · ${image.alt}`}</span>
      : <img src={image.src} alt={image.alt} draggable={false} onError={() => setFailed(old => new Set(old).add(image.src))}/>;
  }
  return <figure className="bf-image-compare" aria-label={label}>
    <figcaption>{label}</figcaption>
    <div className="bf-image-compare__labels"><span>{before.label}</span><span>{after.label}</span></div>
    <div className="bf-image-compare__stage" style={{'--bf-compare-value': `${current}%`} as CSSProperties}
      onPointerDown={e => {if (disabled || !e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId); range.current?.focus({preventScroll: true}); point(e);}}
      onPointerMove={e => {if (!disabled && e.currentTarget.hasPointerCapture(e.pointerId)) point(e);}}>
      <div className="bf-image-compare__image">{picture(after)}</div>
      <div className="bf-image-compare__image bf-image-compare__before">{picture(before)}</div>
      <span className="bf-image-compare__divider" aria-hidden="true"><span>↔</span></span>
    </div>
    <label className="bf-image-compare__range" htmlFor={id}>{t.position}
      <input ref={range} id={id} type="range" min={0} max={100} step={1} value={current} disabled={disabled}
        aria-valuetext={t.value(current, before.label)} onChange={e => change(Number(e.currentTarget.value))}/>
    </label>
  </figure>;
}
