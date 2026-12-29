import React from 'react';
import {renderToStaticMarkup as html} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {GenericCrudTable as VueCrudTable} from '../vue/data';
import test from 'node:test';
import assert from 'node:assert/strict';
import {GenericCrudTable, type CrudColumn} from '../react/crud';
import {cycleSort, tableRows} from '../shared/crud/table-model';
const rows = Object.freeze([{id:12,name:'كيان',private:'secret'}, {id:2,name:'Jane',private:'secret'}]);
const columns: CrudColumn<typeof rows[number]>[] = [{key:'id'}, {key:'name'}, {key:'private',showOnTable:false}];
const props = {rows,columns,rowKey:(r:typeof rows[number]) => r.id};
test('filter normalizes Persian text/digits, excludes hidden values and uses displayed labels', () => {
  for (const term of ['کیان','۱۲']) assert.deepEqual(tableRows(rows,columns,term,null), [rows[0]]);
  assert.deepEqual(tableRows(rows,columns,'secret',null), []);
  assert.deepEqual(tableRows(rows,[{key:'id',format:r => `item ${r.id}`}],'item 2',null),[rows[1]]);
});
test('sorting cycles numerically without mutating the supplied data', () => {
  const asc = cycleSort(null,'id'), desc = cycleSort(asc,'id');
  assert.deepEqual(tableRows(rows,columns,'',asc),[rows[1],rows[0]]);
  assert.deepEqual(tableRows(rows,columns,'',desc),rows);
  assert.equal(cycleSort(desc,'id'),null);
});
test('renders row-specific action permissions, suppresses hidden cells and stale rows in status views', () => {
  const s = html(<GenericCrudTable {...props} actions={[{id:'edit',label:'Edit',visible:r => r.id===2,disabled:()=>true}]} onAction={()=>{}} onAdd={()=>{}} />);
  assert.match(s,/>Add</); assert.equal(s.match(/>Edit</g)?.length,1); assert.match(s,/disabled="">Edit/); assert.doesNotMatch(s,/secret|private/);
  for (const [args,text] of [[{loading:true},'Loading'],[{error:'Offline'},'Offline'],[{rows:[]},'No records']] as const) {
    const markup = html(<GenericCrudTable {...props} {...args} />); assert.ok(markup.includes(text)); assert.doesNotMatch(markup,/Jane/);
  }
});

test('CRUD table localizes controls, sorting and empty states in React and Vue', async () => {
  const renderVue = (extra: object) => renderToString(createSSRApp({render: () => h(VueCrudTable, {...props, ...extra})}));
  const renderReact = (extra: object) => html(<GenericCrudTable {...props} {...extra} />);
  for (const render of [renderReact, renderVue]) {
    const english = await render({});
    assert.match(english, /Search/);
    assert.match(english, /aria-label="Sort by id"/);
    const localized = await render({locale: 'fa', actions: [{id: 'edit', label: 'ویرایش'}], onAdd: () => {}});
    for (const text of ['جست‌وجو', 'افزودن', 'عملیات', 'مرتب‌سازی بر اساس id']) assert.ok(localized.includes(text), text);
    assert.match(await render({locale: 'fa', loading: true}), /در حال بارگذاری/);
    assert.match(await render({locale: 'fa', rows: []}), /رکوردی وجود ندارد/);
  }
});

test('standalone Angular CRUD components compile with strict template checking without a barrel', async () => {
  const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
  const {resolve} = await import('node:path');
  const {options,errors} = readConfiguration(resolve('angular/tsconfig.json'), {noEmit:true});
  const rootNames = ['table.component.ts','form.component.ts'].map(f => resolve('angular/crud',f));
  const {diagnostics} = performCompilation({rootNames,options});
  assert.equal(formatDiagnostics([...errors,...diagnostics]), '');
});
