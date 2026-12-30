import {defineComponent, h, type PropType} from 'vue';
import {checklistChange, checklistModel, type BaftChecklistItem} from '../shared/checklist';
export type {BaftChecklistItem} from '../shared/checklist';

export const BaftChecklist = defineComponent({name: 'BaftChecklist',
  props: {label: {type: String, required: true}, items: {type: Array as PropType<readonly BaftChecklistItem[]>, required: true},
    checkedIds: {type: Array as PropType<readonly string[]>, required: true}, selectAll: {type: Boolean, default: true},
    disabled: Boolean, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {'update:checkedIds': (_ids: string[]) => true},
  setup(p, {emit}) {return () => {
    const m = checklistModel(p.items, p.checkedIds, p.locale);
    const change = (event: Event, id?: string) => {
      if (p.disabled || m.error) return;
      const el = event.target as HTMLInputElement;
      el.checked = id === undefined ? m.allChecked : !!m.items.find(item => item.id === id)?.checked;
      if (id === undefined) el.indeterminate = m.mixed;
      const next = checklistChange(p.items, p.checkedIds, id);
      if (next) emit('update:checkedIds', next);
    };
    return h('fieldset', {class: 'bf-checklist', lang: p.locale, dir: p.dir, disabled: p.disabled}, [
      h('legend', p.label), m.error ? h('p', m.error) : !m.total ? h('p', m.text.empty) : [
        h('p', {class: 'bf-checklist__progress', 'aria-live': 'polite'}, m.progress),
        p.selectAll ? h('label', {class: 'bf-checklist__all'}, [
          h('input', {type: 'checkbox', checked: m.allChecked, indeterminate: m.mixed, disabled: !m.canSelectAll, onChange: (e: Event) => change(e)}), m.text.all,
        ]) : null,
        h('ul', m.items.map(item => h('li', {key: item.id, 'data-checked': item.checked || undefined}, [
          h('label', [h('input', {type: 'checkbox', checked: item.checked, disabled: item.disabled, onChange: (e: Event) => change(e, item.id)}),
            h('span', [item.label, item.description ? h('small', item.description) : null])]),
        ]))),
      ],
    ]);
  };},
});
