import {ChangeDetectionStrategy, Component, computed, input, type Signal} from '@angular/core';
import {buildChart, chartBarMin, chartPosition, defaultChartLocale, defaultChartType, type BaftChartSeries, type BaftChartType} from '../../shared/chart';

export type {BaftChartOptions, BaftChartSeries, BaftChartType} from '../../shared/chart';

@Component({
  selector: 'baft-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let data = chart();
    <figure class="bf-chart" [attr.data-type]="data.type" [attr.dir]="dir()">
      <figcaption class="bf-chart-caption">
        <strong>{{label()}}</strong>
        @if (description()) { <span>{{description()}}</span> }
      </figcaption>
      @if (data.empty !== null) {
        <p class="bf-chart-empty">{{data.empty}}</p>
      } @else {
        <div class="bf-chart-layout" aria-hidden="true"
          [style.--bf-chart-min-height]="data.horizontal ? barMin(data.categoryTicks.length) : null">
          @if (!data.radial) {
            <div class="bf-chart-axis-y">
              @for (tick of data.horizontal ? data.categoryTicks : data.ticks; track $index) {
                <span [title]="tick.text" [style.inset-block-start]="position(data.horizontal ? tick.position : 100 - tick.position)">{{tick.text}}</span>
              }
            </div>
          }
          <div class="bf-chart-plot">
            @for (tick of data.ticks; track $index) {
              <i class="bf-chart-gridline" [style.inset-inline-start]="data.horizontal ? position(tick.position) : null"
                [style.inset-block-end]="data.horizontal ? null : position(tick.position)"></i>
            }
            @if (!data.radial) {
              <i class="bf-chart-baseline" [style.inset-inline-start]="data.horizontal ? position(data.zero) : null"
                [style.inset-block-end]="data.horizontal ? null : position(data.zero)"></i>
            }
            <svg [attr.viewBox]="data.viewBox" [attr.preserveAspectRatio]="data.radial ? 'xMidYMid meet' : 'none'" focusable="false">
              @for (mark of data.marks; track $index) {
                <path [attr.data-mark]="mark.kind" [attr.data-color]="mark.color" [attr.d]="mark.path">
                  @if (mark.title) { <title>{{mark.title}}</title> }
                </path>
              }
            </svg>
          </div>
          @if (!data.radial) {
            <div class="bf-chart-axis-x">
              @for (tick of data.horizontal ? data.ticks : data.categoryTicks; track $index) {
                <span [title]="tick.text" [style.inset-inline-start]="position(tick.position)"
                  [style.max-inline-size]="data.horizontal ? null : position(100 / data.categoryTicks.length)">{{tick.text}}</span>
              }
            </div>
          }
        </div>
        <ul class="bf-chart-legend" role="list">
          @for (item of data.legend; track $index) {
            <li><i aria-hidden="true" [attr.data-color]="item.color" [attr.data-dashed]="item.dashed || null"></i>
              <bdi>{{item.label}}</bdi>
              @if (item.detail) { <bdi class="bf-chart-share">{{item.detail}}</bdi> }
            </li>
          }
        </ul>
      }
      @if (data.columns.length && data.rows.length) {
        <details class="bf-chart-data">
          <summary>{{data.text.table}}</summary>
          <div class="bf-chart-table-wrap">
            <table>
              <caption>{{label()}}</caption>
              <thead><tr><th scope="col">{{data.text.category}}</th>
                @for (column of data.columns; track $index) { <th scope="col"><bdi>{{column}}</bdi></th> }
              </tr></thead>
              <tbody>
                @for (row of data.rows; track $index) {
                  <tr><th scope="row"><bdi>{{row.label}}</bdi></th>
                    @for (cell of row.cells; track $index) { <td><bdi>{{cell.text}}</bdi></td> }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </details>
      }
    </figure>
  `,
})
export class BaftChartComponent {
  readonly label = input.required<string>();
  readonly description = input<string>();
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly BaftChartSeries[]>();
  readonly type = input<BaftChartType>(defaultChartType);
  readonly locale = input(defaultChartLocale);
  readonly dir = input<'rtl' | 'ltr'>();
  readonly emptyMessage = input<string>();
  protected readonly barMin = chartBarMin;
  protected readonly position = chartPosition;
  protected readonly chart: Signal<ReturnType<typeof buildChart>> = computed(() => buildChart({label: this.label(), categories: this.categories(), series: this.series(),
    type: this.type(), locale: this.locale(), emptyMessage: this.emptyMessage()}));
}
