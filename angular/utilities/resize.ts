import { afterNextRender, DestroyRef, Directive, ElementRef, inject, output } from '@angular/core';
import { observeBaftSize, type BaftContentSize } from '../../shared/utilities/resize';
export type { BaftContentSize } from '../../shared/utilities/resize';
@Directive({selector:'[baftResize]', standalone:true})
export class BaftResizeDirective {
  readonly baftResize = output<BaftContentSize>();
  constructor() {
    const element = inject(ElementRef<Element>).nativeElement, destroy = inject(DestroyRef);
    afterNextRender(() => destroy.onDestroy(observeBaftSize(element, size => this.baftResize.emit(size))));
  }
}
