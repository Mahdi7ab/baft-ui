import {defineComponent, h, ref, shallowRef, type VNode} from 'vue';
import {
  BaftDatePicker, BaftDateRangePicker, BaftDateTimePicker, BaftTextEditor, BaftTimePicker,
  type BaftCalendar, type BaftDateRange, type BaftTextEditorAction,
} from '../../vue/editing';
import {FormField, Select} from '../../vue/forms';

const date = '2025-03-21';
const time = '09:30';
const dateTime = `${date}T${time}`;
const range: BaftDateRange = {from: date, to: '2025-03-25'};
const initialHtml = '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>';
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];

function pickerDemo<T extends string | BaftDateRange>(name: string, initial: T, render: (value: T | null, update: (value: T | null) => void) => VNode) {
  return defineComponent({
    name,
    setup() {
      const value = shallowRef<T | null>(initial);
      return () => h('div', {dir: 'rtl', lang: 'fa'}, [
        render(value.value, next => { value.value = next; }),
        h('p', {role: 'status'}, ['مقدار مدل: ',
          value.value && typeof value.value === 'object'
            ? ['آغاز ', h('bdi', {dir: 'ltr'}, value.value.from), '؛ پایان ', h('bdi', {dir: 'ltr'}, value.value.to)]
            : h('bdi', {dir: 'ltr'}, value.value ?? 'null'),
        ]),
      ]);
    },
  });
}

export const demos = {
  'date-picker': {
    component: pickerDemo<string>('DatePickerDemo', date, (modelValue, update) =>
      h(BaftDatePicker, {label: 'تاریخ تحویل', modelValue, 'onUpdate:modelValue': update})),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${date}');
</script>

<template>
  <div dir="rtl" lang="fa">
    <BaftDatePicker v-model="date" label="تاریخ تحویل" />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`,
  },
  'time-picker': {
    component: pickerDemo<string>('TimePickerDemo', time, (modelValue, update) =>
      h(BaftTimePicker, {label: 'ساعت تحویل', modelValue, 'onUpdate:modelValue': update})),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${time}');
</script>

<template>
  <div dir="rtl" lang="fa">
    <BaftTimePicker v-model="time" label="ساعت تحویل" />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`,
  },
  'date-time-picker': {
    component: defineComponent({
      name: 'DateTimePickerDemo',
      setup() {
        const calendar = ref<BaftCalendar>('jalali');
        const value = ref<string | null>(dateTime);
        return () => h('div', {dir: 'rtl', lang: 'fa'}, [
          h('div', {class: 'ref-docs-calendar-setting'}, h(FormField, {label: 'تقویم نمایشی'}, {
            default: (attrs: {id: string}) => h(Select, {...attrs, modelValue: calendar.value,
              'onUpdate:modelValue': next => { calendar.value = next as BaftCalendar; },
            }, {default: () => [
              h('option', {value: 'jalali'}, 'هجری شمسی'),
              h('option', {value: 'gregorian'}, 'میلادی'),
              h('option', {value: 'islamic-civil'}, 'هجری قمری (محاسباتی)'),
            ]}),
          })),
          h(BaftDateTimePicker, {label: 'تاریخ و ساعت تحویل', calendar: calendar.value, modelValue: value.value,
            'onUpdate:modelValue': next => { value.value = next; }}),
          h('p', {role: 'status'}, ['مقدار مدل: ', h('bdi', {dir: 'ltr'}, value.value ?? 'null')]),
        ]);
      },
    }),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('jalali');
const dateTime = ref<string | null>('${dateTime}');
</script>

<template>
  <div dir="rtl" lang="fa">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل" />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`,
  },
  'date-range-picker': {
    component: pickerDemo('DateRangePickerDemo', range, (modelValue, update) =>
      h(BaftDateRangePicker, {label: 'بازهٔ تاریخ گزارش', modelValue, 'onUpdate:modelValue': update})),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${range.from}', to: '${range.to}'});
</script>

<template>
  <div dir="rtl" lang="fa">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش" />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`,
  },
  'text-editor': {
    component: defineComponent({
      name: 'TextEditorDemo',
      setup() {
        const html = ref(initialHtml);
        return () => h('div', {dir: 'rtl', lang: 'fa'}, [
          h(BaftTextEditor, {
            label: 'یادداشت سفارش', toolbar, modelValue: html.value,
            'onUpdate:modelValue': next => { html.value = next; },
          }),
          h('p', ['خروجی ', h('bdi', {dir: 'ltr', lang: 'en'}, 'HTML')]),
          h('pre', {dir: 'ltr', style: {whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}, h('code', html.value)),
        ]);
      },
    }),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${initialHtml}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];
</script>

<template>
  <div dir="rtl" lang="fa">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`,
  },
};
