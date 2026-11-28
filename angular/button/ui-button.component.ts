import { booleanAttribute, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input } from '@angular/core';

export type UiControlSize = 'sm' | 'md' | 'lg';
export type UiButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** Native button semantics, form submission and ARIA attributes stay on the host. */
@Component({
  selector: 'button[app-button], a[app-button]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading()) { <span class="spinner" aria-hidden="true"></span> }
    <ng-content />
  `,
  styleUrl: './ui-button.component.css',
  host: {
    '[attr.type]': 'isAnchor ? null : type()',
    '[attr.disabled]': '!isAnchor && (disabled() || loading()) ? "" : null',
    '[attr.aria-disabled]': 'isAnchor && (disabled() || loading()) ? "true" : null',
    '[attr.tabindex]': 'isAnchor && (disabled() || loading()) ? -1 : null',
    '[class.icon-only]': 'iconOnly()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class.full-width]': 'fullWidth()',
  },
})
export class UiButtonComponent {
  private readonly element = inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef);
  readonly isAnchor = this.element.nativeElement.tagName === 'A';

  constructor() {
    // Capture before RouterLink or consumer click handlers; disabled links must not navigate.
    if (this.isAnchor) {
      const blockDisabledLink = (event: Event) => {
        if (this.disabled() || this.loading()) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      };
      const host = this.element.nativeElement;
      host.addEventListener('click', blockDisabledLink, true);
      host.addEventListener('auxclick', blockDisabledLink, true);
      inject(DestroyRef).onDestroy(() => {
        host.removeEventListener('click', blockDisabledLink, true);
        host.removeEventListener('auxclick', blockDisabledLink, true);
      });
    }
  }

  readonly iconOnly = input(false, { transform: booleanAttribute });
  readonly variant = input<UiButtonVariant>('primary');
  readonly size = input<UiControlSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly fullWidth = input(false, { transform: booleanAttribute });
}
