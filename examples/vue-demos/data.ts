import {defineComponent, h, ref} from 'vue';
import {AuditLogTable, BaftDataGrid, CrudSimpleForm, CrudWizard, GenericCrudTable, PriceTierDisplay, crudFormMessagesFa,
  type AuditLogEntry, type CrudAction, type CrudColumn, type CrudField, type CrudValues, type DataGridColumn} from '../../vue/data';

type RecordRow = {id: number; city: string};
const rows = [{id: 1, city: 'تهران'}, {id: 2, city: 'رشت'}, {id: 3, city: 'شیراز'}];
const gridColumns: DataGridColumn<RecordRow>[] = [{field: 'city', header: 'شهر مقصد'}];
const crudColumns: CrudColumn<RecordRow>[] = [{key: 'city', header: 'شهر مقصد'}];
const actions: CrudAction<RecordRow>[] = [{id: 'edit', label: 'ویرایش'}];
const rowKey = (row: RecordRow) => row.id;
const fields: CrudField[] = [{key: 'city', header: 'شهر مقصد', required: true}];
const steps: CrudField[] = [
  {...fields[0], step: 1, stepTitle: 'مقصد'},
  {key: 'quantity', header: 'تعداد بسته', type: 'number', required: true, min: 1, step: 2, stepTitle: 'مرسوله'},
];
const tiers = [{minQuantity: 5, unitPrice: 20000}, {minQuantity: 10, unitPrice: 18000}, {minQuantity: 20, unitPrice: 15000}];
const entries: AuditLogEntry[] = [{id: 1, actorDisplayName: 'کاربر نمونه', action: 'ویرایش مرسوله', httpMethod: 'PATCH', route: '/shipments/1',
  occurredAt: '2026-02-18T08:30:00Z', level: 'info', workspaceName: 'ارسال', statusCode: 204, durationMilliseconds: 180}];

export const demos = {
  'data-grid': {
    component: defineComponent({setup: () => () => h(BaftDataGrid<RecordRow>, {
      rows, columns: gridColumns, rowKey, sortable: true, filterable: true, paginated: true, selectable: true, pageSize: 2,
    })}),
    code: `<script setup lang="ts">
import { BaftDataGrid } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const rows = [{ id: 1, city: 'تهران' }, { id: 2, city: 'رشت' }, { id: 3, city: 'شیراز' }]
const columns = [{ field: 'city', header: 'شهر مقصد' }]
</script>
<template>
  <BaftDataGrid :rows="rows" :columns="columns" :row-key="row => row.id"
    sortable filterable paginated selectable :page-size="2" />
</template>`,
  },
  'crud-table': {
    component: defineComponent({setup() {
      const status = ref('');
      return () => [h(GenericCrudTable<RecordRow>, {rows, rowKey, columns: crudColumns, title: 'مقصدها', actions,
        onAction: (_id, row) => { status.value = `ویرایش: ${row.city}`; }}), h('p', {role: 'status'}, status.value)];
    }}),
    code: `<script setup lang="ts">
import { ref } from 'vue'
import { GenericCrudTable, type CrudColumn } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const rows = [{ id: 1, city: 'تهران' }, { id: 2, city: 'رشت' }, { id: 3, city: 'شیراز' }]
const columns: CrudColumn<(typeof rows)[number]>[] = [{ key: 'city', header: 'شهر مقصد' }]
const actions = [{ id: 'edit', label: 'ویرایش' }]
const status = ref('')
</script>
<template>
  <GenericCrudTable :rows="rows" :columns="columns" :row-key="row => row.id"
    title="مقصدها" :actions="actions" :on-action="(_id, row) => status = 'ویرایش: ' + row.city" />
  <p role="status">{{ status }}</p>
</template>`,
  },
  'crud-form': {
    component: defineComponent({setup() {
      const saved = ref<CrudValues>();
      return () => [h(CrudSimpleForm, {fields, lang: 'fa', dir: 'rtl', messages: crudFormMessagesFa, onSave: draft => { saved.value = draft; }}),
        h('p', {role: 'status'}, saved.value ? `ثبت شد: ${saved.value.city}` : '')];
    }}),
    code: `<script setup lang="ts">
import { ref } from 'vue'
import { CrudSimpleForm, crudFormMessagesFa, type CrudValues } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const fields = [{ key: 'city', header: 'شهر مقصد', required: true }]
const saved = ref<CrudValues>()
</script>
<template>
  <CrudSimpleForm lang="fa" dir="rtl" :messages="crudFormMessagesFa" :fields="fields" @save="saved = $event" />
  <p role="status">{{ saved ? 'ثبت شد: ' + saved.city : '' }}</p>
</template>`,
  },
  'crud-wizard': {
    component: defineComponent({setup() {
      const saved = ref<CrudValues>();
      return () => [h(CrudWizard, {fields: steps, lang: 'fa', dir: 'rtl', messages: crudFormMessagesFa, onSave: draft => { saved.value = draft; }}),
        h('p', {role: 'status'}, saved.value ? `ثبت شد: ${saved.value.city}، ${saved.value.quantity} بسته` : '')];
    }}),
    code: `<script setup lang="ts">
import { ref } from 'vue'
import { CrudWizard, crudFormMessagesFa, type CrudField, type CrudValues } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const fields: CrudField[] = [
  { key: 'city', header: 'شهر مقصد', required: true, step: 1, stepTitle: 'مقصد' },
  { key: 'quantity', header: 'تعداد بسته', type: 'number', required: true, min: 1, step: 2, stepTitle: 'مرسوله' },
]
const saved = ref<CrudValues>()
</script>
<template>
  <CrudWizard lang="fa" dir="rtl" :messages="crudFormMessagesFa" :fields="fields" @save="saved = $event" />
  <p role="status">{{ saved ? 'ثبت شد: ' + saved.city + '، ' + saved.quantity + ' بسته' : '' }}</p>
</template>`,
  },
  'price-tier-display': {
    component: defineComponent({setup: () => () => h(PriceTierDisplay, {tiers, unitName: 'بسته'})}),
    code: `<script setup lang="ts">
import { PriceTierDisplay } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const tiers = [{ minQuantity: 5, unitPrice: 20000 }, { minQuantity: 10, unitPrice: 18000 }, { minQuantity: 20, unitPrice: 15000 }]
</script>
<template>
  <PriceTierDisplay :tiers="tiers" unit-name="بسته" />
</template>`,
  },
  'audit-log-table': {
    component: defineComponent({setup: () => () => h(AuditLogTable, {entries, showLevel: true, managementMode: true})}),
    code: `<script setup lang="ts">
import { AuditLogTable, type AuditLogEntry } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const entries: AuditLogEntry[] = [{
  id: 1, actorDisplayName: 'کاربر نمونه', action: 'ویرایش مرسوله', httpMethod: 'PATCH',
  route: '/shipments/1', occurredAt: '2026-02-18T08:30:00Z', level: 'info',
  workspaceName: 'ارسال', statusCode: 204, durationMilliseconds: 180,
}]
</script>
<template>
  <AuditLogTable :entries="entries" show-level management-mode />
</template>`,
  },
};
