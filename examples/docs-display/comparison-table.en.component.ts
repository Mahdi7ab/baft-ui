import {Component} from '@angular/core';
import {BaftComparisonTableComponent, type BaftComparisonColumn, type BaftComparisonRow} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-comparison-table-example-en', standalone: true, imports: [BaftComparisonTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-comparison-table label="Plan comparison" locale="en" [columns]="columns" [rows]="rows" />`})
export default class ComparisonTableEnglishExampleComponent {
  readonly columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"Basic"},{"id":"pro","label":"Pro"},{"id":"team","label":"Team"}];
  readonly rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"Storage","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"Priority support","values":{"basic":false,"pro":true,"team":true}}];
}
