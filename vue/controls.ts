import {defineComponent, h} from 'vue';
import {paginationLabels, paginationModel} from '../shared/pagination';
import {sliderModel} from '../shared/slider';
import {progressRingModel} from '../shared/progress-ring';

export const BaftSwitch = defineComponent({name: 'BaftSwitch',
  props: {label: {type: String, required: true}, description: String, modelValue: Boolean, disabled: Boolean, name: String},
  emits: {'update:modelValue': (_value: boolean) => true},
  setup: (p, {emit}) => () => h('label', {class: 'bf-switch', 'data-disabled': p.disabled || undefined}, [
    h('input', {type: 'checkbox', role: 'switch', name: p.name, checked: p.modelValue, disabled: p.disabled,
      'aria-label': p.label, 'aria-description': p.description, onChange: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).checked)}),
    h('span', {class: 'bf-switch-track', 'aria-hidden': 'true'}), h('span', {class: 'bf-switch-copy'}, [
      h('strong', p.label), p.description ? h('span', p.description) : null,
    ]),
  ]),
});

export const BaftSlider = defineComponent({name: 'BaftSlider',
  props: {label: {type: String, required: true}, modelValue: {type: Number, default: 0}, min: {type: Number, default: 0},
    max: {type: Number, default: 100}, step: {type: Number, default: 1}, locale: {type: String, default: 'fa'},
    name: String, disabled: Boolean, showValue: {type: Boolean, default: true}},
  emits: {'update:modelValue': (_value: number) => true},
  setup: (p, {emit}) => () => {
    const m = sliderModel(p.modelValue, p.min, p.max, p.step, p.locale);
    return h('label', {class: 'bf-slider'}, [h('span', {class: 'bf-slider-heading'}, [h('strong', p.label),
      p.showValue ? h('bdi', {'aria-hidden': 'true'}, m.formatted) : null]),
    h('input', {type: 'range', name: p.name, min: m.min, max: m.max, step: m.step, value: m.value, disabled: p.disabled,
      'aria-label': p.label, 'aria-valuetext': m.formatted, onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).valueAsNumber)})]);
  },
});

export const BaftPagination = defineComponent({name: 'BaftPagination',
  props: {page: {type: Number, default: 1}, totalPages: {type: Number, required: true}, siblings: {type: Number, default: 1},
    locale: {type: String, default: 'fa'}, label: String, disabled: Boolean},
  emits: {pageChange: (_page: number) => true},
  setup: (p, {emit}) => () => {
    const m = paginationModel(p.page, p.totalPages, p.siblings), t = paginationLabels(p.locale);
    const arrow = (previous: boolean) => {
      const available = previous ? m.previous : m.next;
      return h('button', {type: 'button', disabled: p.disabled, 'aria-disabled': !available || undefined, tabindex: available ? undefined : -1,
        'aria-label': previous ? t.previous : t.next, onClick: () => {if (available && !p.disabled) emit('pageChange', m.current + (previous ? -1 : 1));}},
    (previous ? [true, false] : [false, true]).map(icon => icon
      ? h('svg', {class: 'bf-page-arrow', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, [h('path', {d: previous ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'})])
      : h('span', {class: 'bf-page-label'}, previous ? t.previous : t.next)));
    };
    return h('nav', {class: 'bf-pagination', 'aria-label': p.label || t.navigation}, [arrow(true),
      ...m.layoutItems.map(({item, key, layout, edge}) => typeof item === 'number' ? h('button', {key, type: 'button', disabled: p.disabled,
        'data-page-layout': layout, 'data-page-edge': edge || undefined, 'data-page-total': item === m.current ? t.format.format(m.total) : undefined,
        'aria-label': item === m.current ? t.current(item, m.total) : t.page(item), 'aria-current': item === m.current ? 'page' : undefined,
        onClick: () => { if (item !== m.current) emit('pageChange', item); }}, t.format.format(item))
        : h('span', {key, class: 'bf-page-gap', 'data-page-layout': layout, 'aria-hidden': 'true'}, '…')), arrow(false),
      m.total > 0 ? h('span', {class: 'bf-page-position', 'aria-hidden': 'true'}, t.current(m.current, m.total)) : null]);
  },
});

export const BaftProgressRing = defineComponent({name: 'BaftProgressRing',
  props: {label: {type: String, required: true}, value: {type: Number, default: null},
    max: {type: Number, default: 100}, locale: {type: String, default: 'fa'}},
  setup: p => () => {
    const m = progressRingModel(p.value, p.max, p.locale);
    return h('div', {class: 'bf-progress-ring', 'data-indeterminate': m.progress === null || undefined}, [
      h('div', {class: 'bf-ring-graphic', role: 'progressbar', 'aria-label': p.label, 'aria-valuemin': 0,
        'aria-valuemax': m.progress?.max, 'aria-valuenow': m.progress?.value, 'aria-valuetext': m.text}, [
        h('svg', {viewBox: '0 0 40 40', 'aria-hidden': 'true'}, [h('circle', {class: 'bf-ring-track', cx: 20, cy: 20, r: 16}),
          h('circle', {class: 'bf-ring-fill', cx: 20, cy: 20, r: 16, pathLength: 100,
            'stroke-dasharray': m.fraction === null ? '25 75' : '100', 'stroke-dashoffset': m.fraction === null ? 0 : 100 - m.fraction * 100})]),
        h('span', {'aria-hidden': 'true'}, m.fraction === null ? '…' : m.text),
      ]), h('span', {class: 'bf-ring-label'}, p.label),
    ]);
  },
});
