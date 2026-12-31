import React from 'react';
import {BaftActionBar, type BaftActionBarItem} from './action-bar';
import {bulkActionSummary} from '../shared/bulk-action-bar';

export interface BaftBulkActionBarProps {
  selectedCount: number; totalCount?: number; actions: readonly BaftActionBarItem[]; locale?: string;
  label?: string; disabled?: boolean; onAction: (id: string) => void; onClear: () => void;
}
export function BaftBulkActionBar({selectedCount, totalCount, actions, locale = 'fa', label, disabled, onAction, onClear}: BaftBulkActionBarProps) {
  const t = bulkActionSummary(selectedCount, totalCount, locale);
  return <div className="bf-bulk-action-bar" role="group" aria-label={label || t.label} lang={locale}>
    <span className="bf-bulk-action-bar__count" role="status" aria-atomic="true">{t.summary}</span>
    <button type="button" className="bf-bulk-action-bar__clear" aria-disabled={disabled || !t.count} tabIndex={disabled || !t.count ? -1 : undefined}
      onClick={() => {if (!disabled && t.count) onClear();}}>{t.clear}</button>
    <BaftActionBar actions={actions} locale={locale} label={label} disabled={disabled || !t.count} keepFocusWhenDisabled onAction={onAction}/>
  </div>;
}
