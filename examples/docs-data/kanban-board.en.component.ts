import {Component, signal} from '@angular/core';
import {BaftKanbanBoardComponent, type BaftBoardCard, type BaftBoardMove} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-kanban-board-example-en', standalone: true, imports: [BaftKanbanBoardComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: '<baft-kanban-board label="Order workflow" locale="en" [columns]="columns" [cards]="cards()" movable (cardMove)="move($event)" />'})
export default class KanbanBoardEnglishExampleComponent {
  readonly columns = [
    {
      "id": "todo",
      "label": "To do"
    },
    {
      "id": "doing",
      "label": "In progress"
    },
    {
      "id": "done",
      "label": "Done"
    }
  ];
  readonly cardsInitial: readonly BaftBoardCard[] = [
    {
      "id": "1",
      "columnId": "todo",
      "title": "Review order"
    },
    {
      "id": "2",
      "columnId": "doing",
      "title": "Pack shipment"
    }
  ];
  private readonly state = signal(this.cardsInitial);
  readonly cards = this.state.asReadonly();
  move(request: BaftBoardMove) {
    this.state.update(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
}
