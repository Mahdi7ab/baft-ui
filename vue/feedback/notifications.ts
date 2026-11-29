import { createVNode, defineComponent, h, onMounted, shallowRef, watch, type PropType } from 'vue';
import type { ToastMessage, ToastQueue } from '../../shared/feedback/toast';

export const BaftNotification = defineComponent({
  name: 'BaftNotification',
  props: {
    item: { type: Object as PropType<ToastMessage>, required: true },
    dismissLabel: { type: String, default: 'بستن' },
    /** Outlet-owned actions remove the toast before running the stored action. */
    onAction: Function as PropType<() => void>,
  },
  emits: { dismiss: () => true },
  setup(props, { emit }) {
    return () => {
      const { title, message, variant, action } = props.item;
      return h('div', { class: 'bf-notice', 'data-variant': variant }, [
        h('div', [title ? h('strong', title) : null, h('span', message)]),
        action ? h('button', { type: 'button', onClick: () => props.onAction ? props.onAction() : action.run() }, action.label) : null,
        h('button', { type: 'button', 'aria-label': props.dismissLabel, onClick: () => emit('dismiss') }, '×'),
      ]);
    };
  },
});

/** Own the queue in the host. The outlet only subscribes while mounted. */
export const BaftNotificationOutlet = defineComponent({
  name: 'BaftNotificationOutlet',
  props: {
    queue: { type: Object as PropType<ToastQueue>, required: true },
    dismissLabel: { type: String, default: 'بستن' },
  },
  setup(props) {
    const items = shallowRef(props.queue.snapshot());
    onMounted(() => {
      watch(() => props.queue, (queue, _, onCleanup) => {
        const sync = () => { items.value = queue.snapshot(); };
        onCleanup(queue.subscribe(sync));
        sync();
      }, { immediate: true });
    });
    return () => h('div', { class: 'bf-notice-outlet', 'aria-live': 'polite', 'aria-relevant': 'additions text' },
      items.value.map(item => createVNode(BaftNotification, {
        key: item.id, item, dismissLabel: props.dismissLabel,
        onAction: () => props.queue.activate(item.id), onDismiss: () => props.queue.dismiss(item.id),
      })));
  },
});
