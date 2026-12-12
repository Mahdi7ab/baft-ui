import { booleanAttribute, Component, computed, input, output } from '@angular/core';
import type { BaftChipAppearance, BaftChipTone } from '../../shared/fields/chip';
import { fieldMessages, type BaftOptionFieldLocale } from '../../shared/fields/messages';

@Component({ selector: 'baft-chip', standalone: true, template: `
  <span class="bf-chip" [attr.data-tone]="tone()" [attr.data-appearance]="appearance()">
    <span>{{text()}}</span>
    @if (removable()) { <button type="button" [disabled]="disabled()" [attr.aria-label]="removeLabel()" (click)="remove.emit()">×</button> }
  </span>` })
export class BaftChipComponent {
  readonly text = input.required<string>();
  readonly locale = input<BaftOptionFieldLocale>('fa');
  protected readonly removeLabel = computed(() => fieldMessages[this.locale()].remove(this.text()));
  readonly tone = input<BaftChipTone>('primary');
  readonly appearance = input<BaftChipAppearance>('filled');
  readonly removable = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly remove = output<void>();
}
