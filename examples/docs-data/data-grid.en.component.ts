import {Component, computed, signal} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, type UiGridColumn} from '../../angular';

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
  imports: [BaftDataGridComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div style="display: flex; flex-wrap: wrap; gap: var(--ui-space-2)">
        <button app-button variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">Clear filter</button>
      </div>
      <p role="status">Source rows: {{ rows().length.toLocaleString('en') }}</p>
      <baft-data-grid
        label="Sample shipments"
        [rows]="rows()"
        [columns]="columns"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      />
    </div>
  `,
})
export class DataGridExampleComponent {
  readonly columns: readonly UiGridColumn<Shipment>[] = [
    {field: 'city', header: 'Destination city', width: 118},
    {field: 'status', header: 'Status', width: 90, filterable: false},
  ];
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
    this.query.set(defaultQuery());
  }
}
