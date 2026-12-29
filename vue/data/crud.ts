import {crudFieldIssueMessage, resolveCrudFormMessages, type CrudFormMessages} from '../../shared/crud-form-messages';
import {
  computed, defineComponent, h, nextTick, ref, shallowRef, vModelText, watch, withDirectives,
  type AllowedComponentProps, type PropType, type Slots, type VNodeProps,
} from 'vue';
import {useBaftId} from '../ids';
import {advanceForm, fieldIssue, formPageIndex, formPages, formValues, reconcileFormPosition, type FormPosition, type CrudField, type CrudValue, type CrudValues} from '../../shared/crud/form-model';
import {cellText, crudTableMessages, cycleSort, tableRows, type CrudAction, type CrudColumn, type CrudSort, type CrudTableLocale} from '../../shared/crud/table-model';
import {gridIcons} from '../../grid/icons';
import {observeScrollOverflow} from '../../shared/scroll';
import {formatGroupedNumber, normalizeNumericInput, restoreNumericCaret} from '../../shared/crud/numeric-format';
import {focusErrorField} from '../../shared/error-summary';

export type {CrudField, CrudValue, CrudValues, CrudAction, CrudColumn, CrudSort, CrudTableLocale};
export interface CrudFormProps {
  fields: readonly CrudField[];
  /** Omit for a local draft, or bind using v-model:values. */
  values?: CrudValues;
  busy?: boolean;
  messages?: Partial<CrudFormMessages>;
  onValuesChange?: (values: CrudValues) => void;
  onSave?: (values: CrudValues) => void;
  onCancel?: () => void;
}

const NumericField = defineComponent({
  props: {value: Number as PropType<number | null>, price: Boolean},
  emits: {'value-change': (_value: number | null) => true},
  setup(props, {emit}) {
    const editing = shallowRef<ReturnType<typeof normalizeNumericInput>>();
    const display = () => editing.value && editing.value.value === props.value
      ? editing.value.display : formatGroupedNumber(props.value, {allowNegative: !props.price});
    return () => h('input', {
      type: 'text', inputmode: 'decimal', value: display(),
      onBlur: (e: FocusEvent) => { editing.value = undefined; (e.currentTarget as HTMLInputElement).value = display(); },
      onInput: (e: Event) => {
        const el = e.currentTarget as HTMLInputElement;
        const raw = el.value, caret = el.selectionStart ?? raw.length;
        const next = normalizeNumericInput(raw, {allowNegative: !props.price});
        el.value = next.display;
        restoreNumericCaret(el, raw, caret);
        editing.value = next;
        emit('value-change', next.value);
        void nextTick(() => { if (el.value !== display()) el.value = display(); });
      },
    });
  },
});

function formComponent(name: string, wizard: boolean) {
  return defineComponent({
    name,
    props: {
      fields: {type: Array as PropType<readonly CrudField[]>, required: true},
      values: Object as PropType<CrudValues>, busy: Boolean,
      messages: Object as PropType<Partial<CrudFormMessages>>,
      onValuesChange: Function as PropType<NonNullable<CrudFormProps['onValuesChange']>>,
      onCancel: Function as PropType<NonNullable<CrudFormProps['onCancel']>>,
    },
    emits: {'update:values': (_values: CrudValues) => true, save: (_values: CrudValues) => true},
    setup(props, {emit}) {
      const copy = computed(() => resolveCrudFormMessages(props.messages));
      const local = shallowRef<CrudValues>({});
      const {id, anchor} = useBaftId();
      const draft = computed(() => formValues(props.fields, props.values ?? local.value));
      const pages = computed(() => formPages(props.fields, draft.value, wizard));
      const position = shallowRef<FormPosition>(reconcileFormPosition(pages.value, {step: null, errors: false}));
      const summary = ref<HTMLElement>(), progress = ref<HTMLParagraphElement>();
      const focus = (target: 'summary' | 'progress') => {
        void nextTick(() => (target === 'summary' ? summary.value : progress.value)?.focus());
      };
      watch(pages, next => { position.value = reconcileFormPosition(next, position.value); });
      const index = computed(() => formPageIndex(pages.value, position.value.step));
      const fieldId = (key: string) => `${id}-${encodeURIComponent(key)}`;
      function change(key: string, value: CrudValue) {
        const next = {...draft.value, [key]: value};
        if (props.values === undefined) local.value = next;
        emit('update:values', next);
        props.onValuesChange?.(next);
      }
      function renderField(field: CrudField) {
        const value = draft.value[field.key], issue = position.value.errors ? fieldIssue(field, value) : undefined;
        const fid = fieldId(field.key);
        const attrs = {id: fid, disabled: field.readonly, required: field.required,
          'aria-invalid': issue ? true : undefined, 'aria-describedby': issue || field.hint ? `${fid}-help` : undefined};
        const update = (next: CrudValue) => change(field.key, next);
        let control;
        if (field.type === 'select') {
          const currentIndex = () => field.options?.findIndex(o => o.value === draft.value[field.key]) ?? -1;
          control = h('select', {...attrs, value: String(currentIndex()), onChange: (e: Event) => {
            const input = e.currentTarget as HTMLSelectElement;
            update(field.options?.[Number(input.value)]?.value ?? null);
            void nextTick(() => { input.value = String(currentIndex()); });
          }}, [h('option', {value: '-1'}, copy.value.choose), ...(field.options ?? []).map((o, i) => h('option', {key: i, value: String(i)}, o.label))]);
        } else if (field.type === 'toggle') {
          control = h('input', {...attrs, type: 'checkbox', checked: value === true, onChange: (e: Event) => {
            const input = e.currentTarget as HTMLInputElement;
            update(input.checked);
            void nextTick(() => { input.checked = draft.value[field.key] === true; });
          }});
        } else if (field.type === 'number' || field.type === 'price') {
          control = h(NumericField, {...attrs, price: field.type === 'price', value: typeof value === 'number' ? value : null, onValueChange: update});
        } else {
          const text = () => String(draft.value[field.key] ?? '');
          control = withDirectives(h(field.type === 'textarea' ? 'textarea' : 'input', {
            ...attrs, type: field.type === 'textarea' ? undefined : field.type === 'date' ? 'date' : 'text', value: text(),
            'onUpdate:modelValue': update,
            onInput: (e: Event) => {
              const input = e.currentTarget as (HTMLInputElement | HTMLTextAreaElement) & {composing?: boolean};
              if (!input.composing) void nextTick(() => { if (input.value !== text()) input.value = text(); });
            },
          }), [[vModelText, value ?? '']]);
        }
        return h('div', {key: field.key, class: field.type === 'toggle' ? 'baft-crud-toggle' : undefined}, [
          h('label', {for: fid}, `${field.header ?? field.key}${field.required ? ' *' : ''}`), control,
          issue || field.hint ? h('small', {id: `${fid}-help`, class: issue ? 'baft-crud-field-error' : undefined}, issue ? crudFieldIssueMessage(issue, copy.value) : field.hint) : null,
        ]);
      }
      return () => {
        const page = pages.value[index.value].fields;
        const title = page.find(f => f.stepTitle)?.stepTitle;
        const issues = position.value.errors ? page.flatMap(f => {
          const issue = fieldIssue(f, draft.value[f.key]);
          return issue ? [{id: fieldId(f.key), label: f.header ?? f.key, message: crudFieldIssueMessage(issue, copy.value)}] : [];
        }) : [];
        return h('form', {...anchor, class: 'baft-crud', novalidate: true, onSubmit: (e: SubmitEvent) => {
          e.preventDefault();
          if (props.busy) return;
          const next = advanceForm(pages.value, index.value, draft.value);
          const current = index.value;
          position.value = {step: pages.value[next.index].step, errors: next.errors};
          if (next.errors) focus('summary'); else if (!next.save && next.index !== current) focus('progress');
          if (next.save) emit('save', {...draft.value});
        }}, [
          wizard ? h('p', {ref: progress, tabindex: -1, 'aria-live': 'polite'}, copy.value.stepProgress(index.value + 1, pages.value.length, title)) : null,
          issues.length && !props.busy ? h('section', {ref: summary, class: 'baft-crud-error-summary', 'aria-label': copy.value.errorSummaryHeading, tabindex: -1}, [
            h('strong', copy.value.errorSummaryHeading), h('ul', issues.map(issue => h('li', {key: issue.id}, [
              h('button', {type: 'button', onClick: (e: MouseEvent) => focusErrorField(e.currentTarget as HTMLElement, issue.id)},
                issue.label + (issue.message ? ` (${issue.message})` : '')),
            ]))),
          ]) : null,
          h('fieldset', {class: 'baft-crud-fields', disabled: props.busy}, page.map(renderField)),
          h('footer', [
            props.onCancel ? h('button', {type: 'button', disabled: props.busy, onClick: () => props.onCancel?.()}, copy.value.cancel) : null,
            index.value > 0 ? h('button', {type: 'button', disabled: props.busy, onClick: () => { position.value = {step: pages.value[index.value - 1].step, errors: false}; focus('progress'); }}, copy.value.back) : null,
            h('button', {type: 'submit', disabled: props.busy}, index.value + 1 === pages.value.length ? copy.value.save : copy.value.next),
          ]),
        ]);
      };
    },
  });
}
export const CrudSimpleForm = formComponent('CrudSimpleForm', false);
export const CrudWizard = formComponent('CrudWizard', true);

export interface GenericCrudTableProps<T extends object> {
  rows: readonly T[];
  columns: readonly CrudColumn<T>[];
  rowKey: (row: T) => string | number;
  title?: string;
  description?: string;
  locale?: CrudTableLocale;
  loading?: boolean;
  error?: string;
  actions?: readonly CrudAction<T>[];
  onAction?: (id: string, row: T) => void;
  onAdd?: () => void;
}

function setupCrudTable<T extends object>(props: GenericCrudTableProps<T>, {slots}: {slots: Slots}) {
  const query = ref(''), sort = shallowRef<CrudSort | null>(null);
  const scroll = shallowRef<HTMLElement | null>(null), scrollable = ref(false);
  watch(scroll, (element, _, onCleanup) => {
    if (element) onCleanup(observeScrollOverflow(element, value => {scrollable.value = value;}));
    else scrollable.value = false;
  }, {flush: 'post'});
  const visible = computed(() => props.columns.filter(c => c.showOnTable !== false));
  const data = computed(() => tableRows(props.rows, visible.value, query.value, sort.value));
  return () => {
    const actions = props.actions ?? [];
    const messages = crudTableMessages[props.locale ?? 'en'];
    return h('section', {class: 'baft-crud', 'aria-busy': !!props.loading}, [
      props.title ? h('h2', props.title) : null,
      props.description ? h('p', props.description) : null,
      h('div', {class: 'baft-crud-tools'}, [
        h('label', [messages.search, withDirectives(h('input', {type: 'search',
          'onUpdate:modelValue': (text: string) => { query.value = text; }}, []), [[vModelText, query.value]])]),
        slots.toolbar?.(),
        props.onAdd ? h('button', {type: 'button', onClick: () => props.onAdd?.()}, messages.add) : null,
      ]),
      props.error ? h('p', {role: 'alert'}, props.error) : props.loading ? h('p', {role: 'status'}, messages.loading)
        : !data.value.length ? h('p', {role: 'status'}, query.value.trim() ? messages.noMatches : messages.noRecords)
          : [scrollable.value ? h('p', {class: 'baft-crud-scroll-hint'}, messages.scroll) : null,
          h('div', {ref: scroll, class: 'baft-crud-scroll', tabindex: scrollable.value ? 0 : undefined,
            role: scrollable.value ? 'region' : undefined,
            'aria-label': scrollable.value ? messages.region(props.title || messages.records) : undefined},
            [h('table', {'aria-label': props.title || messages.records}, [
            h('thead', [h('tr', [
              ...visible.value.map(c => {
                const direction = sort.value?.key === c.key ? sort.value.descending ? 'descending' : 'ascending' : undefined;
                return h('th', {key: c.key, scope: 'col', 'aria-sort': direction}, [
                  h('button', {class: 'baft-crud-sort', type: 'button', 'aria-label': messages.sort(c.header ?? c.key),
                    onClick: () => { sort.value = cycleSort(sort.value, c.key); }}, [
                    c.header ?? c.key,
                    h('svg', {'aria-hidden': 'true', focusable: 'false', width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none'},
                      [h('path', {d: direction === 'ascending' ? gridIcons.asc : direction === 'descending' ? gridIcons.desc : gridIcons.sort,
                        stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'})]),
                  ]),
                ]);
              }),
              actions.length ? h('th', {scope: 'col'}, messages.actions) : null,
            ])]),
            h('tbody', data.value.map(row => h('tr', {key: props.rowKey(row)}, [
              ...visible.value.map(c => h('td', {key: c.key}, cellText(row, c))),
              actions.length ? h('td', [h('div', {class: 'baft-crud-actions'}, actions.filter(a => a.visible?.(row) ?? true).map(a =>
                h('button', {key: a.id, type: 'button', disabled: !props.onAction || !!a.disabled?.(row),
                  onClick: () => props.onAction?.(a.id, row)}, a.label)))]) : null,
            ]))),
          ])])],
    ]);
  };
}

const CrudTable = defineComponent({
  setup: setupCrudTable<object>,
  name: 'GenericCrudTable',
  props: {
    rows: {type: Array as PropType<readonly object[]>, required: true},
    columns: {type: Array as PropType<readonly CrudColumn<object>[]>, required: true},
    rowKey: {type: Function as PropType<GenericCrudTableProps<object>['rowKey']>, required: true},
    title: String, description: String, locale: String as PropType<CrudTableLocale>, loading: Boolean, error: String,
    actions: Array as PropType<readonly CrudAction<object>[]>,
    onAction: Function as PropType<NonNullable<GenericCrudTableProps<object>['onAction']>>,
    onAdd: Function as PropType<() => void>,
  },
});
export const GenericCrudTable = CrudTable as unknown as {
  new<T extends object>(props: GenericCrudTableProps<T> & VNodeProps & AllowedComponentProps):
    Omit<InstanceType<typeof CrudTable>, '$props'> & {
      $props: GenericCrudTableProps<T> & VNodeProps & AllowedComponentProps;
    };
};
