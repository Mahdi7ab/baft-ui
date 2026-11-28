import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup as html} from 'react-dom/server';
import {BaftDataGrid, DataGrid} from '../react/data-grid';
import {defaultQuery} from '../grid/core';

const rows = Array.from({length: 50}, (_, i) => ({id: i + 1, name: `Item ${i + 1}`}));
const base = {rows, rowKey: (r: typeof rows[number]) => r.id, columns: [{field: 'name', header: 'Name'}]};
test('canonical and legacy exports are identical and controls are opt-in', () => {
  assert.equal(BaftDataGrid, DataGrid);
  assert.doesNotMatch(html(<DataGrid {...base}/>), /<button|<input|<nav|<tfoot|bf-grid-toolbar/);
});
test('client filters and sorts before paging; server trusts materialized rows and filtered total', () => {
  const query = {...defaultQuery(1), page: 1, sort: {field:'name', direction:'desc' as const}, filters:{name:'Item 4'}};
  const props = {...base, query, paginated:true, sortable:true, filterable:true};
  const local = html(<BaftDataGrid {...props}/>);
  assert.match(local, /aria-sort="descending"/); assert.match(local, />Item 48<\/td>/); assert.doesNotMatch(local, />Item 49<\/td>/);
  const server = html(<BaftDataGrid {...props} rows={[rows[0]]} mode="server" totalRows={103}/>);
  assert.match(server, />Item 1<\/td>/); assert.match(server, /صفحه 2 از 103/);
});
test('visible columns respect logical pins and page footer uses all page rows, not virtual slice', () => {
  const mark = html(<BaftDataGrid {...base} paginated pageSize={10} columns={[...base.columns,{field:'id',header:'ID',footer:page=>`Count ${page.length}`}]}
    columnPreferences={{hidden:['name'], pinned:{id:'end'}, widths:{id:75}}} virtual={{rowHeight:20, viewportHeight:40, overscan:0}}/>);
  assert.match(mark, /grid-template-columns:75px/); assert.match(mark, /inset-inline-end:0/);
  assert.match(mark, /Count 10/); assert.doesNotMatch(mark, />Name<|>3<\/td>/);
  assert.match(mark, /height:160px/);
});
test('open variable height detail renders the full page and removes virtual spacers', () => {
  const mark = html(<BaftDataGrid {...base} virtual={{rowHeight:20,viewportHeight:40}} renderDetail={()=>'Detail'} expandedRow={rows[0]}/>);
  assert.match(mark, />Item 50<\/td>/); assert.match(mark, />Detail<\/td>/); assert.doesNotMatch(mark, /bf-grid-spacer/);
});
test('tree filtering retains the path to a child; pagination counts roots', () => {
  const records = [{id:1,name:'Parent',parent:null},{id:2,name:'Child',parent:1},{id:3,name:'Other',parent:null}];
  const props = {...base, rows:records, tree:{parentKey:(r: typeof records[number])=>r.parent}, paginated:true};
  const closed = html(<BaftDataGrid {...props} pageSize={1}/>);
  assert.doesNotMatch(closed, />Child| Other</); assert.match(closed,/صفحه 1 از 2/);
  const filtered = html(<BaftDataGrid {...props} query={{...defaultQuery(1),filters:{name:'Child'}}}/>);
  assert.match(filtered,/aria-expanded="true"/); assert.match(filtered,/Parent/); assert.match(filtered,/Child/); assert.doesNotMatch(filtered,/Other/);
});
