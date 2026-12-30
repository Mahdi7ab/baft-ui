import {Component} from '@angular/core';
import {BaftComboboxComponent, type BaftComboboxOption} from '../../angular';

// Load styles/tokens.css and styles/combobox.css globally.
@Component({
  selector: 'app-combobox-demo', standalone: true, imports: [BaftComboboxComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<baft-combobox fieldId="shipping-destination" label="مقصد ارسال" locale="fa" [options]="options" />`,
})
export class ComboboxDemo {
  readonly options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "انبار مرکزی"
  },
  {
    "id": "2",
    "label": "انبار غرب"
  },
  {
    "id": "3",
    "label": "انبار شرق"
  }
];
}
