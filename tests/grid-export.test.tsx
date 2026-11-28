import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { defaultQuery } from '../grid/core';
import { exportRows, fetchExportRows, toCsv, toXlsx, type ExportPageSource } from '../grid/export';

const rows = [{id:1, tag:'b'}, {id:2, tag:'a'}, {id:3, tag:'a'}];
const columns = [{field:'id'}, {field:'tag'}];
const query = {...defaultQuery(1), page:5, filters:{tag:'a'}};
const selected = {scope:'selected', selection:{all:true, keys:[2]}, rowKey:(row:typeof rows[number]) => row.id} as const;

test('client export intersects selection with all matching rows, not the current page', () => {
  assert.deepEqual(exportRows(rows, columns, query, {scope:'all'}), rows.slice(1));
  assert.deepEqual(exportRows(rows, columns, query, selected), [rows[2]]);
  assert.deepEqual(exportRows(rows, columns, query, {...selected, selection:{all:false, keys:[1,2]}}), [rows[1]]);
});

test('server exports start at zero and snapshot filters and selection across pages', async () => {
  for (const scope of [selected, {scope:'all'} as const]) {
    const filters = {...query.filters}, keys = [2], signal = new AbortController().signal, pages: number[] = [];
    const source: ExportPageSource<typeof rows[number]> = async (request, passedSignal) => {
      pages.push(request.page);
      assert.equal(passedSignal, signal);
      assert.deepEqual(request.filters, {tag:'a'});
      filters.tag = 'b'; keys.push(3);
      return {rows:[rows[request.page + 1]], hasMore:request.page === 0};
    };
    const options = scope.scope === 'all' ? scope : {...scope, selection:{all:true,keys}};
    assert.deepEqual(await fetchExportRows(source, {...query,filters}, options, signal), scope.scope === 'all' ? rows.slice(1) : [rows[2]]);
    assert.deepEqual(pages,[0,1]);
  }
});

test('cancellation and errors never resolve as partial exports', async () => {
  const abort = new AbortController(); let calls = 0;
  const source: ExportPageSource<number> = async () => { calls++; abort.abort(); return {rows:[1],hasMore:true}; };
  for (let i=0; i<2; i++) await assert.rejects(fetchExportRows(source,query,{scope:'all'},abort.signal), {name:'AbortError'});
  assert.equal(calls,1);
  const signal = new AbortController().signal;
  await assert.rejects(fetchExportRows(async () => ({rows:[],hasMore:true}),query,{scope:'all'},signal), /Invalid export page/);
  await assert.rejects(fetchExportRows(async q => { if (q.page) throw Error('offline'); return {rows:[1],hasMore:true}; },query,{scope:'all'},signal), /offline/);
});

test('CSV escapes multiline data, neutralizes formula-like text and headers, and keeps numeric negatives', () => {
  assert.equal(toCsv([{a:' \t=1', b:-5, c:'ی,"\nx', hidden:'secret', d:'＠test'}],
    [{field:'a',header:'=header'}, {field:'b'}, {field:'c'}, {field:'d'}]),
    '\uFEFF"\'=header","b","c","d"\r\n"\' \t=1","-5","ی,""\nx","\'＠test"');
});

// Optional integration: install SheetJS in the host or set BAFT_XLSX_MODULE to its module path.
const require = createRequire(import.meta.url);
const writerPath = process.env.BAFT_XLSX_MODULE || (() => {try {return require.resolve('xlsx')} catch {return undefined}})();
test('real XLSX round-trip preserves literal strings, types, and selected columns', {skip: !writerPath && 'optional SheetJS not installed'}, () => {
  const writer = require(writerPath!);
  const bytes = toXlsx([{name:'=1+1', n:-2, private:'hidden'}], [{field:'name',header:'@Header'}, {field:'n'}], writer);
  assert.deepEqual([...bytes.slice(0,2)], [0x50,0x4b]);
  const sheet = writer.read(bytes, {type:'array'}).Sheets.Export;
  assert.equal(sheet['!ref'], 'A1:B2');
  assert.deepEqual([sheet.A1.v, sheet.A2.t, sheet.A2.v, sheet.A2.f, sheet.B2.t, sheet.B2.v], ['@Header','s','=1+1',undefined,'n',-2]);
});
