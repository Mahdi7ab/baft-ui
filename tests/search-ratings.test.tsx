import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftSearchInput, BaftRatingDistribution} from '../react';
import {BaftSearchInput as VueSearch, BaftRatingDistribution as VueRatings} from '../vue';
import {clearSearchOnEscape, searchInputLabels} from '../shared/search-input';
import {ratingDistributionModel} from '../shared/rating-distribution';

test('search only consumes Escape for nonempty text outside composition', () => {
  let prevented = 0, stopped = 0;
  const key = (key: string, isComposing = false) => ({key, isComposing, keyCode: 0,
    preventDefault: () => {prevented++;}, stopPropagation: () => {stopped++;}} as unknown as KeyboardEvent);
  assert.equal(clearSearchOnEscape(key('Escape'), ''), false);
  assert.equal(clearSearchOnEscape(key('Escape', true), 'a'), false);
  assert.equal(clearSearchOnEscape(key('Enter'), 'a'), false);
  assert.equal(clearSearchOnEscape(key('Escape'), 'a'), true);
  assert.equal(prevented, 1); assert.equal(stopped, 1);
  assert.equal(searchInputLabels('en').clear, 'Clear search');
});

test('rating distributions calculate weighted averages, ordering, percentages and invalid states', () => {
  const model = ratingDistributionModel([1, 1, 0, 0, 2], 'en');
  assert.equal(model.average, '3.3'); assert.equal(model.totalLabel, '4 ratings');
  assert.deepEqual(model.rows?.map(r => [r.rating, r.percentText]), [[5, '50%'], [4, '0%'], [3, '0%'], [2, '25%'], [1, '25%']]);
  assert.equal(ratingDistributionModel([1], 'en').totalLabel, '1 rating');
  assert.ok(ratingDistributionModel([0, 0]).error);
  assert.ok(ratingDistributionModel([1, -1]).error);
  assert.ok(ratingDistributionModel([Number.MAX_SAFE_INTEGER, 1]).error);
  assert.ok(ratingDistributionModel(Array(11).fill(1)).error);
});

test('React and Vue expose labeled search and selectable rating rows', async () => {
  const search = {label: 'Search orders', value: 'order', hint: 'Escape clears', locale: 'en'};
  const rating = {label: 'Ratings', counts: [1, 2, 3], locale: 'en', selectable: true, selectedRating: 2};
  for (const html of [renderToStaticMarkup(<BaftSearchInput {...search}/>),
    await renderToString(createSSRApp(() => h(VueSearch, {label: search.label, modelValue: search.value, hint: search.hint, locale: 'en'})))]) {
    assert.match(html, /type="search"/); assert.match(html, /aria-label="Clear search"/); assert.match(html, /aria-describedby=/);
  }
  for (const html of [renderToStaticMarkup(<BaftRatingDistribution {...rating}/>), await renderToString(createSSRApp(() => h(VueRatings, rating)))]) {
    assert.match(html, /aria-pressed="true"/); assert.match(html, /50%/); assert.match(html, /6 ratings/);
  }
});
