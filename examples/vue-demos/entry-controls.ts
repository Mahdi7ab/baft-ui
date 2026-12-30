import {createVNode, defineComponent, h, ref} from 'vue';
import {BaftColorPicker, BaftPinInput} from '../../vue/forms';

export function entryFormDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const pin = english ? 'Verification code' : 'کد تأیید', color = english ? 'Brand color' : 'رنگ برند';
  const source = (component: string, label: string, initial: string) => `<script setup lang="ts">
import {ref} from 'vue';
import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const value = ref('${initial}');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <${component} v-model="value" label="${label}" locale="${lang}" />
  </div>
</template>`;
  function demo(component: typeof BaftPinInput | typeof BaftColorPicker, label: string, initial: string) {
    return defineComponent({setup() {
      const value = ref(initial);
      return () => h('div', {lang, dir}, [createVNode(component, {label, locale: lang, modelValue: value.value,
        'onUpdate:modelValue': (next: string) => { value.value = next; }})]);
    }});
  }
  return {
    'pin-input': {component: demo(BaftPinInput, pin, '12'), code: source('BaftPinInput', pin, '12')},
    'color-picker': {component: demo(BaftColorPicker, color, '#2563EB'), code: source('BaftColorPicker', color, '#2563EB')},
  };
}
