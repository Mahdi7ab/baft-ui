import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatInput } from '@angular/material/input';
import type { UiControlSize } from '../button/ui-button.component';

/** Keeps Angular's native value accessors (including number, reset and IME support). */
@Component({
  selector: 'input[app-input], textarea[app-input]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './ui-input.component.css',
  host: {
    '[attr.data-size]': 'controlSize()',
    '[attr.aria-invalid]': '(invalid() || materialInput?.errorState) ? "true" : null',
  },
})
export class UiInputComponent {
  // MatInput retains label, error, suffix and native accessor behavior in existing fields.
  readonly materialInput = inject(MatInput, { self: true, optional: true });
  readonly controlSize = input<UiControlSize>('md');
  readonly invalid = input(false, { transform: booleanAttribute });
}
