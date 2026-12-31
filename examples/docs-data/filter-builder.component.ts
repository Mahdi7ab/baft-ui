import {Component, signal} from '@angular/core';
import {BaftFilterBuilderComponent, type BaftFilterExpression, type BaftFilterField} from '../../angular';
// Load styles/tokens.css and styles/filter-builder.css globally.
@Component({selector: 'app-filter-builder-example', standalone: true, imports: [BaftFilterBuilderComponent],
  template: `<div lang="fa" dir="rtl"><baft-filter-builder label="فیلتر سفارش‌ها" locale="fa" dir="rtl" [fields]="fields"
    [value]="value()" (valueChange)="value.set($event); applied.set(false)" (apply)="applied.set(true)"/>
    @if (applied()) {<p role="status">فیلتر اعمال شد.</p>}</div>`})
export class FilterBuilderExampleComponent {
  readonly fields: readonly BaftFilterField[] = [{id: 'city', label: 'شهر', type: 'text'}, {id: 'count', label: 'تعداد', type: 'number'}];
  readonly value = signal<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'تهران'}]});
  readonly applied = signal(false);
}
