import {Component} from '@angular/core';
import {BaftExpandableTextComponent} from '../../angular';

// Load styles/tokens.css, styles/accessibility.css and styles/text-display.css globally.
@Component({
  selector: 'app-docs-expandable-text-demo', standalone: true, imports: [BaftExpandableTextComponent],
  template: `
    <div lang="en" dir="ltr" data-example="expandable-text">
      <baft-expandable-text text="The order is ready for pickup. The courier can collect the packages from the central warehouse entrance." [maxWords]="8" locale="en"/>
    </div>
  `,
})
export class ExpandableTextDemo {}
