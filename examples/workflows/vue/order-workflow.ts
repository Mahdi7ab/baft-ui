import {defineComponent, h, onScopeDispose, ref, shallowRef, useId, watch} from 'vue';
import {BaftErrorSummary, Button, FormField, Input} from '../../../vue';
import {createOrderWorkflow, errorItems, fields, focusWorkflow, productName, receiptDetails, workflowCopy as copy} from '../order-workflow';

// A native Vue render function keeps the example runnable without an SFC build plugin.
export const OrderWorkflow = defineComponent({
  name: 'OrderWorkflow',
  setup() {
    const workflow = createOrderWorkflow();
    const state = shallowRef(workflow.snapshot());
    onScopeDispose(workflow.subscribe(() => {state.value = workflow.snapshot();}));
    const root = ref<HTMLElement | null>(null);
    const prefix = useId();
    const id = (name: string) => `${prefix}-${name}`;
    watch(state, next => focusWorkflow(root.value, next.focus), {flush: 'post'});

    return () => {
      const current = state.value;
      const heading = (level: 'h2' | 'h3', target: string, text: string) =>
        h(level, {tabindex: -1, 'data-order-focus': target}, text);
      let content;
      if (current.phase === 'success') {
        content = [h('section', {key: 'success'}, [heading('h2', 'success', copy.success), h('p', copy.successDetail),
          h(Button, {size: 'lg', onClick: workflow.viewResult}, () => copy.view)])];
      } else if (current.phase === 'result') {
        content = [h('section', {key: 'result'}, [heading('h2', 'result', copy.result),
          h('dl', receiptDetails(current.receipt).map(({label, value}) =>
            h('div', {key: label}, [h('dt', label), h('dd', [h('bdi', value)])]))),
          h(Button, {size: 'lg', variant: 'secondary', onClick: workflow.startAnother}, () => copy.another)])];
      } else {
        const errors = current.phase === 'editing' ? current.errors : {};
        const pending = current.phase === 'pending';
        const failed = current.phase === 'failed';
        content = [h('form', {novalidate: true, 'aria-busy': pending || undefined, onSubmit: (event: SubmitEvent) => {
          event.preventDefault();
          void workflow.submit();
        }}, [
          h('h2', productName),
          h(BaftErrorSummary, {errors: errorItems(errors, id)}),
          ...fields.map(field => h(FormField, {key: field.name, id: id(field.name), label: field.label, hint: field.hint,
            error: errors[field.name], required: true}, {
            default: (attrs: Record<string, unknown>) => h(Input, {...attrs, name: field.name, dir: field.dir,
              inputmode: field.inputMode, maxlength: field.maxLength, controlSize: 'lg', 'data-order-focus': field.name,
              readonly: pending || failed, modelValue: current.draft[field.name],
              'onUpdate:modelValue': (value: string | number) => workflow.edit(field.name, String(value)),
            }),
          })),
          failed ? h('div', [heading('h3', 'failure', copy.failure), h('p', copy.failureDetail)]) : null,
          h(Button, {type: 'submit', size: 'lg', loading: pending}, () => failed ? copy.retry : copy.title),
        ]), h('p', {role: 'status', tabindex: -1, 'data-order-focus': 'pending'}, pending ? copy.pending : '')];
      }
      return h('main', {class: 'order-workflow', lang: 'fa', dir: 'rtl', ref: root}, [h('h1', copy.title), h('p', copy.intro), ...content]);
    };
  },
});
