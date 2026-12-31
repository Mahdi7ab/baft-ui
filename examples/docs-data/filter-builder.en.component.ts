import {Component, signal} from '@angular/core';
import {BaftFilterBuilderComponent, type BaftFilterExpression, type BaftFilterField} from '../../angular';
// Load styles/tokens.css and styles/filter-builder.css globally.
@Component({selector: 'app-filter-builder-example', standalone: true, imports: [BaftFilterBuilderComponent],
  template: `<div lang="en" dir="ltr"><baft-filter-builder label="Order filters" locale="en" dir="ltr" [fields]="fields"
    [value]="value()" (valueChange)="value.set($event); applied.set(false)" (apply)="applied.set(true)"/>
    @if (applied()) {<p role="status">Filters applied.</p>}</div>`})
export class FilterBuilderExampleComponent {
  readonly fields: readonly BaftFilterField[] = [{id: 'city', label: 'City', type: 'text'}, {id: 'count', label: 'Count', type: 'number'}];
  readonly value = signal<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'Tehran'}]});
  readonly applied = signal(false);
}
