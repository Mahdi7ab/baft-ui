import { bindToastInteractions } from '../../shared/feedback/toast-interactions';
import { createVNode, defineComponent, h, onMounted, shallowRef, watch, watchEffect, type PropType } from 'vue';
import type { ToastMessage, ToastQueue } from '../../shared/feedback/toast';

export const BaftNotification = defineComponent({
  name: 'BaftNotification',
  props: {
    queue: Object as PropType<ToastQueue>,
    item: { type: Object as PropType<ToastMessage>, required: true },
    dismissLabel: { type: String, default: 'بستن' },
    /** Outlet-owned actions remove the toast before running the stored action. */
    onAction: Function as PropType<() => void>,
  },
  emits: { dismiss: () => true },
  setup(props, { emit }) {
    const element = shallowRef<HTMLElement | null>(null);
    watchEffect(onCleanup => {
      if (element.value && props.queue) onCleanup(bindToastInteractions(element.value, props.queue, props.item.id));
    }, { flush: 'post' });
    return () => {
      const { title, message, variant, action } = props.item;
      return h('div', { ref: element, class: 'bf-notice', 'data-variant': variant }, [
        h('div', [title ? h('strong', title) : null, h('span', message)]),
        action ? h('button', { type: 'button', onClick: () => props.onAction ? props.onAction() : action.run() }, action.label) : null,
        h('button', { type: 'button', 'aria-label': props.dismissLabel, onClick: () => emit('dismiss') }, [h('svg', {'aria-hidden': 'true', focusable: 'false', width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none'}, [
          h('path', {d: 'M4 4l8 8m0-8-8 8', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round'}),
        ])]),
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
        key: item.id, queue: props.queue, item, dismissLabel: props.dismissLabel,
        onAction: () => props.queue.activate(item.id), onDismiss: () => props.queue.dismiss(item.id),
      })));
  },
});
