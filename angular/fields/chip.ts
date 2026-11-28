import { booleanAttribute, Component, input, output } from '@angular/core';
import type { BaftChipAppearance, BaftChipTone } from '../../shared/fields/chip';

@Component({ selector: 'baft-chip', standalone: true, template: `
  <span class="bf-chip" [attr.data-tone]="tone()" [attr.data-appearance]="appearance()">
    <span>{{text()}}</span>
    @if (removable()) { <button type="button" [disabled]="disabled()" [attr.aria-label]="'حذف ' + text()" (click)="remove.emit()">×</button> }
  </span>` })
export class BaftChipComponent {
  readonly text = input.required<string>();
  readonly tone = input<BaftChipTone>('primary');
  readonly appearance = input<BaftChipAppearance>('filled');
  readonly removable = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly remove = output<void>();
}
