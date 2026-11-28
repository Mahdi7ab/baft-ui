import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
export type UiStatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
@Component({
  selector: 'app-status-badge', standalone: true, imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `<span class="badge" [attr.data-tone]="tone()">@if (icon()) { <mat-icon aria-hidden="true">{{ icon() }}</mat-icon> }{{ label() }}</span>`,
})
export class UiStatusBadgeComponent {
  readonly label = input.required<string>();
  readonly tone = input<UiStatusTone>('neutral');
  readonly icon = input('');
}
