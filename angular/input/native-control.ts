import {Directive, ElementRef, Renderer2, booleanAttribute, inject, input, type OnChanges, type SimpleChanges} from '@angular/core';
import type {UiControlSize} from '../button/ui-button.component';

/** Both Baft native controls keep the host framework's value accessors. */
@Directive({host: {'[attr.data-size]': 'controlSize()'}})
export abstract class BaftNativeControl implements OnChanges {
  readonly controlSize = input<UiControlSize>('md');
  readonly invalid = input(false, {transform: booleanAttribute});
  private readonly element = inject<ElementRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>>(ElementRef).nativeElement;
  private readonly renderer = inject(Renderer2);

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['invalid']) return;
    // A Material host owns this attribute; never compete with its error-state binding.
    if (this.element.hasAttribute('matinput') || this.element.hasAttribute('matnativecontrol') ||
      this.element.hasAttribute('matInput') || this.element.hasAttribute('matNativeControl')) return;
    if (this.invalid()) this.renderer.setAttribute(this.element, 'aria-invalid', 'true');
    else this.renderer.removeAttribute(this.element, 'aria-invalid');
  }
}
