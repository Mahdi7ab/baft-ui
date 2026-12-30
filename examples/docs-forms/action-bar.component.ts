import {Component, signal} from '@angular/core';
import {BaftActionBarComponent, type BaftActionBarItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-action-bar-demo', standalone: true, imports: [BaftActionBarComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-action-bar [actions]="actions" label="عملیات سفارش" (action)="last.set($event)" />
    <p role="status">@if (last()) {عملیات انتخاب‌شده: {{last()}}}</p>`})
export class ActionBarDemoComponent {
  readonly actions: BaftActionBarItem[] = [{id: 'save', label: 'ذخیره', tone: 'primary'},
    {id: 'cancel', label: 'انصراف'}, {id: 'sync', label: 'همگام‌سازی', busy: true}];
  readonly last = signal('');
}
