import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, viewChild, computed, contentChild, contentChildren, effect, input, model, output, signal, untracked } from '@angular/core';
import type { TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { defaultQuery, nextSort, toggleKey, columnValue, type BaftGridQuery, type BaftGridSelection, type BaftGridKey } from '../../grid/core';
import { resolveGridColumns, setGridColumnVisible, clampGridWidth, type GridColumnPreferences, type GridLayoutColumn, type GridPin } from '../../grid/columns';
import { LazyChildren, type TreeRow } from '../../grid/tree';
import { viewportWindow, type ViewportOptions } from '../../grid/virtual';
import { gridLabels } from '../../grid/labels';
import { activeGridFilterCount, clearGridFilters, closeGridDisclosureOnEscape } from '../../grid/filter-tools';
import { gridIcons } from '../../grid/icons';
import { gridPage, selectPage, type UiGridTree } from './grid-page';
import { UiGridColumnDirective, UiGridDetailRowDirective } from './ui-grid-templates.directive';
export type { UiGridTree } from './grid-page';

export interface UiGridColumn<T> extends GridLayoutColumn { header: string; value?: (row: T) => unknown; sortable?: boolean; filterable?: boolean; footer?: string | number | ((rows: readonly T[]) => string | number); }
export interface UiGridExportRequest<T> {
  scope: 'page' | 'all' | 'selected'; format: string; query: BaftGridQuery; selection: BaftGridSelection;
  rows: readonly T[]; fields: readonly string[]; pageRows: readonly T[]; columns: readonly UiGridColumn<T>[];
}
@Component({
  selector: 'app-data-grid, baft-data-grid', standalone: true, imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../styles/data-grid.css', templateUrl: './ui-data-grid.component.html',
})
export class UiDataGridComponent<T extends object> {
  protected readonly icons = gridIcons;
  private static nextId = 0;
  readonly detailId = `baft-grid-detail-${UiDataGridComponent.nextId++}`;
  readonly rows = input.required<readonly T[]>();
  readonly rowKey = input.required<(row: T) => string | number>();
  readonly columns = input<readonly UiGridColumn<T>[]>([]);
  readonly variant = input<'default' | 'list'>('default');
  readonly locale = input<'fa' | 'en'>('fa');
  readonly rowActions = input<TemplateRef<{ $implicit: T }>>();
  protected readonly labels = computed(() => gridLabels(this.locale()));
  protected readonly hasToolbar = computed(() => this.selectable() || !!this.filterColumns().length || this.configurable() || this.exportable() || !!this.toolbar());
  protected readonly list = computed(() => this.variant() === 'list');
  protected readonly hasSelection = computed(() => this.selection().all || this.selection().keys.length > 0);
  protected readonly selectionText = computed(() => {
    const {all, keys} = this.selection();
    const count = keys.length.toLocaleString(this.locale());
    if (all) return keys.length
      ? this.text(`همه نتایج، به‌جز ${count} ردیف`, `All results except ${count}`)
      : this.text('همه نتایج انتخاب شده', 'All results selected');
    return this.text(`${count} ردیف انتخاب شده`, `${count} ${keys.length === 1 ? 'row' : 'rows'} selected`);
  });
  protected text(fa: string, en: string) { return this.locale() === 'en' ? en : fa; }
  protected selectRow(event: MouseEvent, key: BaftGridKey) {
    const target = event.target;
    if (!this.list() || !this.selectable() || !(target instanceof Element)) return;
    const control = target.closest('button, a, input, select, textarea, label, summary, [contenteditable], [tabindex], [role=button], [role=link]');
    if ((control && event.currentTarget instanceof Element && event.currentTarget.contains(control)) ||
      target.ownerDocument.getSelection()?.type === 'Range') return;
    this.toggle(key);
  }
  readonly label = input<string>();
  protected readonly tableLabel = computed(() => this.label() ?? this.labels().table);
  readonly loading = input(false, {transform:booleanAttribute});
  readonly loadError = input<string | null>(null);
  readonly loadingText = input<string>();
  readonly emptyText = input<string>();
  readonly expandedRow = model<T | null>(null);
  readonly detailRowDisabled = input<(row: T) => boolean>();
  readonly detailRowLabel = input<(row: T) => string>();
  readonly detail = contentChild<UiGridDetailRowDirective<T>>(UiGridDetailRowDirective);
  private readonly projected = contentChildren<UiGridColumnDirective<T>>(UiGridColumnDirective);

  readonly sortable = input(false, {transform:booleanAttribute});
  readonly filterable = input(false, {transform:booleanAttribute});
  readonly paginated = input(false, {transform:booleanAttribute});
  readonly selectable = input(false, {transform:booleanAttribute});
  readonly configurable = input(false, {transform:booleanAttribute});
  readonly exportable = input(false, {transform:booleanAttribute});
  readonly exportFormats = input<readonly string[]>(['csv','xlsx']);
  readonly mode = input<'client' | 'server'>('client');
  readonly query = model<BaftGridQuery>(defaultQuery());
  readonly totalRows = input<number>();
  readonly selection = model<BaftGridSelection>({all:false, keys:[]});
  readonly columnPreferences = model<GridColumnPreferences>({});
  readonly toolbar = input<TemplateRef<{$implicit:BaftGridSelection}>>();
  readonly footer = input<string>();
  readonly exportRequest = output<UiGridExportRequest<T>>();
  readonly tree = input<UiGridTree<T>>();
  readonly expandedKeys = model<ReadonlySet<BaftGridKey>>(new Set());
  readonly virtual = input<Omit<ViewportOptions, 'scrollTop' | 'variableHeight'>>();
  private readonly viewport = viewChild<ElementRef<HTMLDivElement>>('viewport');
  protected readonly scrollTop = signal(0);
  protected readonly schema = computed<readonly (UiGridColumn<T> & {template: TemplateRef<{$implicit:T}> | null})[]>(() => [
    ...this.columns().map(c => ({...c, template:null})),
    ...this.projected().map(c => ({field:c.uiGridColumn(), header:c.header(), width:c.width(), fixed:c.fixed(), filterable:c.filterable(), template:c.template})),
  ]);
  protected readonly resolved = computed(() => resolveGridColumns(this.schema(), this.columnPreferences()));
  protected readonly filterColumns = computed(() => this.filterable() ? this.schema().filter(c => c.filterable !== false) : []);
  protected readonly activeFilters = computed(() => activeGridFilterCount(this.query(), this.filterColumns()));
  protected readonly closeDisclosure = closeGridDisclosureOnEscape;
  protected filterValue(field: string) {
    const filters = this.query().filters;
    return Object.hasOwn(filters, field) ? filters[field] : '';
  }
  protected clearFilters() { this.query.update(q => clearGridFilters(q, this.filterColumns())); }
  protected readonly layout = computed(() => new Map(this.resolved().map(c=>[c.field,c])));
  protected readonly hasFooters = computed(() => this.resolved().some(c=>c.footer !== undefined));
  protected readonly pageRows = computed(() => this.page().items.map(i=>i.row));
  protected footerValue(c:UiGridColumn<T>) { return typeof c.footer === 'function' ? c.footer(this.pageRows()) : c.footer; }
  protected readonly utility = computed(() => Number(!!this.detail()) + Number(this.selectable()) + Number(!!this.tree()));
  protected readonly tracks = computed(() => [...Array<string>(this.utility()).fill('3rem'), ...this.resolved().map(c => c.track), ...(this.rowActions() ? ['3.5rem'] : [])].join(' '));
  protected readonly span = computed(() => Math.max(1, this.resolved().length + this.utility() + Number(!!this.rowActions())));
  // A new base snapshot has its own cache: completions from an old source cannot populate this one.
  private readonly lazy = computed(() => { this.rows(); this.tree(); return new LazyChildren<T>(); });
  private readonly revision = signal(0);
  protected readonly page = computed(() => {
    const tree = this.tree(); this.revision();
    const cache = this.lazy();
    return gridPage<T>({ rows:tree ? [...this.rows(), ...cache.loadedRows()] : this.rows(), columns:this.schema(),
      query:this.query(), rowKey:this.rowKey(), server:this.mode() === 'server', totalRows:this.totalRows(), paginated:this.paginated(),
      expandedKeys:this.expandedKeys(), tree:tree && {...tree, hasChildren:r => cache.state(this.rowKey()(r)).status !== 'loaded' && !!tree.hasChildren?.(r)}});
  });
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.page().total / Math.max(1,this.query().pageSize))));
  protected readonly state = computed(() => this.loadError() || (this.loading() ? (this.loadingText() ?? this.labels().loading) : !this.page().items.length ? (this.emptyText() ?? this.labels().empty) : null));
  protected readonly window = computed(() => { const v = this.virtual(); return viewportWindow(this.page().items.length,
    v && {...v, scrollTop:this.scrollTop(), variableHeight:!!this.detail() && this.expandedRow() !== null}); });
  protected readonly items = computed(() => this.page().items.slice(this.window().start, this.window().end));
  protected readonly rowHeight = computed(() => this.window().virtualized ? this.virtual()!.rowHeight : null);
  protected readonly keySet = computed(() => new Set(this.selection().keys));
  protected selected(key: BaftGridKey) { return this.selection().all !== this.keySet().has(key); }
  protected readonly pageChecked = computed(() => this.page().items.filter(i => this.selected(i.key)).length);
  protected readonly allPage = computed(() => !!this.page().items.length && this.pageChecked() === this.page().items.length);
  protected togglePage() { this.selection.set(selectPage(this.selection(), this.page().items.map(r => r.key), !this.allPage())); }
  protected toggle(key: BaftGridKey) { this.selection.update(s => toggleKey(s,key)); }
  protected sort(field: string) { this.query.update(q => nextSort(q,field)); }
  protected filter(field: string, value: string) {
    this.query.update(q => ({...q, page:0, filters:{...q.filters,[field]:value}}));
  }
  protected readonly sizes = computed(() => [...new Set([10,30,50,100,this.query().pageSize])].sort((a,b)=>a-b));
  protected changeSize(pageSize: number) { this.query.update(q => ({...q,page:0,pageSize})); }
  protected go(index: number) { this.query.update(q => ({...q,page:Math.max(0,Math.min(this.pageCount()-1,index))})); }
  protected show(field: string, visible: boolean) { this.columnPreferences.update(p => setGridColumnVisible(this.schema(),p,field,visible)); }
  protected resize(c: UiGridColumn<T>, width: number) {
    const value = clampGridWidth(width,c);
    this.columnPreferences.update(p => {
      const widths = {...p.widths};
      if (value === undefined) delete widths[c.field]; else widths[c.field] = value;
      return {...p,widths};
    });
  }
  protected pin(field: string, value: string) { const pin: GridPin | null = value === 'start' || value === 'end' ? value : null;
    this.columnPreferences.update(p => ({...p,pinned:{...p.pinned,[field]:pin}})); }
  protected export(scope: string, format: string) {
    if ((scope !== 'all' && scope !== 'selected' && scope !== 'page') || !this.exportFormats().includes(format)) return;
    const materialized = scope === 'page' ? this.pageRows() : this.page().matching;
    this.exportRequest.emit({scope,format,rows:scope === 'selected' ? materialized.filter(r=>this.selected(this.rowKey()(r))) : materialized,fields:this.resolved().map(c=>c.field),query:this.query(),selection:this.selection(),columns:this.resolved(),pageRows:this.pageRows()});
  }
  protected cell(row:T,c:UiGridColumn<T>) { return columnValue(row,c); }
  protected lazyState(key:BaftGridKey) { this.revision(); return this.lazy().state(key).status; }
  protected load(item:TreeRow<T>) {
    const cache=this.lazy(), load=this.tree()?.loadChildren; if (!load) return;
    const result=cache.request(item.key,()=>load(item.row)); this.revision.update(n=>n+1);
    void result.then(changed=>{ if(changed && this.lazy()===cache) this.revision.update(n=>n+1); });
  }
  protected expand(item:TreeRow<T>) {
    const next=new Set(this.expandedKeys());
    if (item.expanded) { next.delete(item.key); if(this.lazyState(item.key)==='loading') this.lazy().invalidate(item.key); }
    else { next.add(item.key); }
    this.expandedKeys.set(next);
  }
  constructor() {
    effect(() => {
      const row=this.expandedRow();
      if (row!==null && (!this.detail() || this.state()!==null || !this.page().items.some(i=>i.row===row) || this.detailRowDisabled()?.(row))) this.expandedRow.set(null);
    });
    effect(() => {
      const tree=this.tree(), page=this.page(), cache=this.lazy(); if (!tree?.loadChildren) return;
      const source = [...this.rows(), ...cache.loadedRows()];
      const parents = new Set(source.map(tree.parentKey));
      const expandedKeys = this.expandedKeys();
      for (const row of source) {
        const key = this.rowKey()(row);
        if (!expandedKeys.has(key) && cache.state(key).status === 'loading') cache.invalidate(key);
      }
      untracked(()=>{for(const item of page.items) if(item.expanded && this.expandedKeys().has(item.key) && !parents.has(item.key) && cache.state(item.key).status==='idle') this.load(item);});
    });
    effect(() => {
      this.query();
      const viewport = this.viewport()?.nativeElement;
      if (viewport) viewport.scrollTop = 0;
      this.scrollTop.set(0);
    });
    let previous: string | undefined;
    effect(() => {
      const current=JSON.stringify(Object.entries(this.query().filters).filter(([,v])=>v.trim()).sort(([a],[b])=>a.localeCompare(b)));
      if(previous!==undefined && current!==previous && (untracked(this.selection).all || untracked(this.selection).keys.length)) this.selection.set({all:false,keys:[]});
      previous=current;
    });
  }
}
export { UiDataGridComponent as BaftDataGridComponent };
