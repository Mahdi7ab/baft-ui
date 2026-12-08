import {Component, signal, ViewEncapsulation} from '@angular/core';
import {BaftSplash, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-splash-demo',
  standalone: true,
  imports: [BaftSplash, UiButtonComponent],
  // The public splash defaults to viewport height. Only this preview uses a shorter frame.
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
    [data-demo="splash"] [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); text-align: center;
    }
    [data-demo="splash"] .workspace {
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
      padding: var(--ui-space-3) var(--ui-space-4);
    }
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="splash" data-demo="splash" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" [attr.data-action]="loading() ? 'hide' : 'show'"
        (click)="toggle()">
        {{ loading() ? 'Finish sample startup' : 'Show splash screen' }}
      </button>
      <div data-panel>
        @if (loading()) {
          <baft-splash><strong>Baft Shipping Desk</strong><span>Loading warehouse settings…</span></baft-splash>
        } @else {
          <div class="workspace">
            <strong>Baft Shipping Desk</strong>
            <span>Tehran warehouse · Afternoon shift</span>
          </div>
        }
      </div>
      <p class="startup-status" role="status">{{ loading() ? 'The shipping desk is starting.' : 'The shipping desk is ready.' }}</p>
    </div>
  `,
})
export class SplashDemoComponent {
  readonly loading = signal(false);

  toggle() {
    this.loading.update(value => !value);
  }
}
