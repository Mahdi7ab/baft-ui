import { booleanAttribute, Directive, inject, input } from '@angular/core';
import { MatInput } from '@angular/material/input';
import type { UiControlSize } from '../button/ui-button.component';

/** Styling only; native template references and Angular's select accessors remain intact. */
@Directive({
  selector: 'select[app-select]',
  standalone: true,
  host: {
    '[attr.data-size]': 'controlSize()',
    '[attr.aria-invalid]': '(invalid() || materialInput?.errorState) ? "true" : null',
  },
})
export class UiSelectDirective {
  readonly materialInput = inject(MatInput, { self: true, optional: true });
  readonly controlSize = input<UiControlSize>('md');
  readonly invalid = input(false, { transform: booleanAttribute });
}
