import {afterNextRender, DestroyRef, Directive, ElementRef, inject, NgZone} from '@angular/core';
import {observeNavigationPanel} from '../../shared/navigation/position';

@Directive({selector: '[baftNavigationPanel]', standalone: true})
export class NavigationPanelDirective {
  constructor() {
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroy = inject(DestroyRef), zone = inject(NgZone);
    afterNextRender(() => {
      const dispose = zone.runOutsideAngular(() => observeNavigationPanel(root));
      destroy.onDestroy(dispose);
    });
  }
}
