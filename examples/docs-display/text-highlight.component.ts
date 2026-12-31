import {Component} from '@angular/core';
import {BaftTextHighlightComponent} from '../../angular';

// Load styles/tokens.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-text-highlight-fa', standalone: true, imports: [BaftTextHighlightComponent],
  template: `<div lang="fa" dir="rtl" data-example="text-highlight">
    <baft-text-highlight text="وضعیت ارسال سفارش" query="ارسال"/>
  </div>`})
export class TextHighlightDemo {}
