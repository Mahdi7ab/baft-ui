import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import type {CatalogReactExport} from '../examples/component-catalog';
import {Gallery} from '../examples/gallery';

const previews: [CatalogReactExport, string[], string[]][] = [
  ['BaftDatePicker', ['Year', 'January'], ['سال', 'فروردین']],
  ['BaftTimePicker', ['Hour', 'Minute'], ['ساعت', 'دقیقه']],
  ['BaftDateTimePicker', ['January', 'Minute'], ['فروردین', 'دقیقه']],
  ['BaftDateRangePicker', ['Start year', 'End day'], ['سال آغاز', 'روز پایان']],
  ['BaftFileUpload', ['Choose files'], ['انتخاب فایل']],
  ['BaftMultiSelect', ['Search', 'Select results', 'Ungrouped'], ['جستجو', 'انتخاب نتایج', 'بدون گروه']],
  ['BaftLookup', ['Search', 'No selection'], ['جستجو', 'بدون انتخاب']],
  ['BaftChip', ['Ships today'], ['ارسال امروز']],
  ['BaftChart', ['View data'], ['مشاهدهٔ داده‌ها']],
  ['BaftDataGrid', ['aria-label="Data table"'], ['aria-label="جدول داده‌ها"']],
  ['PriceTierDisplay', ['Tiered pricing', 'From 5 units', '20,000'], ['فروش پلکانی', 'از ۵ واحد', '۲۰٬۰۰۰']],
  ['AuditLogTable', ['No activity recorded yet.'], ['هنوز فعالیتی ثبت نشده است']],
];

test('gallery previews use the selected language for built-in controls, names and formats', t => {
  // Gallery checks location.search to distinguish the interactive catalog from the poster.
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'location');
  Object.defineProperty(globalThis, 'location', {configurable: true, value: new URL('http://localhost/#/gallery')});
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'location', previous);
    else Reflect.deleteProperty(globalThis, 'location');
  });
  for (const [query, en, fa] of previews) {
    const search = {query, setQuery() {}, focus() {}};
    for (const english of [false, true]) {
      const html = renderToStaticMarkup(<Gallery english={english} search={search}/>);
      const sample = html.split('class="ref-library-sample"')[1];
      assert.ok(sample, query);
      assert.match(sample, english ? /lang="en" dir="ltr"/ : /lang="fa" dir="rtl"/, query);
      for (const label of english ? en : fa) assert.ok(sample.includes(label), `${query}: ${label}`);
      if (english) assert.doesNotMatch(sample, /\p{Script=Arabic}/u, query);
    }
  }
});
