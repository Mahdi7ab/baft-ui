import {Component, computed, signal} from '@angular/core';
import {UiActionCardComponent} from '../../angular';

const number = new Intl.NumberFormat('en-US');

// Load styles/tokens.css globally in the host application. This example uses no icon font.
@Component({
  selector: 'app-docs-action-card-demo',
  standalone: true,
  imports: [UiActionCardComponent],
  template: `
    <div lang="en" dir="ltr" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-action-card
        title="Check whether order 1042 is ready for afternoon pickup"
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."
        icon=""
        (activated)="activate()"
      />
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>
    </div>
  `,
})
export class ActionCardDemo {
  private readonly checks = signal(0);
  readonly status = computed(() => this.checks() === 0 ? 'No check has been run yet.' :
    `All three packages are ready. Checks run: ${number.format(this.checks())}`);

  activate() {
    this.checks.update(count => count + 1);
  }
}
