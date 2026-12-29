import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import test from 'node:test';
import assert from 'node:assert/strict';
import { DataGrid } from '../react/data-grid';

const rows = [{ id: 1, count: 0 }, { id: 2, count: 12 }];
const props = { rows, rowKey: (r: typeof rows[number]) => r.id,
  columns: [{ field: 'id', header: 'ID', width: 80 }, { field: 'count', header: 'Count' }] };

test('automatic tracks fill available space; explicit baselines and utility columns remain distinct', () => {
  const mixed = html(<DataGrid {...props} />);
  assert.match(mixed, /grid-template-columns:80px minmax\(min\(12rem, 100%\), 1fr\)/);
  assert.match(mixed, />0<\/td>/);
  const configured = html(<DataGrid {...props} columns={[props.columns[0], {field: 'action', header: '', width: 44, fixed: true, render: row => <b>{row.count}</b>}]} />);
  assert.match(configured, /grid-template-columns:minmax\(80px, auto\) 44px/);
  assert.match(configured, /<b>0<\/b>/);
});

test('detail follows its master, spans all columns, and identifies the controlling button', () => {
  const mark = html(<DataGrid {...props} expandedRow={rows[0]} renderDetail={r => `Detail ${r.id}`} detailRowDisabled={r => r.id === 2} />);
  assert.equal(mark.match(/<button/g)?.length, 1);
  const id = mark.match(/aria-controls="([^"]+)"/)?.[1];
  assert.ok(id);
  assert.ok(mark.includes(`id="${id}">Detail 1`));
  assert.match(mark, /aria-expanded="true"/);
  assert.match(mark, /<svg[^>]*class="bf-grid-icon"[^>]*aria-hidden="true"[^>]*focusable="false"/);
  assert.match(mark, /colSpan="3"/i);
  assert.ok(mark.indexOf('Detail 1') < mark.indexOf('>12</td>'));
});

test('non-data states, disabled rows, and replaced objects cannot render stale details', () => {
  const common = { ...props, expandedRow: rows[0], renderDetail: () => 'UNEXPECTED' };
  for (const overrides of [{ loading: true }, { loadError: 'Offline' }, { rows: [] }, { rows: [{ ...rows[0] }] }, { detailRowDisabled: () => true }]) {
    assert.doesNotMatch(html(<DataGrid {...common} {...overrides} />), /UNEXPECTED|aria-controls=/);
  }
  assert.match(html(<DataGrid {...common} loadError="Offline" />), /role="alert">Offline/);
  assert.match(html(<DataGrid {...common} rows={[]} emptyText="No matches" />), /role="status">No matches/);
});

test('Angular compiles a standalone consumer with typed rows, cell and detail templates', async () => {
  const { mkdtemp, writeFile, rm, cp, mkdir } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join, resolve } = await import('node:path');
  const { readConfiguration, performCompilation, formatDiagnostics } = await import('@angular/compiler-cli');
  const temp = await mkdtemp(join(tmpdir(), 'baft-data-grid-'));
  const path = (file: string) => resolve(file).replaceAll('\\', '/');
  try {
    await cp(path('angular/data-grid'), join(temp, 'angular/data-grid'), {recursive: true});
    await mkdir(join(temp, 'grid'));
    for (const file of ['core.ts','columns.ts','tree.ts','virtual.ts','icons.ts','labels.ts','filter-tools.ts']) await cp(path('grid/' + file), join(temp, 'grid',file));
    await mkdir(join(temp, 'shared/menu'), {recursive: true});
    await cp(path('shared/menu/icons.ts'), join(temp, 'shared/menu/icons.ts'));
    await cp(path('shared/search-text.ts'), join(temp, 'shared/search-text.ts'));
    await mkdir(join(temp, 'styles'));
    await cp(path('styles/data-grid.css'), join(temp, 'styles/data-grid.css'));
    await writeFile(join(temp, 'consumer.ts'), `
      import { Component } from '@angular/core';
      import {defaultQuery, type BaftGridSelection} from './grid/core';
      import {BaftDataGridComponent, type UiGridExportRequest} from './angular/data-grid/ui-data-grid.component';
      import { UiGridColumnDirective, UiGridDetailRowDirective } from './angular/data-grid/ui-grid-templates.directive';
      @Component({standalone:true, imports:[BaftDataGridComponent, UiGridColumnDirective, UiGridDetailRowDirective],
        template:\`<app-data-grid [rows]="rows" [rowKey]="key" [(expandedRow)]="expanded">
          <ng-template uiGridColumn="id" header="ID" [width]="80" let-row>{{ row.id }}</ng-template>
          <ng-template uiGridDetailRow let-row>Details: {{ row.id }}</ng-template>
        </app-data-grid><baft-data-grid [rows]="rows" [rowKey]="key" [columns]="columns" sortable filterable paginated selectable configurable exportable mode="server" [totalRows]="42" [(query)]="query" [(selection)]="selection" [(columnPreferences)]="prefs" [tree]="tree" [virtual]="virtual" [toolbar]="tools" footer="Summary" (exportRequest)="receive($event)" /><ng-template #tools let-selection>{{selection.keys.length}}</ng-template>\`})
      export class Consumer {
        query = defaultQuery(4); selection: BaftGridSelection = {all:false,keys:[]}; prefs = {};
        virtual = {rowHeight:36, viewportHeight:240}; tree = {parentKey: (_row:{id:number}) => null};
        columns = [{field:'id',header:'ID',footer:(page:readonly {id:number}[]) => page.length}];
        receive(req:UiGridExportRequest<{id:number}>) { return req.pageRows[0]?.id; }
        rows = [{id: 1}]; key = (row: {id: number}) => row.id; expanded: {id: number} | null = null;
      }
    `);
    const config = join(temp, 'tsconfig.json');
    await writeFile(config, JSON.stringify({ extends: path('angular/tsconfig.json'), files: ['./consumer.ts'],
      compilerOptions: { noEmit: true, baseUrl: path('.'), paths: { '@angular/*': ['node_modules/@angular/*'], tslib: ['node_modules/tslib'] } } }));
    const {rootNames, options, errors} = readConfiguration(config);
    const {diagnostics} = performCompilation({rootNames, options});
    assert.equal(formatDiagnostics([...errors, ...diagnostics]), '');
  } finally {
    await rm(temp, {recursive: true, force: true});
  }
});

