import {computed, defineComponent, h, ref, type PropType} from 'vue';
import {inboxModel, type BaftInboxFilter, type BaftInboxItem} from '../shared/notification-inbox';
export type {BaftInboxFilter, BaftInboxItem} from '../shared/notification-inbox';

export const BaftNotificationInbox = defineComponent({name: 'BaftNotificationInbox',
  props: {label: {type: String, required: true}, items: {type: Array as PropType<readonly BaftInboxItem[]>, required: true},
    now: {type: Number, required: true}, locale: {type: String, default: 'fa'}},
  emits: {readChange: (_change: {ids: readonly string[]; read: boolean}) => true},
  setup(p, {emit}) {
    const filter = ref<BaftInboxFilter>('all'), unread = ref<HTMLButtonElement | null>(null);
    const model = computed(() => inboxModel(p.items, filter.value, p.now, p.locale));
    function change(id: string, read: boolean) {
      if (filter.value === 'unread' && read) unread.value?.focus();
      emit('readChange', {ids: [id], read});
    }
    return () => {
      const m = model.value;
      return h('section', {class: 'bf-inbox', lang: p.locale, dir: p.locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr', 'aria-label': p.label}, [
        h('header', {class: 'bf-inbox__header'}, [h('h2', p.label)]),
        m.error !== null ? h('p', {class: 'bf-inbox__empty'}, m.error) : [
          h('div', {class: 'bf-inbox__tools'}, [
            h('div', {class: 'bf-inbox__filters', role: 'group', 'aria-label': m.text.filters}, [
              h('button', {type: 'button', 'aria-pressed': filter.value === 'all', onClick: () => {filter.value = 'all';}}, m.text.all),
              h('button', {type: 'button', ref: unread, 'aria-pressed': filter.value === 'unread', onClick: () => {filter.value = 'unread';}}, m.text.unread),
            ]),
            h('span', {class: 'bf-inbox__count', role: 'status'}, [m.text.unread + ' ', h('bdi', m.unreadCount)]),
            h('button', {type: 'button', 'aria-disabled': !m.unreadIds.length || undefined, tabindex: m.unreadIds.length ? 0 : -1,
              onClick: () => {if (m.unreadIds.length) emit('readChange', {ids: m.unreadIds, read: true});}}, m.text.markAll),
          ]),
          m.rows.length ? h('ul', {class: 'bf-inbox__list'}, m.rows.map(row => h('li', {key: row.id, 'data-read': row.read}, [
            h('div', {class: 'bf-inbox__item-heading'}, [h('strong', [h('bdi', row.title)]),
              h('span', {class: 'bf-inbox__badge'}, row.read ? m.text.read : m.text.unread)]),
            row.description ? h('p', [h('bdi', row.description)]) : null,
            row.createdAt != null ? h('p', {class: 'bf-inbox__time'}, row.time
              ? h('time', {datetime: row.time.iso, title: row.time.absolute}, row.time.relative) : m.text.time) : null,
            h('button', {type: 'button', 'aria-label': `${row.read ? m.text.markUnread : m.text.markRead} · ${row.title}`,
              onClick: () => change(row.id, !row.read)}, row.read ? m.text.markUnread : m.text.markRead),
          ]))) : h('p', {class: 'bf-inbox__empty'}, filter.value === 'unread' ? m.text.noUnread : m.text.empty),
        ],
      ]);
    };
  },
});
