import {defineComponent, h, type PropType} from 'vue';
import {ganttModel, type BaftGanttTask} from '../shared/gantt-chart';
export type {BaftGanttTask} from '../shared/gantt-chart';

export const BaftGanttChart = defineComponent({name: 'BaftGanttChart',
  props: {label: {type: String, required: true}, tasks: {type: Array as PropType<readonly BaftGanttTask[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = ganttModel(p.tasks, p.locale);
    return h('figure', {class: 'bf-gantt', lang: p.locale, dir: p.dir}, [h('figcaption', [h('strong', p.label)]),
      m.error ? h('p', {class: 'bf-chart-empty'}, m.error) : [
        h('div', {class: 'bf-gantt__axis', 'aria-hidden': 'true'}, [h('span', m.text.schedule),
          h('div', [h('bdi', m.firstLabel), m.first !== m.last ? h('bdi', m.lastLabel) : null])]),
        h('ol', {class: 'bf-gantt__tasks', role: 'list'}, m.rows!.map(row => h('li', {key: row.id, class: 'bf-gantt__task'}, [
          h('div', {class: 'bf-gantt__info'}, [h('strong', [h('bdi', row.label)]),
            h('span', [h('time', {datetime: row.start}, row.startLabel), row.start !== row.end ? [' ' + m.text.to + ' ', h('time', {datetime: row.end}, row.endLabel)] : null]),
            row.progressLabel == null ? null : h('span', [m.text.progress + ' ', h('bdi', row.progressLabel)])]),
          h('div', {class: 'bf-gantt__track', 'aria-hidden': 'true'}, [h('div', {class: 'bf-gantt__bar',
            style: {marginInlineStart: row.offset + '%', inlineSize: row.width + '%'}},
          row.progress == null ? [] : [h('span', {style: {inlineSize: row.progress + '%'}})])]),
        ]))),
        m.hasProgress ? h('div', {class: 'bf-gantt__legend'}, [h('span', [h('i', {class: 'bf-gantt__key-planned'}), m.text.planned]),
          h('span', [h('i', {class: 'bf-gantt__key-completed'}), m.text.completed])]) : null,
      ],
    ]);
  };},
});
