import React from 'react';
import {dismissNavDisclosure, focusNavDisclosure} from '../../shared/navigation/keyboard';
import {usePanelPosition} from './use-panel-position';
export interface CartMenuItem { id: string; name: string; quantity: number; price: string; image?: string; }
export interface CartMenuProps {
  items?: readonly CartMenuItem[];
  total?: string;
  title?: string;
  emptyLabel?: string;
  removeLabel?: string;
  checkoutLabel?: string;
  onRemove?: (value: string) => void;
  onCheckout?: () => void;
}

export function CartMenu({
  items = [],
  total = '',
  title = 'سبد خرید',
  emptyLabel = 'سبد خرید خالی است',
  removeLabel = 'حذف',
  checkoutLabel = 'مشاهده سبد خرید',
  onRemove,
  onCheckout,
}: CartMenuProps) {
  const root = usePanelPosition<HTMLDetailsElement>();
  return (
    <details ref={root} className="ui-nav" onKeyDown={event => dismissNavDisclosure(event, event.currentTarget)}><summary>{title} ({items.reduce((n, item) => n + item.quantity, 0)})</summary>
      <div className="ui-nav-panel ui-nav-stack">
        {items.length === 0 ? <p>{emptyLabel}</p> : <>
          {items.map(item => <div className="ui-nav-row" key={item.id}>
            {item.image && <img src={item.image} alt="" />}<span>{item.name}<small>{item.quantity} × {item.price}</small></span>
            <button type="button" disabled={!onRemove} aria-label={`${removeLabel}: ${item.name}`} onClick={event => {
              focusNavDisclosure(event.currentTarget); onRemove?.(item.id);
            }}>{removeLabel}</button>
          </div>)}
          <footer className="ui-nav-row"><strong>{total}</strong><button type="button" disabled={!onCheckout} onClick={onCheckout}>{checkoutLabel}</button></footer>
        </>}
      </div>
    </details>
  );
}

