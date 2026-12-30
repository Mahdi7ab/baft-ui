import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {comparisonTableModel, type BaftComparisonColumn, type BaftComparisonRow} from '../shared/comparison-table';
export type {BaftComparisonColumn, BaftComparisonRow, BaftComparisonValue} from '../shared/comparison-table';

@Component({selector: 'baft-comparison-table', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-comparison-table" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <strong class="bf-comparison-table__title" [attr.aria-hidden]="m.error ? null : 'true'">{{label()}}</strong>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <p class="bf-comparison-table__hint">{{m.text.scroll}}</p>
      <div class="bf-comparison-table__scroll" role="region" [attr.aria-label]="label()" tabindex="0"><table>
        <caption class="bf-visually-hidden">{{label()}}</caption><thead><tr><th scope="col">{{m.text.feature}}</th>
          @for (column of m.columns; track column.id) {<th scope="col"><bdi>{{column.label}}</bdi></th>}
        </tr></thead><tbody>@for (row of m.rows; track row.id) {<tr><th scope="row"><bdi>{{row.label}}</bdi></th>
          @for (cell of row.cells; track $index) {<td><bdi>{{cell}}</bdi></td>}</tr>}
        </tbody></table></div>
    }
  </section>`})
export class BaftComparisonTableComponent {
  readonly label = input.required<string>(); readonly columns = input.required<readonly BaftComparisonColumn[]>();
  readonly rows = input.required<readonly BaftComparisonRow[]>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => comparisonTableModel(this.columns(), this.rows(), this.locale()));
}
