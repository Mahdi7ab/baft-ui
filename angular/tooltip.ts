import {Component, HostListener, input, signal} from '@angular/core';
let sequence = 0;
@Component({selector: 'baft-tooltip', standalone: true, template: `
  <span class="bf-tooltip" [attr.data-placement]="placement()" (mouseenter)="enter()" (mouseleave)="leave()">
    <button #trigger type="button" [attr.aria-label]="label()" [attr.aria-describedby]="id" (click)="activate(trigger)"
      (focus)="focus()" (blur)="blur()" (keydown.escape)="dismiss($event)">?</button>
    <span class="bf-tooltip-text" role="tooltip" [id]="id" [hidden]="!open()">{{text()}}</span>
  </span>`})
export class BaftTooltipComponent {
  readonly label = input.required<string>(); readonly text = input.required<string>(); readonly placement = input<'top' | 'bottom'>('bottom');
  protected readonly id = `baft-tooltip-${sequence++}`;
  private readonly hovered = signal(false); private readonly focused = signal(false); private readonly dismissed = signal(false);
  protected open() { return (this.hovered() || this.focused()) && !this.dismissed(); }
  protected enter() { this.hovered.set(true); if (!this.focused()) this.dismissed.set(false); }
  protected leave() { this.hovered.set(false); if (!this.focused()) this.dismissed.set(false); }
  protected focus() { this.focused.set(true); if (!this.hovered()) this.dismissed.set(false); }
  protected blur() { this.focused.set(false); if (!this.hovered()) this.dismissed.set(false); }
  protected activate(trigger: HTMLButtonElement) { this.dismissed.set(false); trigger.focus(); }
  @HostListener('document:keydown.escape', ['$event'])
  protected dismiss(event: Event) { if (this.open()) { event.stopPropagation(); this.dismissed.set(true); } }
}
