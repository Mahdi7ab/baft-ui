import React, {useRef, useState} from 'react';
import {formatTransferCount, moveTransferItems, setTransferChecked, toggleTransferVisible, transferAnnouncement, transferChecked, transferItems, transferLabels,
  type BaftTransferOption, type TransferAnnouncement, type TransferSide} from '../shared/fields/transfer-list';
export type {BaftTransferOption} from '../shared/fields/transfer-list';

export interface BaftTransferListProps {
  label: string; options: readonly BaftTransferOption[]; value: readonly string[];
  onChange: (value: string[]) => void; disabled?: boolean; locale?: string; name?: string;
}

/** Move checked items between two searchable lists. */
export function BaftTransferList({label, options, value, onChange, disabled, locale = 'fa', name}: BaftTransferListProps) {
  const [queries, setQueries] = useState({available: '', selected: ''});
  const [checked, setChecked] = useState<string[]>([]), [status, setStatus] = useState<TransferAnnouncement>();
  const search = useRef<Partial<Record<TransferSide, HTMLInputElement | null>>>({});
  const t = transferLabels(locale);
  function move(side: TransferSide) {
    if (disabled) return;
    const marked = transferChecked(checked, transferItems(options, value, side, queries[side]));
    const result = moveTransferItems(options, value, marked, side);
    if (!result.count) return;
    onChange(result.value); setChecked(old => old.filter(id => !marked.includes(id)));
    setStatus(old => transferAnnouncement(old, result.count)); search.current[side]?.focus();
  }
  function sideView(side: TransferSide) {
    const items = transferItems(options, value, side, queries[side]), enabled = items.filter(o => !o.disabled);
    const all = !!enabled.length && enabled.every(o => checked.includes(o.id));
    return <section className="bf-transfer__side" aria-label={t[side]}>
      <strong>{t[side]} <bdi>({formatTransferCount(transferItems(options, value, side).length, locale)})</bdi></strong>
      <label>{t.search} · {t[side]}<input ref={el => {search.current[side] = el;}} type="search" value={queries[side]}
        onChange={event => setQueries(old => ({...old, [side]: event.target.value}))}/></label>
      <button type="button" disabled={!enabled.length} onClick={() => setChecked(old => toggleTransferVisible(old, items))}>{all ? t.unselectAll : t.selectAll}</button>
      {items.length ? <ul className="bf-transfer__list" aria-label={t[side]} tabIndex={disabled ? -1 : 0}>{items.map(item => <li key={item.id}><label>
        <input type="checkbox" disabled={item.disabled} checked={checked.includes(item.id)}
          onChange={event => {const selected = event.target.checked; setChecked(old => setTransferChecked(old, item.id, selected));}}/><bdi>{item.label}</bdi>
      </label></li>)}</ul> : <p className="bf-transfer__empty">{queries[side] ? t.noResults : t.empty}</p>}
    </section>;
  }
  return <fieldset className="bf-transfer" disabled={disabled} lang={locale}><legend>{label}</legend>
    <div className="bf-transfer__layout">{sideView('available')}
      <div className="bf-transfer__actions">{(['available', 'selected'] as const).map(side => <button key={side} type="button"
        disabled={!transferChecked(checked, transferItems(options, value, side, queries[side])).length} onClick={() => move(side)}>
        {side === 'available' ? t.add : t.remove}</button>)}</div>{sideView('selected')}
    </div><p className="bf-transfer__status" role="status" aria-atomic="true">
      {status && <span key={status.revision}>{t.moved(status.count)}</span>}
    </p>
    {name && value.map(id => <input key={id} type="hidden" name={name} value={id}/>)}
  </fieldset>;
}
