import {defineComponent, h, onBeforeUnmount, onMounted, ref, shallowRef, type PropType} from 'vue';
import {useBaftId} from './ids';
import {connectPopover, popoverCloseLabel, type BaftPopoverPlacement} from '../shared/feedback/popover';
export type {BaftPopoverPlacement} from '../shared/feedback/popover';

export const BaftPopover = defineComponent({
  name: 'BaftPopover',
  props: {triggerLabel: {type: String, required: true}, title: {type: String, required: true},
    placement: {type: String as PropType<BaftPopoverPlacement>, default: 'bottom'}, locale: {type: String, default: 'fa'}, closeLabel: String},
  emits: {openChange: (_open: boolean) => true},
  setup(p, {slots, emit}) {
    const {id, anchor} = useBaftId(), trigger = shallowRef<HTMLButtonElement | null>(null), panel = shallowRef<HTMLDivElement | null>(null);
    const open = ref(false);
    let dispose: (() => void) | undefined;
    onMounted(() => {dispose = connectPopover(trigger.value!, panel.value!, () => p.placement, next => {open.value = next; emit('openChange', next);});});
    onBeforeUnmount(() => dispose?.());
    return () => h('div', {...anchor, class: 'bf-popover', lang: p.locale}, [
      h('button', {ref: trigger, type: 'button', class: 'bf-popover__trigger', 'aria-haspopup': 'dialog',
        'aria-controls': id, 'aria-expanded': open.value}, p.triggerLabel),
      h('div', {ref: panel, id, class: 'bf-popover__panel', popover: 'auto', hidden: !open.value,
        role: 'dialog', 'aria-label': p.title, tabindex: -1}, [
        h('header', {class: 'bf-popover__header'}, [h('h3', p.title),
          h('button', {type: 'button', class: 'bf-popover__close'}, p.closeLabel ?? popoverCloseLabel(p.locale))]),
        h('div', {class: 'bf-popover__body'}, slots.default?.()),
      ]),
    ]);
  },
});
