import {defineComponent, h, ref} from 'vue';
import {Button, FormField, Input} from '../vue/forms';

export const OrderSearch = defineComponent({
  name: 'VueOrderSearch',
  setup() {
    const order = ref(''), submitted = ref('');
    return () => h('form', {onSubmit: (event: SubmitEvent) => {event.preventDefault(); submitted.value = order.value;}}, [
      h(FormField, {label: 'شمارهٔ سفارش', hint: 'مثلاً ۱۰۲۴', required: true}, {
        default: (attrs: Record<string, unknown>) => h(Input, {...attrs, name: 'order', inputmode: 'numeric', modelValue: order.value,
          'onUpdate:modelValue': (value: string | number) => {order.value = String(value); submitted.value = '';}}),
      }),
      h(Button, {type: 'submit'}, () => 'ثبت شماره'),
      h('p', {role: 'status'}, submitted.value && `شمارهٔ واردشده: ${submitted.value}`),
    ]);
  },
});
