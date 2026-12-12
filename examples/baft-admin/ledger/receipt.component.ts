import {DOCUMENT} from '@angular/common';
import {afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, Injector, input, linkedSignal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiInputComponent} from '../../../angular';

type CopyStatus = 'idle' | 'copying' | 'copied' | 'manual';

@Component({
  selector: 'section[adminReceipt]', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiButtonComponent, UiInputComponent],
  templateUrl: './receipt.component.html', styleUrl: './receipt.component.css',
  // The print rules must reach the scrollable ancestors in either host, not just this section.
  encapsulation: ViewEncapsulation.None,
})
export class AdminReceiptComponent {
  readonly trackingId = input.required<string>();
  readonly english = input.required<boolean>();
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly manual = viewChild('manual', {read: ElementRef<HTMLInputElement>});
  protected readonly copyState = linkedSignal(() => ({id: this.trackingId(), status: 'idle' as CopyStatus}));

  protected t(en: string, fa: string) { return this.english() ? en : fa; }
  protected print() { this.document.defaultView?.print(); }

  protected async copy() {
    if (this.copyState().status === 'copying') return;
    const active = this.document.activeElement;
    const attempt = {id: this.trackingId(), status: 'copying'} as const;
    this.copyState.set(attempt);
    let status: CopyStatus = 'manual';
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (clipboard?.writeText) {
        await clipboard.writeText(attempt.id);
        status = 'copied';
      }
    } catch {
      // Access or writing may be denied. Never expose the browser's error or copy other fields.
    }
    // A different receipt may have opened while the permission prompt was visible.
    if (this.destroyRef.destroyed || this.copyState() !== attempt) return;
    this.copyState.set({id: attempt.id, status});
    if (status === 'manual') afterNextRender(() => {
      const field = this.manual()?.nativeElement;
      if (!field || this.document.activeElement !== active) return;
      field.focus();
      field.select();
    }, {injector: this.injector});
  }
}
