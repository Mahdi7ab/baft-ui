import {Component, signal} from '@angular/core';
import {BaftHeatmapComponent, type BaftHeatmapCell} from '../../angular';

// Load styles/tokens.css and styles/heatmap.css globally.
@Component({
  selector: 'app-docs-heatmap-demo', standalone: true, imports: [BaftHeatmapComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="heatmap">
      <baft-heatmap label="سفارش‌ها بر اساس نوبت" [columns]="columns" [rows]="rows" [interactive]="true" (cellClick)="cell.set($event)"/>
      <p role="status">{{cell() ? cell()!.row + ' · ' + cell()!.column + ': ' + cell()!.formattedValue : 'یک خانه را انتخاب کنید.'}}</p>
    </div>
  `,
})
export class HeatmapDemo {
  readonly columns = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'];
  readonly rows = [{label: 'صبح', values: [4, 8, 12, 7]}, {label: 'عصر', values: [9, 5, null, 15]}];
  readonly cell = signal<BaftHeatmapCell | undefined>(undefined);
}
