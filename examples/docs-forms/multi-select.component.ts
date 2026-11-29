import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftMultiSelectComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-multi-select-example',
  standalone: true,
  imports: [BaftMultiSelectComponent, ReactiveFormsModule],
  template: `
    <div dir="rtl" lang="fa">
      <p>با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست.</p>
      <baft-multi-select label="مقصدهای ارسال" [options]="destinations" [formControl]="destinationKeys" />
      <p role="status">
        تعداد انتخاب‌ها: {{ destinationKeys.value.length.toLocaleString('fa') }}؛ کلیدها:
        @if (destinationKeys.value.length) {
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>
        } @else { هیچ‌کدام }
      </p>
    </div>
  `,
})
export class MultiSelectExampleComponent {
  readonly destinations: readonly BaftFieldOption[] = [
    {key: 'rasht', label: 'رشت', group: 'شمال'},
    {key: 'sari', label: 'ساری', group: 'شمال'},
    {key: 'tehran', label: 'تهران', group: 'مرکز'},
    {key: 'isfahan', label: 'اصفهان', group: 'مرکز'},
    {key: 'qom', label: 'قم', group: 'مرکز', disabled: true},
  ];
  readonly destinationKeys = new FormControl<readonly BaftFieldKey[]>([], {nonNullable: true});
}
