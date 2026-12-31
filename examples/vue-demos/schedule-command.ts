import {defineComponent, h, ref} from 'vue';
import {BaftScheduleCalendar, BaftCommandPalette, Button, type BaftAgendaEvent, type BaftCommand} from '../../vue';

export function scheduleCalendarDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', calendar = english ? 'gregorian' : 'jalali';
  const label = english ? 'Team schedule' : 'برنامهٔ تیم';
  const events: BaftAgendaEvent[] = [
    {id: 'review', date: '2026-05-18', start: '09:00', end: '10:00', title: english ? 'Design review' : 'بازبینی طراحی'},
    {id: 'plan', date: '2026-05-19', start: '11:00', title: english ? 'Planning' : 'برنامه‌ریزی'},
  ];
  return {
    component: defineComponent({setup() {
      const month = ref('2026-05-18'), date = ref(month.value), selected = ref('review');
      return () => h('div', {dir, lang, 'data-example': 'schedule-calendar'}, [h(BaftScheduleCalendar, {
        label, locale: lang, dir, calendar, month: month.value, selectedDate: date.value, events, selectableEvents: true, selectedId: selected.value,
        onMonthChange: (next: string) => {month.value = next; date.value = next;},
        onDateSelect: (next: string) => {date.value = next;}, onEventSelect: (id: string) => {selected.value = id;},
      })]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftScheduleCalendar, type BaftAgendaEvent} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const month = ref('2026-05-18'), date = ref(month.value), selected = ref('review')
const events: BaftAgendaEvent[] = ${JSON.stringify(events, null, 2)}
function changeMonth(next: string) { month.value = next; date.value = next }
</script>
<template>
  <BaftScheduleCalendar label="${label}" locale="${lang}" dir="${dir}" calendar="${calendar}"
    :month="month" :selected-date="date" :events="events" selectable-events :selected-id="selected"
    @month-change="changeMonth" @date-select="date = $event" @event-select="selected = $event" />
</template>`,
  };
}

export function commandPaletteDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Commands' : 'فرمان‌ها';
  const trigger = english ? 'Open commands' : 'باز کردن فرمان‌ها';
  const commands: BaftCommand[] = [{id: 'new', label: english ? 'New order' : 'سفارش جدید'},
    {id: 'history', label: english ? 'Order history' : 'سابقه سفارش'}];
  return {
    component: defineComponent({setup() {
      const open = ref(false), last = ref('');
      return () => h('div', {dir, lang, 'data-example': 'command-palette'}, [
        h(Button, {'aria-haspopup': 'dialog', 'aria-expanded': open.value, onClick: () => {open.value = true;}}, () => trigger),
        h(BaftCommandPalette, {label, locale: lang, dir, commands, open: open.value,
          onOpenChange: (next: boolean) => {open.value = next;}, onCommandSelect: (id: string) => {last.value = id;}}),
        last.value ? h('p', {role: 'status'}, last.value) : null,
      ]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftCommandPalette, Button, type BaftCommand} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const open = ref(false), last = ref('')
const commands: BaftCommand[] = ${JSON.stringify(commands, null, 2)}
</script>
<template>
  <Button aria-haspopup="dialog" :aria-expanded="open" @click="open = true">${trigger}</Button>
  <BaftCommandPalette label="${label}" locale="${lang}" dir="${dir}" :commands="commands" :open="open"
    @open-change="open = $event" @command-select="last = $event" />
  <p v-if="last" role="status">{{ last }}</p>
</template>`,
  };
}
