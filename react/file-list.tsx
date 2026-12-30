import React from 'react';
import {fileListText, fileProgress, focusAfterFileRemoval, focusAfterFileRetry, type BaftFileListItem} from '../shared/fields/file-list';
export type {BaftFileListItem, BaftFileStatus} from '../shared/fields/file-list';

export interface BaftFileListProps {
  items: readonly BaftFileListItem[]; label?: string; locale?: string;
  removable?: boolean; retryable?: boolean; disabled?: boolean;
  onRemove?: (id: string) => void; onRetry?: (id: string) => void;
}

/** Displays host-managed upload state. Actions are requests to the host. */
export function BaftFileList({items, label, locale = 'fa', removable, retryable, disabled, onRemove, onRetry}: BaftFileListProps) {
  const t = fileListText(locale);
  return <section className="bf-file-status-list" lang={locale} aria-label={label || t.title} tabIndex={-1}>
    <strong className="bf-file-status-list__title">{label || t.title}</strong>
    {items.length ? <ul>{items.map(item => {
      const progress = fileProgress(item.progress);
      return <li key={item.id} tabIndex={-1}>
        <div className="bf-file-status-list__body">
          <bdi className="bf-file-status-list__name">{item.name}</bdi>
          <div className="bf-file-status-list__meta">
            <span role="status" data-status={item.status}><span className="bf-visually-hidden">{item.name}: </span>{t.status[item.status]}</span>
            {t.size(item.size) && <span>{t.size(item.size)}</span>}
          </div>
          {item.status === 'uploading' && <div className="bf-file-status-list__progress">
            <progress max={100} value={progress} aria-label={t.progressName(item.name)}/>
            {progress !== undefined && <span aria-hidden="true">{t.percent(progress)}</span>}
          </div>}
          {item.status === 'error' && item.error && <p className="bf-file-status-list__error">{item.error}</p>}
        </div>
        {(removable || (retryable && item.status === 'error')) && <div className="bf-file-status-list__actions">
          {retryable && item.status === 'error' && <button type="button" data-action="retry" disabled={disabled} aria-label={t.retryName(item.name)} onClick={event => {
            focusAfterFileRetry(event.currentTarget); onRetry?.(item.id);
          }}>{t.retry}</button>}
          {removable && <button type="button" data-action="remove" disabled={disabled} aria-label={t.removeName(item.name)} onClick={event => {
            focusAfterFileRemoval(event.currentTarget); onRemove?.(item.id);
          }}>{t.remove}</button>}
        </div>}
      </li>;
    })}</ul> : <p className="bf-file-status-list__empty">{t.empty}</p>}
  </section>;
}
