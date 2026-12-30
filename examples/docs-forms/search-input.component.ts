import {Component, computed, signal} from '@angular/core';
import {BaftSearchInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-search-input-example', standalone: true, imports: [BaftSearchInputComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-search-input label="جست‌وجوی سفارش" locale="fa" placeholder="شماره سفارش" hint="برای پاک کردن جست‌وجو، کلید گریز را بزنید."
    [value]="query()" (valueChange)="query.set($event)" />
    @if (results().length) {<ul>@for (order of results(); track order) {<li><bdi>{{order}}</bdi></li>}</ul>}
    @else {<p role="status">سفارشی پیدا نشد.</p>}`})
export default class SearchInputExampleComponent {
  readonly query = signal('');
  private readonly orders = ["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"];
  readonly results = computed(() => this.orders.filter(order => order.includes(this.query().trim())));
}
