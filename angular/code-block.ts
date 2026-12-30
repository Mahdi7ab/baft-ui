import {Component, computed, input, signal} from '@angular/core';
import {codeBlockLabels, copyCode} from '../shared/code-block';

@Component({selector: 'baft-code-block', standalone: true, template: `
  @let t = labels();
  <section class="bf-code-block" [attr.aria-label]="label() || t.code">
    <header class="bf-code-header"><span>{{label() || t.code}} @if (language()) { <small>{{language()}}</small> }</span>
      <div class="bf-code-actions"><button type="button" [attr.aria-pressed]="wrap()" (click)="wrap.set(!wrap())">{{t.wrap}}</button>
        @if (copyable()) { <button type="button" (click)="copy()">{{t.copy}}</button> }</div>
    </header>
    <pre class="bf-code-content" dir="ltr" tabindex="0" [attr.data-wrap]="wrap() ? '' : null"><code>
      @for (line of lines(); track $index) { <span class="bf-code-line">@if (lineNumbers()) { <span class="bf-code-number" aria-hidden="true">{{$index + 1}}</span> }<span class="bf-code-text">{{line || '\u200b'}}</span></span> }
    </code></pre>
    <span class="bf-code-status" role="status">{{status()}}</span>
  </section>`})
export class BaftCodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input<string>();
  readonly label = input<string>();
  readonly locale = input('fa');
  readonly lineNumbers = input(true);
  readonly copyable = input(true);
  protected readonly wrap = signal(false);
  protected readonly status = signal('');
  protected readonly labels = computed(() => codeBlockLabels(this.locale()));
  protected readonly lines = computed(() => this.code().split('\n'));
  protected async copy() { this.status.set(await copyCode(this.code()) ? this.labels().copied : this.labels().failed); }
}
