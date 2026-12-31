import {Component} from '@angular/core';
import {BaftTextHighlightComponent} from '../../angular';

// Load styles/tokens.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-text-highlight-en', standalone: true, imports: [BaftTextHighlightComponent],
  template: `<div lang="en" dir="ltr" data-example="text-highlight">
    <baft-text-highlight text="Order shipping status" query="shipping"/>
  </div>`})
export class TextHighlightDemo {}
