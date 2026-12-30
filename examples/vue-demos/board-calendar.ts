import {defineComponent, h, ref} from 'vue';
import {BaftKanbanBoard, BaftCalendarHeatmap, type BaftBoardCard, type BaftBoardMove} from '../../vue';

export function boardCalendarDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const boardLabel = english ? 'Order workflow' : 'روند سفارش';
  const calendarLabel = english ? 'Daily order activity' : 'فعالیت روزانهٔ سفارش‌ها';
  const columns = [{id: 'todo', label: english ? 'To do' : 'در انتظار'}, {id: 'doing', label: english ? 'In progress' : 'در حال انجام'}, {id: 'done', label: english ? 'Done' : 'انجام‌شده'}];
  const initial: BaftBoardCard[] = [{id: '1', columnId: 'todo', title: english ? 'Review order' : 'بررسی سفارش'},
    {id: '2', columnId: 'doing', title: english ? 'Pack shipment' : 'بسته‌بندی مرسوله'}];
  const values = Array.from({length: 365}, (_, i) => ({date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
    value: (i * 17 + Math.floor(i / 7) * 3) % 25})).filter((_, i) => i % 11 !== 0);
  return {
    'kanban-board': {
      component: defineComponent({setup() {
        const cards = ref(initial);
        const move = (request: BaftBoardMove) => {cards.value = cards.value.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card);};
        return () => h('div', {dir, lang, 'data-example': 'kanban-board'}, [h(BaftKanbanBoard, {
          label: boardLabel, locale: lang, columns, cards: cards.value, movable: true, onCardMove: move,
        })]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftKanbanBoard, type BaftBoardCard, type BaftBoardMove} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const columns = ${JSON.stringify(columns, null, 2)}
const cards = ref<BaftBoardCard[]>(${JSON.stringify(initial, null, 2)})
function move(request: BaftBoardMove) {
  cards.value = cards.value.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card)
}
</script>
<template>
  <BaftKanbanBoard lang="${lang}" dir="${dir}" locale="${lang}" label="${boardLabel}" :columns="columns" :cards="cards" movable @card-move="move" />
</template>`,
    },
    'calendar-heatmap': {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'calendar-heatmap'}, [
        h(BaftCalendarHeatmap, {label: calendarLabel, locale: lang, year: 2026, values}),
      ])}),
      code: `<script setup lang="ts">
import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const values: BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0)
</script>
<template>
  <BaftCalendarHeatmap lang="${lang}" dir="${dir}" locale="${lang}" label="${calendarLabel}" :year="2026" :values="values" />
</template>`,
    },
  };
}
