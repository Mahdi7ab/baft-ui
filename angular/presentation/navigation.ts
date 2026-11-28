import {Component, computed, input, model, output} from '@angular/core';

export interface BaftStep { label: string; completed?: boolean; disabled?: boolean }
@Component({selector: 'baft-stepbar', standalone: true, template: `
  <nav [attr.aria-label]="label()"><ol class="bf-stepbar">
    @for (step of steps(); track $index; let i = $index) {
      <li><button type="button" [disabled]="step.disabled || (linear() && i > selectedIndex() && firstIncomplete() >= 0 && i > firstIncomplete())"
        [attr.aria-current]="selectedIndex() === i ? 'step' : null" (click)="selectedIndex.set(i)">
        <span aria-hidden="true">{{i + 1}}. </span>{{step.label}}</button></li>
    }
  </ol></nav>`})
export class BaftStepbarComponent {
  readonly steps = input<readonly BaftStep[]>([]);
  readonly selectedIndex = model(0);
  readonly linear = input(true);
  readonly label = input('مراحل');
  protected readonly firstIncomplete = computed(() => this.steps().findIndex(step => !step.completed && !step.disabled));
}

export interface BaftBreadcrumbItem { label: string; link?: string; disabled?: boolean }
@Component({selector: 'baft-breadcrumb', standalone: true, template: `
  <nav [attr.aria-label]="label()"><ol class="bf-breadcrumb">
    @for (item of items(); track $index; let last = $last) {
      <li>@if (!$first) { <span aria-hidden="true">{{separator()}}</span> }
        @if (item.link && !item.disabled && (!last || clickableLastItem())) {
          <a [href]="item.link" [attr.aria-current]="last ? 'page' : null" (click)="itemClick.emit({item, event: $event})">{{item.label}}</a>
        } @else { <span [attr.aria-current]="last ? 'page' : null">{{item.label}}</span> }
      </li>
    }
  </ol></nav>`})
export class BaftBreadcrumbComponent {
  readonly items = input<readonly BaftBreadcrumbItem[]>([]);
  readonly label = input('مسیر صفحه');
  readonly separator = input('/');
  readonly clickableLastItem = input(false);
  readonly itemClick = output<{item: BaftBreadcrumbItem; event: MouseEvent}>();
}
