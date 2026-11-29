import {defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect, type PropType} from 'vue';
import {mountEditor, type EditorOptions} from '../../shared/editor';
import type {BaftTextEditorAction, BaftTextEditorLabels} from '../../shared/editor/toolbar';

export const BaftTextEditor = defineComponent({
  name: 'BaftTextEditor',
  props: {
    modelValue: String as PropType<string | null>,
    defaultValue: String,
    allowRemoteImages: Boolean,
    toolbar: Array as PropType<readonly BaftTextEditorAction[]>,
    labels: Object as PropType<Partial<BaftTextEditorLabels>>,
    label: String,
    ariaLabel: String,
    placeholder: String,
    dir: String as PropType<EditorOptions['dir']>,
    readOnly: Boolean,
    disabled: Boolean,
    required: Boolean,
    showToolbar: {type: Boolean, default: true},
    showCharacterCount: {type: Boolean, default: true},
  },
  emits: {'update:modelValue': (_html: string) => true, blur: () => true},
  setup(props, {emit}) {
    const host = ref<HTMLElement | null>(null);
    let editor: ReturnType<typeof mountEditor> | undefined;

    onMounted(() => {
      const api = mountEditor(host.value!, html => {
        const previous = props.modelValue;
        emit('update:modelValue', html);
        // Let the parent accept, replace or reject the edit. A write of the
        // already-emitted HTML is a no-op for the editable DOM and selection.
        if (previous !== undefined) void nextTick(() => {
          if (editor === api && props.modelValue === previous) api.write(previous ?? '');
        });
      }, () => emit('blur'));
      editor = api;
      watchEffect(() => api.configure(props));
      api.write(props.modelValue === undefined ? props.defaultValue ?? '' : props.modelValue ?? '');
    });
    watch(() => props.modelValue, value => {
      if (value !== undefined) editor?.write(value ?? '');
    }, {flush: 'post'});
    onBeforeUnmount(() => {
      editor?.destroy();
      editor = undefined;
    });

    // The editor core owns the subtree; Vue renders only its mount point.
    return () => h('div', {ref: host});
  },
});
