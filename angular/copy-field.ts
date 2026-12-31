import {ChangeDetectionStrategy, Component, DestroyRef, effect, ElementRef, inject, input, signal, viewChild} from '@angular/core';
import {copyText} from '../shared/clipboard';
import {copyFieldLabels, selectCopyField} from '../shared/copy-field';
import {injectBaftId} from './utilities/id';

@Component({selector: 'baft-copy-field', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-copy-field"><label [attr.for]="id">{{label()}}</label>
    <div class="bf-copy-field__control"><input #entry [id]="id" [value]="value()" readonly dir="auto">
      <button type="button" [attr.aria-label]="(copyLabel() || labels().copy) + ' · ' + label()"
        [attr.aria-busy]="pending() ? 'true' : null" [attr.aria-disabled]="pending() ? 'true' : null"
        (click)="copy()">{{copyLabel() || labels().copy}}</button></div>
    <span class="bf-copy-field__status" role="status">{{status()}}</span>
  </div>`})
export class BaftCopyFieldComponent {
  readonly label = input.required<string>(); readonly value = input.required<string>(); readonly locale = input('fa'); readonly copyLabel = input('');
  protected readonly id = injectBaftId('bf-copy-field-');
  protected readonly status = signal(''); protected readonly pending = signal(false);
  protected labels() {return copyFieldLabels(this.locale());}
  private readonly entry = viewChild<ElementRef<HTMLInputElement>>('entry');
  private request = 0;
  constructor() {
    effect(() => {this.value(); this.locale(); this.request++; this.status.set(''); this.pending.set(false);});
    inject(DestroyRef).onDestroy(() => {this.request++;});
  }
  protected async copy() {
    if (this.pending()) return;
    const origin = this.entry()?.nativeElement.ownerDocument.activeElement ?? null;
    const token = ++this.request; this.pending.set(true); this.status.set('');
    const success = await copyText(this.value());
    if (token !== this.request) return;
    const selected = !success && selectCopyField(this.entry()?.nativeElement ?? null, origin);
    this.pending.set(false); const labels = this.labels(); this.status.set(success ? labels.copied : selected ? labels.selected : labels.manual);
  }
}
