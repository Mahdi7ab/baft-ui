import {NgTemplateOutlet} from '@angular/common';
import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {outlineModel, isOutlineNavigation, type BaftOutlineItem, type BaftOutlineNode, type BaftOutlineNavigation} from '../shared/page-outline';
export type {BaftOutlineItem, BaftOutlineNavigation} from '../shared/page-outline';

@Component({selector: 'baft-page-outline', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model();
  <nav class="bf-page-outline" [attr.aria-label]="label()" [attr.lang]="locale()" [attr.dir]="direction()">
    <strong class="bf-page-outline__title">{{label()}}</strong>
    @if (m.error !== null) {<p class="bf-page-outline__empty">{{m.error}}</p>} @else {
      <ol role="list">@for (n of m.roots; track n.id) {<ng-container *ngTemplateOutlet="node; context: {$implicit: n}"/>}</ol>
    }
    <ng-template #node let-n><li>
      <a [attr.href]="n.href" [attr.aria-current]="n.active ? 'location' : null" [attr.data-ancestor]="n.ancestor || null"
        (click)="follow(n, $event)"><bdi>{{n.label}}</bdi></a>
      @if (n.children.length) {<ol role="list">@for (child of n.children; track child.id) {
        <ng-container *ngTemplateOutlet="node; context: {$implicit: child}"/>
      }</ol>}
    </li></ng-template>
  </nav>`})
export class BaftPageOutlineComponent {
  readonly label = input.required<string>(); readonly items = input.required<readonly BaftOutlineItem[]>();
  readonly activeId = input<string>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly navigate = output<BaftOutlineNavigation>();
  protected readonly direction = computed(() => this.dir() ?? (this.locale().toLowerCase().startsWith('fa') ? 'rtl' : 'ltr'));
  protected readonly model = computed(() => outlineModel(this.items(), this.activeId(), this.locale()));
  protected follow(node: BaftOutlineNode, event: MouseEvent) {
    if (isOutlineNavigation(event)) this.navigate.emit({id: node.id, event});
  }
}
