import {bilingualDemos, demoLocale} from './bilingual';
import {extraDemo} from './controls-extra';
import {moreDemo} from './controls-more';
import {compactFormDemos} from './compact-components';
import {entryFormDemos} from './entry-controls';
import {comboboxDemo} from './combobox-popover';
import {transferListDemo} from './transfer-filter';
import {inlineEditDemo} from './action-inline';
import {passwordDiffDemos} from './password-diff';
import {availabilityPasswordDemos} from './availability-password';
import {fileListAvatarDemos} from './file-list-avatar-group';
import {dateCalendarActionDemos} from './date-calendar-action-bar';
import {rangeWaterfallDemos} from './range-waterfall';
import {searchRatingDemos} from './search-ratings';
import {copyFieldDemo} from './interaction-fields';
import {checklistGaugeDemos} from './checklist-gauge';
import {defineComponent, h, shallowRef, type Component} from 'vue';
import {BaftFileUpload, BaftLookup, BaftMaskedInput, BaftMultiSelect, Button, Choice, FormField, GroupedNumberInput, Input, PriceInput, Select, Textarea} from '../../vue/forms';

const translations = {
  'تهران': 'Tehran',
  'شیراز': 'Shiraz',
  'تبریز': 'Tabriz',
  'مقدار: ': 'Value: ',
  'شماره سفارش': 'Order number',
  'مثلاً ۱۰۲۴': 'For example, 1024',
  'افزایش شمارنده': 'Increase counter',
  'بافت': 'Baft',
  'عنوان': 'Title',
  'یادداشت': 'Note',
  'شهر': 'City',
  'شهرها': 'Cities',
  'ارسال پیامک': 'Send a text message',
  'شماره همراه': 'Mobile number',
  'قیمت': 'Price',
  'مبلغ': 'Amount',
  'پیوست': 'Attachment',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const locale = english ? 'en' : undefined;
  const localeAttr = locale ? ` locale="${locale}"` : '';
  const options = [{key: 1, label: t('تهران')}, {key: 2, label: t('شیراز')}, {key: 3, label: t('تبریز'), disabled: true}];
  const display = (value: unknown) => h('p', {role: 'status'}, [t('مقدار: '), h('bdi', {dir: 'auto'}, JSON.stringify(value))]);
  const statusCode = (expression: string) => `<p role="status">مقدار: <bdi dir="auto">{{ ${expression} }}</bdi></p>`;
  const wrapCode = (names: string, script: string, template: string) => `<script setup lang="ts">\nimport { ref } from 'vue'\nimport { ${names} } from '../baft-ui/vue'\nimport '../baft-ui/styles/vue.css'\n\n${script}\n</script>\n\n<template>\n  <div lang="${lang}" dir="${dir}">\n    ${template.replaceAll("\n", "\n  ")}\n  </div>\n</template>`;
  function model<T>(component: Component, start: T, props: Record<string, unknown>, children?: () => ReturnType<typeof h>[], formatValue: (value: T) => unknown = value => value) {
    return defineComponent({setup() {
      const value = shallowRef<T>(start);
      return () => h('div', {lang, dir}, [h(component, {...props, modelValue: value.value, 'onUpdate:modelValue': (v: T) => {value.value = v;}}, children), display(formatValue(value.value))]);
    }});
  }
  function modelDemo<T>(name: string, component: Component, start: T, props: Record<string, unknown>, template: string,
    children?: () => ReturnType<typeof h>[], script = `const value = ref(${JSON.stringify(start)})`,
    summary?: {live: (value: T) => unknown; expression: string}) {
    return {
      component: model(component, start, props, children, summary?.live),
      code: t(wrapCode(name, script, `${template}\n  ${statusCode(`JSON.stringify(${summary?.expression ?? 'value'})`)}`)),
    };
  }
  const field = defineComponent({setup() {
    const value = shallowRef('');
    return () => h(FormField, {lang, dir, label: t('شماره سفارش'), hint: t('مثلاً ۱۰۲۴'), required: true}, {
      default: (attrs: Record<string, unknown>) => h(Input, {...attrs, modelValue: value.value,
        'onUpdate:modelValue': (v: string | number) => {value.value = String(v);}}),
    });
  }});
  const button = defineComponent({setup() {
    const n = shallowRef(0);
    return () => h('div', {lang, dir}, [h(Button, {onClick: () => n.value++}, () => t('افزایش شمارنده')), display(n.value)]);
  }});
  const choice = defineComponent({setup() {
    const checked = shallowRef(false);
    return () => h('div', {lang, dir}, [h('label', [
      h(Choice, {modelValue: checked.value, 'onUpdate:modelValue': (value: unknown) => {checked.value = value === true;}}),
      t('ارسال پیامک'),
    ]), display(checked.value)]);
  }});
  const optionsScript = `const options = ${JSON.stringify(options)};`;

  return {
    ...compactFormDemos(english),
    ...entryFormDemos(english),
    combobox: comboboxDemo(english),
    'transfer-list': transferListDemo(english),
    'inline-edit': inlineEditDemo(english),
    'password-input': passwordDiffDemos(english)['password-input'],
    'password-requirements': availabilityPasswordDemos(english)['password-requirements'],
    'file-list': fileListAvatarDemos(english)['file-list'],
    'action-bar': dateCalendarActionDemos(english)['action-bar'],
    switch: extraDemo('switch', english), slider: extraDemo('slider', english),
    'range-slider': rangeWaterfallDemos(english)['range-slider'],
    'segmented-control': moreDemo('segmented-control', english), 'tag-input': moreDemo('tag-input', english),
    button: {component: button, code: t(wrapCode('Button', 'const count = ref(0)', `<Button @click="count++">افزایش شمارنده</Button>
  ${statusCode('count')}`))},
    input: modelDemo('Input', Input, t('بافت'), {'aria-label': t('عنوان')}, '<Input v-model="value" aria-label="عنوان" />'),
    textarea: modelDemo('Textarea', Textarea, t('یادداشت'), {'aria-label': t('یادداشت'), rows: 3}, '<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),
    select: modelDemo('Select', Select, t('تهران'), {'aria-label': t('شهر')}, '<Select v-model="value" aria-label="شهر">\n    <option>تهران</option><option>شیراز</option>\n  </Select>', () => [t('تهران'), t('شیراز')].map(city => h('option', {key: city}, city))),
    choice: {component: choice, code: t(wrapCode('Choice', 'const value = ref(false)',
      '<label>\n    <Choice v-model="value" /> ارسال پیامک\n  </label>\n  ' + statusCode('value')))},
    'form-field': {component: field, code: t(wrapCode('FormField, Input', "const value = ref('')", '<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>\n    <Input v-bind="field" v-model="value" />\n  </FormField>'))},
    'masked-input': modelDemo('BaftMaskedInput', BaftMaskedInput, '09121234567', {mask: 'mobile', 'aria-label': t('شماره همراه')}, '<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),
    'search-input': searchRatingDemos(english)['search-input'],
    'copy-field': copyFieldDemo(english),
    'price-input': modelDemo('PriceInput', PriceInput, 12000, {'aria-label': t('قیمت')}, '<PriceInput v-model="value" aria-label="قیمت" />', undefined, 'const value = ref<number | null>(12000)'),
    'grouped-number-input': modelDemo('GroupedNumberInput', GroupedNumberInput, -4500, {'aria-label': t('مبلغ')}, '<GroupedNumberInput v-model="value" aria-label="مبلغ" />', undefined, 'const value = ref<number | null>(-4500)'),
    'file-upload': modelDemo('BaftFileUpload', BaftFileUpload, [] as File[], {locale, label: t('پیوست'), maxFiles: 2}, `<BaftFileUpload v-model="value"${localeAttr} label="پیوست" :max-files="2" />`, undefined, 'const value = ref<File[]>([])',
      {live: files => files.map(file => file.name), expression: 'value.map(file => file.name)'}),
    'multi-select': modelDemo('BaftMultiSelect', BaftMultiSelect, [1], {locale, label: t('شهرها'), options}, `<BaftMultiSelect v-model="value"${localeAttr} label="شهرها" :options="options" />`, undefined, `const value = ref<(number | string)[]>([1])\n${optionsScript}`),
    checklist: checklistGaugeDemos(english).checklist,
    lookup: modelDemo('BaftLookup', BaftLookup, 1, {locale, label: t('شهر'), options}, `<BaftLookup v-model="value"${localeAttr} label="شهر" :options="options" />`, undefined, `const value = ref<number | string | null>(1)\n${optionsScript}`),
  };
});
