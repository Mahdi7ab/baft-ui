import {Component, signal} from '@angular/core';
import {BaftActionMenuComponent, type BaftMenuAction} from '../../angular';

// Load styles/tokens.css and styles/action-menu.css globally.
@Component({selector: 'app-action-menu-demo', standalone: true, imports: [BaftActionMenuComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-action-menu panelId="demo-warehouse-actions" label="Warehouse actions" [actions]="actions" (action)="selection.set($event)" />
    <p role="status">{{selectedLabel() ?? 'No action selected'}}</p>`})
export class ActionMenuDemoComponent {
  readonly actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "View details"
  },
  {
    "id": "rename",
    "label": "Rename"
  },
  {
    "id": "archive",
    "label": "Archive",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "Delete",
    "danger": true
  }
];
  readonly selection = signal('');
  selectedLabel() {return this.actions.find(action => action.id === this.selection())?.label;}
}
