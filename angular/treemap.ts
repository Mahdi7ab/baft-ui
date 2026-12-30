import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {treemapModel, type BaftTreemapNode} from '../shared/treemap';
export type {BaftTreemapNode} from '../shared/treemap';

@Component({selector: 'baft-treemap', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-treemap" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (m.error === null) {<span>{{m.text.total}} <bdi>{{m.total}}</bdi></span>}</figcaption>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else {
      @if (m.hasArea) {<div class="bf-treemap__plot" aria-hidden="true">
        @for (tile of m.tiles; track tile.id) {<div class="bf-treemap__tile" [attr.data-tone]="tile.tone"
          [attr.title]="tile.path + ': ' + tile.value" [style.left.%]="tile.left" [style.top.%]="tile.top"
          [style.width.%]="tile.width" [style.height.%]="tile.height">
          <span class="bf-treemap__label" dir="auto"><strong>{{tile.label}}</strong><small><bdi>{{tile.value}}</bdi></small></span>
        </div>}
      </div>} @else {<p>{{m.text.empty}}</p>}
      @if (m.rows.length) {<details><summary>{{m.text.details}}</summary>
        <table><thead><tr><th scope="col">{{m.text.name}}</th><th scope="col">{{m.text.value}}</th><th scope="col">{{m.text.share}}</th></tr></thead>
          <tbody>@for (row of m.rows; track row.id) {<tr><th scope="row" [attr.aria-label]="row.path"
            [style.padding-inline-start]="(row.depth > 4 ? 4 : row.depth) * 0.5 + 'rem'">{{row.label}}</th>
            <td><bdi>{{row.value}}</bdi></td><td><bdi>{{row.share}}</bdi></td></tr>}</tbody></table>
      </details>}
    }
  </figure>`})
export class BaftTreemapComponent {
  readonly label = input.required<string>(); readonly nodes = input.required<readonly BaftTreemapNode[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => treemapModel(this.nodes(), this.locale()));
}
