import {Component, signal} from '@angular/core';
import {BaftBulkActionBarComponent} from '../../angular';

// Load styles/tokens.css, styles/action-bar.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-bulk-action-bar-fa', standalone: true, imports: [BaftBulkActionBarComponent],
  template: `<div lang="fa" dir="rtl" data-example="bulk-action-bar">
    <baft-bulk-action-bar [selectedCount]="count()" [totalCount]="5" locale="fa" [actions]="actions"
      (action)="message.set('درخواست بایگانی ثبت شد')" (clear)="count.set(0); message.set('')"/>
    @if (message()) {<p role="status">{{message()}}</p>}
  </div>`})
export class BulkActionBarDemo {
  readonly count = signal(2);
  readonly message = signal('');
  readonly actions = [{id: 'archive', label: 'بایگانی', tone: 'primary' as const}];
}
