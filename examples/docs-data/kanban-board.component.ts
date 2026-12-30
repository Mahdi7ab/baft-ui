import {Component, signal} from '@angular/core';
import {BaftKanbanBoardComponent, type BaftBoardCard, type BaftBoardMove} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-kanban-board-example', standalone: true, imports: [BaftKanbanBoardComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: '<baft-kanban-board label="روند سفارش" locale="fa" [columns]="columns" [cards]="cards()" movable (cardMove)="move($event)" />'})
export default class KanbanBoardExampleComponent {
  readonly columns = [
    {
      "id": "todo",
      "label": "در انتظار"
    },
    {
      "id": "doing",
      "label": "در حال انجام"
    },
    {
      "id": "done",
      "label": "انجام‌شده"
    }
  ];
  readonly cardsInitial: readonly BaftBoardCard[] = [
    {
      "id": "1",
      "columnId": "todo",
      "title": "بررسی سفارش"
    },
    {
      "id": "2",
      "columnId": "doing",
      "title": "بسته‌بندی مرسوله"
    }
  ];
  private readonly state = signal(this.cardsInitial);
  readonly cards = this.state.asReadonly();
  move(request: BaftBoardMove) {
    this.state.update(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
}
