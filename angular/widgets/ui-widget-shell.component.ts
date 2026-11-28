import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { UiDataState, UiDataStateComponent } from './ui-data-state.component';
@Component({
  selector: 'app-widget-shell', standalone: true, imports: [MatIconModule, UiDataStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `<section class="widget" [attr.aria-label]="title()" [attr.aria-busy]="state() === 'loading'">
    <header class="widget-header" [hidden]="!showHeader()"><div><h3>@if (icon()) { <mat-icon aria-hidden="true">{{ icon() }}</mat-icon> }{{ title() }}</h3>
    @if (subtitle()) { <p class="support">{{ subtitle() }}</p> }</div><div class="actions"><ng-content select="[widget-actions]" /></div></header>
    <div class="widget-body" [class.widget-body--flush]="!padded()">
      <div [hidden]="state() !== 'ready'"><ng-content /></div>
      <app-data-state [state]="state()" [description]="stateDescription()" [retryable]="retryable()" (retry)="retry.emit()" />
    </div>
    <footer class="widget-footer" [hidden]="state() !== 'ready'"><ng-content select="[widget-footer]" /></footer>
  </section>`,
})
export class UiWidgetShellComponent {
  readonly title = input.required<string>();
  /** Complex legacy headers can stay projected while the shared shell owns the surface. */
  readonly showHeader = input(true, { transform: booleanAttribute });
  readonly padded = input(true, { transform: booleanAttribute });
  readonly subtitle = input('');
  readonly icon = input('');
  readonly state = input<UiDataState>('ready');
  readonly stateDescription = input('');
  readonly retryable = input(false, { transform: booleanAttribute });
  readonly retry = output<void>();
}
