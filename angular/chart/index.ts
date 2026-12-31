import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, input, linkedSignal, output, signal, viewChild, type Signal} from '@angular/core';
import {buildChart, chartBarMin, chartPlotMin, chartPosition, chartPointLabel, defaultChartLocale, defaultChartType, type BaftChartPoint, type BaftChartSeries, type BaftChartType} from '../../shared/chart';
import {observeScrollOverflow} from '../../shared/scroll';

import {chartInteraction, handleChartInput, type ChartInteraction, type ChartInput} from '../../shared/chart/interaction';

export type {BaftChartOptions, BaftChartPoint, BaftChartSeries, BaftChartType} from '../../shared/chart';

@Component({
  selector: 'baft-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let data = chart();
    @let view = interaction();
    @let tooltip = view.tooltip;
    <figure class="bf-chart" [attr.data-type]="data.type" [attr.data-animated]="animated() || null" [attr.lang]="locale()" [attr.dir]="dir()">
      <figcaption class="bf-chart-caption">
        <strong>{{label()}}</strong>
        @if (description()) { <span>{{description()}}</span> }
      </figcaption>
      @if (data.empty !== null) {
        <p class="bf-chart-empty">{{data.empty}}</p>
      } @else {
        @if (scrollable()) { <p class="bf-chart-scroll-hint">{{data.text.scroll}}</p> }
        <div #scroll class="bf-chart-scroll" [attr.tabindex]="scrollable() ? 0 : null"
          [attr.role]="scrollable() ? 'region' : null" [attr.aria-label]="scrollable() ? data.text.plot : null">
        <div class="bf-chart-layout" [attr.aria-hidden]="interactive() ? null : true"
          [style.--bf-chart-min-width]="plotMin(data)"
          [style.--bf-chart-min-height]="data.horizontal ? barMin(data.categoryTicks.length, data.type === 'stacked-bar' ? 1 : data.columns.length) : null">
          @if (!data.radial) {
            <div class="bf-chart-axis-y" aria-hidden="true">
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
            @for (kind of [data.type]; track kind) {
              <svg [attr.viewBox]="data.viewBox" [attr.preserveAspectRatio]="data.radial ? 'xMidYMid meet' : 'none'"
                [attr.focusable]="interactive() ? null : 'false'" [attr.role]="interactive() ? 'group' : null"
                [attr.aria-hidden]="interactive() ? null : true" [attr.aria-label]="interactive() ? label() : null"
                (pointerover)="handle('over', $event)" (pointerout)="handle('out', $event)" (focusin)="handle('focus', $event)"
                (focusout)="handle('blur', $event)" (click)="handle('click', $event)" (keydown)="handle('key', $event)">
                @for (mark of data.marks; track mark.datum?.key ?? $index) {
                  @let datum = interactive() || showTooltip() ? mark.datum : undefined;
                  @let hit = datum && (datum.hitPath ?? (mark.kind === 'dot' ? mark.path : undefined));
                  @let direct = hit ? undefined : datum;
                  <path [attr.data-mark]="mark.kind" [attr.data-color]="mark.color" [attr.d]="mark.path"
                    [attr.data-active]="datum && view.active === datum.key ? true : null"
                    [attr.data-selected]="datum && view.selected === datum.key ? true : null"
                    [attr.data-chart-point]="direct?.key" [attr.role]="direct && interactive() ? 'button' : null"
                    [attr.tabindex]="direct && interactive() ? (view.tabStop === direct.key ? 0 : -1) : null" [attr.aria-hidden]="direct && interactive() ? null : true"
                    [attr.aria-label]="direct && interactive() ? pointLabel(direct.point) : null"
                    [attr.aria-pressed]="direct && interactive() ? view.selected === direct.key : null" [attr.data-has-hit]="hit ? true : null">
                    @if (!hit && !showTooltip() && mark.datum; as nativeDatum) { <title>{{pointLabel(nativeDatum.point)}}</title> }
                  </path>
                  @if (hit && datum) {
                    <path class="bf-chart-hit" [attr.d]="hit" [attr.data-chart-point]="datum.key"
                      [attr.role]="interactive() ? 'button' : null" [attr.tabindex]="interactive() ? (view.tabStop === datum.key ? 0 : -1) : null"
                      [attr.aria-hidden]="interactive() ? null : true" [attr.aria-label]="interactive() ? pointLabel(datum.point) : null"
                      [attr.aria-pressed]="interactive() ? view.selected === datum.key : null">
                      @if (!showTooltip()) { <title>{{pointLabel(datum.point)}}</title> }
                    </path>
                  }
                }
              </svg>
            }
            @if (tooltip) {
              <div class="bf-chart-tooltip" aria-hidden="true" [attr.data-below]="tooltip.y < 30 || null"
                [style.--bf-chart-tooltip-x]="position(tooltip.x)" [style.--bf-chart-tooltip-y]="position(tooltip.y)">
                <strong><bdi>{{tooltip.point.category}}</bdi></strong>
                <span><bdi>{{tooltip.point.series}}</bdi><bdi>{{tooltip.point.formattedValue}}{{tooltip.point.share ? ' · ' + tooltip.point.share : ''}}</bdi></span>
              </div>
            }
          </div>
          @if (!data.radial) {
            <div class="bf-chart-axis-x" aria-hidden="true" [style.--bf-chart-category-count]="data.categoryTicks.length">
              @for (tick of data.horizontal ? data.ticks : data.categoryTicks; track $index) {
                <span [title]="tick.text" [style.inset-inline-start]="data.horizontal ? position(tick.position) : null">{{tick.text}}</span>
              }
            </div>
          }
        </div>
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
          @if (tableScrollable()) { <p class="bf-chart-scroll-hint">{{data.text.tableScroll}}</p> }
          <div #tableScroll class="bf-chart-table-wrap" [attr.tabindex]="tableScrollable() ? 0 : null"
            [attr.role]="tableScrollable() ? 'region' : null" [attr.aria-label]="tableScrollable() ? label() + ' · ' + data.text.table : null">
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
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  private readonly tableScroll = viewChild<ElementRef<HTMLElement>>('tableScroll');
  protected readonly scrollable = signal(false);
  protected readonly tableScrollable = signal(false);
  constructor() {
    afterRenderEffect(onCleanup => {
      const element = this.scroll()?.nativeElement;
      if (element) onCleanup(observeScrollOverflow(element, value => this.scrollable.set(value)));
      else this.scrollable.set(false);
    });
    afterRenderEffect(onCleanup => {
      const element = this.tableScroll()?.nativeElement;
      if (element) onCleanup(observeScrollOverflow(element, value => this.tableScrollable.set(value)));
      else this.tableScrollable.set(false);
    });
  }
  readonly label = input.required<string>();
  readonly description = input<string>();
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly BaftChartSeries[]>();
  readonly type = input<BaftChartType>(defaultChartType);
  readonly locale = input(defaultChartLocale);
  readonly dir = input<'rtl' | 'ltr'>();
  readonly emptyMessage = input<string>();
  readonly showTooltip = input(false);
  readonly interactive = input(false);
  readonly animated = input(false);
  readonly pointClick = output<BaftChartPoint>();
  private readonly state = linkedSignal({
    source: this.interactive,
    computation: (): ChartInteraction | undefined => undefined,
  });
  protected readonly pointLabel = chartPointLabel;
  protected readonly interaction = computed(() => chartInteraction(this.chart(), this.state(), this.interactive(), this.showTooltip()));
  protected handle(input: ChartInput, event: Event) {
    const next = handleChartInput(this.chart(), this.state(), this.interactive(), this.showTooltip(), input, event);
    if (!next) return;
    this.state.set(next.state);
    if (next.point) this.pointClick.emit(next.point);
  }
  protected readonly barMin = chartBarMin;
  protected readonly plotMin = chartPlotMin;
  protected readonly position = chartPosition;
  protected readonly chart: Signal<ReturnType<typeof buildChart>> = computed(() => buildChart({label: this.label(), categories: this.categories(), series: this.series(),
    type: this.type(), locale: this.locale(), emptyMessage: this.emptyMessage()}));
}
