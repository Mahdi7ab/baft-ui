import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, input, output, signal, viewChild} from '@angular/core';
import {heatmapModel, type BaftHeatmapCell, type BaftHeatmapRow} from '../shared/heatmap';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftHeatmapCell, BaftHeatmapOptions, BaftHeatmapRow} from '../shared/heatmap';

@Component({
  selector: 'baft-heatmap', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let m = model();
    <figure class="bf-heatmap">
      <figcaption><strong>{{label()}}</strong>@if (description()) { <span>{{description()}}</span> }</figcaption>
      @if (!m.hasValues) { <p>{{m.text.empty}}</p> } @else {
        @if (scrollable()) { <p class="bf-heatmap-hint">{{m.text.scroll}}</p> }
        <div #scroll class="bf-heatmap-scroll" [attr.tabindex]="scrollable() ? 0 : null"
          [attr.role]="scrollable() ? 'region' : null" [attr.aria-label]="scrollable() ? m.text.region : null">
          <table><caption class="bf-heatmap-sr">{{label()}}</caption>
            <thead><tr><th scope="col">{{m.text.row}}</th>@for (column of columns(); track $index) { <th scope="col"><bdi>{{column}}</bdi></th> }</tr></thead>
            <tbody>@for (row of m.data; track $index) {
              <tr><th scope="row"><bdi>{{row.label}}</bdi></th>@for (cell of row.cells; track $index) {
                <td [attr.data-level]="cell?.level ?? null">
                  @if (cell) {
                    @if (interactive()) { <button type="button" [attr.aria-label]="cell.label" (click)="cellClick.emit(cell.point)"><bdi>{{cell.point.formattedValue}}</bdi></button> }
                    @else { <bdi>{{cell.point.formattedValue}}</bdi> }
                  } @else { <span aria-hidden="true">—</span><span class="bf-heatmap-sr">{{m.text.missing}}</span> }
                </td>
              }</tr>
            }</tbody>
          </table>
        </div>
        <div class="bf-heatmap-legend"><span>{{m.text.low}} <bdi>{{m.low}}</bdi></span>
          <span class="bf-heatmap-scale" aria-hidden="true">@for (n of [0,1,2,3,4]; track n) { <i [attr.data-level]="n"></i> }</span>
          <span>{{m.text.high}} <bdi>{{m.high}}</bdi></span>
        </div>
      }
    </figure>
  `,
})
export class BaftHeatmapComponent {
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  protected readonly scrollable = signal(false);
  constructor() {
    afterRenderEffect(onCleanup => {
      const element = this.scroll()?.nativeElement;
      if (element) onCleanup(observeScrollOverflow(element, value => this.scrollable.set(value)));
      else this.scrollable.set(false);
    });
  }
  readonly label = input.required<string>();
  readonly description = input<string>();
  readonly columns = input.required<readonly string[]>();
  readonly rows = input.required<readonly BaftHeatmapRow[]>();
  readonly min = input<number>();
  readonly max = input<number>();
  readonly locale = input('fa');
  readonly interactive = input(false);
  readonly cellClick = output<BaftHeatmapCell>();
  protected readonly model = computed(() => heatmapModel({label: this.label(), columns: this.columns(), rows: this.rows(),
    min: this.min(), max: this.max(), locale: this.locale()}));
}
