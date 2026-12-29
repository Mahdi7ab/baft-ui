import {Component, signal} from '@angular/core';
import {BaftPaginationComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-pagination-demo', standalone: true, imports: [BaftPaginationComponent],
  template: `<div lang="fa" dir="rtl" data-example="pagination">
    <baft-pagination label="صفحهٔ نتایج" [page]="value()" [totalPages]="20" (pageChange)="value.set($event)"/>

  </div>`})
export class PaginationDemo { readonly value = signal(5); }
