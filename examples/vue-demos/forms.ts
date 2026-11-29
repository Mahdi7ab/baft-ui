import {defineComponent, h, shallowRef, type Component} from 'vue';
import {BaftFileUpload, BaftLookup, BaftMaskedInput, BaftMultiSelect, Button, Choice, FormField, GroupedNumberInput, Input, PriceInput, Select, Textarea} from '../../vue/forms';

const options = [{key: 1, label: 'تهران'}, {key: 2, label: 'شیراز'}, {key: 3, label: 'تبریز', disabled: true}];
const display = (value: unknown) => h('p', {role: 'status'}, ['مقدار: ', h('bdi', {dir: 'auto'}, JSON.stringify(value, (_, item) => item instanceof File ? item.name : item))]);
const wrapCode = (names: string, script: string, template: string) => `<script setup lang="ts">\nimport { ref } from 'vue'\nimport { ${names} } from '../baft-ui/vue'\nimport '../baft-ui/styles/vue.css'\n\n${script}\n</script>\n\n<template>\n  ${template}\n</template>`;
function model<T>(component: Component, start: T, props: Record<string, unknown>, children?: () => ReturnType<typeof h>[]) {
  return defineComponent({setup() {
    const value = shallowRef<T>(start);
    return () => h('div', [h(component, {...props, modelValue: value.value, 'onUpdate:modelValue': (v: T) => {value.value = v;}}, children), display(value.value)]);
  }});
}
function modelDemo<T>(name: string, component: Component, start: T, props: Record<string, unknown>, template: string,
  children?: () => ReturnType<typeof h>[], script = `const value = ref(${JSON.stringify(start)})`) {
  return {component: model(component, start, props, children), code: wrapCode(name, script, template)};
}
const field = defineComponent({setup() {
  const value = shallowRef('');
  return () => h(FormField, {label: 'شماره سفارش', hint: 'مثلاً ۱۰۲۴', required: true}, {
    default: (attrs: Record<string, unknown>) => h(Input, {...attrs, modelValue: value.value,
      'onUpdate:modelValue': (v: string | number) => {value.value = String(v);}}),
  });
}});
const button = defineComponent({setup() {
  const n = shallowRef(0);
  return () => h('div', [h(Button, {onClick: () => n.value++}, () => 'افزایش شمارنده'), display(n.value)]);
}});
const optionsScript = `const options = ${JSON.stringify(options)};`;

export const demos = {
  button: {component: button, code: wrapCode('Button', 'const count = ref(0)', '<Button @click="count++">افزایش شمارنده</Button>\n  <p role="status">{{ count }}</p>')},
  input: modelDemo('Input', Input, 'بافت', {'aria-label': 'عنوان'}, '<Input v-model="value" aria-label="عنوان" />'),
  textarea: modelDemo('Textarea', Textarea, 'یادداشت', {'aria-label': 'یادداشت', rows: 3}, '<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),
  select: modelDemo('Select', Select, 'تهران', {'aria-label': 'شهر'}, '<Select v-model="value" aria-label="شهر">\n    <option>تهران</option><option>شیراز</option>\n  </Select>', () => ['تهران', 'شیراز'].map(city => h('option', {key: city}, city))),
  choice: modelDemo('Choice', Choice, false, {'aria-label': 'ارسال پیامک'}, '<Choice v-model="value" aria-label="ارسال پیامک" />'),
  'form-field': {component: field, code: wrapCode('FormField, Input', "const value = ref('')", '<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>\n    <Input v-bind="field" v-model="value" />\n  </FormField>')},
  'masked-input': modelDemo('BaftMaskedInput', BaftMaskedInput, '09121234567', {mask: 'mobile', 'aria-label': 'شماره همراه'}, '<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),
  'price-input': modelDemo('PriceInput', PriceInput, 12000, {'aria-label': 'قیمت'}, '<PriceInput v-model="value" aria-label="قیمت" />', undefined, 'const value = ref<number | null>(12000)'),
  'grouped-number-input': modelDemo('GroupedNumberInput', GroupedNumberInput, -4500, {'aria-label': 'مبلغ'}, '<GroupedNumberInput v-model="value" aria-label="مبلغ" />', undefined, 'const value = ref<number | null>(-4500)'),
  'file-upload': modelDemo('BaftFileUpload', BaftFileUpload, [] as File[], {label: 'پیوست', maxFiles: 2}, '<BaftFileUpload v-model="value" label="پیوست" :max-files="2" />', undefined, 'const value = ref<File[]>([])'),
  'multi-select': modelDemo('BaftMultiSelect', BaftMultiSelect, [1], {label: 'شهرها', options}, '<BaftMultiSelect v-model="value" label="شهرها" :options="options" />', undefined, `const value = ref<(number | string)[]>([1])\n${optionsScript}`),
  lookup: modelDemo('BaftLookup', BaftLookup, 1, {label: 'شهر', options}, '<BaftLookup v-model="value" label="شهر" :options="options" />', undefined, `const value = ref<number | string | null>(1)\n${optionsScript}`),
};
