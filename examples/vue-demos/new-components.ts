import {defineComponent, h, ref} from 'vue';
import {BaftCodeBlock, BaftSplitPane} from '../../vue/display';
import {BaftTreeView, type BaftTreeNode} from '../../vue/navigation';

function source(component: string, lang: string, template: string, state = '') {
  return `<script setup lang="ts">
${state.includes('ref(') ? "import {ref} from 'vue';\n" : ''}import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${state}</script>

<template>
  <div lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
    ${template}
  </div>
</template>`;
}

export function newDisplayDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Sample response' : 'نمونهٔ پاسخ';
  const code = 'const shipment = {\n  id: 1042,\n  status: "ready"\n};';
  const splitLabel = english ? 'Resize panels' : 'تغییر اندازهٔ بخش‌ها';
  const primary = english ? 'Order list' : 'فهرست سفارش‌ها';
  const secondary = english ? 'Order 1042 details' : 'جزئیات سفارش ۱۰۴۲';
  return {
    'code-block': {
      component: defineComponent({name: 'CodeBlockDemo', setup: () => () =>
        h('div', {dir, lang, 'data-example': 'code-block'}, [h(BaftCodeBlock, {label, language: 'TypeScript', locale: lang, code})])}),
      code: source('BaftCodeBlock', lang, `<BaftCodeBlock label="${label}" language="TypeScript" locale="${lang}" :code="code" />`,
        `const code = ${JSON.stringify(code)};\n`),
    },
    'split-pane': {
      component: defineComponent({name: 'SplitPaneDemo', setup() {
        const size = ref(40);
        return () => h('div', {dir, lang, 'data-example': 'split-pane'}, [h(BaftSplitPane, {modelValue: size.value,
          label: splitLabel, locale: lang, 'onUpdate:modelValue': (value: number) => { size.value = value; }}, {
          primary: () => h('p', {style: {padding: '1rem'}}, primary),
          secondary: () => h('p', {style: {padding: '1rem'}}, secondary),
        })]);
      }}),
      code: source('BaftSplitPane', lang, `<BaftSplitPane v-model="size" label="${splitLabel}" locale="${lang}">
      <template #primary><p style="padding: 1rem">${primary}</p></template>
      <template #secondary><p style="padding: 1rem">${secondary}</p></template>
    </BaftSplitPane>`, 'const size = ref(40);\n'),
    },
  };
}

export function newNavigationDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const labels = english ? ['Projects', 'Orders', 'Reports', 'Settings'] : ['پروژه‌ها', 'سفارش‌ها', 'گزارش‌ها', 'تنظیمات'];
  const nodes: readonly BaftTreeNode[] = [
    {id: 'projects', label: labels[0], children: [{id: 'orders', label: labels[1]}, {id: 'reports', label: labels[2]}]},
    {id: 'settings', label: labels[3]},
  ];
  const nodeLabels: Record<string, string> = {projects: labels[0], orders: labels[1], reports: labels[2], settings: labels[3]};
  const status = english ? 'Selected' : 'انتخاب';
  return {
    'tree-view': {
      component: defineComponent({name: 'TreeViewDemo', setup() {
        const expanded = ref(['projects']), selected = ref('orders');
        return () => h('div', {dir, lang, 'data-example': 'tree-view'}, [
          h(BaftTreeView, {label: labels[0], nodes, selectedId: selected.value, expandedIds: expanded.value,
            'onUpdate:selectedId': (value: string) => { selected.value = value; },
            'onUpdate:expandedIds': (value: string[]) => { expanded.value = value; }}),
          h('p', {role: 'status'}, `${status}: ${nodeLabels[selected.value]}`),
        ]);
      }}),
      code: source('BaftTreeView', lang, `<BaftTreeView label="${labels[0]}" :nodes="nodes"
      v-model:selectedId="selected" v-model:expandedIds="expanded" />
    <p role="status">${status}: {{ nodeLabels[selected] }}</p>`,
        `const nodes = ${JSON.stringify(nodes, null, 2)};\nconst nodeLabels: Record<string, string> = ${JSON.stringify(nodeLabels)};\nconst selected = ref('orders');\nconst expanded = ref(['projects']);\n`),
    },
  };
}
