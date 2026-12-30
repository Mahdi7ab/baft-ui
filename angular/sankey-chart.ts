import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {sankeyModel, type BaftFlowNode, type BaftFlowLink} from '../shared/sankey-chart';
export type {BaftFlowNode, BaftFlowLink} from '../shared/sankey-chart';

@Component({selector: 'baft-sankey-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-flow" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error !== null) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <p class="bf-flow__total">{{m.text.total}} <bdi>{{m.total}}</bdi></p>
      <div class="bf-flow__scroll" role="region" [attr.aria-label]="label()" tabindex="0">
        <div class="bf-flow__diagram" [style.block-size]="m.height / 16 + 'rem'">
          <div class="bf-flow__labels">@for (n of m.left; track n.id) {<div class="bf-flow__label" [attr.title]="n.label"
            [style.inset-block-start.%]="n.top" [style.block-size.%]="n.band"><span><bdi>{{n.label}}</bdi></span></div>}</div>
          <svg class="bf-flow__plot" [attr.viewBox]="'0 0 100 ' + m.height" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            @for (r of m.ribbons; track $index) {<path class="bf-flow__ribbon" [attr.data-series]="r.sourceIndex % 6" [attr.d]="r.path"/>}
            @for (n of m.left; track n.id) {<rect class="bf-flow__node" [attr.data-series]="n.index % 6" x="0" [attr.y]="n.start" width="1.5" [attr.height]="n.size"/>}
            @for (n of m.right; track n.id) {<rect class="bf-flow__target" x="98.5" [attr.y]="n.start" width="1.5" [attr.height]="n.size"/>}
          </svg>
          <div class="bf-flow__labels">@for (n of m.right; track n.id) {<div class="bf-flow__label" [attr.title]="n.label"
            [style.inset-block-start.%]="n.top" [style.block-size.%]="n.band"><span><bdi>{{n.label}}</bdi></span></div>}</div>
        </div>
      </div>
      <p class="bf-flow__hint">{{m.text.scroll}}</p>
      <details><summary>{{m.text.details}}</summary><div class="bf-flow__table" role="region" [attr.aria-label]="m.text.details" tabindex="0">
        <table><thead><tr>@for (t of headings(m); track $index) {<th scope="col">{{t}}</th>}</tr></thead>
          <tbody>@for (r of m.rows; track $index) {<tr><th scope="row"><bdi>{{r.source}}</bdi></th><td><bdi>{{r.target}}</bdi></td><td><bdi>{{r.value}}</bdi></td></tr>}</tbody>
        </table></div></details>
    }
  </figure>`})
export class BaftSankeyChartComponent {
  readonly label = input.required<string>(); readonly sources = input.required<readonly BaftFlowNode[]>();
  readonly targets = input.required<readonly BaftFlowNode[]>(); readonly links = input.required<readonly BaftFlowLink[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => sankeyModel(this.sources(), this.targets(), this.links(), this.locale()));
  protected headings(m: ReturnType<typeof sankeyModel>) {return [m.text.source, m.text.target, m.text.value];}
}
