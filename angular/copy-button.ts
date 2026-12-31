import {ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, signal} from '@angular/core';
import {copyButtonLabels, copyText} from '../shared/clipboard';

@Component({selector: 'baft-copy-button', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <span class="bf-copy-control"><button class="bf-copy-button" type="button" [disabled]="disabled()"
    [attr.aria-busy]="pending() ? 'true' : null" [attr.aria-disabled]="pending() ? 'true' : null" (click)="copy()">
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
    {{label() || labels().copy}}</button><span class="bf-copy-status" role="status">{{status()}}</span></span>`})
export class BaftCopyButtonComponent {
  readonly text = input.required<string>();
  readonly label = input('');
  readonly locale = input('fa');
  readonly disabled = input(false);
  protected readonly labels = computed(() => copyButtonLabels(this.locale()));
  protected readonly status = signal('');
  protected readonly pending = signal(false);
  private request = 0;
  constructor() {
    effect(() => {this.text(); this.locale(); this.request++; this.pending.set(false); this.status.set('');});
    inject(DestroyRef).onDestroy(() => {this.request++;});
  }
  protected async copy() {
    if (this.disabled() || this.pending()) return;
    const token = ++this.request; this.pending.set(true); this.status.set('');
    const success = await copyText(this.text());
    if (token === this.request) {this.pending.set(false); this.status.set(success ? this.labels().copied : this.labels().failed);}
  }
}
