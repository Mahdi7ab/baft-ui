import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiSmartGuideAssistantComponent, type GuideAction, type GuideStep} from '../../angular';
import {normalizeText} from '../../grid/core';

const actions: readonly GuideAction[] = [
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},
];

const steps: readonly GuideStep[] = [
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},
];

const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-smart-guide-assistant-demo',
  standalone: true,
  imports: [UiSmartGuideAssistantComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [`
    [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
    [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
    [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
  `],
  template: `
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>
      <div #guide>
        <app-smart-guide-assistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" [open]="open()" [message]="message()" [actions]="actions"
          [welcome]="showWelcome() ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''"
          [step]="steps[stepIndex() ?? -1]" [command]="command()" commandLabel="Assistant command"
          closeLabel="Close" nextLabel="Next step" [finishLabel]="stepIndex() === steps.length - 1 ? 'Finish tour' : 'Exit tour'"
          (openChange)="setGuideOpen($event)" (dismissWelcome)="dismissWelcome()"
          (action)="handleAction($event)" (nextStep)="nextStep()" (endTour)="endTour()"
          (commandChange)="command.set($event)" (sendCommand)="sendCommand($event)" />
      </div>
    </div>
  `,
})
export class SmartGuideAssistantDemo {
  private readonly guide = viewChild.required<ElementRef<HTMLDivElement>>('guide');
  private readonly injector = inject(Injector);
  readonly actions = actions;
  readonly steps = steps;
  readonly open = signal(false);
  readonly showWelcome = signal(true);
  readonly stepIndex = signal<number | null>(null);
  readonly message = signal('');
  readonly command = signal('');

  setGuideOpen(value: boolean) {
    if (value) this.showWelcome.set(false);
    else this.focusControl('button[aria-expanded]');
    this.open.set(value);
  }

  dismissWelcome() {
    this.focusControl('button[aria-expanded]');
    this.showWelcome.set(false);
  }

  handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      this.message.set('');
      this.stepIndex.set(0);
      this.focusAfterRender('[aria-live="polite"] button');
    } else {
      this.message.set(trackingMessage);
    }
  }

  nextStep() {
    const stepIndex = this.stepIndex();
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    this.stepIndex.set(stepIndex + 1);
    if (stepIndex === steps.length - 2) this.focusAfterRender('[aria-live="polite"] button');
  }

  endTour() {
    this.message.set(this.stepIndex() === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');
    this.stepIndex.set(null);
    this.focusAfterRender('.ui-nav-panel > button');
  }

  sendCommand(value: string) {
    this.message.set(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :
      'This example does not support that command. Enter “status 1026” to track the order.');
    this.command.set('');
    this.focusControl('form input');
  }

  private focusAfterRender(selector: string) {
    // The focused button was removed. Find its replacement in the rendered guide.
    afterNextRender({write: () => this.focusControl(selector)}, {injector: this.injector});
  }

  private focusControl(selector: string) {
    this.guide().nativeElement.querySelector<HTMLElement>(selector)?.focus();
  }
}
