import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import type {CatalogReactExport} from '../examples/component-catalog';
import {Gallery} from '../examples/gallery';

const previews: [CatalogReactExport, string[], string[]][] = [
  ['BaftPinInput', ['Verification code', 'Enter the 6-digit code.'], ['کد تأیید', 'رقمی را وارد کنید.']],
  ['BaftColorPicker', ['Brand color', 'Custom color', 'Select color'], ['رنگ برند', 'رنگ دلخواه', 'انتخاب رنگ']],
  ['BaftCombobox', ['Destination', 'Show or hide suggestions'], ['مقصد', 'نمایش یا پنهان‌کردن پیشنهادها']],
  ['BaftPopover', ['Shipping information'], ['اطلاعات ارسال']],
  ['BaftTransferList', ['Warehouses', 'Available', 'Select visible items'], ['انبارها', 'در دسترس', 'انتخاب همهٔ موارد نمایان']],
  ['BaftInlineEdit', ['Warehouse name', 'Central warehouse', 'Edit Warehouse name'], ['نام انبار', 'انبار مرکزی', 'ویرایش نام انبار']],
  ['BaftActionMenu', ['Warehouse actions', 'Choose an action'], ['عملیات انبار', 'یک عملیات انتخاب کنید']],
  ['BaftFilterBar', ['Active filters', 'Remove filter Status: Open'], ['فیلترهای فعال', 'حذف فیلتر وضعیت: باز']],
  ['BaftCarousel', ['Shipping updates', 'Order placed', 'Next'], ['پیگیری ارسال', 'ثبت سفارش', 'بعدی']],
  ['BaftDrawer', ['Show example'], ['نمایش نمونه']],
  ['BaftDatePicker', ['Date', 'March 21, 2025'], ['تاریخ', 'فروردین']],
  ['BaftTimePicker', ['Hour', 'Minute'], ['ساعت', 'دقیقه']],
  ['BaftDateTimePicker', ['March 21, 2025', 'Minute'], ['فروردین', 'دقیقه']],
  ['BaftDateRangePicker', ['Start date', 'End date'], ['تاریخ آغاز', 'تاریخ پایان']],
  ['BaftTimeRangePicker', ['Start time', 'End time'], ['زمان آغاز', 'زمان پایان']],
  ['BaftDateTimeRangePicker', ['Start date and time', 'End date and time'], ['تاریخ و زمان آغاز', 'تاریخ و زمان پایان']],
  ['GenericCrudTable', ['Search'], ['جست‌وجو']],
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

test('the gallery shell preview starts in the surrounding theme', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'location');
  Object.defineProperty(globalThis, 'location', {configurable: true, value: new URL('http://localhost/#/gallery')});
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'location', previous);
    else Reflect.deleteProperty(globalThis, 'location');
  });
  for (const theme of ['light', 'dark'] as const) {
    const html = renderToStaticMarkup(<Gallery english theme={theme} search={{query: 'App Shell', setQuery() {}, focus() {}}}/>);
    assert.match(html, new RegExp(`class="bf-shell" data-theme="${theme}"`));
  }
});
