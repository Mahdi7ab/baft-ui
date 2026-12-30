import {defineComponent, h, onBeforeUnmount, onMounted, shallowRef, type PropType} from 'vue';
import {drawerCloseLabel, type BaftDrawerSide} from '../shared/feedback/drawer';
export type {BaftDrawerSide} from '../shared/feedback/drawer';

export const BaftDrawer = defineComponent({
  name: 'BaftDrawer',
  props: {title: {type: String, required: true}, side: {type: String as PropType<BaftDrawerSide>, default: 'end'},
    locale: {type: String, default: 'fa'}, closeLabel: String, showClose: {type: Boolean, default: true}},
  emits: {dismiss: () => true},
  setup(p, {slots, emit}) {
    const dialog = shallowRef<HTMLDialogElement | null>(null);
    let tearingDown = false, opener: HTMLElement | null = null;
    onMounted(() => { const el = dialog.value!; opener = el.ownerDocument.activeElement as HTMLElement | null; el.showModal(); });
    onBeforeUnmount(() => {
      tearingDown = true; const el = dialog.value;
      if (el?.open) el.close();
      if (el?.ownerDocument.activeElement === el?.ownerDocument.body && opener?.isConnected) opener.focus();
    });
    return () => h('dialog', {ref: dialog, class: ['baft-pattern-dialog', 'bf-drawer', `bf-drawer--${p.side}`], lang: p.locale,
      'aria-label': p.title, 'aria-modal': 'true', onCancel(event: Event) { event.preventDefault(); emit('dismiss'); },
      onClose() { if (!tearingDown && !dialog.value?.open) emit('dismiss'); }}, [
      h('header', {class: 'bf-drawer__header'}, [h('h2', p.title), p.showClose ? h('button', {type: 'button', class: 'bf-drawer__close', onClick: () => emit('dismiss')}, p.closeLabel ?? drawerCloseLabel(p.locale)) : null]),
      h('div', {class: 'bf-drawer__body'}, slots.default?.()),
    ]);
  },
});
