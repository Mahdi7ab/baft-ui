import {Component, signal} from '@angular/core';
import {BaftFileListComponent, type BaftFileListItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-file-list-demo', standalone: true, imports: [BaftFileListComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-file-list [items]="files()" label="وضعیت فایل‌ها" removable retryable
      (remove)="remove($event)" (retry)="retry($event)" />`})
export class FileListDemoComponent {
  readonly files = signal<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'ارتباط قطع شد.'},
  ]);
  remove(id: string) {this.files.update(files => files.filter(file => file.id !== id));}
  retry(id: string) {this.files.update(files => files.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file));}
}
