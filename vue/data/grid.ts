import {
  computed, defineComponent, Fragment, h, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, vModelText,
  watch, withDirectives, type AllowedComponentProps, type CSSProperties, type PropType, type SetupContext, type VNodeChild, type VNodeProps,
} from 'vue';
import {activeGridFilterCount, clearGridFilters, closeGridDisclosureOnEscape} from '../../grid/filter-tools';
import {gridLabels, type GridLabels} from '../../grid/labels';
import {gridIcons} from '../../grid/icons';
import {useBaftId} from '../ids';
import {columnValue, compareValues, defaultQuery, isSelected, nextSort, queryRows, toggleKey,
  type BaftGridColumn, type BaftGridKey, type BaftGridQuery, type BaftGridSelection} from '../../grid/core';
import {clampGridWidth, resolveGridColumns, setGridColumnVisible,
  type GridColumnPreferences, type GridLayoutColumn, type GridPin, type ResolvedGridColumn} from '../../grid/columns';
import {buildTreePage, LazyChildren} from '../../grid/tree';
import {viewportWindow, type ViewportOptions} from '../../grid/virtual';

export interface DataGridColumn<T> extends GridLayoutColumn, BaftGridColumn<T> {
  header: string;
  render?: (row: T) => VNodeChild;
  sortable?: boolean;
  filterable?: boolean;
  footer?: VNodeChild | ((pageRows: readonly T[]) => VNodeChild);
}
export interface DataGridTree<T> {
  parentKey: (row: T) => BaftGridKey | null | undefined;
  hasChildren?: (row: T) => boolean;
  /** Returned flat rows identify their parent using parentKey. */
  loadChildren?: (row: T) => Promise<readonly T[]>;
}
export interface GridExportRequest<T> {
  scope: 'page' | 'selected' | 'all';
  format: string;
  query: BaftGridQuery;
  selection: BaftGridSelection;
  /** Materialized rows only; remote export consumers must use query and selection. */
  rows: readonly T[];
  fields: readonly string[];
}
export interface DataGridProps<T extends object> {
  rows: readonly T[];
  columns: readonly DataGridColumn<T>[];
  rowKey: (row: T) => BaftGridKey;
  label?: string;
  /** Language of built-in controls; the host supplies column labels and custom content. */
  locale?: 'fa' | 'en';
  loading?: boolean;
  loadError?: string | null;
  emptyText?: string;
  loadingText?: string;
  renderDetail?: (row: T, controls: {close: () => void}) => VNodeChild;
  detailRowDisabled?: (row: T) => boolean;
  detailRowLabel?: (row: T) => string;
  expandedRow?: T | null;
  onExpandedRowChange?: (row: T | null) => void;
  sortable?: boolean;
  filterable?: boolean;
  paginated?: boolean;
  selectable?: boolean;
  configurable?: boolean;
  mode?: 'client' | 'server';
  query?: BaftGridQuery;
  onQueryChange?: (query: BaftGridQuery) => void;
  pageSize?: number;
  totalRows?: number;
  selection?: BaftGridSelection;
  onSelectionChange?: (selection: BaftGridSelection) => void;
  columnPreferences?: GridColumnPreferences;
  onColumnPreferencesChange?: (prefs: GridColumnPreferences) => void;
  onExport?: (request: GridExportRequest<T>) => void;
  exportFormats?: readonly string[];
  tree?: DataGridTree<T>;
  expandedKeys?: ReadonlySet<BaftGridKey>;
  onExpandedKeysChange?: (keys: ReadonlySet<BaftGridKey>) => void;
  virtual?: Omit<ViewportOptions, 'scrollTop' | 'variableHeight'>;
}

const emptySelection: BaftGridSelection = {all: false, keys: []};
const formats = ['csv', 'xlsx'] as const;
const title = (column: {header: string; field: string}) => column.header || column.field;
const option = (value: string | number, label = String(value)) => h('option', {key: value, value}, label);
const value = (event: Event) => (event.currentTarget as HTMLInputElement | HTMLSelectElement).value;
function sticky<T>(column: ResolvedGridColumn<DataGridColumn<T>>, header = false): CSSProperties | undefined {
  if (!column.pinned) return;
  return {position: 'sticky', [column.pinned === 'start' ? 'insetInlineStart' : 'insetInlineEnd']: `${column.pinnedOffset}px`,
    zIndex: 1, background: header ? 'var(--ui-surface-muted)' : 'var(--ui-surface)'};
}
function gridIcon(name: keyof typeof gridIcons) {
  return h('svg', {class: 'bf-grid-icon', width: 16, height: 16, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false',
    'data-directional': name === 'previous' || name === 'next' ? 'true' : undefined}, [h('path', {d: gridIcons[name]})]);
}

function useRows<T extends object>(props: DataGridProps<T>, query: () => BaftGridQuery, notify: (keys: ReadonlySet<BaftGridKey>) => void) {
  const remote = computed(() => props.mode === 'server');
  const revision = ref(0);
  const cache = shallowRef(new LazyChildren<T>());
  const localKeys = shallowRef<ReadonlySet<BaftGridKey>>(new Set());
  const keys = computed(() => props.expandedKeys ?? localKeys.value);
  watch([() => props.rows, () => props.tree?.loadChildren, () => props.tree?.parentKey, () => props.rowKey], () => {
    cache.value.reset();
    cache.value = new LazyChildren<T>();
    localKeys.value = new Set();
  });
  onBeforeUnmount(() => cache.value.reset());
  const source = computed(() => {
    // LazyChildren is intentionally framework-neutral; only accepted cache changes invalidate this computation.
    void revision.value;
    return props.tree?.loadChildren ? [...props.rows, ...cache.value.loadedRows()] : props.rows;
  });
  const matches = computed(() => remote.value ? source.value : queryRows(source.value, props.columns, query()));
  const hierarchy = computed(() => {
    const tree = props.tree;
    if (!tree) return;
    const {sort, filters, page, pageSize} = query();
    const active = !remote.value && Object.values(filters).some(term => term.trim());
    const included = active ? new Set(matches.value) : null;
    const col = !remote.value && sort ? props.columns.find(c => c.field === sort.field) : undefined;
    return buildTreePage(source.value, {rowKey: props.rowKey, parentKey: tree.parentKey, expandedKeys: keys.value,
      hasChildren: row => cache.value.state(props.rowKey(row)).status !== 'loaded' && !!tree.hasChildren?.(row),
      filter: included ? row => included.has(row) : undefined,
      compare: col && sort ? (a,b) => (sort.direction === 'asc' ? 1 : -1) * compareValues(columnValue(a,col), columnValue(b,col)) : undefined,
      pageIndex: !remote.value && props.paginated ? page : 0, pageSize: !remote.value && props.paginated ? pageSize : undefined});
  });
  const count = computed(() => (remote.value ? props.totalRows : undefined) ?? hierarchy.value?.rootCount ?? matches.value.length);
  const pages = computed(() => Math.max(1, Math.ceil(count.value / query().pageSize)));
  const page = computed(() => Math.max(0, Math.min(query().page, pages.value - 1)));
  const items = computed(() => hierarchy.value?.rows ?? (props.paginated && !remote.value
    ? matches.value.slice(page.value * query().pageSize, (page.value + 1) * query().pageSize) : matches.value)
    .map(row => ({row, key: props.rowKey(row), depth: 0, hasChildren: false, expanded: false})));
  const load = async (row: T) => {
    const loader = props.tree?.loadChildren;
    if (!loader) return;
    const pending = cache.value.request(props.rowKey(row), () => loader(row));
    revision.value++;
    if (await pending) revision.value++;
  };
  const loadExpanded = () => {
    if (!props.tree?.loadChildren) return;
    const parents = new Set(source.value.map(props.tree.parentKey));
    const open = new Set(items.value.filter(item => item.expanded).map(item => item.key));
    for (const row of source.value) {
      const key = props.rowKey(row);
      if (!open.has(key) && !keys.value.has(key) && cache.value.state(key).status === 'loading') cache.value.invalidate(key);
    }
    for (const item of items.value) {
      if (item.expanded && !parents.has(item.key) && cache.value.state(item.key).status === 'idle') void load(item.row);
    }
  };
  onMounted(loadExpanded);
  watch([items, source, keys], loadExpanded, {flush: 'post'});
  function toggle(key: BaftGridKey, open: boolean) {
    const next = new Set(keys.value);
    if (open) next.delete(key); else next.add(key);
    if (props.expandedKeys === undefined) localKeys.value = next;
    notify(next);
    props.onExpandedKeysChange?.(next);
  }
  return {items, matches, count, pages, page, cache, load, toggle};
}

const gridEvents = {
  'update:expandedRow': (_row: object | null) => true,
  'update:query': (_query: BaftGridQuery) => true,
  'update:selection': (_selection: BaftGridSelection) => true,
  'update:columnPreferences': (_prefs: GridColumnPreferences) => true,
  'update:expandedKeys': (_keys: ReadonlySet<BaftGridKey>) => true,
};

function setupGrid<T extends object>(props: DataGridProps<T>, {attrs, slots, emit}: SetupContext<typeof gridEvents>) {
  const localQuery = shallowRef(defaultQuery(props.pageSize));
  const query = computed(() => props.query ?? localQuery.value);
  const grid = useRows(props, () => query.value, keys => emit('update:expandedKeys', keys));
  const localPrefs = shallowRef<GridColumnPreferences>({});
  const prefs = computed(() => props.columnPreferences ?? localPrefs.value);
  const visible = computed(() => resolveGridColumns(props.columns, prefs.value));
  const localSelection = shallowRef<BaftGridSelection>(emptySelection);
  const selection = computed(() => props.selection ?? localSelection.value);
  const localDetail = shallowRef<T | null>(null);
  const detail = computed(() => props.expandedRow === undefined ? localDetail.value : props.expandedRow);
  const scroll = ref<HTMLDivElement>();
  const scrollTop = ref(0);
  const pageCheckbox = ref<HTMLInputElement>();
  const detailToggle = ref<HTMLButtonElement>();
  const {id: detailId, anchor} = useBaftId();
  const scopeChoice = ref<GridExportRequest<T>['scope']>('page');
  const formatChoice = ref('');
  const pageRows = computed(() => grid.items.value.map(item => item.row));
  const selectionKeys = computed(() => new Set(selection.value.keys));
  const selectedOnPage = computed(() => grid.items.value.filter(({key}) => selection.value.all !== selectionKeys.value.has(key)).length);
  const mixed = computed(() => selectedOnPage.value > 0 && selectedOnPage.value < pageRows.value.length);
  watch([mixed, pageCheckbox], () => {
    if (pageCheckbox.value) pageCheckbox.value.indeterminate = mixed.value;
  }, {flush: 'post', immediate: true});

  function select(next: BaftGridSelection) {
    if (props.selection === undefined) localSelection.value = next;
    emit('update:selection', next);
    props.onSelectionChange?.(next);
  }
  const filterScope = computed(() => JSON.stringify(Object.entries(query.value.filters).map(([k,v]) => [k,v.trim()]).filter(([,v]) => v).sort()));
  watch(filterScope, () => {
    if (selection.value.all || selection.value.keys.length) select(emptySelection);
  }, {flush: 'sync'});
  function changeQuery(next: BaftGridQuery) {
    if (props.query === undefined) localQuery.value = next;
    emit('update:query', next);
    props.onQueryChange?.(next);
  }
  watch(query, () => {
    if (scroll.value) scroll.value.scrollTop = 0;
    scrollTop.value = 0;
  });
  function setPrefs(next: GridColumnPreferences) {
    if (props.columnPreferences === undefined) localPrefs.value = next;
    emit('update:columnPreferences', next);
    props.onColumnPreferencesChange?.(next);
  }
  const allOnPage = () => !!pageRows.value.length && selectedOnPage.value === pageRows.value.length;
  function selectPage() {
    const next = new Set(selectionKeys.value), checked = !allOnPage();
    for (const {key} of grid.items.value) {
      if (checked !== selection.value.all) next.add(key); else next.delete(key);
    }
    select({all: selection.value.all, keys: [...next]});
  }
  function setDetail(next: T | null) {
    if (props.expandedRow === undefined) localDetail.value = next;
    emit('update:expandedRow', next);
    props.onExpandedRowChange?.(next);
  }
  function closeDetail() { detailToggle.value?.focus(); setDetail(null); }
  const labels = computed(() => gridLabels(props.locale));
  const state = computed(() => props.loadError || (props.loading ? props.loadingText ?? labels.value.loading
    : !pageRows.value.length ? props.emptyText ?? labels.value.empty : null));
  const detailItem = computed(() => {
    const row = detail.value;
    if (!row || state.value !== null || !props.renderDetail) return;
    const item = grid.items.value.find(item => item.key === props.rowKey(row));
    return item && !props.detailRowDisabled?.(item.row) ? item : undefined;
  });
  watch([detail, detailItem], ([row, item]) => { if (row && !item) setDetail(null); });

  function columnSettings(t: GridLabels) {
    return h('details', {class: 'bf-grid-settings bf-grid-disclosure', onKeydown: closeGridDisclosureOnEscape}, [h('summary', [gridIcon('columns'), t.columns]), h('div', {class: 'bf-grid-tool-panel'}, props.columns.map(c => {
      const shown = visible.value.find(v => v.field === c.field);
      const name = title(c);
      return h('fieldset', {key: c.field}, [h('legend', name),
        h('label', [h('input', {type: 'checkbox', checked: !!shown, disabled: !!shown && visible.value.length < 2,
          onChange: (event: Event) => {
            const input = event.currentTarget as HTMLInputElement;
            setPrefs(setGridColumnVisible(props.columns, prefs.value, c.field, input.checked));
            void nextTick(() => { input.checked = visible.value.some(v => v.field === c.field); });
          }}), ` ${t.show} ${name}`]),
        h('label', [`${t.width} ${name}`, h('input', {type: 'number', min: c.minWidth ?? 1, max: c.maxWidth, value: shown?.width ?? '', disabled: !shown,
          onChange: (event: Event) => {
            const input = event.currentTarget as HTMLInputElement;
            const widths = {...prefs.value.widths};
            const width = clampGridWidth(input.valueAsNumber, c);
            if (width === undefined) delete widths[c.field]; else Object.defineProperty(widths, c.field, {value: width, enumerable: true, configurable: true, writable: true});
            setPrefs({...prefs.value, widths});
            void nextTick(() => { input.value = String(visible.value.find(v => v.field === c.field)?.width ?? ''); });
          }})]),
        h('label', [`${t.pin} ${name}`, h('select', {disabled: !shown, value: shown?.pinned ?? '',
          onChange: (event: Event) => {
            const input = event.currentTarget as HTMLSelectElement;
            setPrefs({...prefs.value, pinned: {...prefs.value.pinned, [c.field]: (input.value || null) as GridPin | null}});
            void nextTick(() => { input.value = visible.value.find(v => v.field === c.field)?.pinned ?? ''; });
          }},
          [option('', t.unpinned), option('start', t.start), option('end', t.end)])]),
      ]);
    }))]);
  }
  function exportControls(t: GridLabels, disabled: boolean) {
    const choices = props.exportFormats ?? formats;
    const format = choices.includes(formatChoice.value) ? formatChoice.value : choices[0];
    const scope = scopeChoice.value === 'selected' && !props.selectable ? 'page' : scopeChoice.value;
    return [
      h('label', [t.scope + ' ', h('select', {value: scope, onChange: (e: Event) => {scopeChoice.value = value(e) as typeof scope;}},
        [option('page', t.thisPage), props.selectable ? option('selected', t.selected) : null, option('all', t.all)])]),
      h('label', [t.format + ' ', h('select', {value: format ?? '', onChange: (e: Event) => {formatChoice.value = value(e);}}, choices.map(f => option(f, f.toUpperCase())))]),
      h('button', {type: 'button', disabled: disabled || !format, onClick: () => {
        if (!format) return;
        const rows = scope === 'page' ? pageRows.value : scope === 'all' ? grid.matches.value
          : grid.matches.value.filter(row => isSelected(selection.value, props.rowKey(row)));
        props.onExport?.({scope, format, query: query.value, selection: selection.value, rows, fields: visible.value.map(c => c.field)});
      }}, [gridIcon('download'), t.download]),
    ];
  }

  const filterColumns = computed(() => props.filterable ? props.columns.filter(c => c.filterable !== false) : []);
  function filterSettings(t: GridLabels) {
    const count = activeGridFilterCount(query.value, filterColumns.value);
    return h('details', {class: 'bf-grid-disclosure bf-grid-filters', onKeydown: closeGridDisclosureOnEscape}, [
      h('summary', [gridIcon('filter'), t.filter, count ? h('span', {class: 'bf-grid-filter-count'}, count.toLocaleString(props.locale ?? 'fa')) : null]),
      h('div', {class: 'bf-grid-tool-panel'}, [
        ...filterColumns.value.map(c => {
          const filter = () => Object.hasOwn(query.value.filters, c.field) ? query.value.filters[c.field] : '';
          return h('label', {key: c.field}, [title(c),
              withDirectives(h('input', {type: 'search', class: 'bf-grid-filter', 'aria-label': `${t.filter} ${title(c)}`,
                'onUpdate:modelValue': (text: string) => changeQuery({...query.value, page: 0, filters: {...query.value.filters, [c.field]: text}}),
                onInput: (e: Event) => {
                  const input = e.currentTarget as HTMLInputElement & {composing?: boolean};
                  if (!input.composing) void nextTick(() => { if (input.value !== filter()) input.value = filter(); });
                },
              }), [[vModelText, filter()]]),
          ]);
        }),
        h('button', {type: 'button', 'aria-disabled': !count, onClick: () => { if (count) changeQuery(clearGridFilters(query.value, filterColumns.value)); }}, t.clearFilters),
      ]),
    ]);
  }

  return () => {
    const t = labels.value;
    const label = props.label ?? t.table;
    const blocked = state.value !== null;
    const utilityCount = Number(!!props.selectable) + Number(!!props.renderDetail);
    const span = Math.max(1, visible.value.length + utilityCount);
    const tracks = [...Array<string>(utilityCount).fill('3rem'), ...visible.value.map(c => c.track)].join(' ') || '1fr';
    const scrollWindow = viewportWindow(grid.items.value.length, props.virtual && {
      ...props.virtual, scrollTop: scrollTop.value, variableHeight: blocked || !!detailItem.value || !!props.tree?.loadChildren,
    });
    const fixed: CSSProperties | undefined = scrollWindow.virtualized ? {height: `${props.virtual!.rowHeight}px`, minBlockSize: 0, overflow: 'hidden', paddingBlock: 0} : undefined;
    const spacer = (height: number) => height > 0 ? h('tr', {'aria-hidden': 'true', class: 'bf-grid-spacer'},
      [h('td', {class: 'ui-grid-span', colspan: span, style: {height: `${height}px`}})]) : null;
    const hasFooter = !!slots.footer || visible.value.some(c => c.footer != null);
    const body = blocked ? [h('tr', {role: 'row'}, [h('td', {role: 'cell', colspan: span, class: 'ui-grid-span'}, [h('div', {role: props.loadError ? 'alert' : 'status'}, state.value)])])]
      : [spacer(scrollWindow.before), ...grid.items.value.slice(scrollWindow.start, scrollWindow.end).map((item, index) => {
        const {row, key} = item;
        const open = detailItem.value?.key === key;
        const status = props.tree && item.expanded ? grid.cache.value.state(key).status : undefined;
        return h(Fragment, {key}, [h('tr', {role: 'row', class: fixed ? 'bf-grid-record-virtual' : undefined, style: fixed && {height: fixed.height}, 'aria-rowindex': fixed ? scrollWindow.start + index + 2 : undefined}, [
          props.selectable ? h('td', {role: 'cell', style: fixed}, [h('label', {class: 'bf-grid-checkbox'}, [h('input', {type: 'checkbox', 'aria-label': `${t.selectRow} ${key}`,
            checked: isSelected(selection.value, key), onChange: (e: Event) => {
              const input = e.currentTarget as HTMLInputElement;
              select(toggleKey(selection.value, key));
              void nextTick(() => { input.checked = isSelected(selection.value, key); });
            }})])]) : null,
          props.renderDetail ? h('td', {role: 'cell', class: 'ui-grid-toggle-cell', style: fixed}, props.detailRowDisabled?.(row) ? [] : [h('button', {
            ref: open ? detailToggle : undefined, type: 'button', 'aria-label': `${open ? t.closeDetails : t.openDetails} ${props.detailRowLabel?.(row) ?? key}`,
            'aria-expanded': open, 'aria-controls': open ? detailId : undefined, onClick: () => setDetail(open ? null : row),
          }, [gridIcon(open ? 'collapse' : 'expand')])]) : null,
          ...visible.value.map((c, i) => {
            const text = c.render ? c.render(row) : String(columnValue(row, c) ?? '');
            return h('td', {role: 'cell', key: c.field, style: {...fixed, ...sticky(c)}}, props.tree && i === 0
              ? [h('div', {style: {paddingInlineStart: `${item.depth}rem`}}, [
                item.hasChildren ? h('button', {type: 'button', 'aria-expanded': item.expanded, 'aria-label': `${t.children} ${key}`,
                  onClick: () => grid.toggle(key, item.expanded), style: {marginInlineEnd: '.375rem'}}, [gridIcon(item.expanded ? 'collapse' : 'expand')]) : null,
                text, status === 'loading' ? h('small', {role: 'status'}, props.loadingText ?? t.loading) : null,
                status === 'error' ? h('div', [h('small', {role: 'alert'}, t.childrenError),
                  h('button', {type: 'button', onClick: () => void grid.load(row)}, t.retry)]) : null,
              ])] : [text]);
          }),
        ]), open && props.renderDetail ? h('tr', {role: 'row'}, [h('td', {id: detailId, role: 'cell', class: 'ui-grid-span ui-grid-detail', colspan: span},
          [props.renderDetail(row, {close: closeDetail})])]) : null]);
      }), spacer(scrollWindow.after)];
    return h('div', {...attrs, ...anchor}, [
      props.selectable || props.configurable || filterColumns.value.length || props.onExport || slots.toolbar ? h('div', {class: 'bf-grid-toolbar', role: 'group', 'aria-label': `${label}: ${t.tools}`}, [
        ...(props.selectable ? [h('span', {role: 'status'}, t.selection(selection.value)),
        h('button', {type: 'button', disabled: blocked || (selection.value.all && !selection.value.keys.length), onClick: () => select({all: true, keys: []})}, t.selectAll),
        h('button', {type: 'button', disabled: !selection.value.all && !selection.value.keys.length, onClick: () => select(emptySelection)}, t.clear)] : []),
        props.configurable ? columnSettings(t) : null, filterColumns.value.length ? filterSettings(t) : null, slots.toolbar?.({selection: selection.value}),
        ...(props.onExport ? exportControls(t, blocked) : []),
      ]) : null,
      h('div', {class: 'ui-data-grid', role: 'region', 'aria-label': label, tabindex: 0, ref: scroll, style: props.virtual && {maxBlockSize: `${props.virtual.viewportHeight}px`}, onScroll: props.virtual ? (e: Event) => {
        const el = e.currentTarget as HTMLDivElement;
        scrollTop.value = Math.max(0, el.scrollTop - (el.querySelector('thead')?.offsetHeight ?? 0));
      } : undefined}, [h('table', {role: 'table', 'aria-label': label, 'aria-busy': !!props.loading,
        'aria-rowcount': fixed ? grid.items.value.length + 1 + Number(hasFooter) : undefined, style: {gridTemplateColumns: tracks}}, [
        h('thead', {role: 'rowgroup'}, [h('tr', {role: 'row'}, [
          props.selectable ? h('th', {role: 'columnheader', scope: 'col'}, [h('label', {class: 'bf-grid-checkbox'}, [h('input', {ref: pageCheckbox, type: 'checkbox',
            'aria-label': t.selectPage, checked: !blocked && allOnPage(),
            disabled: blocked, onChange: (e: Event) => {
              const input = e.currentTarget as HTMLInputElement;
              selectPage();
              void nextTick(() => { input.checked = allOnPage(); input.indeterminate = mixed.value; });
            }})])]) : null,
          props.renderDetail ? h('th', {role: 'columnheader', scope: 'col', 'aria-label': t.details}) : null,
          ...visible.value.map(c => {
            const sort = query.value.sort?.field === c.field ? query.value.sort.direction : undefined;
            return h('th', {key: c.field, role: 'columnheader', scope: 'col', style: sticky(c, true),
              'aria-sort': sort ? sort === 'asc' ? 'ascending' : 'descending' : undefined}, [
              props.sortable && c.sortable !== false ? h('button', {type: 'button', class: 'bf-grid-sort', 'aria-label': `${t.sort} ${title(c)}`,
                onClick: () => changeQuery(nextSort(query.value, c.field))}, [title(c), gridIcon(sort ?? 'sort')]) : title(c),
            ]);
          }),
        ])]), h('tbody', {role: 'rowgroup'}, body),
        hasFooter ? h('tfoot', {role: 'rowgroup'}, [h('tr', {role: 'row'}, slots.footer
          ? [h('td', {role: 'cell', class: 'ui-grid-span', colspan: span}, slots.footer({rows: pageRows.value}))]
          : [...Array.from({length: utilityCount}, (_, i) => h('td', {role: 'cell', key: i})), ...visible.value.map(c => h('td', {role: 'cell',
            key: c.field, style: sticky(c, true)}, [typeof c.footer === 'function' ? c.footer(pageRows.value) : c.footer]))])]) : null,
      ])]),
      props.paginated ? h('nav', {class: 'bf-grid-pager', 'aria-label': `${label}: ${t.pagination}`}, [
        h('button', {type: 'button', disabled: !!props.loading || grid.page.value === 0, onClick: () => changeQuery({...query.value, page: grid.page.value - 1})}, [gridIcon('previous'), t.previous]),
        h('span', {role: 'status'}, t.page(grid.page.value + 1, grid.pages.value, grid.count.value)),
        h('button', {type: 'button', disabled: !!props.loading || grid.page.value + 1 >= grid.pages.value, onClick: () => changeQuery({...query.value, page: grid.page.value + 1})}, [gridIcon('next'), t.next]),
        h('label', [t.pageSize + ' ', h('select', {value: query.value.pageSize, disabled: props.loading, onChange: (e: Event) => {
          const input = e.currentTarget as HTMLSelectElement;
          changeQuery({...query.value, page: 0, pageSize: Number(input.value)});
          void nextTick(() => { input.value = String(query.value.pageSize); });
        }},
          [...new Set([10, 30, 50, 100, query.value.pageSize])].sort((a,b) => a-b).map(n => option(n)))]),
      ]) : null,
    ]);
  };
}

/** Clients attach Baft tokens and data-grid.css; setup is Vue-only. */
type BaseGrid = DataGridProps<object>;
const Grid = defineComponent({
  setup: setupGrid<object>,
  name: 'BaftDataGrid', inheritAttrs: false, emits: gridEvents,
  props: {
    rows: {type: Array as PropType<readonly object[]>, required: true},
    columns: {type: Array as PropType<readonly DataGridColumn<object>[]>, required: true},
    rowKey: {type: Function as PropType<BaseGrid['rowKey']>, required: true},
    locale: String as PropType<BaseGrid['locale']>, label: String, loading: Boolean, loadError: String, emptyText: String, loadingText: String,
    sortable: Boolean, filterable: Boolean, selectable: Boolean, paginated: Boolean, mode: String as PropType<NonNullable<BaseGrid['mode']>>,
    pageSize: Number,
    totalRows: Number,
    query: Object as PropType<BaftGridQuery>, selection: Object as PropType<BaftGridSelection>,
    onQueryChange: Function as PropType<NonNullable<BaseGrid['onQueryChange']>>,
    onSelectionChange: Function as PropType<NonNullable<BaseGrid['onSelectionChange']>>,
    configurable: Boolean,
    columnPreferences: Object as PropType<GridColumnPreferences>,
    onColumnPreferencesChange: Function as PropType<NonNullable<BaseGrid['onColumnPreferencesChange']>>,
    renderDetail: Function as PropType<NonNullable<BaseGrid['renderDetail']>>,
    detailRowDisabled: Function as PropType<NonNullable<BaseGrid['detailRowDisabled']>>,
    detailRowLabel: Function as PropType<NonNullable<BaseGrid['detailRowLabel']>>,
    expandedRow: Object,
    onExpandedRowChange: Function as PropType<NonNullable<BaseGrid['onExpandedRowChange']>>,
    tree: Object as PropType<DataGridTree<object>>,
    expandedKeys: [Object, Set] as PropType<ReadonlySet<BaftGridKey>>,
    onExpandedKeysChange: Function as PropType<NonNullable<BaseGrid['onExpandedKeysChange']>>,
    onExport: Function as PropType<NonNullable<BaseGrid['onExport']>>,
    exportFormats: Array as PropType<readonly string[]>,
    virtual: Object as PropType<NonNullable<BaseGrid['virtual']>>,
  },
});
// Vue stores the render component as an object. Restore its generic public constructor for TS consumers.
type GridListeners<T> = {
  [K in Exclude<keyof typeof gridEvents, 'update:expandedRow'> as `on${Capitalize<K>}`]?:
    (...args: Parameters<(typeof gridEvents)[K]>) => void;
} & {'onUpdate:expandedRow'?: (row: T | null) => void};
export const BaftDataGrid = Grid as unknown as {
  new<T extends object>(props: DataGridProps<T> & GridListeners<T> & VNodeProps & AllowedComponentProps):
    Omit<InstanceType<typeof Grid>, '$props'> & {
      $props: DataGridProps<T> & GridListeners<T> & VNodeProps & AllowedComponentProps;
    };
};
export const DataGrid = BaftDataGrid;
