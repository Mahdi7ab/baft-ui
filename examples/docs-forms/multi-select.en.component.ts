import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftMultiSelectComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-multi-select-example-en',
  standalone: true,
  imports: [BaftMultiSelectComponent, ReactiveFormsModule],
  template: `
    <div dir="ltr" lang="en">
      <p>Search by city or region. Qom cannot be selected in this example.</p>
      <baft-multi-select locale="en" label="Shipping destinations" [options]="destinations" [formControl]="destinationKeys" />
      <p role="status">
        Selected destinations: {{ destinationKeys.value.length.toLocaleString('en-US') }}. Keys:
        @if (destinationKeys.value.length) {
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>
        } @else { None }
      </p>
    </div>
  `,
})
export class MultiSelectEnglishExampleComponent {
  readonly destinations: readonly BaftFieldOption[] = [
    {key: 'rasht', label: 'Rasht', group: 'North'},
    {key: 'sari', label: 'Sari', group: 'North'},
    {key: 'tehran', label: 'Tehran', group: 'Central'},
    {key: 'isfahan', label: 'Isfahan', group: 'Central'},
    {key: 'qom', label: 'Qom', group: 'Central', disabled: true},
  ];
  readonly destinationKeys = new FormControl<readonly BaftFieldKey[]>([], {nonNullable: true});
}
