import {Component, computed, signal} from '@angular/core';
import {BaftSearchInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-search-input-example-en', standalone: true, imports: [BaftSearchInputComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-search-input label="Search orders" locale="en" placeholder="Order number" hint="Press Escape to clear the search."
    [value]="query()" (valueChange)="query.set($event)" />
    @if (results().length) {<ul>@for (order of results(); track order) {<li><bdi>{{order}}</bdi></li>}</ul>}
    @else {<p role="status">No matching orders.</p>}`})
export default class SearchInputEnglishExampleComponent {
  readonly query = signal('');
  private readonly orders = ["Order 1042","Order 1043","Order 1048"];
  readonly results = computed(() => this.orders.filter(order => order.includes(this.query().trim())));
}
