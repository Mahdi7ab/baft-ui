import {defineComponent, h, type PropType} from 'vue';
import {renderActionBar} from './action-bar';
import {bulkActionSummary} from '../shared/bulk-action-bar';
import type {BaftActionBarItem} from '../shared/action-bar';

export const BaftBulkActionBar = defineComponent({name: 'BaftBulkActionBar',
  props: {selectedCount: {type: Number, required: true}, totalCount: Number,
    actions: {type: Array as PropType<readonly BaftActionBarItem[]>, required: true}, locale: {type: String, default: 'fa'},
    label: String, disabled: Boolean},
  emits: {action: (_id: string) => true, clear: () => true},
  setup(p, {emit}) {
    return () => {
      const t = bulkActionSummary(p.selectedCount, p.totalCount, p.locale);
      return h('div', {class: 'bf-bulk-action-bar', role: 'group', 'aria-label': p.label || t.label, lang: p.locale}, [
        h('span', {class: 'bf-bulk-action-bar__count', role: 'status', 'aria-atomic': 'true'}, t.summary),
        h('button', {type: 'button', class: 'bf-bulk-action-bar__clear', 'aria-disabled': p.disabled || !t.count,
          tabindex: p.disabled || !t.count ? -1 : undefined,
          onClick: () => {if (!p.disabled && t.count) emit('clear');}}, t.clear),
        renderActionBar({actions: p.actions, locale: p.locale, label: p.label, disabled: p.disabled || !t.count, keepFocusWhenDisabled: true},
          id => emit('action', id)),
      ]);
    };
  },
});
