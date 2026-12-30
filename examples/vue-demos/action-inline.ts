import {defineComponent, h, ref} from 'vue';
import {BaftInlineEdit} from '../../vue/forms';
import {BaftActionMenu, type BaftMenuAction} from '../../vue/navigation';

export function inlineEditDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Warehouse name' : 'نام انبار', initial = english ? 'Central warehouse' : 'انبار مرکزی';
  return {
    component: defineComponent({name: 'InlineEditDemo', setup() {
      const value = ref(initial);
      return () => h('div', {lang, dir}, [h(BaftInlineEdit, {label, locale: lang, value: value.value, required: true,
        maxLength: 80, save: (next: string) => {value.value = next;}})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftInlineEdit} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('${initial}');
function save(next: string) {value.value = next;}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftInlineEdit label="${label}" locale="${lang}" :value="value" :save="save" :max-length="80" required />
  </div>
</template>`,
  };
}

export function actionMenuDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Warehouse actions' : 'عملیات انبار';
  const actions: readonly BaftMenuAction[] = english
    ? [{id: 'view', label: 'View details'}, {id: 'rename', label: 'Rename'}, {id: 'archive', label: 'Archive', disabled: true}, {id: 'delete', label: 'Delete', danger: true}]
    : [{id: 'view', label: 'مشاهدهٔ جزئیات'}, {id: 'rename', label: 'تغییر نام'}, {id: 'archive', label: 'بایگانی', disabled: true}, {id: 'delete', label: 'حذف', danger: true}];
  const none = english ? 'No action selected' : 'هنوز عملیاتی انتخاب نشده است';
  return {
    component: defineComponent({name: 'ActionMenuDemo', setup() {
      const selection = ref('');
      return () => h('div', {lang, dir}, [h(BaftActionMenu, {label, actions, onAction: (id: string) => {selection.value = id;}}),
        h('p', {role: 'status'}, actions.find(action => action.id === selection.value)?.label ?? none)]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftActionMenu, type BaftMenuAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const actions: readonly BaftMenuAction[] = ${JSON.stringify(actions, null, 2)};
const selection = ref('');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftActionMenu label="${label}" :actions="actions" @action="selection = $event" />
    <p role="status">{{ actions.find(action => action.id === selection)?.label ?? '${none}' }}</p>
  </div>
</template>`,
  };
}
