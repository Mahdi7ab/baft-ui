import {Component, computed, signal} from '@angular/core';
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.
@Component({
  selector: 'app-docs-chart-demo',
  standalone: true,
  imports: [BaftChartComponent, UiSelectDirective],
  template: `
    <div class="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">
      <label>
        Chart type
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">Column</option>
          <option value="bar">Horizontal bar</option>
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="stacked-column">Stacked column</option>
          <option value="stacked-bar">Stacked horizontal bar</option>
          <option value="step">Step line</option>
          <option value="pie">Pie</option>
          <option value="donut">Donut</option>
        </select>
      </label>
      <fieldset class="ref-docs-chart-controls">
        <legend>Chart behavior</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> Show tooltips</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> Allow point selection</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> Animate chart</label>
      </fieldset>
      <baft-chart [label]="label()" locale="en-US" description="Sample data · Order count"
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p class="ref-docs-chart-status" role="status">
        @if (lastPoint(); as point) {
          Last point activated: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          To select a point, tap or click it, or press Tab to focus it and then press Enter.
        } @else { Point selection is off. }
      </p>
    </div>
  `,
})
export class ChartDemoComponent {
  readonly categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];
  readonly series = [
    {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},
    {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
  ];
  readonly stackedSeries = [
    {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
    {label: 'Pending', values: [6, 9, 3, 10, 7, 6]},
  ];
  readonly type = signal<BaftChartType>('column');
  readonly stacked = computed(() => this.type() === 'stacked-column' || this.type() === 'stacked-bar');
  readonly showTooltip = signal(true);
  readonly interactive = signal(true);
  readonly animated = signal(true);
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year');

  setType(event: Event) {
    this.lastPoint.set(undefined);
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);
  }
}
