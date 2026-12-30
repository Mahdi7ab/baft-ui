import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {NavigationPanelDirective} from './panel-position.directive';
import {dismissNavGuide, focusNavGuide} from '../../shared/navigation/keyboard';
export interface GuideAction { id: string; label: string; description?: string; }
/** The host supplies the current (one-based) step and advances or ends the tour. */
export interface GuideStep { position: number; total: number; title: string; description: string; }
@Component({
  selector: 'app-smart-guide-assistant', standalone: true, imports: [NavigationPanelDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div #guide baftNavigationPanel class="ui-nav ui-nav-guide" (keydown)="dismissNavGuide($event, guide, open(), close)">
      <button type="button" [attr.aria-expanded]="open()" (click)="openChange.emit(!open())">{{ title() }}</button>
      @if (!open() && welcome()) { <aside class="ui-nav-panel"><p>{{ welcome() }}</p><button type="button" (click)="dismissWelcome.emit()">{{ closeLabel() }}</button></aside> }
      @if (open()) { <section class="ui-nav-panel ui-nav-stack" [attr.aria-label]="title()">
        <header class="ui-nav-row"><strong>{{ title() }}</strong><button type="button" (click)="focusNavGuide(guide); close()">{{ closeLabel() }}</button></header>
        @if (message()) { <p role="status">{{ message() }}</p> }
        @if (step(); as s) { <section aria-live="polite"><small>{{ s.position }} / {{ s.total }}</small><strong>{{ s.title }}</strong><p>{{ s.description }}</p>
          <div class="ui-nav-row">@if (s.position < s.total) { <button type="button" (click)="nextStep.emit()">{{ nextLabel() }}</button> }
            <button type="button" (click)="endTour.emit()">{{ finishLabel() }}</button></div></section>
        } @else { @for (a of actions(); track a.id) {
          <button type="button" (click)="action.emit(a)">{{ a.label }}<small>{{ a.description }}</small></button>
        } }
        <form class="ui-nav-row" (submit)="$event.preventDefault(); command().trim() && sendCommand.emit(command().trim())">
          <input #field [attr.aria-label]="commandLabel()" [placeholder]="commandLabel()" [value]="command()" (input)="commandChange.emit(field.value)">
          @if (voiceEnabled()) { <button type="button" [attr.aria-pressed]="listening()" (click)="voiceToggle.emit()">{{ voiceLabel() }}</button> }
          <button type="submit" [disabled]="!command().trim()">{{ sendLabel() }}</button>
        </form>
      </section> }
    </div>
  `,
})
export class UiSmartGuideAssistantComponent {
  protected readonly dismissNavGuide = dismissNavGuide;
  protected readonly focusNavGuide = focusNavGuide;
  protected readonly close = () => this.openChange.emit(false);
  readonly open = input<boolean>(false);
  readonly title = input<string>('راهنما');
  readonly welcome = input<string>('');
  readonly message = input<string>('');
  readonly actions = input<readonly GuideAction[]>([]);
  readonly step = input<GuideStep>();
  readonly command = input<string>('');
  readonly voiceEnabled = input<boolean>(false);
  readonly listening = input<boolean>(false);
  readonly closeLabel = input<string>('بستن');
  readonly nextLabel = input<string>('مرحله بعد');
  readonly finishLabel = input<string>('پایان');
  readonly commandLabel = input<string>('فرمان دستیار');
  readonly sendLabel = input<string>('ارسال');
  readonly voiceLabel = input<string>('فرمان صوتی');
  readonly openChange = output<boolean>();
  readonly dismissWelcome = output<void>();
  readonly action = output<GuideAction>();
  readonly nextStep = output<void>();
  readonly endTour = output<void>();
  readonly commandChange = output<string>();
  readonly sendCommand = output<string>();
  readonly voiceToggle = output<void>();
}

