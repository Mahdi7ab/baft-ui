import {createApp, defineComponent, h, shallowRef} from 'vue';
import {CrudSimpleForm, type CrudField, type CrudValues} from '../baft/vue';

const fields: readonly CrudField[] = [
  {key: 'reference', header: 'Order reference', required: true},
  {key: 'quantity', header: 'Quantity', type: 'number', required: true, min: 1},
];

const App = defineComponent({
  setup() {
    const values = shallowRef<CrudValues>({});
    const saved = shallowRef<CrudValues | null>(null);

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
    ]);
  },
});

createApp(App).mount('#root');
