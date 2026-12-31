import {Component, signal} from '@angular/core';
import {BaftEmptyStateComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally.
@Component({
  selector: 'app-docs-empty-state-demo', standalone: true, imports: [BaftEmptyStateComponent],
  template: `
    <div lang="en" dir="ltr" data-example="empty-state">
      @if (created()) { <p role="status">Order created</p> }
      @else { <baft-empty-state title="No orders yet" description="Create an order to start tracking deliveries." [primary]="primary" (primaryAction)="created.set(true)"/> }
    </div>
  `,
})
export class EmptyStateDemo {
  readonly created = signal(false);
  readonly primary = {label: 'Create order'};
}
