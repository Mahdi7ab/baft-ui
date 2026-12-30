import {computed, createVNode, defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {useBaftId} from '../ids';
import type {BaftCalendar, BaftCalendarLocale, Parts} from '../../shared/calendar';
import {
  decode, edit, encode, fields, fieldText, isRange, limits, options, pickerClearLabel, pickerTitle, rangeSections, validation, validationMessage,
  type BaftDateRange, type CalendarKind, type CalendarValue,
} from '../../shared/calendar/composition';
import {dateBounds, dateOffsets, pickDate, selectedDate} from '../../shared/calendar/grid';
import {CalendarGrid} from './calendar-grid';

function calendarPicker<T extends CalendarValue>(name: string, kind: CalendarKind, valueType: PropType<T | null>) {
  return defineComponent({
    name,
    props: {
      modelValue: {type: valueType},
      defaultValue: {type: valueType},
      name: String,
      label: String,
      calendar: String as PropType<BaftCalendar>,
      locale: String as PropType<BaftCalendarLocale>,
      clearable: Boolean,
      showCalendar: Boolean,
      min: String as PropType<string | null>,
      max: String as PropType<string | null>,
      disabled: Boolean,
      firstControlId: String,
      error: String,
    },
    emits: {'update:modelValue': (_value: T | null) => true, blur: () => true},
    setup(props, {emit}) {
      const {id, anchor} = useBaftId();
      const errorId = `${id}-error`;
      // Older Vue declarations do not unwrap generic PropType consistently in setup.
      const local = shallowRef<CalendarValue | null>((props.defaultValue as T | null | undefined) ?? null);
      const draft = shallowRef<Parts | null>(null);
      const controlled = computed(() => props.modelValue !== undefined);
      const model = computed(() => controlled.value ? props.modelValue as T | null : local.value);
      const bounds = computed(() => limits(kind, props.min, props.max, props.calendar));
      const invalid = computed(() => validation(kind, model.value, bounds.value));
      const message = computed(() => props.error || validationMessage(kind, invalid.value, props.locale));
      const parts = computed(() => draft.value ?? decode(kind, invalid.value ? null : model.value, bounds.value.calendar));
      const formValue = computed(() => invalid.value ? null : model.value);
      const canClear = computed(() => (model.value != null && model.value !== '') || parts.value.some(part => part != null));
      const segments = computed(() => fields(kind, props.locale));

      // A new range object with the same civil endpoints is not a model change.
      // Keep the draft in that case, but drop it when the model, bounds or calendar change.
      watch([
        controlled,
        () => typeof model.value === 'string' || model.value == null ? model.value : model.value.from,
        () => typeof model.value === 'object' ? model.value?.to : undefined,
        () => props.min,
        () => props.max,
        () => bounds.value.calendar,
      ], () => { draft.value = null; });

      function update(index: number, raw: string) {
        if (props.disabled) return;
        const current = parts.value;
        const next = edit(kind, current, index, raw, bounds.value);
        if (next === current) return;
        accept(next, raw !== '');
      }
      function accept(next: Parts, completeOnly = true) {
        const result = encode(kind, next, bounds.value.calendar);
        if (completeOnly && (!result || validation(kind, result, bounds.value))) {
          draft.value = next;
          return;
        }
        draft.value = null;
        if (!controlled.value) local.value = result;
        // `kind` and `valueType` are paired by the factory calls below.
        emit('update:modelValue', result as T | null);
      }

      function renderField(field: ReturnType<typeof fields>[number], index: number) {
        const available = options(kind, parts.value, field, bounds.value), selected = parts.value[index];
        return h('label', {key: index}, [field.label, h('select', {
          id: index === 0 ? props.firstControlId : undefined,
          'aria-invalid': Boolean(invalid.value || props.error) || undefined,
          'aria-describedby': message.value ? errorId : undefined,
          disabled: props.disabled || !available.length, value: String(selected ?? ''),
          onChange(event: Event) {
            const control = event.currentTarget as HTMLSelectElement;
            update(index, control.value);
            control.value = String(parts.value[index] ?? '');
          },
        }, [
          h('option', {value: '', selected: selected == null}, '—'),
          ...available.map(value => h('option', {key: value, value, selected: selected === value}, fieldText(field, value, bounds.value.calendar, props.locale))),
        ])]);
      }
      return () => {
        const offsets = props.showCalendar ? dateOffsets(kind) : [], allFields = segments.value;
        const controls = offsets.length ? h('div', {class: isRange(kind) ? 'bf-calendar-range__pickers' : undefined}, offsets.map((offset, index) => {
          const range = dateBounds(kind, parts.value, offset, bounds.value);
          const label = isRange(kind) ? (props.locale === 'en' ? (index ? 'End date' : 'Start date') : (index ? 'تاریخ پایان' : 'تاریخ آغاز'))
            : props.label ?? pickerTitle(kind, props.locale);
          const end = isRange(kind) ? offset + (kind === 'range' ? 3 : 5) : allFields.length;
          const timeFields = allFields.map((field, i) => field.group === 'time' && field.offset >= offset && field.offset < end ? renderField(field, i) : null);
          const section = isRange(kind) ? rangeSections(kind, props.locale)[index] : undefined;
          return h('div', {key: offset, class: ['bf-calendar-grid__endpoint', section && 'bf-calendar-range__section'],
            role: section ? 'group' : undefined, 'aria-label': section?.label}, [
            section ? h('p', {class: 'bf-calendar-range__heading', 'aria-hidden': 'true'}, section.label) : null,
            createVNode(CalendarGrid, {calendar: bounds.value.calendar, locale: props.locale, selected: selectedDate(parts.value, offset, bounds.value.calendar),
              ...range, label, controlId: index === 0 ? props.firstControlId : undefined, invalid: Boolean(invalid.value || props.error),
              errorId: message.value ? errorId : undefined, disabled: props.disabled || bounds.value.invalid,
              onSelect(iso: string) {
                if (props.disabled) return;
                const next = pickDate(kind, parts.value, offset, iso, bounds.value);
                if (next !== parts.value) accept(next);
              },
            }),
            timeFields.some(Boolean) ? h('div', {class: 'bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined'}, timeFields) : null,
          ]);
        })) : isRange(kind) ? h('div', {class: 'bf-calendar-range__pickers'}, rangeSections(kind, props.locale).map(section =>
          h('div', {key: section.offset, class: 'bf-calendar-range__section', role: 'group', 'aria-label': section.label}, [
            h('p', {class: 'bf-calendar-range__heading', 'aria-hidden': 'true'}, section.label),
            h('div', {class: 'bf-calendar-parts'}, allFields.map((field, i) =>
              i >= section.offset && i < section.offset + section.size ? renderField(field, i) : null)),
          ]))) : h('div', {class: 'bf-calendar-parts'}, allFields.map(renderField));
        return h('fieldset', {
        ...anchor, class: 'bf-calendar',
        disabled: props.disabled,
        lang: props.locale,
        'aria-invalid': Boolean(invalid.value || props.error) || undefined,
        onFocusout(event: FocusEvent) {
          const group = event.currentTarget as HTMLElement;
          if (event.relatedTarget) { if (!group.contains(event.relatedTarget as Node)) emit('blur'); }
          else queueMicrotask(() => { if (group.isConnected && !group.contains(group.ownerDocument.activeElement)) emit('blur'); });
        },
      }, [
        h('legend', props.label ?? pickerTitle(kind, props.locale)),
        controls,
        props.clearable ? h('button', {
          class: 'bf-calendar-clear', type: 'button', 'aria-disabled': !canClear.value || undefined,
          onClick() { if (canClear.value) update(0, ''); },
        }, pickerClearLabel(kind, props.locale)) : null,
        message.value ? h('p', {class: 'bf-calendar-error', id: errorId}, message.value) : null,
        ...(props.name ? (isRange(kind) ? (['from', 'to'] as const).map(endpoint => h('input', {
          key: endpoint, type: 'hidden', name: `${props.name}.${endpoint}`,
          value: typeof formValue.value === 'object' ? formValue.value?.[endpoint] ?? '' : '',
        })) : [h('input', {
          type: 'hidden', name: props.name, value: typeof formValue.value === 'string' ? formValue.value : '',
        })]) : []),
      ]);
      };
    },
  });
}

export const BaftDatePicker = calendarPicker('BaftDatePicker', 'date', String);
export const BaftTimePicker = calendarPicker('BaftTimePicker', 'time', String);
export const BaftDateTimePicker = calendarPicker('BaftDateTimePicker', 'datetime', String);
export const BaftDateRangePicker = calendarPicker('BaftDateRangePicker', 'range', Object as PropType<BaftDateRange | null>);
export const BaftTimeRangePicker = calendarPicker('BaftTimeRangePicker', 'timerange', Object as PropType<BaftDateRange | null>);
export const BaftDateTimeRangePicker = calendarPicker('BaftDateTimeRangePicker', 'datetimerange', Object as PropType<BaftDateRange | null>);
