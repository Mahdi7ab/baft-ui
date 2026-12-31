import {bilingualDemos, demoLocale} from './bilingual';
import {defineComponent, h, ref, shallowRef, type VNode} from 'vue';
import {
  BaftDatePicker, BaftDateRangePicker, BaftDateTimePicker, BaftTextEditor, BaftTimePicker, BaftTimeRangePicker, BaftDateTimeRangePicker,
  type BaftCalendar, type BaftDateRange, type BaftTextEditorAction,
} from '../../vue/editing';
import {FormField, Select} from '../../vue/forms';
import {dateCalendarActionDemos} from './date-calendar-action-bar';
import {availabilityPasswordDemos} from './availability-password';
import {datePresetsZoneDemos} from './date-presets-zone';
import {schedulingInputDemos} from './scheduling-inputs';
import {englishEditorLabels} from '../editor-labels';

const translations = {
  'مقدار مدل:': 'Model value:',
  'آغاز ': 'From ',
  '؛ پایان ': '; to ',
  'تاریخ تحویل': 'Delivery date',
  'ساعت تحویل': 'Delivery time',
  'تقویم نمایشی': 'Display calendar',
  'هجری شمسی': 'Solar Hijri (Jalali)',
  'میلادی': 'Gregorian',
  'هجری قمری (محاسباتی)': 'Islamic civil',
  'تاریخ و ساعت تحویل': 'Delivery date and time',
  'بازهٔ تاریخ گزارش': 'Report date range',
  'بازهٔ کاری': 'Working hours',
  'بازهٔ رزرو': 'Booking window',
  'یادداشت سفارش': 'Order note',
  'خروجی ': 'Output: ',
  '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>': '<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const date = '2025-03-21';
  const time = '09:30';
  const startCalendar = english ? 'gregorian' : 'jalali';
  const locale = english ? 'en' : undefined;
  const localeAttr = locale ? ` locale="${locale}"` : '';
  const dateAttrs = english ? ` calendar="${startCalendar}"${localeAttr}` : '';
  const dateTime = `${date}T${time}`;
  const range: BaftDateRange = {from: date, to: '2025-03-25'};
  const initialHtml = t('<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>');
  const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];

  function pickerDemo<T extends string | BaftDateRange>(name: string, initial: T, render: (value: T | null, update: (value: T | null) => void) => VNode) {
    return defineComponent({
      name,
      setup() {
        const value = shallowRef<T | null>(initial);
        return () => h('div', {dir, lang}, [
          render(value.value, next => { value.value = next; }),
          h('p', {role: 'status'}, [t('مقدار مدل: '),
            value.value && typeof value.value === 'object'
              ? [t('آغاز '), h('bdi', {dir: 'ltr'}, value.value.from), t('؛ پایان '), h('bdi', {dir: 'ltr'}, value.value.to)]
              : h('bdi', {dir: 'ltr'}, value.value ?? 'null'),
          ]),
        ]);
      },
    });
  }

  return {
    'availability-picker': availabilityPasswordDemos(english)['availability-picker'],
    ...datePresetsZoneDemos(english),
    ...schedulingInputDemos(english),
    'date-calendar': dateCalendarActionDemos(english)['date-calendar'],
    'date-picker': {
      component: pickerDemo<string>('DatePickerDemo', date, (modelValue, update) =>
        h(BaftDatePicker, {label: t('تاریخ تحویل'), calendar: startCalendar, locale, modelValue, 'onUpdate:modelValue': update})),
      code: t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${date}');
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${dateAttrs} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`),
    },
    'time-picker': {
      component: pickerDemo<string>('TimePickerDemo', time, (modelValue, update) =>
        h(BaftTimePicker, {label: t('ساعت تحویل'), locale, modelValue, 'onUpdate:modelValue': update})),
      code: t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${time}');
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${localeAttr} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`),
    },
    'date-time-picker': {
      component: defineComponent({
        name: 'DateTimePickerDemo',
        setup() {
          const calendar = ref<BaftCalendar>(startCalendar);
          const value = ref<string | null>(dateTime);
          return () => h('div', {dir, lang}, [
            h('div', {class: 'ref-docs-calendar-setting'}, h(FormField, {label: t('تقویم نمایشی')}, {
              default: (attrs: {id: string}) => h(Select, {...attrs, modelValue: calendar.value,
                'onUpdate:modelValue': next => { calendar.value = next as BaftCalendar; },
              }, {default: () => [
                h('option', {value: 'jalali'}, t('هجری شمسی')),
                h('option', {value: 'gregorian'}, t('میلادی')),
                h('option', {value: 'islamic-civil'}, t('هجری قمری (محاسباتی)')),
              ]}),
            })),
            h(BaftDateTimePicker, {label: t('تاریخ و ساعت تحویل'), calendar: calendar.value,
              locale, clearable: true, modelValue: value.value,
              'onUpdate:modelValue': next => { value.value = next; }}),
            h('p', {role: 'status'}, [t('مقدار مدل: '), h('bdi', {dir: 'ltr'}, value.value ?? 'null')]),
          ]);
        },
      }),
      code: t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${startCalendar}');
const dateTime = ref<string | null>('${dateTime}');
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${localeAttr} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`),
    },
    'date-range-picker': {
      component: pickerDemo('DateRangePickerDemo', range, (modelValue, update) =>
        h(BaftDateRangePicker, {label: t('بازهٔ تاریخ گزارش'), calendar: startCalendar, locale, modelValue, 'onUpdate:modelValue': update})),
      code: t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${range.from}', to: '${range.to}'});
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${dateAttrs} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`),
    },
    'time-range-picker': {
      component: pickerDemo('TimeRangePickerDemo', {from: '09:00', to: '17:00'}, (modelValue, update) =>
        h(BaftTimeRangePicker, {label: t('بازهٔ کاری'), locale, clearable: true, modelValue, 'onUpdate:modelValue': update})),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeRangePicker, type BaftTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftTimeRange | null>({from: '09:00', to: '17:00'});
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftTimeRangePicker v-model="range" label="${t('بازهٔ کاری')}"${localeAttr} clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`,
    },
    'date-time-range-picker': {
      component: pickerDemo('DateTimeRangePickerDemo', {from: '2025-03-21T09:00', to: '2025-03-21T17:00'}, (modelValue, update) =>
        h(BaftDateTimeRangePicker, {label: t('بازهٔ رزرو'), calendar: startCalendar, locale, showCalendar: true, clearable: true, modelValue, 'onUpdate:modelValue': update})),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateTimeRange | null>({from: '2025-03-21T09:00', to: '2025-03-21T17:00'});
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftDateTimeRangePicker v-model="range" label="${t('بازهٔ رزرو')}"${dateAttrs} show-calendar clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`,
    },
    'text-editor': {
      component: defineComponent({
        name: 'TextEditorDemo',
        setup() {
          const html = ref(initialHtml);
          return () => h('div', {dir, lang}, [
            h(BaftTextEditor, {
              label: t('یادداشت سفارش'), toolbar, dir, labels: english ? englishEditorLabels : undefined, modelValue: html.value,
              'onUpdate:modelValue': next => { html.value = next; },
            }),
            h('p', [t('خروجی '), h('bdi', {dir: 'ltr', lang: 'en'}, 'HTML')]),
            h('pre', {dir: 'ltr', style: {whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}, h('code', html.value)),
          ]);
        },
      }),
      code: t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${initialHtml}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${english ? `
const labels = ${JSON.stringify(englishEditorLabels, null, 2)};` : ''}
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${dir}"${english ? ' :labels="labels"' : ''} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`),
    },
  };
});
