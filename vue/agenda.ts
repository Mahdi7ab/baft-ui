import {defineComponent, h, type PropType} from 'vue';
import {agendaModel, type BaftAgendaEvent} from '../shared/agenda';
export type {BaftAgendaEvent} from '../shared/agenda';

export const BaftAgenda = defineComponent({name: 'BaftAgenda',
  props: {label: {type: String, required: true}, events: {type: Array as PropType<readonly BaftAgendaEvent[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>, selectable: Boolean, selectedId: String},
  emits: {'eventSelect': (_id: string) => true},
  setup(p, {emit}) {return () => {
    const m = agendaModel(p.events, p.locale);
    return h('section', {class: 'bf-agenda', 'aria-label': p.label, lang: p.locale, dir: p.dir}, [
      h('strong', {class: 'bf-agenda__title'}, p.label),
      m.error !== null ? h('p', m.error) : !m.groups.length ? h('p', m.text.empty) : m.groups.map(group =>
        h('div', {key: group.date, class: 'bf-agenda__day'}, [
          h('h3', [h('time', {datetime: group.date}, group.label)]),
          h('ul', group.events.map(event => {
            const content = [
              h('span', {class: 'bf-agenda__time'}, event.startLabel ? [
                h('time', {datetime: event.date + 'T' + event.start}, event.startLabel),
                event.endLabel ? [' – ', h('time', {datetime: event.date + 'T' + event.end}, event.endLabel)] : null,
              ] : m.text.allDay),
              h('span', {class: 'bf-agenda__name'}, event.title),
              event.location ? h('span', {class: 'bf-agenda__detail'}, event.location) : null,
              event.description ? h('span', {class: 'bf-agenda__detail'}, event.description) : null,
            ];
            return h('li', {key: event.id}, [p.selectable
              ? h('button', {type: 'button', class: 'bf-agenda__event', disabled: event.disabled,
                'aria-pressed': p.selectedId === event.id, onClick: () => emit('eventSelect', event.id)}, content)
              : h('div', {class: 'bf-agenda__event'}, content)]);
          })),
        ])),
    ]);
  };},
});
