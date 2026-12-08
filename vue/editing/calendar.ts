import {computed, defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {useBaftId} from '../ids';
import type {BaftCalendar, BaftCalendarLocale, Parts} from '../../shared/calendar';
import {
  decode, edit, encode, fields, fieldText, limits, options, pickerClearLabel, pickerTitle, validation,
  type BaftDateRange, type CalendarKind, type CalendarValue,
} from '../../shared/calendar/composition';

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
        const result = encode(kind, next, bounds.value.calendar);
        if (raw && (!result || validation(kind, result, bounds.value))) {
          draft.value = next;
          return;
        }
        draft.value = null;
        if (!controlled.value) local.value = result;
        // `kind` and `valueType` are paired by the factory calls below.
        emit('update:modelValue', result as T | null);
      }

      return () => h('fieldset', {
        ...anchor, class: 'bf-calendar',
        disabled: props.disabled,
        lang: props.locale,
        'aria-invalid': Boolean(invalid.value || props.error) || undefined,
        onFocusout(event: FocusEvent) {
          if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) emit('blur');
        },
      }, [
        h('legend', props.label ?? pickerTitle(kind, props.locale)),
        h('div', {class: 'bf-calendar-parts'}, segments.value.map((field, index) => {
          const available = options(kind, parts.value, field, bounds.value);
          const selected = parts.value[index];
          return h('label', {key: index}, [field.label, h('select', {
            id: index === 0 ? props.firstControlId : undefined,
            'aria-invalid': Boolean(invalid.value || props.error) || undefined,
            'aria-describedby': props.error ? errorId : undefined,
            disabled: props.disabled || !available.length,
            value: String(selected ?? ''),
            onChange(event: Event) {
              const control = event.currentTarget as HTMLSelectElement;
              update(index, control.value);
              // Native selection changed first. Restore the authoritative value
              // even when a controlled parent rejects the update without rendering.
              control.value = String(parts.value[index] ?? '');
            },
          }, [
            h('option', {value: '', selected: selected == null}, '—'),
            ...available.map(value => h('option', {key: value, value, selected: selected === value}, fieldText(field, value, bounds.value.calendar, props.locale))),
          ])]);
        })),
        props.clearable ? h('button', {
          class: 'bf-calendar-clear', type: 'button', 'aria-disabled': !canClear.value || undefined,
          onClick() { if (canClear.value) update(0, ''); },
        }, pickerClearLabel(kind, props.locale)) : null,
        props.error ? h('p', {class: 'bf-calendar-error', id: errorId}, props.error) : null,
        ...(props.name ? (kind === 'range' ? (['from', 'to'] as const).map(endpoint => h('input', {
          key: endpoint, type: 'hidden', name: `${props.name}.${endpoint}`,
          value: typeof formValue.value === 'object' ? formValue.value?.[endpoint] ?? '' : '',
        })) : [h('input', {
          type: 'hidden', name: props.name, value: typeof formValue.value === 'string' ? formValue.value : '',
        })]) : []),
      ]);
    },
  });
}

export const BaftDatePicker = calendarPicker('BaftDatePicker', 'date', String);
export const BaftTimePicker = calendarPicker('BaftTimePicker', 'time', String);
export const BaftDateTimePicker = calendarPicker('BaftDateTimePicker', 'datetime', String);
export const BaftDateRangePicker = calendarPicker('BaftDateRangePicker', 'range', Object as PropType<BaftDateRange | null>);
