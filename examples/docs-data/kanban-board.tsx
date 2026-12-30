import {useState} from 'react';
import {BaftKanbanBoard, type BaftBoardCard, type BaftBoardMove} from '../../react';
import '../../styles/tokens.css';
import '../../styles/kanban-board.css';

const columns = [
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
const initialCards: readonly BaftBoardCard[] = [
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

export default function KanbanBoardExample() {
  const [cards, setCards] = useState(initialCards);
  function move(request: BaftBoardMove) {
    setCards(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
  return <div lang="fa" dir="rtl"><BaftKanbanBoard label="روند سفارش" locale="fa" columns={columns} cards={cards} movable onCardMove={move}/></div>;
}
