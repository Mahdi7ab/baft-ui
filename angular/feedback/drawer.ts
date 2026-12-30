import {DOCUMENT} from '@angular/common';
import {afterNextRender, booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, output, viewChild} from '@angular/core';
import {drawerCloseLabel, type BaftDrawerSide} from '../../shared/feedback/drawer';
export type {BaftDrawerSide} from '../../shared/feedback/drawer';

@Component({selector: 'baft-drawer', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <dialog #dialog class="baft-pattern-dialog bf-drawer" [class.bf-drawer--start]="side() === 'start'" [class.bf-drawer--end]="side() !== 'start'"
    [attr.lang]="locale()" [attr.aria-label]="heading()" aria-modal="true"
    (cancel)="$event.preventDefault(); dismissed.emit()" (close)="closed()">
    <header class="bf-drawer__header"><h2>{{heading()}}</h2>
      @if (showClose()) { <button type="button" class="bf-drawer__close" (click)="dismissed.emit()">{{closeText()}}</button> }
    </header>
    <div class="bf-drawer__body"><ng-content /></div>
  </dialog>`})
export class BaftDrawerComponent {
  readonly heading = input.required<string>();
  readonly side = input<BaftDrawerSide>('end');
  readonly locale = input('fa');
  readonly closeLabel = input<string>();
  readonly showClose = input(true, {transform: booleanAttribute});
  readonly dismissed = output<void>();
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private tearingDown = false;
  protected readonly closeText = computed(() => this.closeLabel() ?? drawerCloseLabel(this.locale()));
  constructor() {
    const doc = inject(DOCUMENT), opener = doc.activeElement as HTMLElement | null;
    afterNextRender(() => this.dialog()?.nativeElement.showModal());
    inject(DestroyRef).onDestroy(() => {
      this.tearingDown = true;
      const dialog = this.dialog()?.nativeElement;
      if (dialog?.open) dialog.close();
      if (doc.activeElement === doc.body && opener?.isConnected) opener.focus();
    });
  }
  protected closed() { if (!this.tearingDown) this.dismissed.emit(); }
}
