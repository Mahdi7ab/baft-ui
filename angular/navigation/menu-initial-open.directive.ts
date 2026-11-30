import {Directive, input} from '@angular/core';

// Capture the initial attribute once. The browser owns subsequent user toggles.
@Directive({selector: 'details[baftMenuInitialOpen]', host: {'[attr.open]': 'initialOpen ? "" : null'}})
export class MenuInitialOpenDirective {
  readonly baftMenuInitialOpen = input.required<boolean>();
  protected initialOpen = false;
  ngOnInit() { this.initialOpen = this.baftMenuInitialOpen(); }
}
