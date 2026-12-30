import {defineComponent, h, type PropType} from 'vue';
import {waterfallModel, type BaftWaterfallItem} from '../shared/waterfall-chart';
export type {BaftWaterfallItem} from '../shared/waterfall-chart';

export const BaftWaterfallChart = defineComponent({name: 'BaftWaterfallChart',
  props: {label: {type: String, required: true}, items: {type: Array as PropType<readonly BaftWaterfallItem[]>, required: true},
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = waterfallModel(p.items, p.locale);
    return h('figure', {class: 'bf-waterfall', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error ? h('p', {class: 'bf-waterfall__empty'}, m.error) : h('ol', {class: 'bf-waterfall__rows', role: 'list'}, m.rows.map((row, i) =>
        h('li', {key: i, class: 'bf-waterfall__row', 'data-kind': row.kind}, [
          h('div', {class: 'bf-waterfall__heading'}, [h('strong', h('bdi', row.label)), h('span', [m.text[row.kind] + ' ', h('bdi', row.value)])]),
          h('div', {class: 'bf-waterfall__track', 'aria-hidden': 'true'}, [
            h('i', {class: 'bf-waterfall__zero', style: {insetInlineStart: `${m.zero}%`}}),
            h('i', {class: 'bf-waterfall__bar', style: {insetInlineStart: `${row.offset}%`, inlineSize: `${row.width}%`}}),
          ]), h('span', {class: 'bf-waterfall__balance'}, [m.text.balance + ' ', h('bdi', row.balance)]),
        ]))),
    ]);
  };},
});
