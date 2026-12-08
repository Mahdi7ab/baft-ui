import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiGlobalSearchComponent, type SearchGroup, type SearchSelection} from '../../angular';
import {normalizeText} from '../../grid/core';

const catalog: readonly SearchGroup[] = [
  {id: 'orders', label: 'Orders', results: [
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},
  ]},
  {id: 'warehouses', label: 'Warehouses', results: [
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},
  ]},
];

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-global-search-demo',
  standalone: true,
  imports: [UiGlobalSearchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [`
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
    [data-example="global-search"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }
  `],
  template: `
    <div lang="en" dir="ltr" data-example="global-search">
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>
      <div #search (keydown.escape)="closeWithEscape($event)">
        <app-global-search clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" [query]="query()" [groups]="groups()" [open]="open()"
          prompt="Enter a recipient, warehouse, or order number."
          emptyLabel="No results found. Try another name or number."
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />
      </div>
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {
        Selected result: {{ selected.result.label }} — {{ selected.result.detail }}
      }</p>
    </div>
  `,
})
export class GlobalSearchDemo {
  private readonly search = viewChild.required<ElementRef<HTMLDivElement>>('search');
  readonly query = signal('');
  readonly open = signal(true);
  readonly selection = signal<SearchSelection | null>(null);
  readonly groups = computed(() => {
    const term = normalizeText(this.query().trim());
    return catalog.map(group => ({...group, results: group.results.filter(result =>
      normalizeText(`${result.label} ${result.detail}`).includes(term))}));
  });

  updateQuery(value: string) {
    this.query.set(value);
    // The clear button disappears with the query. Return focus to the input first.
    if (!value) this.focusField();
  }

  selectResult(value: SearchSelection) {
    this.selection.set(value);
    this.focusField();
    this.open.set(false);
  }

  closeWithEscape(event: Event) {
    event.preventDefault();
    this.focusField();
    this.open.set(false);
  }

  private focusField() {
    this.search().nativeElement.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
  }
}
