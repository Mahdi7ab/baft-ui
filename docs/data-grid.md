# Baft Data Grid

`BaftDataGrid` (React and Vue) and `BaftDataGridComponent` / `<baft-data-grid>` (Angular) are the full grid. Existing `DataGrid`, `UiDataGridComponent` and `<app-data-grid>` consumers need not migrate. A plain grid does not show query or selection controls. Load the Baft tokens and grid stylesheet in React; Angular includes the grid stylesheet. In Vue, load `styles/vue.css`.

## Start local, then switch the data owner

```tsx
<BaftDataGrid rows={orders} rowKey={order => order.id} columns={[
  { field: 'id', header: 'شماره' },
  { field: 'price', header: 'مبلغ', value: order => order.price,
    render: order => currency.format(order.price) },
]} sortable filterable paginated pageSize={20} selectable configurable />
```

```html
<baft-data-grid [rows]="orders" [columns]="columns" [rowKey]="orderKey"
  [sortable]="true" [filterable]="true" [paginated]="true" [selectable]="true"
  [configurable]="true" [(query)]="query" [(selection)]="selection" />
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { BaftDataGrid, defaultQuery, type BaftGridSelection } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

const orders = [{ id: 1024, price: 58000 }, { id: 1025, price: 42000 }]
const columns = [{ field: 'id', header: 'شماره' }, { field: 'price', header: 'مبلغ' }]
const query = ref(defaultQuery(20))
const selection = ref<BaftGridSelection>({ all: false, keys: [] })
</script>

<template>
  <BaftDataGrid v-model:query="query" v-model:selection="selection"
    :rows="orders" :columns="columns" :row-key="order => order.id"
    sortable filterable paginated selectable configurable />
</template>
```

`value` is the data accessor, independent of how a cell looks. Column filters combine with AND; sorting cycles ascending, descending, unsorted. Pages start at zero. Initialize controlled state with `defaultQuery(20)`. For remote data use `mode="server"`, supply only the fetched page and its **filtered total** in `totalRows`, and handle `onQueryChange` (React), `queryChange` (Angular), or `update:query` (Vue). Fetch the initial page too. Ignore superseded responses. No HTTP client is embedded; `toRrgRequest(query)` adapts a request for existing RRG endpoints.

## Selection and column preferences

A selection `{all: false, keys: [12]}` includes order 12. `{all: true, keys: [12]}` means **every row matching the current filters except 12**, not every row in storage. Use stable, unique keys of consistent type. For bulk writes send the filter snapshot and selection together and recheck permissions on the server. Reset controlled selection when switching datasets. A page checkbox operates on that page, not the entire result.

`columnPreferences` holds `hidden`, `order`, `widths` (pixels) and `pinned` (`start`, `end`, or `null`). All adapters report changes; the application decides whether and where to persist preferences. In Vue, `v-model:columnPreferences` binds the preferences, and the `footer` slot receives the current page `rows`. Logical start follows the host direction. The last visible column cannot be hidden. Footer values are outside body rows: compute a **page total** from page data or supply a labelled **full-result total** from your server; they are not interchangeable.

## Hierarchy and viewport

Set `tree.parentKey` to read parent identity from flat rows. Null/undefined means root. For on-demand children, supply `hasChildren` and `loadChildren(parent)` returning a promise of flat rows with their parent key populated. Keep the row array and loader stable between unrelated renders. Paging counts **roots**; a branch stays on its root’s page. Local filters retain ancestors of loaded matches. A remote search across unloaded children must be implemented by the data owner. A tree node is a data row; a detail panel is extra content for a row, not another node.

For long, uniformly sized rows set `virtual={{ rowHeight: 48, viewportHeight: 360, overscan: 3 }}` (Angular: `[virtual]="viewport"`; Vue: `:virtual="viewport"`). The grid renders a window plus spacers. Use dimensions that fit the actual cell content. An open variable-height detail panel falls back to full-page rendering rather than guessing scroll offsets. The Vue adapter also disables windowing with a lazy tree loader because its loading and retry rows can change height.

## Keyboard use in forced colors

In forced-colors mode, sortable headers are underlined and row expand/collapse buttons have a visible border. A dashed system-color outline marks keyboard focus. Plain headers stay unadorned. These cues do not change column or row sizes.

## Export without confusing one page with the dataset

Connect `onExport` in React, `@export` in Vue, or `[exportable]="true"` and `(exportRequest)` in Angular. Scopes are `page`, `selected`, and `all`. A server page is not a complete export: use the supplied query and a separate paged source for `all` or `selected`. The source returns `{rows, hasMore}` and receives an `AbortSignal`. Pass only permitted, visible columns in display order, never the raw record schema.

```ts
const rows = await fetchExportRows(loadPage, query,
  {scope: 'selected', selection, rowKey: order => order.id}, controller.signal);
const csv = toCsv(rows, exportColumns);
// Optional: SheetJS is supplied by the host, not included in Baft's browser bundle.
const workbook = toXlsx(rows, exportColumns, await import('xlsx'));
```

CSV includes a UTF-8 BOM and escapes formula-like strings. XLSX preserves numbers and strings as typed cells. File download and server authorization remain with the application. See the order workbench for a working local CSV download.

## Drive-style list in Angular

Use `variant="list"` for the flat, 48px list presentation with row hover, focus and selection cues. With `selectable`, clicking a non-interactive cell toggles that row; use the checkboxes for keyboard selection. Clicks on controls inside cells do not change selection. The header checkbox and selection model keep their existing behavior. The regular presentation remains the default.

Pass `[rowActions]="actions"` with an `ng-template` (`let-row`) for the trailing action cell. Give icon-only buttons a row-specific accessible name. The host still owns the action and what happens after activation. For projected columns, `[filterable]="false"` hides that column's built-in search field without preventing an external filter from setting the same field in `query.filters`.

Use `locale="en"` for English grid controls (Persian is the default); set the surrounding `lang` and `dir` independently and supply translated headers, cell contents, and any custom messages.
