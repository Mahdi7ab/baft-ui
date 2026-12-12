import React from 'react';
import type { BaftChipAppearance, BaftChipTone } from '../../shared/fields/chip';
import { fieldMessages, type BaftOptionFieldLocale } from '../../shared/fields/messages';

export interface BaftChipProps {
  text: string;
  locale?: BaftOptionFieldLocale;
  tone?: BaftChipTone;
  appearance?: BaftChipAppearance;
  disabled?: boolean;
  onRemove?: () => void;
}

export function BaftChip({ text, locale = 'fa', tone = 'primary', appearance = 'filled', disabled, onRemove }: BaftChipProps) {
  return <span className="bf-chip" data-tone={tone} data-appearance={appearance}>
    <span>{text}</span>{onRemove && <button type="button" disabled={disabled} aria-label={fieldMessages[locale].remove(text)} onClick={onRemove}>
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
    </button>}
  </span>;
}
