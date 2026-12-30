import React from 'react';
import {dismissNavDisclosure} from '../../shared/navigation/keyboard';
import {usePanelPosition} from './use-panel-position';
export interface QuickAccessItem { id: string; label: string; icon?: string; href?: string; disabled?: boolean; }
export interface QuickAccessMenuProps {
  items?: readonly QuickAccessItem[];
  title?: string;
  emptyLabel?: string;
  onAction?: (value: QuickAccessItem) => void;
}

export function QuickAccessMenu({
  items = [],
  title = 'دسترسی سریع',
  emptyLabel = 'میان‌بری وجود ندارد',
  onAction,
}: QuickAccessMenuProps) {
  const root = usePanelPosition<HTMLDetailsElement>();
  return (
    <details ref={root} className="ui-nav" onKeyDown={event => dismissNavDisclosure(event, event.currentTarget)}><summary>{title}</summary>
      <div className="ui-nav-panel ui-nav-shortcuts">{items.map(item => {
        const content = <>{item.icon && <span aria-hidden="true">{item.icon} </span>}{item.label}</>;
        return item.href && !item.disabled ? <a key={item.id} href={item.href}>{content}</a> :
          <button type="button" key={item.id} disabled={item.disabled || !onAction} onClick={() => onAction?.(item)}>{content}</button>;
      })}{!items.length && <p>{emptyLabel}</p>}</div>
    </details>
  );
}

