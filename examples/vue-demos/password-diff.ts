import {defineComponent, h, ref} from 'vue';
import {BaftPasswordInput, BaftDiffViewer} from '../../vue';
export function passwordDiffDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Password' : 'رمز عبور';
  const hint = english ? 'Use the button to show or hide your password.' : 'برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.';
  const title = english ? 'Order note changes' : 'تغییرات یادداشت سفارش';
  const before = english ? 'Delivery in the morning\nCall on arrival' : 'تحویل در نوبت صبح\nهنگام رسیدن تماس بگیرید';
  const after = english ? 'Delivery in the afternoon\nCall on arrival' : 'تحویل در نوبت عصر\nهنگام رسیدن تماس بگیرید';
  return {
    'password-input': {
      component: defineComponent({name: 'PasswordInputDemo', setup() {
        const value = ref('');
        return () => h('div', {dir, lang}, [h(BaftPasswordInput, {label, hint, locale: lang, autoComplete: 'new-password',
          modelValue: value.value, 'onUpdate:modelValue': (next: string) => {value.value = next;}})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftPasswordInput v-model="value" label="${label}" hint="${hint}" locale="${lang}" auto-complete="new-password" />
  </div>
</template>`,
    },
    'diff-viewer': {
      component: defineComponent({name: 'DiffViewerDemo', setup() {
        return () => h('div', {dir, lang}, [h(BaftDiffViewer, {label: title, locale: lang, before, after})]);
      }}),
      code: `<script setup lang="ts">
import {BaftDiffViewer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const before = ${JSON.stringify(before)};
const after = ${JSON.stringify(after)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftDiffViewer label="${title}" locale="${lang}" :before="before" :after="after" />
  </div>
</template>`,
    },
  };
}
