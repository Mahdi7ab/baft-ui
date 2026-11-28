import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { SelectPublicProductDialog } from '../react/patterns/select-public-product-dialog';
import { catalogView as angularView } from '../angular/patterns/catalog';
import { catalogView as reactView } from '../react/patterns/catalog';
const products = [
  {id:1,vendorKey:'a',vendorName:'North',name:'Bolt',categoryName:'Tools',code:'B-7'},
  {id:1,vendorKey:'b',vendorName:'South',name:'Washer',categoryName:'Tools',code:'B-7'},
];
test('both adapters scope product search and counts to the selected supplier', () => {
  for (const view of [angularView, reactView]) {
    const {suppliers,groups} = view(products,'a',' nor ',' b-7 ');
    assert.deepEqual(suppliers,[{key:'a',name:'North',count:1}]);
    assert.deepEqual(groups[0].products,[products[0]]);
    assert.equal(view(products,'a','','absent').groups.length,0);
  }
});
test('picker starts at suppliers, distinguishes partial catalogs and exposes retry on failure', () => {
  const props = {products,onSelect:() => {},onDismiss:() => {},hasMore:true};
  assert.match(html(<SelectPublicProductDialog {...props}/>), /North/);
  assert.doesNotMatch(html(<SelectPublicProductDialog {...props}/>), /Bolt/);
  const s = html(<SelectPublicProductDialog {...props} errorMessage="Offline" onRetry={() => {}}/>);
  assert.match(s,/role="alert".*Offline/); assert.doesNotMatch(s,/دریافت محصولات بیشتر/);
});
