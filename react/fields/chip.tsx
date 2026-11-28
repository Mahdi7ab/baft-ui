import React from 'react';
import type { BaftChipAppearance, BaftChipTone } from '../../shared/fields/chip';

export interface BaftChipProps {
  text: string;
  tone?: BaftChipTone;
  appearance?: BaftChipAppearance;
  disabled?: boolean;
  onRemove?: () => void;
}

export function BaftChip({ text, tone = 'primary', appearance = 'filled', disabled, onRemove }: BaftChipProps) {
  return <span className="bf-chip" data-tone={tone} data-appearance={appearance}>
    <span>{text}</span>{onRemove && <button type="button" disabled={disabled} aria-label={`حذف ${text}`} onClick={onRemove}>×</button>}
  </span>;
}
