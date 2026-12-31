import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {highlightText} from '../shared/text-highlight';

@Component({selector: 'baft-text-highlight', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="bf-text-highlight">@for (part of parts(); track $index) {
    @if (part.highlighted) {<mark>{{part.text}}</mark>} @else {<ng-container>{{part.text}}</ng-container>}
  }</span>`})
export class BaftTextHighlightComponent {
  readonly text = input.required<string>();
  readonly query = input.required<string>();
  protected readonly parts = computed(() => highlightText(this.text(), this.query()));
}
