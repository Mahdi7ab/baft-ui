import {Component, signal} from '@angular/core';
import {BaftBulkActionBarComponent} from '../../angular';

// Load styles/tokens.css, styles/action-bar.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-bulk-action-bar-en', standalone: true, imports: [BaftBulkActionBarComponent],
  template: `<div lang="en" dir="ltr" data-example="bulk-action-bar">
    <baft-bulk-action-bar [selectedCount]="count()" [totalCount]="5" locale="en" [actions]="actions"
      (action)="message.set('Archive requested')" (clear)="count.set(0); message.set('')"/>
    @if (message()) {<p role="status">{{message()}}</p>}
  </div>`})
export class BulkActionBarDemo {
  readonly count = signal(2);
  readonly message = signal('');
  readonly actions = [{id: 'archive', label: 'Archive', tone: 'primary' as const}];
}
