import {computed, defineComponent, h, nextTick, ref, watch, type PropType} from 'vue';
import {useBaftId} from '../ids';
import {dateMonthName, readDate, type BaftCalendar, type BaftCalendarLocale} from '../../shared/calendar/systems';
import {optionText} from '../../shared/calendar';
import {calendarGrid, changeCalendarPage, clampDate, formatDate, localToday, moveCalendarDate} from '../../shared/calendar/grid';

export const CalendarGrid = defineComponent({
  name: 'BaftCalendarGrid',
  props: {
    calendar: {type: String as PropType<BaftCalendar>, required: true},
    locale: String as PropType<BaftCalendarLocale>,
    selected: {type: String as PropType<string | null>, default: null},
    min: {type: String, required: true},
    max: {type: String, required: true},
    label: {type: String, required: true},
    controlId: String,
    errorId: String,
    invalid: Boolean,
    disabled: Boolean,
    inline: Boolean,
  },
  emits: {select: (_date: string) => true},
  setup(props, {emit}) {
    const {id} = useBaftId();
    const open = ref(false), active = ref(props.inline ? clampDate(props.selected ?? localToday(), props.min, props.max) : props.min);
    watch(() => [props.inline, props.selected, props.min, props.max] as const, ([inline, selected, min, max]) => {
      if (inline) active.value = clampDate(selected ?? localToday(), min, max);
    });
    const trigger = ref<HTMLButtonElement | null>(null), panel = ref<HTMLElement | null>(null);
    const current = computed(() => clampDate(active.value, props.min, props.max));
    function focusDay() { void nextTick(() => panel.value?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({preventScroll: true})); }
    function close() { open.value = false; trigger.value?.focus(); }
    function toggle() {
      if (open.value) { close(); return; }
      active.value = clampDate(props.selected ?? localToday(), props.min, props.max);
      open.value = true;
      focusDay();
    }
    function move(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
      const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
      const next = moveCalendarDate(props.calendar, current.value, event.key, event.shiftKey, rtl, props.min, props.max);
      if (!next) return;
      event.preventDefault();
      active.value = next;
      focusDay();
    }
    function page(year: number, month: number) {
      active.value = changeCalendarPage(props.calendar, current.value, year, month, props.min, props.max);
    }
    return () => {
      const english = props.locale === 'en', grid = calendarGrid(props.calendar, current.value, props.min, props.max, props.locale);
      const first = readDate(props.calendar, props.min)!, last = readDate(props.calendar, props.max)!;
      const firstMonth = grid.year === first[0] ? first[1] : 1, lastMonth = grid.year === last[0] ? last[1] : 12;
      const date = props.selected ? formatDate(props.selected, props.calendar, props.locale) : english ? 'Choose date' : 'انتخاب تاریخ';
      const today = localToday();
      return h('div', {class: 'bf-calendar-disclosure'}, [
        !props.inline && h('button', {ref: trigger, id: props.controlId, type: 'button', class: 'bf-date-picker__trigger', disabled: props.disabled,
          'aria-expanded': open.value && !props.disabled, 'aria-controls': open.value && !props.disabled ? id : undefined,
          'aria-label': `${props.label}: ${date}`, 'aria-invalid': props.invalid || undefined, 'aria-describedby': props.errorId, onClick: toggle,
        }, [h('svg', {width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7,
          'aria-hidden': 'true', focusable: 'false'}, [h('rect', {x: 3, y: 5, width: 18, height: 16, rx: 2}), h('path', {d: 'M7 3v4m10-4v4M3 10h18'})]),
          h('bdi', date)]),
        (props.inline || (open.value && !props.disabled)) ? h('div', {ref: panel, id, class: props.inline ? 'bf-date-picker__panel bf-date-calendar__panel' : 'bf-date-picker__panel', onKeydown(event: KeyboardEvent) {
          if (!props.inline && event.key === 'Escape' && !event.defaultPrevented && !event.isComposing &&
            event.keyCode !== 229 && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey) {
            event.preventDefault(); event.stopPropagation(); close();
          }
        }}, [
          h('div', {class: 'bf-calendar-grid__period'}, [
            h('select', {disabled: props.disabled, 'aria-label': english ? 'Month' : 'ماه', value: grid.month,
              onChange: (event: Event) => page(grid.year, +(event.target as HTMLSelectElement).value)},
            Array.from({length: lastMonth - firstMonth + 1}, (_, i) => firstMonth + i).map(month =>
              h('option', {key: month, value: month}, dateMonthName(props.calendar, month, props.locale)))),
            h('select', {disabled: props.disabled, 'aria-label': english ? 'Year' : 'سال', value: grid.year, onChange(event: Event) {
              const year = +(event.target as HTMLSelectElement).value;
              page(year, Math.min(year === last[0] ? last[1] : 12, Math.max(year === first[0] ? first[1] : 1, grid.month)));
            }}, Array.from({length: last[0] - first[0] + 1}, (_, i) => first[0] + i).map(year =>
              h('option', {key: year, value: year}, optionText('date', 2, year, props.calendar, props.locale)))),
          ]),
          h('table', {class: 'bf-date-picker__days', 'aria-label': `${dateMonthName(props.calendar, grid.month, props.locale)} ${optionText('date', 2, grid.year, props.calendar, props.locale)}`,
            'aria-describedby': `${id}-help`, onKeydown: move}, [
            h('thead', h('tr', grid.weekdays.map(day => h('th', {key: day.name, scope: 'col', 'aria-label': day.name}, day.short)))),
            h('tbody', grid.rows.map((row, i) => h('tr', {key: i}, row.map((day, j) => h('td', {key: j}, [day ? h('button', {
              type: 'button', tabindex: day.iso === current.value ? 0 : -1, disabled: props.disabled || day.disabled, 'aria-label': day.label,
              'aria-pressed': day.iso === props.selected, 'aria-current': day.iso === today ? 'date' : undefined,
              onClick() { if (props.inline) active.value = day.iso; emit('select', day.iso); if (!props.inline) close(); },
            }, day.number) : null]))))),
          ]),
          h('p', {class: 'bf-calendar-grid__help', id: `${id}-help`}, english ? 'Use arrow keys to move between days.' : 'برای جابه‌جایی بین روزها از کلیدهای جهت‌نما استفاده کنید.'),
        ]) : null,
      ]);
    };
  },
});
