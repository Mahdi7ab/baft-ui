import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTransferListComponent, type BaftTransferOption} from '../../angular';

// Load styles/tokens.css and styles/transfer-list.css globally.
@Component({selector: 'app-transfer-list-demo', standalone: true, imports: [ReactiveFormsModule, BaftTransferListComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-transfer-list label="Team members" locale="en" [options]="options" [formControl]="members" />`})
export class TransferListDemo {
  readonly options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "Sara Ahmadi"
  },
  {
    "id": "amir",
    "label": "Amir Karimi"
  },
  {
    "id": "mina",
    "label": "Mina Rahimi"
  }
];
  readonly members = new FormControl<readonly string[]>(['sara'], {nonNullable: true});
}
