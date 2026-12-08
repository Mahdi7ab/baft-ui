import {bilingualDemos, demoLocale} from './bilingual';
import {defineComponent, h, ref} from 'vue';
import {AuditLogTable, BaftDataGrid, CrudSimpleForm, CrudWizard, GenericCrudTable, PriceTierDisplay, crudFormMessagesFa,
  type AuditLogEntry, type CrudAction, type CrudColumn, type CrudField, type CrudValues, type DataGridColumn} from '../../vue/data';

type RecordRow = {id: number; city: string};
const translations = {
  'تهران': 'Tehran',
  'رشت': 'Rasht',
  'شیراز': 'Shiraz',
  'جدول مقصدها': 'Destinations table',
  'شهر مقصد': 'Destination city',
  'ویرایش': 'Edit',
  'مقصد': 'Destination',
  'تعداد بسته': 'Package count',
  'مرسوله': 'Shipment',
  'کاربر نمونه': 'Demo user',
  'ویرایش مرسوله': 'Edit shipment',
  'ارسال': 'Shipping',
  'مقصدها': 'Destinations',
  'ویرایش: ': 'Edit: ',
  'ثبت شد: ': 'Saved: ',
  '، ': ', ',
  'بسته': 'packages',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const rows = [{id: 1, city: t('تهران')}, {id: 2, city: t('رشت')}, {id: 3, city: t('شیراز')}];
  const gridColumns: DataGridColumn<RecordRow>[] = [{field: 'city', header: t('شهر مقصد')}];
  const crudColumns: CrudColumn<RecordRow>[] = [{key: 'city', header: t('شهر مقصد')}];
  const actions: CrudAction<RecordRow>[] = [{id: 'edit', label: t('ویرایش')}];
  const rowKey = (row: RecordRow) => row.id;
  const fields: CrudField[] = [{key: 'city', header: t('شهر مقصد'), required: true}];
  const steps: CrudField[] = [
    {...fields[0], step: 1, stepTitle: t('مقصد')},
    {key: 'quantity', header: t('تعداد بسته'), type: 'number', required: true, min: 1, step: 2, stepTitle: t('مرسوله')},
  ];
  const tiers = [{minQuantity: 5, unitPrice: 20000}, {minQuantity: 10, unitPrice: 18000}, {minQuantity: 20, unitPrice: 15000}];
  const entries: AuditLogEntry[] = [{id: 1, actorDisplayName: t('کاربر نمونه'), action: t('ویرایش مرسوله'), httpMethod: 'PATCH', route: '/shipments/1',
    occurredAt: '2026-02-18T08:30:00Z', level: 'info', workspaceName: t('ارسال'), statusCode: 204, durationMilliseconds: 180}];

  const formatPrice = new Intl.NumberFormat('en-US').format;
  const formatDate = (value: string) => new Intl.DateTimeFormat('en-US', {
    dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Tehran',
  }).format(new Date(value));

  return {
    'data-grid': {
      component: defineComponent({setup: () => () => h(BaftDataGrid<RecordRow>, {
        lang, dir, label: english ? t('جدول مقصدها') : undefined, rows, columns: gridColumns, rowKey, sortable: true, filterable: true, paginated: true, selectable: true, pageSize: 2,
      })}),
      code: t(`<script setup lang="ts">
import { BaftDataGrid } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const rows = [{ id: 1, city: 'تهران' }, { id: 2, city: 'رشت' }, { id: 3, city: 'شیراز' }]
const columns = [{ field: 'city', header: 'شهر مقصد' }]
</script>
<template>
  <BaftDataGrid lang="${lang}" dir="${dir}"${english ? ' label="جدول مقصدها"' : ''} :rows="rows" :columns="columns" :row-key="row => row.id"
    sortable filterable paginated selectable :page-size="2" />
</template>`),
    },
    'crud-table': {
      component: defineComponent({setup() {
        const status = ref('');
        return () => h('div', {lang, dir}, [h(GenericCrudTable<RecordRow>, {rows, rowKey, columns: crudColumns, title: t('مقصدها'), actions,
          onAction: (_id, row) => { status.value = `${t('ویرایش: ')}${row.city}`; }}), h('p', {role: 'status'}, status.value)]);
      }}),
      code: t(`<script setup lang="ts">
import { ref } from 'vue'
import { GenericCrudTable, type CrudColumn } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const rows = [{ id: 1, city: 'تهران' }, { id: 2, city: 'رشت' }, { id: 3, city: 'شیراز' }]
const columns: CrudColumn<(typeof rows)[number]>[] = [{ key: 'city', header: 'شهر مقصد' }]
const actions = [{ id: 'edit', label: 'ویرایش' }]
const status = ref('')
</script>
<template>
  <div lang="${lang}" dir="${dir}">
    <GenericCrudTable :rows="rows" :columns="columns" :row-key="row => row.id"
      title="مقصدها" :actions="actions" :on-action="(_id, row) => status = 'ویرایش: ' + row.city" />
    <p role="status">{{ status }}</p>
  </div>
</template>`),
    },
    'crud-form': {
      component: defineComponent({setup() {
        const saved = ref<CrudValues>();
        return () => h('div', {lang, dir}, [h(CrudSimpleForm, {fields, messages: english ? undefined : crudFormMessagesFa, onSave: draft => { saved.value = draft; }}),
          h('p', {role: 'status'}, saved.value ? `${t('ثبت شد: ')}${saved.value.city}` : '')]);
      }}),
      code: t(`<script setup lang="ts">
import { ref } from 'vue'
import { CrudSimpleForm${english ? '' : ', crudFormMessagesFa'}, type CrudValues } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const fields = [{ key: 'city', header: 'شهر مقصد', required: true }]
const saved = ref<CrudValues>()
</script>
<template>
  <div lang="${lang}" dir="${dir}">
    <CrudSimpleForm${english ? '' : ' :messages="crudFormMessagesFa"'} :fields="fields" @save="saved = $event" />
    <p role="status">{{ saved ? 'ثبت شد: ' + saved.city : '' }}</p>
  </div>
</template>`),
    },
    'crud-wizard': {
      component: defineComponent({setup() {
        const saved = ref<CrudValues>();
        return () => h('div', {lang, dir}, [h(CrudWizard, {fields: steps, messages: english ? undefined : crudFormMessagesFa, onSave: draft => { saved.value = draft; }}),
          h('p', {role: 'status'}, saved.value ? `${t('ثبت شد: ')}${saved.value.city}${t('، ')}${saved.value.quantity}${t(' بسته')}` : '')]);
      }}),
      code: t(`<script setup lang="ts">
import { ref } from 'vue'
import { CrudWizard${english ? '' : ', crudFormMessagesFa'}, type CrudField, type CrudValues } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const fields: CrudField[] = [
  { key: 'city', header: 'شهر مقصد', required: true, step: 1, stepTitle: 'مقصد' },
  { key: 'quantity', header: 'تعداد بسته', type: 'number', required: true, min: 1, step: 2, stepTitle: 'مرسوله' },
]
const saved = ref<CrudValues>()
</script>
<template>
  <div lang="${lang}" dir="${dir}">
    <CrudWizard${english ? '' : ' :messages="crudFormMessagesFa"'} :fields="fields" @save="saved = $event" />
    <p role="status">{{ saved ? 'ثبت شد: ' + saved.city + '، ' + saved.quantity + ' بسته' : '' }}</p>
  </div>
</template>`),
    },
    'price-tier-display': {
      component: defineComponent({setup: () => () => h(PriceTierDisplay, {lang, dir, tiers, unitName: t('بسته'), formatPrice: english ? formatPrice : undefined})}),
      code: t(`<script setup lang="ts">
import { PriceTierDisplay } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const tiers = [{ minQuantity: 5, unitPrice: 20000 }, { minQuantity: 10, unitPrice: 18000 }, { minQuantity: 20, unitPrice: 15000 }]${english ? "\nconst formatPrice = new Intl.NumberFormat('en-US').format" : ''}
</script>
<template>
  <PriceTierDisplay :tiers="tiers" lang="${lang}" dir="${dir}" unit-name="بسته"${english ? ' :format-price="formatPrice"' : ''} />
</template>`),
    },
    'audit-log-table': {
      component: defineComponent({setup: () => () => h(AuditLogTable, {lang, dir, entries, showLevel: true, managementMode: true, formatDate: english ? formatDate : undefined})}),
      code: t(`<script setup lang="ts">
import { AuditLogTable, type AuditLogEntry } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const entries: AuditLogEntry[] = [{
  id: 1, actorDisplayName: 'کاربر نمونه', action: 'ویرایش مرسوله', httpMethod: 'PATCH',
  route: '/shipments/1', occurredAt: '2026-02-18T08:30:00Z', level: 'info',
  workspaceName: 'ارسال', statusCode: 204, durationMilliseconds: 180,
}]${english ? `
const formatDate = (value: string) => new Intl.DateTimeFormat('en-US', {dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Tehran'}).format(new Date(value))` : ''}
</script>
<template>
  <AuditLogTable lang="${lang}" dir="${dir}" :entries="entries" show-level management-mode${english ? ' :format-date="formatDate"' : ''} />
</template>`),
    },
  };
});
