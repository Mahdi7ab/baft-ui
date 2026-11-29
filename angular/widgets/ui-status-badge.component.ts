import { ChangeDetectionStrategy, Component, input } from '@angular/core';
export type UiStatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
@Component({
  selector: 'app-status-badge', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `<span class="badge" [attr.data-tone]="tone()">@if (icon()) { <span class="material-icons" aria-hidden="true">{{ icon() }}</span> }{{ label() }}</span>`,
})
export class UiStatusBadgeComponent {
  readonly label = input.required<string>();
  readonly tone = input<UiStatusTone>('neutral');
  readonly icon = input('');
}
