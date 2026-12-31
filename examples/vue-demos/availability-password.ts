import {defineComponent, h, ref} from 'vue';
import {BaftPasswordInput, BaftPasswordRequirements} from '../../vue/forms';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../../vue/editing';

export function availabilityPasswordDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const password = english ? 'Password' : 'رمز عبور';
  const booking = english ? 'Available appointments' : 'نوبت‌های آزاد';
  const zone = english ? 'Tehran' : 'تهران';
  const slots: BaftAvailabilitySlot[] = [
    {id: 'morning', date: '2026-04-06', time: '09:00'},
    {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
    {id: 'next', date: '2026-04-07', time: '14:00'},
  ];
  return {
    'password-requirements': {
      component: defineComponent({setup() {
        const value = ref('');
        return () => h('div', {lang, dir}, [
          h(BaftPasswordInput, {label: password, locale: lang, autoComplete: 'new-password', describedBy: 'vue-example-password-policy',
            modelValue: value.value, 'onUpdate:modelValue': (next: string) => {value.value = next;}}),
          h(BaftPasswordRequirements, {value: value.value, policy: {minLength: 10, requireNumber: true},
            descriptionId: 'vue-example-password-policy', locale: lang}),
        ]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput, BaftPasswordRequirements} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const password = ref('');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftPasswordInput v-model="password" label="${password}" locale="${lang}"
      auto-complete="new-password" described-by="example-password-policy" />
    <BaftPasswordRequirements :value="password" :policy="{minLength: 10, requireNumber: true}"
      description-id="example-password-policy" locale="${lang}" />
  </div>
</template>`,
    },
    'availability-picker': {
      component: defineComponent({setup() {
        const value = ref<string | null>(null);
        return () => h('div', {lang, dir}, [h(BaftAvailabilityPicker, {label: booking, locale: lang, timeZoneLabel: zone,
          slots, name: 'appointment', modelValue: value.value, 'onUpdate:modelValue': (next: string) => {value.value = next;}})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const selected = ref<string | null>(null);
const slots: BaftAvailabilitySlot[] = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'next', date: '2026-04-07', time: '14:00'},
];
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftAvailabilityPicker v-model="selected" :slots="slots" label="${booking}"
      locale="${lang}" time-zone-label="${zone}" name="appointment" />
  </div>
</template>`,
    },
  };
}
