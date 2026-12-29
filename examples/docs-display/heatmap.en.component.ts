import {Component, signal} from '@angular/core';
import {BaftHeatmapComponent, type BaftHeatmapCell} from '../../angular';

// Load styles/tokens.css and styles/heatmap.css globally.
@Component({
  selector: 'app-docs-heatmap-demo', standalone: true, imports: [BaftHeatmapComponent],
  template: `
    <div lang="en" dir="ltr" data-example="heatmap">
      <baft-heatmap label="Orders by shift" locale="en" [columns]="columns" [rows]="rows" [interactive]="true" (cellClick)="cell.set($event)"/>
      <p role="status">{{cell() ? cell()!.row + ' · ' + cell()!.column + ': ' + cell()!.formattedValue : 'Select a cell.'}}</p>
    </div>
  `,
})
export class HeatmapDemo {
  readonly columns = ['Saturday', 'Sunday', 'Monday', 'Tuesday'];
  readonly rows = [{label: 'Morning', values: [4, 8, 12, 7]}, {label: 'Evening', values: [9, 5, null, 15]}];
  readonly cell = signal<BaftHeatmapCell | undefined>(undefined);
}
