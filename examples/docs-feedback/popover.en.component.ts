import {Component, signal} from '@angular/core';
import {BaftPopoverComponent} from '../../angular';

// Load styles/tokens.css and styles/popover.css globally.
@Component({
  selector: 'app-popover-demo', standalone: true, imports: [BaftPopoverComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `<baft-popover panelId="shipping-information" triggerLabel="Shipping information" title="Delivery window" locale="en">
    <p>Delivery is available from 9 AM to noon.</p>
    <button type="button" class="bf-popover__close" (click)="reviewed.set(true)">Mark as reviewed</button>
    @if (reviewed()) { <p role="status">Reviewed.</p> }
  </baft-popover>`,
})
export class PopoverDemo {
  readonly reviewed = signal(false);
}
