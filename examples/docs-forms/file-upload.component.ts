import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftFileUploadComponent} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-file-upload-example',
  standalone: true,
  imports: [BaftFileUploadComponent, ReactiveFormsModule],
  template: `
    <div dir="rtl" lang="fa">
      <p>تا ۲ تصویر (<bdi dir="ltr"><code>image/*</code></bdi>) با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند.</p>
      <baft-file-upload
        label="تصاویر پیوست"
        [allowedTypes]="['image/*']"
        [maxFiles]="2"
        [maxBytes]="maxBytes"
        [formControl]="files"
      />
      <p role="status">تعداد فایل‌های انتخاب‌شده: {{ files.value.length.toLocaleString('fa') }}</p>
    </div>
  `,
})
export class FileUploadExampleComponent {
  readonly maxBytes = 2 * 1024 ** 2;
  readonly files = new FormControl<readonly File[]>([], {nonNullable: true});
}
