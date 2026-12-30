import {useState} from 'react';
import {BaftKanbanBoard, type BaftBoardCard, type BaftBoardMove} from '../../react';
import '../../styles/tokens.css';
import '../../styles/kanban-board.css';

const columns = [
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
const initialCards: readonly BaftBoardCard[] = [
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

export default function KanbanBoardEnglishExample() {
  const [cards, setCards] = useState(initialCards);
  function move(request: BaftBoardMove) {
    setCards(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
  return <div lang="en" dir="ltr"><BaftKanbanBoard label="Order workflow" locale="en" columns={columns} cards={cards} movable onCardMove={move}/></div>;
}
