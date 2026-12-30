import {Component, signal} from '@angular/core';
import {BaftChecklistComponent, type BaftChecklistItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-checklist-demo', standalone: true, imports: [BaftChecklistComponent],
  template: `<baft-checklist label="Order preparation" locale="en" dir="ltr" [items]="items" [checkedIds]="checkedIds()" (checkedIdsChange)="checkedIds.set($event)" />`})
export class ChecklistExampleComponent {
  readonly items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "Verify address"
  },
  {
    "id": "pack",
    "label": "Pack items"
  },
  {
    "id": "ship",
    "label": "Dispatch"
  }
];
  readonly checkedIds = signal<string[]>(['address']);
}
