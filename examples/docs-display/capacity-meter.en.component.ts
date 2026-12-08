import {Component} from '@angular/core';
import {BaftCapacityMeterComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-capacity-meter-demo',
  standalone: true,
  imports: [BaftCapacityMeterComponent],
  template: `
    <div lang="en" dir="ltr" data-example="capacity-meter">
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="Ready-to-ship shelving (parcels)" [value]="72" [max]="120" />
        <baft-capacity-meter label="Courier pickup area (parcels)" [value]="48" [max]="48" />
      </div>
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>
    </div>
  `,
})
export class CapacityMeterDemoComponent {}
