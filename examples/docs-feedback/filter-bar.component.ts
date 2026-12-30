import {Component, signal} from '@angular/core';
import {BaftFilterBarComponent, type BaftActiveFilter} from '../../angular';

// Load styles/tokens.css and styles/filter-bar.css globally.
@Component({selector: 'app-filter-bar-demo', standalone: true, imports: [BaftFilterBarComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<baft-filter-bar label="فیلترهای فعال" locale="fa" [filters]="filters()"
    (remove)="remove($event)" (clear)="filters.set([])" />
    @if (!filters().length) { <button type="button" (click)="reset()">بازنشانی نمونه</button> }`})
export class FilterBarDemo {
  readonly filters = signal<readonly BaftActiveFilter[]>([
  {
    "id": "status",
    "label": "وضعیت",
    "value": "باز"
  },
  {
    "id": "region",
    "label": "منطقه",
    "value": "غرب"
  }
]);
  remove(id: string) {this.filters.update(current => current.filter(filter => filter.id !== id));}
  reset() {this.filters.set([{id: 'status', label: 'وضعیت', value: 'باز'}, {id: 'region', label: 'منطقه', value: 'غرب'}]);}
}
