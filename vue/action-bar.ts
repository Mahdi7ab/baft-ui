import {defineComponent, h, type PropType} from 'vue';
import {actionBarItems, actionBarText, type BaftActionBarAlign, type BaftActionBarItem} from '../shared/action-bar';
export type {BaftActionBarAlign, BaftActionBarItem, BaftActionBarTone} from '../shared/action-bar';

export const BaftActionBar = defineComponent({name: 'BaftActionBar',
  props: {actions: {type: Array as PropType<readonly BaftActionBarItem[]>, required: true}, label: String,
    locale: {type: String, default: 'fa'}, align: {type: String as PropType<BaftActionBarAlign>, default: 'start'}, disabled: Boolean},
  emits: {action: (_id: string) => true},
  setup(p, {emit}) {
    return () => {
      const items = actionBarItems(p.actions), t = actionBarText(p.locale);
      if (!items.length) return null;
      return h('div', {class: 'bf-action-bar', role: 'group', 'aria-label': p.label || t.title, lang: p.locale, 'data-align': p.align}, [
        p.label && h('span', {class: 'bf-action-bar__label'}, p.label),
        h('div', {class: 'bf-action-bar__actions'}, items.map(item => h('button', {key: item.id, type: 'button',
          'data-tone': item.tone || 'default', disabled: p.disabled || item.disabled, 'aria-disabled': item.busy || undefined,
          'aria-busy': item.busy || undefined,
          onClick: () => {if (!p.disabled && !item.disabled && !item.busy) emit('action', item.id);}}, [
          item.busy && h('span', {class: 'bf-action-bar__busy', 'aria-hidden': 'true'}), h('span', item.label),
          item.busy && h('small', t.busy),
        ]))),
      ]);
    };
  },
});
