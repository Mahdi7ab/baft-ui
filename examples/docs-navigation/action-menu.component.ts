import {Component, signal} from '@angular/core';
import {BaftActionMenuComponent, type BaftMenuAction} from '../../angular';

// Load styles/tokens.css and styles/action-menu.css globally.
@Component({selector: 'app-action-menu-demo', standalone: true, imports: [BaftActionMenuComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-action-menu panelId="demo-warehouse-actions" label="عملیات انبار" [actions]="actions" (action)="selection.set($event)" />
    <p role="status">{{selectedLabel() ?? 'هنوز عملیاتی انتخاب نشده است'}}</p>`})
export class ActionMenuDemoComponent {
  readonly actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "مشاهدهٔ جزئیات"
  },
  {
    "id": "rename",
    "label": "تغییر نام"
  },
  {
    "id": "archive",
    "label": "بایگانی",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "حذف",
    "danger": true
  }
];
  readonly selection = signal('');
  selectedLabel() {return this.actions.find(action => action.id === this.selection())?.label;}
}
