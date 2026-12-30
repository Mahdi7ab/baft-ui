import {defineComponent, h, ref} from 'vue';
import {controlLocale} from '../../shared/control-locale';
import {splitBounds, splitKeyValue, splitPointerValue, splitValue} from '../../shared/split-pane';

export const BaftSplitPane = defineComponent({
  name: 'BaftSplitPane',
  props: {modelValue: {type: Number, required: true}, min: {type: Number, default: 20}, max: {type: Number, default: 80},
    label: String, locale: {type: String, default: 'fa'}},
  emits: {'update:modelValue': (_value: number) => true},
  setup(props, {emit, slots}) {
    const root = ref<HTMLElement | null>(null);
    const change = (value: number) => emit('update:modelValue', value);
    return () => {
      const bounds = splitBounds(props.min, props.max), size = splitValue(props.modelValue, bounds.min, bounds.max);
      return h('div', {ref: root, class: 'bf-split-pane', style: {'--bf-split-primary': `${size}fr`, '--bf-split-secondary': `${100 - size}fr`}}, [
        h('div', {class: 'bf-split-panel'}, slots.primary?.()),
        h('div', {class: 'bf-split-handle', role: 'separator', tabindex: 0, 'aria-orientation': 'vertical',
          'aria-label': props.label || (controlLocale(props.locale).fa ? 'تغییر اندازهٔ بخش‌ها' : 'Resize panels'),
          'aria-valuemin': bounds.min, 'aria-valuemax': bounds.max, 'aria-valuenow': size,
          onKeydown: (event: KeyboardEvent) => {
            const next = splitKeyValue(size, event.key, bounds.min, bounds.max, !!root.value && getComputedStyle(root.value).direction === 'rtl', event.shiftKey);
            if (next !== undefined) { event.preventDefault(); change(next); }
          },
          onPointerdown: (event: PointerEvent) => {
            if (event.button !== 0) return;
            event.preventDefault(); const handle = event.currentTarget as HTMLElement;
            handle.focus(); handle.setPointerCapture(event.pointerId);
          },
          onPointermove: (event: PointerEvent) => {
            if (root.value && (event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId))
              change(splitPointerValue(root.value, event.clientX, bounds.min, bounds.max));
          },
          onPointerup: (event: PointerEvent) => {
            const handle = event.currentTarget as HTMLElement;
            if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
          },
        }),
        h('div', {class: 'bf-split-panel'}, slots.secondary?.()),
      ]);
    };
  },
});
