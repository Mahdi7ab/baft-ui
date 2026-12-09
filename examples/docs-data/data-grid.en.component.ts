import {Component, computed, signal} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, UiGridColumnDirective} from '../../angular';

type Shipment = {id: number; city: string; status: string};

const sampleRows: readonly Shipment[] = [
  {id: 1, city: 'Tehran', status: 'Ready to ship'},
  {id: 2, city: 'Rasht', status: 'In transit'},
  {id: 3, city: 'Shiraz', status: 'Delivered'},
];
const emptyRows: readonly Shipment[] = [];

// Load styles/tokens.css globally. The Angular grid and button include their component styles.
@Component({
  selector: 'app-data-grid-example',
  standalone: true,
  imports: [BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],
  styles: [`
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-filters select { font: inherit; color: var(--ui-text); background: var(--ui-surface);
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }
    .list-filters select:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity svg { color: var(--ui-text-muted); flex: none; }
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  `],
  template: `
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div class="list-filters">
        <label>Status
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">
            <option value="">All statuses</option>
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }
          </select>
        </label>
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">Clear filter</button>
      </div>
      <p role="status">Source rows: {{ rows().length.toLocaleString('en') }}</p>
      <ng-template #actions let-row>
        <button type="button" class="list-action" [attr.aria-label]="'Shipment details for ' + row.city"
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
        </button>
      </ng-template>
      <baft-data-grid
        variant="list" locale="en" sortable selectable [rowActions]="actions"
        label="Sample shipments"
        [rows]="rows()"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="Destination city" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="Status" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>Shipment {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
      }</div>
    </div>
  `,
})
export class DataGridExampleComponent {
  private static nextId = 0;
  readonly detailsId = `baft-grid-example-details-${DataGridExampleComponent.nextId++}`;
  readonly statuses = sampleRows.map(row => row.status);
  readonly details = signal<Shipment | null>(null);

  toggleDetails(row: Shipment) {
    this.details.update(current => current === row ? null : row);
  }

  filterStatus(status: string) {
    this.details.set(null);
    this.query.update(query => ({...query, page: 0, filters: {...query.filters, status}}));
  }
  readonly rowKey = (row: Shipment) => row.id;
  readonly sourceEmpty = signal(false);
  readonly rows = computed(() => this.sourceEmpty() ? emptyRows : sampleRows);
  readonly query = signal<BaftGridQuery>(defaultQuery());
  readonly emptyText = computed(() => this.rows().length === 0
    ? 'The source has no shipments yet. Restore the sample data.'
    : 'No shipments match this filter. Change or clear the filter.');

  toggleSource() {
    this.sourceEmpty.update(empty => !empty);
    this.clearFilter();
  }

  clearFilter() {
    this.details.set(null);
    this.query.update(query => ({...query, page: 0, filters: {}}));
  }
}
