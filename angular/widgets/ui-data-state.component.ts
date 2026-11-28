import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { UiButtonComponent } from '../button/ui-button.component';
export type UiDataState = 'ready' | 'loading' | 'empty' | 'error';
@Component({
  selector: 'app-data-state', standalone: true, imports: [MatIconModule, UiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `@if (state() !== 'ready') {
    <div class="state" [attr.aria-busy]="state() === 'loading'">
      <div role="status" aria-live="polite">
        <mat-icon aria-hidden="true" [class.spin]="state() === 'loading'">{{ state() === 'loading' ? 'sync' : state() === 'error' ? 'error_outline' : 'inbox' }}</mat-icon>
        <p class="state-title">{{ title() || (state() === 'loading' ? 'در حال دریافت اطلاعات' : state() === 'error' ? 'دریافت اطلاعات ناموفق بود' : 'هنوز اطلاعاتی وجود ندارد') }}</p>
        @if (description()) { <p class="support">{{ description() }}</p> }
      </div>
      @if (state() === 'error' && retryable()) { <button app-button variant="secondary" (click)="retry.emit()">تلاش مجدد</button> }
    </div>
  }`,
})
export class UiDataStateComponent {
  readonly state = input<UiDataState>('ready');
  readonly title = input('');
  readonly description = input('');
  readonly retryable = input(false, { transform: booleanAttribute });
  readonly retry = output<void>();
}
