import {Component, signal} from '@angular/core';
import {BaftInlineEditComponent} from '../../angular';

// Load styles/tokens.css and styles/inline-edit.css globally.
@Component({selector: 'app-inline-edit-demo', standalone: true, imports: [BaftInlineEditComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-inline-edit fieldId="demo-inline-warehouse" label="Warehouse name" locale="en"
      [value]="value()" [save]="save" [maxLength]="80" required />`})
export class InlineEditDemoComponent {
  readonly value = signal("Central warehouse");
  readonly save = (value: string) => {this.value.set(value);};
}
