import {Component} from '@angular/core';
import {BaftComparisonTableComponent, type BaftComparisonColumn, type BaftComparisonRow} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-comparison-table-example', standalone: true, imports: [BaftComparisonTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-comparison-table label="مقایسهٔ طرح‌ها" locale="fa" [columns]="columns" [rows]="rows" />`})
export default class ComparisonTableExampleComponent {
  readonly columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"پایه"},{"id":"pro","label":"حرفه‌ای"},{"id":"team","label":"تیمی"}];
  readonly rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"فضای ذخیره‌سازی","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"پشتیبانی ویژه","values":{"basic":false,"pro":true,"team":true}}];
}
