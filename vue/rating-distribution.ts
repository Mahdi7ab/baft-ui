import {defineComponent, h, type PropType} from 'vue';
import {ratingDistributionModel} from '../shared/rating-distribution';

export const BaftRatingDistribution = defineComponent({name: 'BaftRatingDistribution',
  props: {label: {type: String, required: true}, counts: {type: Array as PropType<readonly number[]>, required: true},
    locale: {type: String, default: 'fa'}, selectable: Boolean, selectedRating: {type: Number as PropType<number | null>, default: null}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {'update:selectedRating': (_rating: number | null) => true},
  setup(p, {emit}) {return () => {
    const m = ratingDistributionModel(p.counts, p.locale);
    return h('section', {class: 'bf-rating-distribution', lang: p.locale, dir: p.dir}, [h('strong', {class: 'bf-rating-distribution__title'}, p.label),
      m.error ? h('p', {class: 'bf-rating-distribution__empty'}, m.error) : [
        h('p', {class: 'bf-rating-distribution__summary'}, [h('bdi', `${m.average} / ${m.max}`), h('span', m.totalLabel)]),
        h('ul', {role: 'list', class: 'bf-rating-distribution__list'}, m.rows!.map(row => {
          const content = [h('span', {class: 'bf-rating-distribution__label'}, [row.label, p.selectable && p.selectedRating === row.rating ? h('span', {'aria-hidden': 'true'}, ' ✓') : null]),
            h('span', {class: 'bf-rating-distribution__track', 'aria-hidden': 'true'}, [h('span', {style: {inlineSize: `${row.width}%`}})]),
            h('span', {class: 'bf-rating-distribution__values'}, [h('bdi', [row.countText, h('span', {class: 'bf-visually-hidden'}, ` ${row.countUnit}`)]), h('bdi', row.percentText)])];
          return h('li', {key: row.rating}, [p.selectable ? h('button', {type: 'button', class: 'bf-rating-distribution__row',
            'aria-pressed': p.selectedRating === row.rating,
            onClick: () => emit('update:selectedRating', p.selectedRating === row.rating ? null : row.rating)}, content)
            : h('div', {class: 'bf-rating-distribution__row'}, content)]);
        })),
      ],
    ]);
  };},
});
