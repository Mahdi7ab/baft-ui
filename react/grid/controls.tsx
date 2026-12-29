import React, {useEffect, useRef, useState} from 'react';
import {clampGridWidth, resolveGridColumns, setGridColumnVisible, type GridColumnPreferences, type GridPin} from '../../grid/columns';
import {closeGridDisclosureOnEscape} from '../../grid/filter-tools';
import type {GridLabels} from '../../grid/labels';
import {GridIcon} from './icon';
import type {DataGridColumn, GridExportRequest} from './types';

export function PageCheckbox({label, checked, mixed, disabled, onChange}: {label: string; checked: boolean; mixed: boolean; disabled: boolean; onChange(): void}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = mixed; }, [mixed]);
  return <label className="bf-grid-checkbox"><input ref={ref} aria-label={label} type="checkbox" checked={checked} disabled={disabled} onChange={onChange}/></label>;
}

export function ColumnSettings<T>({t, columns, prefs, change}: {t: GridLabels; columns: readonly DataGridColumn<T>[]; prefs: GridColumnPreferences; change(p: GridColumnPreferences): void}) {
  const visible = resolveGridColumns(columns, prefs);
  return <details className="bf-grid-settings bf-grid-disclosure" onKeyDown={closeGridDisclosureOnEscape}><summary><GridIcon name="columns" />{t.columns}</summary><div className="bf-grid-tool-panel">{columns.map(c => {
    const resolved = visible.find(v => v.field === c.field);
    const title = c.header || c.field;
    return <fieldset key={c.field}><legend>{title}</legend>
      <label><input type="checkbox" checked={!!resolved} disabled={!!resolved && visible.length === 1} onChange={e => change(setGridColumnVisible(columns, prefs, c.field, e.target.checked))}/>{t.show} {title}</label>
      <label>{t.width} {title}<input type="number" min={c.minWidth ?? 1} max={c.maxWidth} value={resolved?.width ?? ''} disabled={!resolved} onChange={e => {
        const widths = {...prefs.widths};
        const width = clampGridWidth(e.target.valueAsNumber, c);
        if (width === undefined) delete widths[c.field]; else widths[c.field] = width;
        change({...prefs, widths});
      }}/></label>
      <label>{t.pin} {title}<select disabled={!resolved} value={resolved?.pinned ?? ''} onChange={e => change({...prefs, pinned: {...prefs.pinned, [c.field]: (e.target.value || null) as GridPin | null}})}>
        <option value="">{t.unpinned}</option><option value="start">{t.start}</option><option value="end">{t.end}</option>
      </select></label></fieldset>;
  })}</div></details>;
}

type Scope = GridExportRequest<unknown>['scope'];
export function ExportControls({t, formats, selectable, disabled, run}: {t: GridLabels; formats: readonly string[]; selectable: boolean; disabled: boolean; run(scope: Scope, format: string): void}) {
  const [chosenScope, setScope] = useState<Scope>('page');
  const [chosenFormat, setFormat] = useState('');
  const scope = chosenScope === 'selected' && !selectable ? 'page' : chosenScope;
  const format = formats.includes(chosenFormat) ? chosenFormat : formats[0];
  return <><label>{t.scope} <select value={scope} onChange={e => setScope(e.target.value as Scope)}><option value="page">{t.thisPage}</option>{selectable && <option value="selected">{t.selected}</option>}<option value="all">{t.all}</option></select></label>
    <label>{t.format} <select value={format ?? ''} onChange={e => setFormat(e.target.value)}>{formats.map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}</select></label>
    <button type="button" disabled={disabled || !format} onClick={() => run(scope, format)}><GridIcon name="download" />{t.download}</button></>;
}
