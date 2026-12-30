import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, output, signal, viewChild} from '@angular/core';
import {connectPopover, popoverCloseLabel, type BaftPopoverPlacement} from '../../shared/feedback/popover';
export type {BaftPopoverPlacement} from '../../shared/feedback/popover';

@Component({selector: 'baft-popover', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-popover" [attr.lang]="locale()">
    <button #trigger type="button" class="bf-popover__trigger" aria-haspopup="dialog"
      [attr.aria-controls]="panelId()" [attr.aria-expanded]="open()">{{triggerLabel()}}</button>
    <div #panel class="bf-popover__panel" popover="auto" role="dialog" tabindex="-1"
      [id]="panelId()" [hidden]="!open()" [attr.aria-label]="title()">
      <header class="bf-popover__header"><h3>{{title()}}</h3>
        <button type="button" class="bf-popover__close">{{closeText()}}</button></header>
      <div class="bf-popover__body"><ng-content /></div>
    </div>
  </div>`})
export class BaftPopoverComponent {
  /** Supply a stable, page-unique ID, including during SSR. */
  readonly panelId = input.required<string>();
  readonly triggerLabel = input.required<string>();
  readonly title = input.required<string>();
  readonly placement = input<BaftPopoverPlacement>('bottom');
  readonly locale = input('fa');
  readonly closeLabel = input<string>();
  readonly openChange = output<boolean>();
  protected readonly open = signal(false);
  protected readonly closeText = computed(() => this.closeLabel() ?? popoverCloseLabel(this.locale()));
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLDivElement>>('panel');
  constructor() {
    let dispose: (() => void) | undefined;
    afterNextRender(() => {
      if (this.trigger() && this.panel()) dispose = connectPopover(this.trigger()!.nativeElement, this.panel()!.nativeElement,
        () => this.placement(), next => {this.open.set(next); this.openChange.emit(next);});
    });
    inject(DestroyRef).onDestroy(() => dispose?.());
  }
}
