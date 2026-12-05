import {createApp, defineComponent, h, shallowRef} from 'vue';
import {ConfirmDialog, CrudSimpleForm, type CrudField, type CrudValues} from '../baft/vue';

const fields: readonly CrudField[] = [
  {key: 'reference', header: 'Order reference', required: true},
  {key: 'quantity', header: 'Quantity', type: 'number', required: true, min: 1},
];

const App = defineComponent({
  setup() {
    const values = shallowRef<CrudValues>({});
    const saved = shallowRef<CrudValues | null>(null);
    const confirmationOpen = shallowRef(false);
    const confirmationStatus = shallowRef('');

    return () => h('main', [
      h('h1', 'Edit order'),
      h(CrudSimpleForm, {
        fields,
        values: values.value,
        'onUpdate:values': next => { values.value = next; },
        onSave: order => { saved.value = order; },
        onCancel: () => { values.value = saved.value ?? {}; },
      }),
      h('p', {role: 'status'}, saved.value
        ? `Saved order ${saved.value.reference} (quantity: ${saved.value.quantity})`
        : ''),
      h('section', {'data-host-confirmation': ''}, [
        h('button', {type: 'button', onClick: () => { confirmationOpen.value = true; }}, 'Delete draft'),
        h('p', {role: 'status'}, confirmationStatus.value),
        confirmationOpen.value ? h(ConfirmDialog, {
          data: {
            title: 'Delete order draft',
            message: 'Delete draft SMOKE-42?',
            cancelLabel: 'Cancel',
            confirmLabel: 'Delete',
            thresholdPercent: 0,
          },
          onResult: confirmed => {
            confirmationStatus.value = confirmed ? 'Draft deleted.' : 'Draft kept.';
            confirmationOpen.value = false;
          },
        }) : null,
      ]),
    ]);
  },
});

createApp(App).mount('#root');
