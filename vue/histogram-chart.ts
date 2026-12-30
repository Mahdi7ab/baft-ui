import {defineComponent, h, type PropType} from 'vue';
import {histogramModel} from '../shared/histogram-chart';

export const BaftHistogramChart = defineComponent({name: 'BaftHistogramChart',
  props: {label: {type: String, required: true}, values: {type: Array as PropType<readonly number[]>, required: true},
    binCount: {type: Number, default: 8}, description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = histogramModel(p.values, p.binCount, p.locale);
    return h('figure', {class: 'bf-histogram', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error ? h('p', {class: 'bf-comparison-empty'}, m.error) : [
        h('div', {class: 'bf-histogram__graphic', 'aria-hidden': 'true'}, [
          h('div', {class: 'bf-histogram__bars'}, m.bins!.map((bin, i) => h('i', {key: i, style: {blockSize: `${bin.height}%`}}))),
          h('div', {class: 'bf-histogram__axis'}, [h('bdi', m.min), h('bdi', m.max)]),
        ]),
        h('details', {class: 'bf-histogram__data'}, [h('summary', m.text.details), h('p', m.text.note),
          h('div', {class: 'bf-histogram__table-wrap'}, [h('table', [
            h('thead', [h('tr', [m.text.lower, m.text.upper, m.text.count].map(t => h('th', {scope: 'col'}, t)))]),
            h('tbody', m.bins!.map((bin, i) => h('tr', {key: i}, [bin.lower, bin.upper, bin.count].map(t => h('td', [h('bdi', t)]))))),
          ])]),
        ]),
      ],
    ]);
  };},
});
