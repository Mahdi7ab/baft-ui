import {computed, defineComponent, h, ref, type PropType} from 'vue';
import {compareLabels, comparePointerValue, compareValue, type BaftCompareImage} from '../shared/image-compare';
export type {BaftCompareImage} from '../shared/image-compare';

export const BaftImageCompare = defineComponent({name: 'BaftImageCompare',
  props: {label: {type: String, required: true}, before: {type: Object as PropType<BaftCompareImage>, required: true},
    after: {type: Object as PropType<BaftCompareImage>, required: true}, value: Number,
    defaultValue: {type: Number, default: 50}, locale: {type: String, default: 'fa'}, disabled: Boolean},
  emits: {'update:value': (_value: number) => true},
  setup(p, {emit}) {
    const local = ref(p.defaultValue), failed = ref(new Set<string>()), range = ref<HTMLInputElement | null>(null);
    const current = computed(() => compareValue(p.value ?? local.value));
    function change(next: number) {
      if (p.disabled || next === current.value) return;
      if (p.value === undefined) local.value = next;
      emit('update:value', next);
    }
    function point(event: PointerEvent) {
      const el = event.currentTarget as HTMLElement, rect = el.getBoundingClientRect();
      change(comparePointerValue(event.clientX, rect.left, rect.width, getComputedStyle(el).direction === 'rtl'));
    }
    function start(event: PointerEvent) {
      if (p.disabled || !event.isPrimary || event.button !== 0) return;
      (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      range.value?.focus({preventScroll: true}); point(event);
    }
    function move(event: PointerEvent) {
      if (!p.disabled && (event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) point(event);
    }
    function picture(image: BaftCompareImage) {
      return failed.value.has(image.src) ? h('span', {class: 'bf-image-compare__failed'},
        compareLabels(p.locale).failed + (image.alt ? ` · ${image.alt}` : ''))
        : h('img', {src: image.src, alt: image.alt, draggable: 'false', onError: () => {failed.value = new Set(failed.value).add(image.src);}});
    }
    return () => {
      const t = compareLabels(p.locale);
      return h('figure', {class: 'bf-image-compare', 'aria-label': p.label}, [h('figcaption', p.label),
        h('div', {class: 'bf-image-compare__labels'}, [h('span', p.before.label), h('span', p.after.label)]),
        h('div', {class: 'bf-image-compare__stage', style: {'--bf-compare-value': `${current.value}%`}, onPointerdown: start, onPointermove: move}, [
          h('div', {class: 'bf-image-compare__image'}, [picture(p.after)]),
          h('div', {class: 'bf-image-compare__image bf-image-compare__before'}, [picture(p.before)]),
          h('span', {class: 'bf-image-compare__divider', 'aria-hidden': 'true'}, [h('span', '↔')])]),
        h('label', {class: 'bf-image-compare__range'}, [t.position,
          h('input', {ref: range, type: 'range', min: 0, max: 100, step: 1, value: current.value, disabled: p.disabled,
            'aria-valuetext': t.value(current.value, p.before.label), onInput: (e: Event) => change(Number((e.currentTarget as HTMLInputElement).value))})]),
      ]);
    };
  },
});
