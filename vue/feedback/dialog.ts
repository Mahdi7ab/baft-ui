import { createVNode, defineComponent, h, onBeforeUnmount, onMounted, shallowRef, type PropType } from 'vue';
import { okAction, type MessageAction } from '../../shared/feedback/message-box';

/** Preserve ancestor theme and direction; showModal() already lifts the dialog into the top layer. */
export const ModalFrame = defineComponent({
  name: 'BaftFeedbackModalFrame',
  props: {
    title: { type: String, required: true },
    describedBy: String,
    lang: String,
    nativeDismiss: Boolean,
    frameClass: { type: String, default: 'baft-pattern-dialog' },
  },
  emits: { dismiss: () => true },
  setup(props, { slots, emit }) {
    const element = shallowRef<HTMLDialogElement | null>(null);
    let tearingDown = false;
    onMounted(() => element.value?.showModal());
    onBeforeUnmount(() => {
      tearingDown = true;
      // Close while connected so the browser can restore focus to the opener.
      if (element.value?.open) element.value.close();
    });
    return () => h('dialog', {
      ref: element,
      class: props.frameClass,
      lang: props.lang,
      'aria-label': props.title,
      'aria-describedby': props.describedBy,
      onCancel: (event: Event) => {
        if (props.nativeDismiss) return;
        event.preventDefault();
        emit('dismiss');
      },
      onClose: () => { if (!tearingDown) emit('dismiss'); },
    }, [h('h2', props.title), ...(slots.default?.() ?? [])]);
  },
});

/** Mount to open. The owner unmounts in response to dismissal or a slot action. */
export const BaftDialog = defineComponent({
  name: 'BaftDialog',
  props: {
    title: { type: String, required: true },
    closeLabel: { type: String, default: 'بستن' },
    showClose: { type: Boolean, default: true },
  },
  emits: { dismiss: () => true },
  setup(props, { slots, emit }) {
    const dismiss = () => emit('dismiss');
    return () => createVNode(ModalFrame, { title: props.title, onDismiss: dismiss }, {
      default: () => [
        ...(slots.default?.() ?? []),
        props.showClose ? h('footer', [h('button', { type: 'button', onClick: dismiss }, props.closeLabel)]) : null,
      ],
    });
  },
});

export const BaftMessageBox = defineComponent({
  name: 'BaftMessageBox',
  props: {
    title: { type: String, required: true },
    message: { type: String, required: true },
    actions: { type: Array as PropType<readonly MessageAction[]>, default: () => okAction },
  },
  emits: { result: (_value: string | null) => true },
  setup(props, { emit }) {
    return () => createVNode(BaftDialog, { title: props.title, showClose: false, onDismiss: () => emit('result', null) }, {
      default: () => [h('p', props.message), h('footer', (props.actions.length ? props.actions : okAction).map(({ value, label }) =>
        h('button', { key: value, type: 'button', onClick: () => emit('result', value) }, label)))],
    });
  },
});
