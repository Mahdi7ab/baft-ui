import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({ selector: 'baft-busy-indicator', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-busy-region">
    <div [attr.aria-busy]="busy()" [inert]="busy()"><ng-content /></div>
    <div role="status" class="bf-busy-status">@if (busy()) { <span>{{label()}}</span> }</div>
  </div>` })
export class BusyIndicatorComponent {
  readonly busy = input(false, { transform: booleanAttribute });
  readonly label = input('در حال پردازش');
}
