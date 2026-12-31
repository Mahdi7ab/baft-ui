import {Component, computed, DestroyRef, effect, inject, input, signal} from '@angular/core';
import {codeBlockLabels, copyCode} from '../shared/code-block';

@Component({selector: 'baft-code-block', standalone: true, template: `
  @let t = labels();
  <section class="bf-code-block" [attr.aria-label]="label() || t.code">
    <header class="bf-code-header"><span>{{label() || t.code}} @if (language()) { <small>{{language()}}</small> }</span>
      <div class="bf-code-actions"><button type="button" [attr.aria-pressed]="wrap()" (click)="wrap.set(!wrap())">{{t.wrap}}</button>
        @if (copyable()) { <button type="button" [attr.aria-disabled]="status() === 'copying' ? 'true' : null"
          [attr.aria-busy]="status() === 'copying' ? 'true' : null" (click)="copy()">{{t.copy}}</button> }</div>
    </header>
    <pre class="bf-code-content" dir="ltr" tabindex="0" [attr.data-wrap]="wrap() ? '' : null"><code>
      @for (line of lines(); track $index) { <span class="bf-code-line">@if (lineNumbers()) { <span class="bf-code-number" aria-hidden="true">{{$index + 1}}</span> }<span class="bf-code-text">{{line || '\u200b'}}</span></span> }
    </code></pre>
    <span class="bf-code-status" role="status" aria-atomic="true">{{statusText()}}</span>
    @if (status() === 'failed') {<textarea class="bf-code-fallback" readonly dir="ltr" rows="6" [attr.aria-label]="t.source" [value]="code()"></textarea>}
  </section>`})
export class BaftCodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input<string>();
  readonly label = input<string>();
  readonly locale = input('fa');
  readonly lineNumbers = input(true);
  readonly copyable = input(true);
  protected readonly wrap = signal(false);
  protected readonly status = signal<'idle' | 'copying' | 'copied' | 'failed'>('idle');
  private request = 0;
  constructor() {
    effect(() => {this.code(); this.locale(); this.copyable(); this.request++; this.status.set('idle');});
    inject(DestroyRef).onDestroy(() => {this.request++;});
  }
  protected readonly labels = computed(() => codeBlockLabels(this.locale()));
  protected readonly statusText = computed(() => {
    const status = this.status();
    return status === 'idle' ? '' : this.labels()[status];
  });
  protected readonly lines = computed(() => this.code().split('\n'));
  protected async copy() {
    if (!this.copyable() || this.status() === 'copying') return;
    const token = ++this.request; this.status.set('copying');
    const success = await copyCode(this.code());
    if (token === this.request) this.status.set(success ? 'copied' : 'failed');
  }
}
