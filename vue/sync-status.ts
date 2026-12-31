import {defineComponent, h, type PropType} from 'vue';
import {syncStatusModel, syncStatusMark, type BaftSyncState} from '../shared/sync-status';
import type {BaftTimeValue} from '../shared/text-display';
export type {BaftSyncState} from '../shared/sync-status';

export const BaftSyncStatus = defineComponent({name: 'BaftSyncStatus',
  props: {label: {type: String, required: true}, state: {type: String as PropType<BaftSyncState>, required: true},
    now: {type: Number, required: true}, lastSyncedAt: {type: [Date, Number, String] as PropType<BaftTimeValue>},
    staleAfterMs: Number, locale: {type: String, default: 'fa'}, announce: Boolean, retryable: Boolean},
  emits: {retry: () => true},
  setup(p, {emit}) {return () => {
    const m = syncStatusModel(p.state, p.lastSyncedAt, p.now, p.staleAfterMs, p.locale);
    return h('div', {class: 'bf-sync-status', lang: p.locale, 'data-state': m.status}, [
      h('div', {class: 'bf-sync-status__heading', role: p.announce ? 'status' : undefined, 'aria-atomic': p.announce || undefined}, [
        h('strong', [h('bdi', p.label)]), h('span', {class: 'bf-sync-status__badge'}, [
          h('span', {'aria-hidden': 'true'}, syncStatusMark[m.status]), ' ' + m.label,
        ]),
      ]),
      m.showTime ? h('p', {class: 'bf-sync-status__time'}, [m.text.last + ' ', m.time ? [
        h('time', {datetime: m.time.iso, title: m.time.absolute}, m.time.relative),
        h('span', {class: 'bf-visually-hidden'}, ' · ' + m.time.absolute),
      ] : m.text.unavailable]) : null,
      p.retryable ? h('button', {type: 'button', class: 'bf-sync-status__retry', tabindex: m.canRetry ? 0 : -1,
        'aria-label': m.text.retry + ' · ' + p.label, 'aria-disabled': !m.canRetry || undefined,
        onClick: () => {if (m.canRetry) emit('retry');}}, m.text.retry) : null,
    ]);
  };},
});
