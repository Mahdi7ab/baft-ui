import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {histogramModel} from '../shared/histogram-chart';

@Component({selector: 'baft-histogram-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-histogram" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <div class="bf-histogram__graphic" aria-hidden="true"><div class="bf-histogram__bars">
        @for (bin of m.bins; track $index) {<i [style.block-size]="bin.height + '%'"></i>}
      </div><div class="bf-histogram__axis"><bdi>{{m.min}}</bdi><bdi>{{m.max}}</bdi></div></div>
      <details class="bf-histogram__data"><summary>{{m.text.details}}</summary><p>{{m.text.note}}</p>
        <div class="bf-histogram__table-wrap"><table><thead><tr><th scope="col">{{m.text.lower}}</th>
          <th scope="col">{{m.text.upper}}</th><th scope="col">{{m.text.count}}</th></tr></thead>
          <tbody>@for (bin of m.bins; track $index) {<tr><td><bdi>{{bin.lower}}</bdi></td><td><bdi>{{bin.upper}}</bdi></td><td><bdi>{{bin.count}}</bdi></td></tr>}</tbody>
        </table></div>
      </details>
    }
  </figure>`})
export class BaftHistogramChartComponent {
  readonly label = input.required<string>(); readonly values = input.required<readonly number[]>();
  readonly binCount = input(8); readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => histogramModel(this.values(), this.binCount(), this.locale()));
}
