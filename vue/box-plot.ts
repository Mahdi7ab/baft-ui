import {defineComponent, h, type PropType} from 'vue';
import {boxPlotModel, type BaftBoxSummary} from '../shared/box-plot';
export type {BaftBoxSummary} from '../shared/box-plot';

export const BaftBoxPlot = defineComponent({name: 'BaftBoxPlot',
  props: {label: {type: String, required: true}, summary: {type: Object as PropType<BaftBoxSummary>, required: true},
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = boxPlotModel(p.summary, p.locale), points = m.points;
    return h('figure', {class: 'bf-box-plot', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error ? h('p', {class: 'bf-comparison-empty'}, m.error) : [
        h('div', {class: 'bf-box-plot__graphic', 'aria-hidden': 'true'}, [
          h('i', {class: 'bf-box-plot__whisker', style: {insetInlineStart: `${points![0].position}%`, inlineSize: `${points![4].position - points![0].position}%`}}),
          h('i', {class: 'bf-box-plot__box', style: {insetInlineStart: `${points![1].position}%`, inlineSize: `${points![3].position - points![1].position}%`}}),
          ...[points![0], points![2], points![4]].map((point, i) => h('i', {key: i, class: 'bf-box-plot__mark', style: {insetInlineStart: `${point.position}%`}})),
          ...m.outliers!.map((point, i) => h('i', {key: i, class: 'bf-box-plot__outlier', style: {insetInlineStart: `${point.position}%`}})),
        ]),
        h('dl', {class: 'bf-box-plot__values'}, [
          ...points!.map((point, i) => h('div', {key: i}, [h('dt', point.label), h('dd', [h('bdi', point.value)])])),
          m.outliers!.length ? h('div', [h('dt', m.text.outliers), h('dd', m.outliers!.flatMap((point, i) =>
            [i ? ', ' : '', h('bdi', point.value)]))]) : null,
        ]),
      ],
    ]);
  };},
});
