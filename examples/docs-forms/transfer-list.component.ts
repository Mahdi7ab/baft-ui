import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTransferListComponent, type BaftTransferOption} from '../../angular';

// Load styles/tokens.css and styles/transfer-list.css globally.
@Component({selector: 'app-transfer-list-demo', standalone: true, imports: [ReactiveFormsModule, BaftTransferListComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-transfer-list label="اعضای تیم" locale="fa" [options]="options" [formControl]="members" />`})
export class TransferListDemo {
  readonly options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "سارا احمدی"
  },
  {
    "id": "amir",
    "label": "امیر کریمی"
  },
  {
    "id": "mina",
    "label": "مینا رحیمی"
  }
];
  readonly members = new FormControl<readonly string[]>(['sara'], {nonNullable: true});
}
