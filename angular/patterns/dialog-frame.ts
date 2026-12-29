import { afterNextRender, Component, ElementRef, input, output, viewChild } from '@angular/core';

/** Mount to open; the owner removes the component after handling its result. */
@Component({selector: 'baft-dialog-frame', standalone: true, template: `
  <dialog #dialog class="baft-pattern-dialog" [attr.lang]="lang()" [attr.aria-label]="heading()" [attr.aria-describedby]="describedBy()"
    (cancel)="$event.preventDefault(); dismissed.emit()">
    <h2>{{heading()}}</h2><ng-content />
  </dialog>`})
export class DialogFrameComponent {
  readonly heading = input.required<string>();
  readonly describedBy = input<string | null>(null);
  readonly lang = input<string | null>(null);
  readonly dismissed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  constructor() { afterNextRender(() => this.dialog().nativeElement.showModal()); }
}
