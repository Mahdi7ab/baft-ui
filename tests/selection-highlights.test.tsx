import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {highlightText} from '../shared/text-highlight';
import {bulkActionSummary} from '../shared/bulk-action-bar';
import {searchMatcher} from '../shared/search-text';
import {BaftTextHighlight} from '../react/text-highlight';
import {BaftBulkActionBar} from '../react/bulk-action-bar';
import {BaftTextHighlight as VueHighlight} from '../vue/text-highlight';
import {BaftBulkActionBar as VueBulk} from '../vue/bulk-action-bar';

test('highlighting retains original graphemes, spelling, spacing and punctuation', () => {
  const text = 'مي‌ روم، می‌روم و ۱۲۳';
  assert.deepEqual(highlightText(text, 'میروم'), [
    {text: 'مي‌ روم', highlighted: true}, {text: '، ', highlighted: false},
    {text: 'می‌روم', highlighted: true}, {text: ' و ۱۲۳', highlighted: false},
  ]);
  assert.equal(searchMatcher('میروم')(text), true);
  assert.deepEqual(highlightText('A  B a  b', 'a b'), [
    {text: 'A  B', highlighted: true}, {text: ' ', highlighted: false}, {text: 'a  b', highlighted: true},
  ]);
  assert.deepEqual(highlightText('Cafe\u0301 👩‍💻 ۱۲٣', 'é'), [
    {text: 'Caf', highlighted: false}, {text: 'e\u0301', highlighted: true}, {text: ' 👩‍💻 ۱۲٣', highlighted: false},
  ]);
  assert.deepEqual(highlightText('۱۲٣', '123'), [{text: '۱۲٣', highlighted: true}]);
  assert.deepEqual(highlightText('ﬃ', 'f'), [{text: 'ﬃ', highlighted: true}]);
  assert.deepEqual(highlightText('Text', '  '), [{text: 'Text', highlighted: false}]);
  assert.deepEqual(highlightText('', 'x'), []);
  assert.deepEqual(highlightText('a.b aXb', 'a.b').filter(part => part.highlighted).map(part => part.text), ['a.b']);
});

test('highlighted text is escaped and bulk controls describe valid selection counts', async () => {
  const props = {text: '<script>Order</script>', query: 'order'};
  const highlights = [renderToStaticMarkup(<BaftTextHighlight {...props}/>),
    await renderToString(createSSRApp(() => h(VueHighlight, props)))];
  for (const html of highlights) {
    assert.match(html, /&lt;script&gt;<mark>Order<\/mark>&lt;\/script&gt;/);
    assert.doesNotMatch(html, /<script>/);
  }
  assert.equal(bulkActionSummary(2, 5, 'en').summary, '2 of 5 selected');
  assert.equal(bulkActionSummary(-3, 5, 'en').count, 0);
  assert.equal(bulkActionSummary(NaN, 5, 'en').count, 0);
  assert.equal(bulkActionSummary(5, 2, 'en').summary, '5 selected');
  assert.match(bulkActionSummary(12, undefined, 'fa').summary, /۱۲/);
  const bulk = {selectedCount: 0, totalCount: 5, locale: 'en', actions: [{id: 'archive', label: 'Archive'}]};
  for (const html of [renderToStaticMarkup(<BaftBulkActionBar {...bulk} onAction={() => {}} onClear={() => {}}/>),
    await renderToString(createSSRApp(() => h(VueBulk, bulk)))]) {
    assert.match(html, /role="status"[^>]*>0 of 5 selected/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /<button[^>]*disabled[^>]*>.*Archive/);
  }
});
