import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftFileUploadComponent} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-file-upload-example-en',
  standalone: true,
  imports: [BaftFileUploadComponent, ReactiveFormsModule],
  template: `
    <div dir="ltr" lang="en">
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>
      <baft-file-upload
        locale="en"
        label="Image attachments"
        [allowedTypes]="['image/*']"
        [maxFiles]="2"
        [maxBytes]="maxBytes"
        [formControl]="files"
      />
      <p role="status">Selected files: {{ files.value.length.toLocaleString('en-US') }}</p>
    </div>
  `,
})
export class FileUploadEnglishExampleComponent {
  readonly maxBytes = 2 * 1024 ** 2;
  readonly files = new FormControl<readonly File[]>([], {nonNullable: true});
}
