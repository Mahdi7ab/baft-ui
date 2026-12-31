import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftFilterBuilder} from '../react/filter-builder';
import {BaftFilterBuilder as VueFilter} from '../vue/filter-builder';
import {actionBarText} from '../shared/action-bar';
import {drawerCloseLabel} from '../shared/feedback/drawer';
import {colorLabels} from '../shared/fields/color';
import {pinHint} from '../shared/fields/pin';
import {filterBuilderModel} from '../shared/filter-builder';
import {treeSelectModel} from '../shared/tree-select';

test('regional English locales use English control labels and invalid locales retain Persian defaults', () => {
  for (const locale of ['en-US', 'en-GB', 'EN-au']) {
    assert.equal(actionBarText(locale).title, 'Actions');
    assert.equal(drawerCloseLabel(locale), 'Close');
    assert.equal(colorLabels(locale).hex, 'Hex color');
    assert.equal(pinHint(6, locale), 'Enter the 6-digit code.');
    assert.equal(treeSelectModel([], undefined, '', locale).text.search, 'Search options');
    assert.equal(filterBuilderModel([], {match: 'all', rules: []}, locale).text.add, 'Add condition');
  }
  for (const locale of ['fa-IR', 'invalid_locale']) {
    assert.equal(actionBarText(locale).title, 'عملیات');
    assert.equal(drawerCloseLabel(locale), 'بستن');
    assert.equal(colorLabels(locale).hex, 'کد رنگ');
    assert.equal(treeSelectModel([], undefined, '', locale).text.search, 'جست‌وجوی گزینه‌ها');
  }
});

test('filter builder renders safely with regional and invalid locale values', async () => {
  const fields = [{id: 'count', label: 'Count', type: 'number'}] as const;
  const value = {match: 'all', rules: [{id: 'one', field: 'count', operator: 'eq', value: '2'}]} as const;
  for (const [locale, title] of [['en-US', 'Condition 1'], ['invalid_locale', 'شرط ۱']]) {
    const props = {label: 'Filters', fields, value, locale};
    const react = renderToStaticMarkup(<BaftFilterBuilder {...props} onChange={() => {}}/>);
    const vue = await renderToString(createSSRApp(() => h(VueFilter, props)));
    for (const html of [react, vue]) assert.ok(html.includes(title), html);
  }
});
