import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftLookupComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';

interface Destination extends BaftFieldOption {
  province: string;
}

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-lookup-example',
  standalone: true,
  imports: [BaftLookupComponent, ReactiveFormsModule],
  template: `
    <div dir="rtl" lang="fa">
      <p>نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید.</p>
      <baft-lookup
        label="جست‌وجوی مقصد"
        [options]="destinations"
        [formControl]="destinationKey"
        (entityChange)="destination.set($event)"
      />
      <p role="status">
        @if (destination(); as entity) {
          مقصد انتخاب‌شده: {{ entity.label }} (استان {{ entity.province }})؛ کلید: <bdi dir="ltr">{{ destinationKey.value }}</bdi>
        } @else { مقصدی انتخاب نشده است. }
      </p>
    </div>
  `,
})
export class LookupExampleComponent {
  readonly destinations: readonly Destination[] = [
    {key: 'tehran', label: 'تهران', province: 'تهران'},
    {key: 'rasht', label: 'رشت', province: 'گیلان'},
    {key: 'shiraz', label: 'شیراز', province: 'فارس'},
  ];
  readonly destinationKey = new FormControl<BaftFieldKey | null>(null);
  readonly destination = signal<Destination | null>(null);
}
