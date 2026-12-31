import {defineComponent, h, shallowRef, type PropType} from 'vue';
import {controlLocale} from '../shared/control-locale';
import {useBaftId} from './ids';
import {addFilterRule, filterBuilderModel, focusFilterRule, updateFilterRule, type BaftFilterExpression,
  type BaftFilterField, type BaftFilterOperator, type BaftFilterRule} from '../shared/filter-builder';
export type {BaftFilterExpression, BaftFilterField, BaftFilterRule, BaftFilterOperator, BaftFilterFieldType} from '../shared/filter-builder';

export const BaftFilterBuilder = defineComponent({name: 'BaftFilterBuilder',
  props: {label: {type: String, required: true}, fields: {type: Array as PropType<readonly BaftFilterField[]>, required: true},
    value: {type: Object as PropType<BaftFilterExpression>, required: true}, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {valueChange: (_value: BaftFilterExpression) => true, apply: (_value: BaftFilterExpression) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    const root = shallowRef<HTMLElement | null>(null);
    const update = (id: string, patch: Partial<Pick<BaftFilterRule, 'field' | 'operator' | 'value'>>) =>
      emit('valueChange', updateFilterRule(p.value, p.fields, id, patch));
    const add = () => {if (!p.fields[0]) return; const next = addFilterRule(p.value, p.fields[0]);
      focusFilterRule(root.value, next.rules[next.rules.length - 1]?.id); emit('valueChange', next);};
    const remove = (id: string) => {const index = p.value.rules.findIndex(r => r.id === id), rules = p.value.rules.filter(r => r.id !== id);
      focusFilterRule(root.value, (rules[index] ?? rules[index - 1])?.id); emit('valueChange', {...p.value, rules});};
    const changeValue = (event: Event) => (event.target as HTMLInputElement | HTMLSelectElement).value;
    return () => {
      const m = filterBuilderModel(p.fields, p.value, p.locale), {format} = controlLocale(p.locale);
      const number = (n: number) => format.format(n);
      return h('section', {...anchor, ref: root, class: 'bf-filter-builder', lang: p.locale, dir: p.dir, 'aria-label': p.label}, [
        h('strong', {class: 'bf-filter-builder__title'}, p.label), m.error !== null ? h('p', {role: 'status'}, m.error) : [
          h('label', {class: 'bf-filter-builder__match'}, [m.text.match, h('select', {value: p.value.match,
            onChange: (e: Event) => emit('valueChange', {...p.value, match: changeValue(e) as 'all' | 'any'})}, [
            h('option', {value: 'all'}, m.text.all), h('option', {value: 'any'}, m.text.any),
          ])]),
          !m.rules.length ? h('p', m.text.empty) : null,
          ...m.rules.map(({rule, field, operators, needsValue, valid}, index) => h('fieldset', {key: rule.id, 'data-filter-rule': rule.id}, [
            h('legend', m.text.condition + ' ' + number(index + 1)),
            h('div', {class: 'bf-filter-builder__row'}, [
              h('label', [m.text.field, h('select', {value: rule.field, onChange: (e: Event) => update(rule.id, {field: changeValue(e)})},
                p.fields.map(f => h('option', {key: f.id, value: f.id}, f.label)))]),
              h('label', [m.text.operator, h('select', {value: rule.operator,
                onChange: (e: Event) => update(rule.id, {operator: changeValue(e) as BaftFilterOperator})},
                operators.map(op => h('option', {key: op, value: op}, m.text.operators[op])))]),
              needsValue ? h('label', [m.text.value, field.type === 'choice' ? h('select', {value: rule.value, 'aria-invalid': !valid,
                'aria-describedby': !valid ? id + '-error-' + index : undefined,
                onChange: (e: Event) => update(rule.id, {value: changeValue(e)})}, [h('option', {value: ''}, m.text.choose),
                ...(field.options ?? []).map(o => h('option', {key: o.value, value: o.value}, o.label))]) :
                h('input', {type: field.type === 'number' ? 'text' : field.type, inputmode: field.type === 'number' ? 'decimal' : undefined, value: rule.value,
                  'aria-invalid': !valid, 'aria-describedby': !valid ? id + '-error-' + index : undefined,
                  onInput: (e: Event) => update(rule.id, {value: changeValue(e)})})]) : null,
              h('button', {type: 'button', class: 'bf-filter-builder__remove', 'aria-label': m.text.remove + ' ' + number(index + 1),
                onClick: () => remove(rule.id)}, m.text.remove),
            ]),
            !valid ? h('small', {id: id + '-error-' + index, class: 'bf-filter-builder__error'}, m.text.required) : null,
          ])),
          h('footer', [h('button', {type: 'button', 'data-filter-add': '', onClick: add}, m.text.add),
            h('button', {type: 'button', disabled: !p.value.rules.length, onClick: () => {
              focusFilterRule(root.value); emit('valueChange', {...p.value, rules: []});
            }}, m.text.clear),
            h('button', {type: 'button', class: 'bf-filter-builder__apply', disabled: !m.valid, onClick: () => emit('apply', p.value)}, m.text.apply),
          ]),
        ],
      ]);
    };
  },
});
