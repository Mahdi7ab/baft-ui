import React, {useEffect, useRef, useState} from 'react';
import {clampGridWidth, resolveGridColumns, setGridColumnVisible, type GridColumnPreferences, type GridPin} from '../../grid/columns';
import {GridIcon} from './icon';
import type {DataGridColumn, GridExportRequest} from './types';

type Translate = (en: string, fa: string) => string;

export function PageCheckbox({label, checked, mixed, disabled, onChange}: {label: string; checked: boolean; mixed: boolean; disabled: boolean; onChange(): void}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = mixed; }, [mixed]);
  return <input ref={ref} aria-label={label} type="checkbox" checked={checked} disabled={disabled} onChange={onChange}/>;
}

export function ColumnSettings<T>({t, columns, prefs, change}: {t: Translate; columns: readonly DataGridColumn<T>[]; prefs: GridColumnPreferences; change(p: GridColumnPreferences): void}) {
  const visible = resolveGridColumns(columns, prefs);
  return <details className="bf-grid-settings"><summary><GridIcon name="columns" />{t('Column settings', 'تنظیم ستون‌ها')}</summary>{columns.map(c => {
    const resolved = visible.find(v => v.field === c.field);
    const title = c.header || c.field;
    return <fieldset key={c.field}><legend>{title}</legend>
      <label><input type="checkbox" checked={!!resolved} disabled={!!resolved && visible.length === 1} onChange={e => change(setGridColumnVisible(columns, prefs, c.field, e.target.checked))}/>{t('Show', 'نمایش')} {title}</label>
      <label>{t('Width', 'عرض')} {title}<input type="number" min={c.minWidth ?? 1} max={c.maxWidth} value={resolved?.width ?? ''} disabled={!resolved} onChange={e => {
        const widths = {...prefs.widths};
        const width = clampGridWidth(e.target.valueAsNumber, c);
        if (width === undefined) delete widths[c.field]; else widths[c.field] = width;
        change({...prefs, widths});
      }}/></label>
      <label>{t('Pin', 'سنجاق')} {title}<select disabled={!resolved} value={resolved?.pinned ?? ''} onChange={e => change({...prefs, pinned: {...prefs.pinned, [c.field]: (e.target.value || null) as GridPin | null}})}>
        <option value="">{t('Unpinned', 'آزاد')}</option><option value="start">{t('Start', 'ابتدا')}</option><option value="end">{t('End', 'انتها')}</option>
      </select></label></fieldset>;
  })}</details>;
}

type Scope = GridExportRequest<unknown>['scope'];
export function ExportControls({t, formats, selectable, disabled, run}: {t: Translate; formats: readonly string[]; selectable: boolean; disabled: boolean; run(scope: Scope, format: string): void}) {
  const [chosenScope, setScope] = useState<Scope>('page');
  const [chosenFormat, setFormat] = useState('');
  const scope = chosenScope === 'selected' && !selectable ? 'page' : chosenScope;
  const format = formats.includes(chosenFormat) ? chosenFormat : formats[0];
  return <><label>{t('Export scope', 'محدوده خروجی')} <select value={scope} onChange={e => setScope(e.target.value as Scope)}><option value="page">{t('This page', 'این صفحه')}</option>{selectable && <option value="selected">{t('Selected rows', 'ردیف‌های انتخابی')}</option>}<option value="all">{t('All results', 'همه نتایج')}</option></select></label>
    <label>{t('Export format', 'قالب خروجی')} <select value={format ?? ''} onChange={e => setFormat(e.target.value)}>{formats.map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}</select></label>
    <button type="button" disabled={disabled || !format} onClick={() => run(scope, format)}><GridIcon name="download" />{t('Download export', 'دریافت خروجی')}</button></>;
}
