import {defineComponent, h, ref, shallowRef, type PropType} from 'vue';
import {formatTransferCount, moveTransferItems, setTransferChecked, toggleTransferVisible, transferChecked, transferItems, transferLabels,
  type BaftTransferOption, type TransferSide} from '../shared/fields/transfer-list';
export type {BaftTransferOption} from '../shared/fields/transfer-list';

export const BaftTransferList = defineComponent({name: 'BaftTransferList',
  props: {label: {type: String, required: true}, options: {type: Array as PropType<readonly BaftTransferOption[]>, required: true},
    modelValue: {type: Array as PropType<readonly string[]>, default: () => []}, disabled: Boolean, locale: {type: String, default: 'fa'}, name: String},
  emits: {'update:modelValue': (_value: string[]) => true},
  setup(p, {emit}) {
    const queries = ref({available: '', selected: ''}), checked = ref<string[]>([]), status = ref('');
    const search: Partial<Record<TransferSide, HTMLInputElement | null>> = {};
    const items = (side: TransferSide) => transferItems(p.options, p.modelValue, side, queries.value[side]);
    const marked = (side: TransferSide) => transferChecked(checked.value, items(side));
    function move(side: TransferSide) {
      if (p.disabled) return;
      const ids = marked(side), result = moveTransferItems(p.options, p.modelValue, ids, side);
      if (!result.count) return;
      emit('update:modelValue', result.value); checked.value = checked.value.filter(id => !ids.includes(id));
      status.value = transferLabels(p.locale).moved(result.count); search[side]?.focus();
    }
    return () => {
      const t = transferLabels(p.locale);
      function sideView(side: TransferSide) {
        const visible = items(side), enabled = visible.filter(o => !o.disabled), all = !!enabled.length && marked(side).length === enabled.length;
        return h('section', {class: 'bf-transfer__side', 'aria-label': t[side]}, [
          h('strong', [t[side], ' ', h('bdi', `(${formatTransferCount(transferItems(p.options, p.modelValue, side).length, p.locale)})`)]),
          h('label', [t.search + ' · ' + t[side], h('input', {type: 'search', ref: (el: unknown) => {search[side] = el as HTMLInputElement | null;},
            value: queries.value[side], onInput: (event: Event) => {queries.value = {...queries.value, [side]: (event.target as HTMLInputElement).value};}})]),
          h('button', {type: 'button', disabled: !enabled.length, onClick: () => {checked.value = toggleTransferVisible(checked.value, visible);}}, all ? t.unselectAll : t.selectAll),
          visible.length ? h('ul', {class: 'bf-transfer__list'}, visible.map(item => h('li', {key: item.id}, [h('label', [
            h('input', {type: 'checkbox', disabled: item.disabled, checked: checked.value.includes(item.id),
              onChange: (event: Event) => {checked.value = setTransferChecked(checked.value, item.id, (event.target as HTMLInputElement).checked);}}), h('bdi', item.label),
          ])]))) : h('p', {class: 'bf-transfer__empty'}, queries.value[side] ? t.noResults : t.empty),
        ]);
      }
      return h('fieldset', {class: 'bf-transfer', disabled: p.disabled, lang: p.locale}, [h('legend', p.label),
        h('div', {class: 'bf-transfer__layout'}, [sideView('available'), h('div', {class: 'bf-transfer__actions'},
          (['available', 'selected'] as const).map(side => h('button', {key: side, type: 'button', disabled: !marked(side).length,
            onClick: () => move(side)}, side === 'available' ? t.add : t.remove))), sideView('selected')]),
        h('p', {class: 'bf-transfer__status', role: 'status'}, status.value),
        ...(p.name ? p.modelValue.map(id => h('input', {key: id, type: 'hidden', name: p.name, value: id})) : []),
      ]);
    };
  },
});
