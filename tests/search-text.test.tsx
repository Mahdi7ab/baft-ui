import assert from 'node:assert/strict';
import test from 'node:test';
import {foldSearchText, searchMatcher} from '../shared/search-text';
import {matchingOptions} from '../shared/fields/options';
import {catalogView} from '../shared/patterns/public-product';
import {tableRows} from '../shared/crud/table-model';
import {defaultQuery, queryRows} from '../grid/core';

test('local search folds Persian and Arabic letters, digits, marks and half-spaces', () => {
  assert.equal(foldSearchText('  مُشتريِ ١۲  '), 'مشتری 12');
  assert.ok(searchMatcher('ميرود')('می‌رود'));
  assert.ok(searchMatcher('می رود')('میرود'));
  assert.ok(searchMatcher('كالا ١٢')('کالا ۱۲'));
  assert.ok(searchMatcher('SKU 12')('sku ۱۲'));
  assert.ok(!searchMatcher('ab')('a b'));
  assert.ok(!searchMatcher('تهران')('تبریز'));
});

test('option, product, grid and CRUD searches share the same typing tolerance', () => {
  const rows = [{key: 1, label: 'کالاهای ۱۲', group: 'مشتری‌ها'}, {key: 2, label: 'کالای ۱۳'}];
  assert.deepEqual(matchingOptions(rows, 'كالاى ١٢'), []);
  assert.deepEqual(matchingOptions(rows, 'كالاى ١٣'), [rows[1]]);
  assert.deepEqual(matchingOptions(rows, 'مشتریها'), [rows[0]]);
  const products = [{id: 1, name: rows[0].label, vendorKey: 'a', vendorName: 'فروشنده‌ي ۱۲'}];
  const catalog = catalogView(products, 'a', 'فروشنده ی ١٢', 'كالاى ١٢');
  // The plural and singular labels remain distinct.
  assert.equal(catalog.groups.length, 0);
  assert.equal(catalog.suppliers.length, 1);
  assert.equal(catalogView(products, 'a', '', 'كالاهاى ١٢').groups[0].products[0], products[0]);
  assert.deepEqual(queryRows(rows, [{field: 'label'}], {...defaultQuery(), filters: {label: 'كالاى ١٣'}}), [rows[1]]);
  assert.deepEqual(tableRows(rows, [{key: 'label'}], 'كالاى ١٣', null), [rows[1]]);
});
