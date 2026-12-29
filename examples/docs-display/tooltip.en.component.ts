import {Component} from '@angular/core';
import {BaftTooltipComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tooltip-demo', standalone: true, imports: [BaftTooltipComponent],
  template: `<div lang="en" dir="ltr" data-example="tooltip">
    <baft-tooltip label="About delivery time" text="Estimated arrival at the destination."/>
  </div>`})
export class TooltipDemo {

}
