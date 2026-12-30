import {defineComponent, h, ref} from 'vue';
import {BaftTransferList, type BaftTransferOption} from '../../vue/forms';
import {BaftFilterBar, type BaftActiveFilter} from '../../vue/feedback';

export function transferListDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Team members' : 'اعضای تیم';
  const options: readonly BaftTransferOption[] = (english
    ? ['Sara Ahmadi', 'Amir Karimi', 'Mina Rahimi'] : ['سارا احمدی', 'امیر کریمی', 'مینا رحیمی'])
    .map((label, index) => ({id: ['sara', 'amir', 'mina'][index], label}));
  return {
    component: defineComponent({name: 'TransferListDemo', setup() {
      const value = ref(['sara']);
      return () => h('div', {lang, dir}, [h(BaftTransferList, {label, options, locale: lang,
        modelValue: value.value, 'onUpdate:modelValue': (next: string[]) => {value.value = next;}})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftTransferList, type BaftTransferOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref(['sara']);
const options: readonly BaftTransferOption[] = ${JSON.stringify(options, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftTransferList v-model="value" label="${label}" locale="${lang}" :options="options" />
  </div>
</template>`,
  };
}

export function filterBarDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Active filters' : 'فیلترهای فعال';
  const initial: readonly BaftActiveFilter[] = english
    ? [{id: 'status', label: 'Status', value: 'Open'}, {id: 'region', label: 'Region', value: 'West'}]
    : [{id: 'status', label: 'وضعیت', value: 'باز'}, {id: 'region', label: 'منطقه', value: 'غرب'}];
  return {
    component: defineComponent({name: 'FilterBarDemo', setup() {
      const filters = ref<readonly BaftActiveFilter[]>(initial);
      return () => h('div', {lang, dir}, [h(BaftFilterBar, {label, filters: filters.value, locale: lang,
        onRemove: (id: string) => {filters.value = filters.value.filter(f => f.id !== id);}, onClear: () => {filters.value = [];}}),
        !filters.value.length ? h('button', {type: 'button', onClick: () => {filters.value = initial;}}, english ? 'Reset example' : 'بازنشانی نمونه') : null]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftFilterBar, type BaftActiveFilter} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const initial: readonly BaftActiveFilter[] = ${JSON.stringify(initial, null, 2)};
const filters = ref(initial);
function remove(id: string) {filters.value = filters.value.filter(filter => filter.id !== id);}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftFilterBar label="${label}" locale="${lang}" :filters="filters" @remove="remove" @clear="filters = []" />
    <button v-if="!filters.length" type="button" @click="filters = initial">${english ? 'Reset example' : 'بازنشانی نمونه'}</button>
  </div>
</template>`,
  };
}
