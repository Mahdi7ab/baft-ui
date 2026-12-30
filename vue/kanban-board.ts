import {defineComponent, h, ref, type PropType} from 'vue';
import {boardMove, focusBoardCard, kanbanModel, type BaftBoardCard, type BaftBoardColumn, type BaftBoardMove} from '../shared/kanban-board';
export type {BaftBoardCard, BaftBoardColumn, BaftBoardMove} from '../shared/kanban-board';

export const BaftKanbanBoard = defineComponent({name: 'BaftKanbanBoard',
  props: {label: {type: String, required: true}, columns: {type: Array as PropType<readonly BaftBoardColumn[]>, required: true},
    cards: {type: Array as PropType<readonly BaftBoardCard[]>, required: true}, movable: Boolean, disabled: Boolean,
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {cardMove: (_move: BaftBoardMove) => true},
  setup(p, {emit}) {
    const root = ref<HTMLElement | null>(null), over = ref<string | null>(null), status = ref('');
    let dragging: string | null = null;
    function endDrag() {dragging = null; over.value = null;}
    function move(cardId: string, columnId: string, restoreFocus: boolean) {
      if (!p.movable || p.disabled) return;
      const request = boardMove(p.columns, p.cards, cardId, columnId);
      if (!request) return;
      const text = kanbanModel(p.columns, p.cards, p.locale).text;
      status.value = text.requested + ': ' + p.cards.find(c => c.id === cardId)?.title + ' ' + text.to + ' ' + p.columns.find(c => c.id === columnId)?.label;
      emit('cardMove', request);
      if (restoreFocus) focusBoardCard(root.value, request);
    }
    return () => {
      const m = kanbanModel(p.columns, p.cards, p.locale), enabled = p.movable && !p.disabled;
      return h('section', {ref: root, class: 'bf-kanban', 'aria-label': p.label, lang: p.locale, dir: p.dir}, [
        h('h2', {class: 'bf-kanban__title'}, p.label),
        enabled && m.error === null ? h('p', {class: 'bf-kanban__hint'}, m.text.hint) : null,
        m.error !== null ? h('p', {class: 'bf-chart-empty'}, m.error) : h('div', {class: 'bf-kanban__columns'},
          m.groups.map(column => h('section', {key: column.id, class: 'bf-kanban__column', 'data-board-column': column.id,
            'data-over': over.value === column.id || undefined,
            onDragover: (e: DragEvent) => {if (enabled && dragging && boardMove(p.columns, p.cards, dragging, column.id)) {e.preventDefault(); over.value = column.id;}},
            onDragleave: (e: DragEvent) => {if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) over.value = null;},
            onDrop: (e: DragEvent) => {if (enabled && dragging) {e.preventDefault(); move(dragging, column.id, false);} endDrag();},
          }, [
            h('header', {class: 'bf-kanban__header'}, [h('h3', [h('bdi', column.label)]), h('span', column.count)]),
            column.cards.length ? null : h('p', {class: 'bf-kanban__empty'}, m.text.noCards),
            ...column.cards.map(card => h('article', {key: card.id, class: 'bf-kanban__card', 'data-board-card': card.id}, [
              h('div', {class: 'bf-kanban__card-title'}, [h('strong', [h('bdi', card.title)]), enabled ? h('span', {
                class: 'bf-kanban__handle', draggable: true, 'aria-hidden': 'true',
                onDragstart: (e: DragEvent) => {if (!e.dataTransfer) return; dragging = card.id; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', card.id);},
                onDragend: endDrag,
              }, '⠿') : null]),
              card.description ? h('p', [h('bdi', card.description)]) : null,
              p.movable ? h('label', {class: 'bf-kanban__move'}, [h('span', m.text.move), h('select', {
                'aria-label': m.text.move + ': ' + card.title, value: card.columnId, disabled: !enabled,
                onChange: (e: Event) => {const select = e.currentTarget as HTMLSelectElement, target = select.value; select.value = card.columnId; move(card.id, target, true);},
              }, p.columns.map(target => h('option', {key: target.id, value: target.id}, target.label)))]) : null,
            ])),
          ]))),
        h('span', {class: 'bf-kanban__status', role: 'status', 'aria-live': 'polite'}, status.value),
      ]);
    };
  },
});
