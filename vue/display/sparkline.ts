import {defineComponent, h, type PropType} from 'vue';
import {sparklineModel, sparklineText, type BaftSparklineValue} from '../../shared/sparkline';

export const BaftSparkline = defineComponent({
  name: 'BaftSparkline',
  props: {label: {type: String, required: true}, values: {type: Array as PropType<readonly BaftSparklineValue[]>, required: true}, locale: {type: String, default: 'fa'}},
  setup: p => () => {
    const model = sparklineModel(p.values), text = sparklineText(model, p.locale);
    return h('figure', {class: 'bf-sparkline'}, [
      h('figcaption', [h('span', p.label), h('span', {class: 'bf-sparkline-value', 'aria-hidden': 'true'}, text.value)]),
      model.count ? h('svg', {viewBox: '0 0 160 44', preserveAspectRatio: 'none', 'aria-hidden': 'true'}, [
        h('path', {d: model.path}), ...model.dots.map((dot, i) => h('circle', {key: i, cx: dot.x, cy: dot.y, r: 2})),
      ]) : null,
      h('span', {class: 'bf-compact-sr'}, text.summary),
    ]);
  },
});
