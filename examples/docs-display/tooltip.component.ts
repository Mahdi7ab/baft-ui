import {Component} from '@angular/core';
import {BaftTooltipComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tooltip-demo', standalone: true, imports: [BaftTooltipComponent],
  template: `<div lang="fa" dir="rtl" data-example="tooltip">
    <baft-tooltip label="دربارهٔ زمان تحویل" text="زمان تقریبی رسیدن به مقصد."/>
  </div>`})
export class TooltipDemo {

}
