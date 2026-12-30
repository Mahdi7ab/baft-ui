import assert from 'node:assert/strict';
import test from 'node:test';
import {componentCatalog} from '../examples/component-catalog';
import {searchDocs} from '../examples/docs-search-index';

const ids = (query: string) => searchDocs(query).map(component => component.id);

test('every catalog entry is discoverable by both names, its stable ID and public exports', () => {
  for (const {id, nameFa, nameEn, reactExport, angularExport, aliases} of componentCatalog) {
    for (const term of [nameFa, nameEn, id, reactExport, ...aliases, ...(angularExport ? [angularExport] : [])]) {
      const matches = ids(term);
      assert.ok(matches.includes(id), `${term} should find ${id}`);
      assert.equal(matches.length, new Set(matches).size, term);
    }
  }
});

test('Persian and Arabic yeh/kaf give identical ranked results', () => {
  for (const [persian, arabic, expected] of [
    ['دکمه', 'دكمه', ['button', 'copy-button']],
    ['گرید داده', 'گريد داده', ['data-grid']],
    ['کارت آمار', 'كارت آمار', ['stat-card']],
    ['لوکاپ', 'لوكاپ', ['lookup']],
  ] as const) {
    assert.deepEqual(ids(persian), expected);
    assert.deepEqual(ids(arabic), expected);
  }
});

test('search ignores casing, punctuation, vowel marks and word separators', () => {
  assert.deepEqual(ids('  DATA   grid  '), ['data-grid']);
  assert.deepEqual(ids('انتخاب چند تایِی'), ['multi-select']);
  assert.deepEqual(ids('گــرید داده'), ['data-grid']);
  assert.deepEqual(ids('گفت و گو'), ids('گفت‌وگو'));
  assert.ok(ids('گفت و گو').includes('dialog'));
  assert.deepEqual(ids('RRG NG GRID'), ['data-grid']);
  assert.deepEqual(ids('wysiwyg'), ['text-editor']);
});

test('exact alias matches lead prefix matches; empty and unknown queries have no matches', () => {
  assert.deepEqual(ids('toast'), ['notification', 'notification-outlet']);
  assert.equal(ids('date picker')[0], 'date-picker');
  for (const query of ['', '  ', '---', 'نام ناشناخته']) assert.deepEqual(ids(query), [], query);
});

test('a canonical component name ranks ahead of another component’s matching alias', () => {
  assert.deepEqual(ids('Range Slider').slice(0, 2), ['range-slider', 'slider']);
  assert.equal(ids('BaftRangeSlider')[0], 'range-slider');
  assert.equal(ids('انتخاب بازه عددی')[0], 'range-slider');
});
