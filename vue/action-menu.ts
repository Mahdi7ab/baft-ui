import {defineComponent, h, onBeforeUnmount, onMounted, ref, shallowRef, type PropType} from 'vue';
import {useBaftId} from './ids';
import {connectActionMenu, type BaftMenuAction} from '../shared/navigation/action-menu';
import type {PanelPlacement} from '../shared/anchored-panel';
export type {BaftMenuAction} from '../shared/navigation/action-menu';

export const BaftActionMenu = defineComponent({name: 'BaftActionMenu',
  props: {label: {type: String, required: true}, actions: {type: Array as PropType<readonly BaftMenuAction[]>, required: true},
    placement: {type: String as PropType<PanelPlacement>, default: 'bottom'}, disabled: Boolean},
  emits: ['action', 'openChange'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId(), trigger = shallowRef<HTMLButtonElement | null>(null), panel = shallowRef<HTMLElement | null>(null), open = ref(false);
    let dispose: (() => void) | undefined;
    onMounted(() => {dispose = connectActionMenu(trigger.value!, panel.value!, () => p.placement,
      id => emit('action', id), next => {open.value = next; emit('openChange', next);});});
    onBeforeUnmount(() => dispose?.());
    return () => h('div', {class: 'bf-action-menu', ...anchor}, [
      h('button', {ref: trigger, type: 'button', class: 'bf-action-menu__trigger', disabled: p.disabled || !p.actions.length,
        'aria-haspopup': 'menu', 'aria-expanded': open.value, 'aria-controls': id}, p.label),
      h('div', {ref: panel, id, class: 'bf-action-menu__panel', role: 'menu', 'aria-label': p.label, tabindex: -1, popover: 'auto', hidden: !open.value},
        p.actions.map(action => h('button', {key: action.id, type: 'button', role: 'menuitem', tabindex: -1, disabled: action.disabled,
          'data-action-id': action.id, 'data-danger': action.danger || undefined}, [h('bdi', action.label)]))),
    ]);
  },
});
