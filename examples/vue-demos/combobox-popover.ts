import {createVNode, defineComponent, h, ref} from 'vue';
import {BaftCombobox, type BaftComboboxOption} from '../../vue/forms';
import {BaftPopover} from '../../vue/feedback';

export function comboboxDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Shipping destination' : 'مقصد ارسال';
  const options: readonly BaftComboboxOption[] = (english
    ? ['Central warehouse', 'West warehouse', 'East warehouse'] : ['انبار مرکزی', 'انبار غرب', 'انبار شرق'])
    .map((label, index) => ({id: String(index + 1), label}));
  return {
    component: defineComponent({name: 'ComboboxDemo', setup() {
      const value = ref('');
      return () => h('div', {lang, dir}, [createVNode(BaftCombobox, {label, options, locale: lang,
        modelValue: value.value, 'onUpdate:modelValue': (next: string) => {value.value = next;}})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftCombobox, type BaftComboboxOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
const options: readonly BaftComboboxOption[] = ${JSON.stringify(options, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftCombobox v-model="value" label="${label}" locale="${lang}" :options="options" />
  </div>
</template>`,
  };
}

export function popoverDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const trigger = english ? 'Shipping information' : 'اطلاعات ارسال', title = english ? 'Delivery window' : 'بازهٔ تحویل';
  const body = english ? 'Delivery is available from 9 AM to noon.' : 'تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.';
  const action = english ? 'Mark as reviewed' : 'علامت‌گذاری به‌عنوان بررسی‌شده', status = english ? 'Reviewed.' : 'بررسی شد.';
  return {
    component: defineComponent({name: 'PopoverDemo', setup() {
      const reviewed = ref(false);
      return () => h('div', {lang, dir}, [createVNode(BaftPopover, {triggerLabel: trigger, title, locale: lang}, {
        default: () => [h('p', body), h('button', {type: 'button', class: 'bf-popover__close', onClick: () => {reviewed.value = true;}}, action),
          reviewed.value ? h('p', {role: 'status'}, status) : null],
      })]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftPopover} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const reviewed = ref(false);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftPopover trigger-label="${trigger}" title="${title}" locale="${lang}">
      <p>${body}</p>
      <button type="button" class="bf-popover__close" @click="reviewed = true">${action}</button>
      <p v-if="reviewed" role="status">${status}</p>
    </BaftPopover>
  </div>
</template>`,
  };
}
