import React, {useRef, useState} from 'react';
import {boardMove, focusBoardCard, kanbanModel, type BaftBoardCard, type BaftBoardColumn, type BaftBoardMove} from '../shared/kanban-board';
export type {BaftBoardCard, BaftBoardColumn, BaftBoardMove} from '../shared/kanban-board';

export interface BaftKanbanBoardProps {
  label: string; columns: readonly BaftBoardColumn[]; cards: readonly BaftBoardCard[];
  movable?: boolean; disabled?: boolean; locale?: string; dir?: 'rtl' | 'ltr';
  onCardMove?: (move: BaftBoardMove) => void;
}

export function BaftKanbanBoard({label, columns, cards, movable = false, disabled = false, locale = 'fa', dir, onCardMove}: BaftKanbanBoardProps) {
  const m = kanbanModel(columns, cards, locale), root = useRef<HTMLElement>(null);
  const dragging = useRef<string | null>(null);
  const [over, setOver] = useState<string | null>(null), [status, setStatus] = useState('');
  const enabled = movable && !disabled;
  function move(cardId: string, columnId: string, restoreFocus: boolean) {
    if (!enabled) return;
    const request = boardMove(columns, cards, cardId, columnId);
    if (!request) return;
    const card = cards.find(c => c.id === cardId), column = columns.find(c => c.id === columnId);
    setStatus(m.text.requested + ': ' + card?.title + ' ' + m.text.to + ' ' + column?.label);
    onCardMove?.(request);
    if (restoreFocus) focusBoardCard(root.current, request);
  }
  function endDrag() { dragging.current = null; setOver(null); }
  return <section ref={root} className="bf-kanban" aria-label={label} lang={locale} dir={dir}>
    <h2 className="bf-kanban__title">{label}</h2>
    {enabled && m.error === null && <p className="bf-kanban__hint">{m.text.hint}</p>}
    {m.error !== null ? <p className="bf-chart-empty">{m.error}</p> : <div className="bf-kanban__columns">
      {m.groups.map(column => <section key={column.id} className="bf-kanban__column" data-board-column={column.id}
        data-over={over === column.id || undefined}
        onDragOver={e => {if (enabled && dragging.current && boardMove(columns, cards, dragging.current, column.id)) {e.preventDefault(); setOver(column.id);}}}
        onDragLeave={e => {if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(null);}}
        onDrop={e => {if (enabled && dragging.current) {e.preventDefault(); move(dragging.current, column.id, false);} endDrag();}}>
        <header className="bf-kanban__header"><h3><bdi>{column.label}</bdi></h3><span>{column.count}</span></header>
        {column.cards.length === 0 && <p className="bf-kanban__empty">{m.text.noCards}</p>}
        {column.cards.map(card => <article key={card.id} className="bf-kanban__card" data-board-card={card.id}>
          <div className="bf-kanban__card-title"><strong><bdi>{card.title}</bdi></strong>
            {enabled && <span className="bf-kanban__handle" draggable aria-hidden="true"
              onDragStart={e => {dragging.current = card.id; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', card.id);}}
              onDragEnd={endDrag}>⠿</span>}</div>
          {card.description && <p><bdi>{card.description}</bdi></p>}
          {movable && <label className="bf-kanban__move"><span>{m.text.move}</span>
            <select aria-label={m.text.move + ': ' + card.title} value={card.columnId} disabled={!enabled}
              onChange={e => move(card.id, e.currentTarget.value, true)}>
              {columns.map(target => <option key={target.id} value={target.id}>{target.label}</option>)}
            </select></label>}
        </article>)}
      </section>)}
    </div>}
    <span className="bf-kanban__status" role="status" aria-live="polite">{status}</span>
  </section>;
}
