import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftDataGrid as ReactGrid} from '../react/data-grid';
import {BaftDataGrid as VueGrid} from '../vue/data';
import type {BaftGridSelection} from '../grid/core';

const rows = [{id: '001', city: 'Tehran'}];
const base = {
  rows, columns: [{field: 'city', header: 'Destination'}], rowKey: (r: typeof rows[number]) => r.id,
  selectable: true, sortable: true, filterable: true, paginated: true, configurable: true,
  renderDetail: () => 'Record details', onExport: () => {},
};
type Options = {selection?: BaftGridSelection; rows?: typeof rows; label?: string; loading?: boolean; loadingText?: string; emptyText?: string; loadError?: string};

for (const adapter of ['React', 'Vue']) {
  const render = async (locale?: 'en' | 'fa', props: Options = {}) => adapter === 'React'
    ? renderToStaticMarkup(<ReactGrid {...base} {...props} language={locale} />)
    : renderToString(createSSRApp({render: () => h(VueGrid<typeof rows[number]>, {...base, ...props, locale})}));

  test(`${adapter} grid localizes controls, names, page size and selection without changing row IDs`, async () => {
    const defaults = await render();
    for (const text of ['ابزارها', 'ستون‌ها', 'صفحه‌بندی', 'دریافت خروجی', 'انتخاب ردیف 001']) assert.ok(defaults.includes(text), text);
    const en = await render('en', {selection: {all: false, keys: ['001']}});
    assert.doesNotMatch(en, /\p{Script=Arabic}/u);
    for (const text of ['Data table: Tools', '1 row selected', 'Columns', 'Width', 'Pin', 'Export scope', 'Download export',
      'Select rows on this page', 'Select row 001', 'Sort by Destination', 'Filter Destination', 'Clear filters', 'Open details for 001',
      'Data table: Pagination', 'Page 1 of 1 (1 row)', 'Rows per page']) assert.ok(en.includes(text), text);
    assert.match(await render('en', {selection: {all: true, keys: ['001','002']}}), /All results selected except 2 rows/);
    assert.match(await render('en', {selection: {all: true, keys: []}}), />All results selected</);
  });

  test(`${adapter} grid host messages take precedence over localized defaults`, async () => {
    assert.match(await render('en', {rows: []}), /No data yet/);
    assert.match(await render('en', {loading: true}), /Loading data/);
    assert.match(await render('en', {rows: [], emptyText: 'Nothing matches'}), /Nothing matches/);
    assert.match(await render('en', {loading: true, loadingText: 'Checking orders'}), /Checking orders/);
    const error = await render('en', {label: 'سفارش', loading: true, loadError: 'Error from host'});
    assert.match(error, /سفارش: Tools/);
    assert.match(error, /role="alert">Error from host/);
    assert.doesNotMatch(error, /Loading data/);
  });
}
