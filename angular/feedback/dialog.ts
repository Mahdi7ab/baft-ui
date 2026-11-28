import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input, output } from '@angular/core';
import { DialogFrameComponent } from '../patterns/dialog-frame';
import { okAction, type MessageAction } from '../../shared/feedback/message-box';

/** Mount to open; remove after a dismissal or a content action. */
@Component({selector: 'baft-dialog', standalone: true, imports: [DialogFrameComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <baft-dialog-frame [heading]="heading()" (dismissed)="dismissed.emit()">
    <ng-content />@if (showClose()) { <footer><button type="button" (click)="dismissed.emit()">{{closeLabel()}}</button></footer> }
  </baft-dialog-frame>`})
export class DialogComponent {
  readonly heading = input.required<string>();
  readonly showClose = input(true);
  readonly closeLabel = input('بستن');
  readonly dismissed = output<void>();
  constructor() {
    const doc = inject(DOCUMENT), opener = doc.activeElement as HTMLElement | null;
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    inject(DestroyRef).onDestroy(() => {
      host.nativeElement.querySelector<HTMLDialogElement>('dialog[open]')?.close();
      // Angular may already have detached the view before running destroy hooks.
      if (doc.activeElement === doc.body && opener?.isConnected) opener.focus?.();
    });
  }
}
@Component({selector: 'baft-message-box', standalone: true, imports: [DialogComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <baft-dialog [heading]="heading()" [showClose]="false" (dismissed)="result.emit(null)">
    <p>{{message()}}</p><footer>@for (action of actions().length ? actions() : fallback; track action.value) {
      <button type="button" (click)="result.emit(action.value)">{{action.label}}</button>
    }</footer>
  </baft-dialog>`})
export class MessageBoxComponent {
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly actions = input<readonly MessageAction[]>(okAction);
  protected readonly fallback = okAction;
  readonly result = output<string | null>();
}

