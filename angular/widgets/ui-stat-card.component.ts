import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiWidgetShellComponent } from './ui-widget-shell.component';
import { UiDataState } from './ui-data-state.component';
@Component({
  selector: 'app-stat-card', standalone: true, imports: [UiWidgetShellComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `<app-widget-shell [title]="title()" [icon]="icon()" [state]="state()" [stateDescription]="stateDescription()" [retryable]="retryable()" (retry)="retry.emit()">
    <div class="stat-content"><div class="metric"><strong class="value">{{ value() ?? '—' }}</strong>@if (unit()) { <span class="support">{{ unit() }}</span> }</div>
    @if (description()) { <p class="support">{{ description() }}</p> }
    <div class="extras"><ng-content /></div>
    @if (link()) { <a class="card-link" [routerLink]="link()">{{ linkLabel() }}<span class="sr-only"> — {{ title() }}</span></a> }
  </div></app-widget-shell>`,
})
export class UiStatCardComponent {
  readonly title = input.required<string>();
  /** Caller owns number/currency formatting; zero is valid data, not an empty state. */
  readonly value = input<string | number | null>(null);
  readonly unit = input('');
  readonly icon = input('');
  readonly description = input('');
  readonly link = input<string | null>(null);
  readonly linkLabel = input('مشاهده جزئیات');
  readonly state = input<UiDataState>('ready');
  readonly stateDescription = input('');
  readonly retryable = input(false, { transform: booleanAttribute });
  readonly retry = output<void>();
}

