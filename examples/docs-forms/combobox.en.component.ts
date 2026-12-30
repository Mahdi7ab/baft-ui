import {Component} from '@angular/core';
import {BaftComboboxComponent, type BaftComboboxOption} from '../../angular';

// Load styles/tokens.css and styles/combobox.css globally.
@Component({
  selector: 'app-combobox-demo', standalone: true, imports: [BaftComboboxComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `<baft-combobox fieldId="shipping-destination" label="Shipping destination" locale="en" [options]="options" />`,
})
export class ComboboxDemo {
  readonly options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "Central warehouse"
  },
  {
    "id": "2",
    "label": "West warehouse"
  },
  {
    "id": "3",
    "label": "East warehouse"
  }
];
}
