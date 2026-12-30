import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {orgChartModel, type BaftOrgNode} from '../shared/org-chart';
export type {BaftOrgNode} from '../shared/org-chart';

@Component({selector: 'baft-org-chart', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-org" [attr.lang]="locale()" [attr.dir]="dir() || null" [attr.aria-label]="label()">
    <strong class="bf-org__title">{{label()}}</strong>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else if (!m.roots.length) {<p>{{m.text.empty}}</p>} @else {
      <div class="bf-org__scroll" role="region" [attr.aria-label]="label()" tabindex="0">
        <ul class="bf-org__roots" role="list"><ng-container [ngTemplateOutlet]="branch" [ngTemplateOutletContext]="{$implicit: m.roots}"/></ul>
      </div><p class="bf-org__hint">{{m.text.scroll}}</p>
    }
    <ng-template #branch let-nodes>
      @for (node of nodes; track node.id) {<li>
        @if (selectable()) {<button type="button" class="bf-org__card" [disabled]="!!node.disabled"
          [attr.aria-pressed]="selectedId() === node.id" (click)="nodeSelect.emit(node.id)">
          <strong>{{node.name}}</strong>@if (node.role) {<span>{{node.role}}</span>}</button>}
        @else {<div class="bf-org__card"><strong>{{node.name}}</strong>@if (node.role) {<span>{{node.role}}</span>}</div>}
        @if (node.children.length) {<details [attr.open]="node.depth < defaultExpandedDepth() ? '' : null">
          <summary>{{node.reports}}</summary><ul class="bf-org__children" role="list">
            <ng-container [ngTemplateOutlet]="branch" [ngTemplateOutletContext]="{$implicit: node.children}"/>
          </ul></details>}
      </li>}
    </ng-template>
  </section>`})
export class BaftOrgChartComponent {
  readonly label = input.required<string>(); readonly nodes = input.required<readonly BaftOrgNode[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly defaultExpandedDepth = input(1); readonly selectable = input(false); readonly selectedId = input<string>();
  readonly nodeSelect = output<string>();
  protected readonly model = computed(() => orgChartModel(this.nodes(), this.locale(), this.defaultExpandedDepth()));
}
