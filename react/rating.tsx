import React, {useId} from 'react';
import {ratingModel, ratingStarPath} from '../shared/rating';

export interface BaftRatingProps {
  label: string;
  value?: number;
  max?: number;
  locale?: string;
  name?: string;
  readOnly?: boolean;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
}

export function BaftRating({label, value = 0, max = 5, locale = 'fa', name, readOnly = false, disabled = false, onValueChange}: BaftRatingProps) {
  const generatedName = useId();
  const model = ratingModel(value, max, locale);
  const star = (filled: boolean) => <svg viewBox="0 0 24 24" aria-hidden="true" data-filled={filled || undefined}><path d={ratingStarPath}/></svg>;
  if (readOnly) return <div className="bf-rating" role="img" aria-label={`${label}: ${model.describe(model.current)}`}>
    <span className="bf-rating-label" aria-hidden="true">{label}</span>
    <span className="bf-rating-stars" aria-hidden="true">{model.stars.map(n => <span key={n}>{star(n <= model.current)}</span>)}</span>
    <span aria-hidden="true">{model.describe(model.current)}</span>
  </div>;
  return <fieldset className="bf-rating" disabled={disabled}>
    <legend>{label}</legend>
    <div className="bf-rating-stars">{model.stars.map(n => <label key={n} className="bf-rating-option">
      <input type="radio" name={name || generatedName} value={n} checked={n === model.current} aria-label={model.describe(n)}
        onChange={() => onValueChange?.(n)}/>{star(n <= model.current)}
    </label>)}</div>
    <span className="bf-rating-value" aria-hidden="true">{model.describe(model.current)}</span>
  </fieldset>;
}
