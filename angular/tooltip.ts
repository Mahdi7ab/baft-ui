import {afterRenderEffect, Component, ElementRef, input, signal, viewChild} from '@angular/core';
import {observeTooltipEscape, observeTooltip, type TooltipPlacement} from '../shared/tooltip';
let sequence = 0;
@Component({selector: 'baft-tooltip', standalone: true, template: `
  <span class="bf-tooltip" [attr.data-placement]="placement()" (mouseenter)="enter()" (mouseleave)="leave()">
    <button #trigger type="button" [attr.aria-label]="label()" [attr.aria-describedby]="id" (click)="activate(trigger)"
      (focus)="focus()" (blur)="blur()">
      <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M7 7a3 3 0 0 1 6 0c0 2-3 2.5-3 5m0 3h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    <span #tooltip class="bf-tooltip-text" role="tooltip" [id]="id" [hidden]="!open()">{{text()}}</span>
  </span>`})
export class BaftTooltipComponent {
  readonly label = input.required<string>(); readonly text = input.required<string>(); readonly placement = input<TooltipPlacement>('bottom');
  protected readonly id = `baft-tooltip-${sequence++}`;
  private readonly hovered = signal(false); private readonly focused = signal(false); private readonly dismissed = signal(false);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly tooltip = viewChild.required<ElementRef<HTMLSpanElement>>('tooltip');
  private stopEscape?: () => void;
  constructor() {
    afterRenderEffect(onCleanup => {
      if (this.open()) onCleanup(observeTooltip(this.trigger().nativeElement, this.tooltip().nativeElement, this.placement()));
    });
  }
  ngAfterViewInit() {this.stopEscape = observeTooltipEscape(this.trigger().nativeElement, () => this.open(), () => this.dismissed.set(true));}
  ngOnDestroy() {this.stopEscape?.();}
  protected open() { return (this.hovered() || this.focused()) && !this.dismissed(); }
  protected enter() { this.hovered.set(true); if (!this.focused()) this.dismissed.set(false); }
  protected leave() { this.hovered.set(false); if (!this.focused()) this.dismissed.set(false); }
  protected focus() { this.focused.set(true); this.dismissed.set(false); }
  protected blur() { this.focused.set(false); if (!this.hovered()) this.dismissed.set(false); }
  protected activate(trigger: HTMLButtonElement) { this.dismissed.set(false); trigger.focus(); }
}
