import {defineComponent, h, ref} from 'vue';
import {BaftAgenda, BaftTreemap, type BaftAgendaEvent, type BaftTreemapNode} from '../../vue';

export function agendaTreemapDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const agenda = english ? 'Team agenda' : 'برنامهٔ تیم', tree = english ? 'Storage by team' : 'فضای ذخیره‌سازی تیم‌ها';
  const events: readonly BaftAgendaEvent[] = [
    {id: 'review', date: '2026-05-18', start: '09:00', end: '10:00', title: english ? 'Design review' : 'بازبینی طراحی'},
    {id: 'planning', date: '2026-05-18', start: '11:00', title: english ? 'Planning' : 'برنامه‌ریزی'},
  ];
  const nodes: readonly BaftTreemapNode[] = [
    {id: 'product', label: english ? 'Product' : 'محصول', children: [
      {id: 'design', label: english ? 'Design' : 'طراحی', value: 35}, {id: 'code', label: english ? 'Code' : 'کد', value: 45}]},
    {id: 'ops', label: english ? 'Operations' : 'عملیات', value: 40},
  ];
  return {
    agenda: {
      component: defineComponent({setup() {
        const selected = ref('review');
        return () => h('div', {dir, lang, 'data-example': 'agenda'}, [h(BaftAgenda, {
          label: agenda, locale: lang, events, selectable: true, selectedId: selected.value, onEventSelect: (id: string) => {selected.value = id;},
        })]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftAgenda, type BaftAgendaEvent} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const events: BaftAgendaEvent[] = ${JSON.stringify(events, null, 2)}
const selected = ref('review')
</script>
<template>
  <BaftAgenda lang="${lang}" dir="${dir}" locale="${lang}" label="${agenda}" :events="events" selectable :selected-id="selected" @event-select="selected = $event" />
</template>`,
    },
    treemap: {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'treemap'}, [
        h(BaftTreemap, {label: tree, locale: lang, nodes}),
      ])}),
      code: `<script setup lang="ts">
import {BaftTreemap, type BaftTreemapNode} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const nodes: BaftTreemapNode[] = ${JSON.stringify(nodes, null, 2)}
</script>
<template>
  <BaftTreemap lang="${lang}" dir="${dir}" locale="${lang}" label="${tree}" :nodes="nodes" />
</template>`,
    },
  };
}
