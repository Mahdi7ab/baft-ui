import {Component, signal} from '@angular/core';
import {BaftActionBarComponent, type BaftActionBarItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-action-bar-demo', standalone: true, imports: [BaftActionBarComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-action-bar [actions]="actions" label="Order actions" locale="en" (action)="last.set($event)" />
    <p role="status">@if (last()) {Selected action: {{last()}}}</p>`})
export class ActionBarDemoComponent {
  readonly actions: BaftActionBarItem[] = [{id: 'save', label: 'Save', tone: 'primary'},
    {id: 'cancel', label: 'Cancel'}, {id: 'sync', label: 'Sync', busy: true}];
  readonly last = signal('');
}
