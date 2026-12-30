import {Component, input, output} from '@angular/core';
import type {BaftAlertTone} from '../shared/alert';

@Component({selector: 'baft-alert', standalone: true, template: `
  <section class="bf-alert" [attr.data-tone]="tone()" [attr.role]="urgent() ? 'alert' : 'status'">
    <span class="bf-alert-symbol" aria-hidden="true">{{tone() === 'success' ? '✓' : tone() === 'info' ? 'i' : '!'}}</span>
    <div class="bf-alert-content"><strong>{{title()}}</strong>@if (message()) { <p>{{message()}}</p> }<ng-content/></div>
    @if (dismissible()) { <button type="button" class="bf-alert-close" [attr.aria-label]="dismissLabel()" (click)="dismiss.emit()">
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
    </button> }
  </section>`})
export class BaftAlertComponent {
  readonly title = input.required<string>(); readonly message = input(''); readonly tone = input<BaftAlertTone>('info');
  readonly urgent = input(false); readonly dismissible = input(false); readonly dismissLabel = input('بستن');
  readonly dismiss = output<void>();
}
