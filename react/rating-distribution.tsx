import React from 'react';
import {ratingDistributionModel} from '../shared/rating-distribution';

export interface BaftRatingDistributionProps {label: string; counts: readonly number[]; locale?: string; selectable?: boolean;
  selectedRating?: number | null; onSelectedRatingChange?: (rating: number | null) => void; dir?: 'rtl' | 'ltr'}

export function BaftRatingDistribution({label, counts, locale = 'fa', selectable = false, selectedRating, onSelectedRatingChange, dir}: BaftRatingDistributionProps) {
  const m = ratingDistributionModel(counts, locale);
  return <section className="bf-rating-distribution" lang={locale} dir={dir}>
    <strong className="bf-rating-distribution__title">{label}</strong>
    {m.error ? <p className="bf-rating-distribution__empty">{m.error}</p> : <>
      <p className="bf-rating-distribution__summary"><bdi>{m.average} / {m.max}</bdi><span>{m.totalLabel}</span></p>
      <ul role="list" className="bf-rating-distribution__list">{m.rows!.map(row => {
        const content = <><span className="bf-rating-distribution__label">{row.label}{selectable && selectedRating === row.rating && <span aria-hidden="true"> ✓</span>}</span>
          <span className="bf-rating-distribution__track" aria-hidden="true"><span style={{inlineSize: `${row.width}%`}}/></span>
          <span className="bf-rating-distribution__values"><bdi>{row.countText}<span className="bf-visually-hidden"> {row.countUnit}</span></bdi><bdi>{row.percentText}</bdi></span></>;
        return <li key={row.rating}>{selectable ? <button type="button" className="bf-rating-distribution__row"
          aria-pressed={selectedRating === row.rating} onClick={() => onSelectedRatingChange?.(selectedRating === row.rating ? null : row.rating)}>{content}</button>
          : <div className="bf-rating-distribution__row">{content}</div>}</li>;
      })}</ul>
    </>}
  </section>;
}
