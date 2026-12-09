import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftLookupComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';

interface Destination extends BaftFieldOption {
  province: string;
}

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-lookup-example-en',
  standalone: true,
  imports: [BaftLookupComponent, ReactiveFormsModule],
  template: `
    <div dir="ltr" lang="en">
      <p>Search for a city, then select it from the list.</p>
      <baft-lookup locale="en"
        label="Find a destination"
        [options]="destinations"
        [formControl]="destinationKey"
        (entityChange)="destination.set($event)"
      />
      <p role="status">
        @if (destination(); as entity) {
          Selected destination: {{ entity.label }} ({{ entity.province }} Province). Key: <bdi dir="ltr">{{ destinationKey.value }}</bdi>
        } @else { No destination selected. }
      </p>
    </div>
  `,
})
export class LookupEnglishExampleComponent {
  readonly destinations: readonly Destination[] = [
    {key: 'tehran', label: 'Tehran', province: 'Tehran'},
    {key: 'rasht', label: 'Rasht', province: 'Gilan'},
    {key: 'shiraz', label: 'Shiraz', province: 'Fars'},
  ];
  readonly destinationKey = new FormControl<BaftFieldKey | null>(null);
  readonly destination = signal<Destination | null>(null);
}
