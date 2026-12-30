import {defineComponent, h, type PropType} from 'vue';
import {gaugeModel} from '../shared/gauge-chart';
export type {BaftGaugeOptions} from '../shared/gauge-chart';

export const BaftGaugeChart = defineComponent({name: 'BaftGaugeChart',
  props: {label: {type: String, required: true}, value: {type: Number, required: true},
    min: {type: Number, default: 0}, max: {type: Number, default: 100}, target: Number, unit: String,
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = gaugeModel(p);
    const value = (label: string, text: string) => h('div', [h('dt', label), h('dd', [h('bdi', text)])]);
    return h('figure', {class: 'bf-gauge', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error !== null ? h('p', m.error) : [
        h('svg', {class: 'bf-gauge__dial', viewBox: '0 0 220 125', 'aria-hidden': 'true', focusable: 'false'}, [
          h('path', {class: 'bf-gauge__track', d: 'M20 110 A90 90 0 0 1 200 110', pathLength: 100}),
          h('path', {class: 'bf-gauge__fill', d: 'M20 110 A90 90 0 0 1 200 110', pathLength: 100, 'stroke-dasharray': m.percent + ' 100'}),
          h('circle', {class: 'bf-gauge__end', cx: m.end.x, cy: m.end.y, r: 4}),
          m.targetInner && m.targetOuter ? h('line', {class: 'bf-gauge__target', x1: m.targetInner.x, y1: m.targetInner.y,
            x2: m.targetOuter.x, y2: m.targetOuter.y}) : null,
        ]),
        h('dl', {class: 'bf-gauge__values'}, [value(m.text.value, m.value),
          m.target ? value(m.text.target, m.target) : null, value(m.text.scale, m.min + ' – ' + m.max)]),
      ],
    ]);
  };},
});
