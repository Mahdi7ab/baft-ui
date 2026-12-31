import {controlLocale} from './control-locale';

export interface BaftBoardColumn {id: string; label: string}
export interface BaftBoardCard {id: string; columnId: string; title: string; description?: string}
export interface BaftBoardMove {cardId: string; fromColumnId: string; toColumnId: string}

export function kanbanModel(columns: readonly BaftBoardColumn[] | null | undefined, cards: readonly BaftBoardCard[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های تابلوی کار معتبر نیستند.', empty: 'ستونی برای نمایش وجود ندارد.', noCards: 'کارت ندارد.',
      move: 'انتقال به', hint: 'دستگیرهٔ کارت را بکشید یا از فهرست انتقال استفاده کنید.', requested: 'درخواست انتقال', to: 'به', count: (n: number) => format.format(n) + ' کارت'}
    : {invalid: 'The board data is invalid.', empty: 'No columns to display.', noCards: 'No cards.',
      move: 'Move to', hint: 'Drag the card handle or use the move selector.', requested: 'Move requested', to: 'to', count: (n: number) => format.format(n) + (n === 1 ? ' card' : ' cards')};
  if (columns == null || cards == null || !Array.isArray(columns) || !Array.isArray(cards)) return {text, error: text.invalid};
  if (!columns.length) return {text, error: cards.length ? text.invalid : text.empty};
  const columnIds = new Set<string>(), cardIds = new Set<string>();
  for (const column of columns) {
    if (!column || typeof column.id !== 'string' || !column.id.trim() || columnIds.has(column.id) ||
      typeof column.label !== 'string' || !column.label.trim()) return {text, error: text.invalid};
    columnIds.add(column.id);
  }
  for (const card of cards) {
    if (!card || typeof card.id !== 'string' || !card.id.trim() || cardIds.has(card.id) ||
      !columnIds.has(card.columnId) || typeof card.title !== 'string' || !card.title.trim() ||
      (card.description != null && typeof card.description !== 'string')) return {text, error: text.invalid};
    cardIds.add(card.id);
  }
  const groups = columns.map((column: BaftBoardColumn) => ({...column, cards: [] as BaftBoardCard[], count: ''}));
  const groupsById = new Map(groups.map(group => [group.id, group]));
  for (const card of cards as readonly BaftBoardCard[]) groupsById.get(card.columnId)!.cards.push(card);
  for (const group of groups) group.count = text.count(group.cards.length);
  return {text, error: null, groups, columns, cards};
}

export function boardMove(columns: readonly BaftBoardColumn[], cards: readonly BaftBoardCard[], cardId: string, toColumnId: string): BaftBoardMove | null {
  const card = cards.find(item => item.id === cardId);
  return card && card.columnId !== toColumnId && columns.some(column => column.id === card.columnId) && columns.some(column => column.id === toColumnId)
    ? {cardId, fromColumnId: card.columnId, toColumnId} : null;
}

/** Restore focus after a controlled move has re-rendered the card in its new column. */
export function focusBoardCard(root: HTMLElement | null | undefined, move: BaftBoardMove) {
  const document = root?.ownerDocument, view = document?.defaultView;
  if (!root || !document || !view) return;
  const active = document.activeElement;
  const isDocumentFocus = (element: Element | null) => !element || element === document.body || element === document.documentElement;
  // A controlled update may already have removed the original select.
  if (!isDocumentFocus(active) && !(active?.matches('select') &&
    active.closest('[data-board-card]')?.getAttribute('data-board-card') === move.cardId && root.contains(active))) return;
  view.requestAnimationFrame(() => {
    // The user or host may have moved focus while the card was rendering.
    if (!root.isConnected || (document.activeElement !== active && !isDocumentFocus(document.activeElement))) return;
    const column = Array.from(root.querySelectorAll<HTMLElement>('[data-board-column]'))
      .find(node => node.dataset.boardColumn === move.toColumnId);
    const card = Array.from(column?.querySelectorAll<HTMLElement>('[data-board-card]') ?? [])
      .find(node => node.dataset.boardCard === move.cardId);
    card?.querySelector<HTMLSelectElement>('select')?.focus();
  });
}
