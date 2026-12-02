import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { SelectPublicProductDialog } from '../react/patterns/select-public-product-dialog';
import { catalogView as angularView } from '../angular/patterns/catalog';
import { catalogView as reactView } from '../react/patterns/catalog';
import { catalogView as vueView } from '../vue/feedback/catalog';
import { catalogView, type PublicProduct } from '../shared/patterns/public-product';
const products = [
  {id:1,vendorKey:'a',vendorName:'North',name:'Bolt',categoryName:'Tools',code:'B-7'},
  {id:1,vendorKey:'b',vendorName:'South',name:'Washer',categoryName:'Tools',code:'B-7'},
];
test('legacy catalog paths forward the same grouping function', () => {
  for (const view of [angularView, reactView, vueView]) assert.equal(view, catalogView);
});
test('supplier counts are independent of product search, which is scoped to the selected supplier', () => {
  const {suppliers, supplier, groups} = catalogView(products,'a',' nor ',' b-7 ');
  assert.deepEqual(suppliers,[{key:'a',name:'North',count:1}]);
  assert.equal(supplier, suppliers[0]);
  assert.equal(groups[0].products[0], products[0]);
  const noMatches = catalogView(products,'a','south','absent');
  assert.deepEqual(noMatches.groups, []);
  assert.deepEqual(noMatches.suppliers,[{key:'b',name:'South',count:1}]);
  assert.equal(noMatches.supplier?.count, 1);
  assert.deepEqual(catalogView(products,null,'','').groups, []);
});
test('groups by category ID before name and retains row identity and order', () => {
  const rows = Object.freeze([
    {...products[0], categoryId: 0, hostKey:'first'},
    {...products[0], categoryId: 0, categoryName:'Hardware', hostKey:'second'},
    {...products[0], hostKey:'third'},
    {...products[0], categoryName:null, hostKey:'fourth'},
  ] satisfies readonly (PublicProduct & {hostKey: string})[]);
  const {groups} = catalogView(rows,'a','','');
  assert.deepEqual(groups.map(g => [g.key, g.name, g.products.map(p => p.hostKey)]), [
    [0, 'Tools', ['first', 'second']], ['Tools', 'Tools', ['third']], [null, 'بدون دسته‌بندی', ['fourth']],
  ]);
  assert.equal(groups[0].products[1], rows[1]);
});
test('picker starts at suppliers, distinguishes partial catalogs and exposes retry on failure', () => {
  const props = {products,onSelect:() => {},onDismiss:() => {},hasMore:true};
  assert.match(html(<SelectPublicProductDialog {...props}/>), /North/);
  assert.doesNotMatch(html(<SelectPublicProductDialog {...props}/>), /Bolt/);
  const s = html(<SelectPublicProductDialog {...props} errorMessage="Offline" onRetry={() => {}}/>);
  assert.match(s,/role="alert".*Offline/); assert.doesNotMatch(s,/دریافت محصولات بیشتر/);
});
