import {defineComponent, h, ref} from 'vue';
import {BaftFilterBuilder, BaftTreeSelect, type BaftFilterExpression, type BaftFilterField, type BaftTreeNode} from '../../vue';

export function treeSelectDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Destination' : 'مقصد';
  const nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: english ? 'Warehouses' : 'انبارها', children: [
    {id: 'tehran', label: english ? 'Tehran' : 'تهران'}, {id: 'rasht', label: english ? 'Rasht' : 'رشت'},
    {id: 'closed', label: english ? 'Closed warehouse' : 'انبار بسته', disabled: true},
  ]}];
  return {
    component: defineComponent({setup() {
      const selected = ref('tehran');
      return () => h('div', {lang, dir, 'data-example': 'tree-select'}, [h(BaftTreeSelect as any, {
        label, locale: lang, dir, nodes, selectedId: selected.value, onSelect: (id: string) => {selected.value = id;},
      })]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftTreeSelect, type BaftTreeNode} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const selected = ref('tehran')
const nodes: BaftTreeNode[] = ${JSON.stringify(nodes, null, 2)}
</script>
<template>
  <BaftTreeSelect label="${label}" locale="${lang}" dir="${dir}" :nodes="nodes"
    :selected-id="selected" @select="selected = $event" />
</template>`,
  };
}

export function filterBuilderDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Order filters' : 'فیلتر سفارش‌ها', appliedText = english ? 'Filters applied.' : 'فیلتر اعمال شد.';
  const fields: readonly BaftFilterField[] = [{id: 'city', label: english ? 'City' : 'شهر', type: 'text'},
    {id: 'count', label: english ? 'Count' : 'تعداد', type: 'number'}];
  const initial: BaftFilterExpression = {match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: english ? 'Tehran' : 'تهران'}]};
  return {
    component: defineComponent({setup() {
      const value = ref(initial), applied = ref(false);
      return () => h('div', {lang, dir, 'data-example': 'filter-builder'}, [h(BaftFilterBuilder as any, {
        label, locale: lang, dir, fields, value: value.value,
        onValueChange: (next: BaftFilterExpression) => {value.value = next; applied.value = false;},
        onApply: () => {applied.value = true;},
      }), applied.value ? h('p', {role: 'status'}, appliedText) : null]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftFilterBuilder, type BaftFilterExpression, type BaftFilterField} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const fields: BaftFilterField[] = ${JSON.stringify(fields, null, 2)}
const value = ref<BaftFilterExpression>(${JSON.stringify(initial, null, 2)})
const applied = ref(false)
function change(next: BaftFilterExpression) { value.value = next; applied.value = false }
</script>
<template>
  <BaftFilterBuilder label="${label}" locale="${lang}" dir="${dir}" :fields="fields" :value="value"
    @value-change="change" @apply="applied = true" />
  <p v-if="applied" role="status">${appliedText}</p>
</template>`,
  };
}
