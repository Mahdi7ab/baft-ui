import {defineComponent, h, type PropType} from 'vue';
import {ratingModel, ratingStarPath} from '../../shared/rating';
import {useBaftId} from '../ids';

export const BaftRating = defineComponent({
  name: 'BaftRating',
  props: {
    label: {type: String, required: true}, value: {type: Number, default: 0},
    max: {type: Number, default: 5}, locale: {type: String, default: 'fa'}, name: String,
    readOnly: Boolean, disabled: Boolean,
  },
  emits: {'update:value': (_value: number) => true},
  setup(props, {emit}) {
    const {id, anchor} = useBaftId();
    const star = (filled: boolean) => h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', 'data-filled': filled || undefined}, [h('path', {d: ratingStarPath})]);
    return () => {
      const m = ratingModel(props.value, props.max, props.locale);
      if (props.readOnly) return h('div', {...anchor, class: 'bf-rating', role: 'img', 'aria-label': `${props.label}: ${m.describe(m.current)}`}, [
        h('span', {class: 'bf-rating-label', 'aria-hidden': 'true'}, props.label),
        h('span', {class: 'bf-rating-stars', 'aria-hidden': 'true'}, m.stars.map(n => h('span', {key: n}, [star(n <= m.current)]))),
        h('span', {'aria-hidden': 'true'}, m.describe(m.current)),
      ]);
      return h('fieldset', {...anchor, class: 'bf-rating', disabled: props.disabled}, [
        h('legend', props.label), h('div', {class: 'bf-rating-stars'}, m.stars.map(n => h('label', {class: 'bf-rating-option', key: n}, [
          h('input', {type: 'radio', name: props.name || id, value: n, checked: n === m.current, 'aria-label': m.describe(n), onChange: () => emit('update:value', n)}),
          star(n <= m.current),
        ]))), h('span', {class: 'bf-rating-value', 'aria-hidden': 'true'}, m.describe(m.current)),
      ]);
    };
  },
});
