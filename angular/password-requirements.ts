import {afterNextRender, ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {passwordRequirementsModel, type BaftPasswordPolicy} from '../shared/password-requirements';
export type {BaftPasswordPolicy} from '../shared/password-requirements';

@Component({selector: 'baft-password-requirements', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <div class="bf-password-requirements" [attr.id]="descriptionId() || null" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <p><strong>{{label() || m.text.title}}</strong></p>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      <span class="bf-password-requirements__summary" role="status" aria-atomic="true">{{m.summary}}</span>
      <progress [value]="m.met" [max]="m.checks.length" aria-hidden="true"></progress>
      <ul>@for (check of m.checks; track check.id) {<li [attr.data-met]="check.met">
        <i aria-hidden="true">{{check.met ? '✓' : '○'}}</i><span>{{check.label}}</span><small>{{check.met ? m.text.met : m.text.pending}}</small>
      </li>}</ul>
    }
  </div>`})
export class BaftPasswordRequirementsComponent {
  readonly value = input.required<string>(); readonly policy = input<BaftPasswordPolicy>({}); readonly label = input('');
  readonly descriptionId = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  private readonly mounted = signal(false);
  protected readonly model = computed(() => passwordRequirementsModel(this.mounted() ? this.value() : '', this.policy(), this.locale()));
  constructor() {afterNextRender(() => this.mounted.set(true));}
}
