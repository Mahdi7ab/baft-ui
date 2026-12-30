import {Component, signal} from '@angular/core';
import {BaftFilterBarComponent, type BaftActiveFilter} from '../../angular';

// Load styles/tokens.css and styles/filter-bar.css globally.
@Component({selector: 'app-filter-bar-demo', standalone: true, imports: [BaftFilterBarComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `<baft-filter-bar label="Active filters" locale="en" [filters]="filters()"
    (remove)="remove($event)" (clear)="filters.set([])" />
    @if (!filters().length) { <button type="button" (click)="reset()">Reset example</button> }`})
export class FilterBarDemo {
  readonly filters = signal<readonly BaftActiveFilter[]>([
  {
    "id": "status",
    "label": "Status",
    "value": "Open"
  },
  {
    "id": "region",
    "label": "Region",
    "value": "West"
  }
]);
  remove(id: string) {this.filters.update(current => current.filter(filter => filter.id !== id));}
  reset() {this.filters.set([{id: 'status', label: 'Status', value: 'Open'}, {id: 'region', label: 'Region', value: 'West'}]);}
}
