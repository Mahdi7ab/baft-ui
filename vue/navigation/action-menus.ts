import {defineComponent, h, ref, type PropType, type VNodeChild} from 'vue';
import {dismissNavDisclosure} from '../../shared/navigation/keyboard';
import {usePanelPosition} from './use-panel-position';

export interface CartMenuItem { id: string; name: string; quantity: number; price: string; image?: string }
export interface QuickAccessItem { id: string; label: string; icon?: string; href?: string; disabled?: boolean }
export interface NotificationItem {
  id: string; title: string; message: string; isRead: boolean;
  workspaceName?: string; time?: string; targetUrl?: string;
}

// Let the browser handle summary activation and Tab order. Escape is an
// additional shortcut from inside the disclosure, not a menu-role keyboard trap.
function useDisclosure() {
  const details = ref<HTMLDetailsElement>();
  const summary = ref<HTMLElement>();
  usePanelPosition(details);
  function disclosure(title: VNodeChild, panelClass: string, children: VNodeChild[]) {
    return h('details', {
      ref: details, class: 'ui-nav', onKeydown: (event: KeyboardEvent) => {
        if (details.value) dismissNavDisclosure(event, details.value);
      },
    }, [h('summary', {ref: summary}, [title]), h('div', {class: ['ui-nav-panel', panelClass]}, children)]);
  }
  return {disclosure, summary};
}

export const CartMenu = defineComponent({
  name: 'CartMenu',
  props: {
    items: {type: Array as PropType<readonly CartMenuItem[]>, default: () => []},
    total: {type: String, default: ''},
    title: {type: String, default: 'سبد خرید'},
    emptyLabel: {type: String, default: 'سبد خرید خالی است'},
    removeLabel: {type: String, default: 'حذف'},
    checkoutLabel: {type: String, default: 'مشاهده سبد خرید'},
    onRemove: Function as PropType<(id: string) => void>,
    onCheckout: Function as PropType<() => void>,
  },
  setup(props) {
    const {disclosure, summary} = useDisclosure();
    return () => disclosure(`${props.title} (${props.items.reduce((count, item) => count + item.quantity, 0)})`, 'ui-nav-stack',
      !props.items.length ? [h('p', props.emptyLabel)] : [
        ...props.items.map(item => h('div', {key: item.id, class: 'ui-nav-row'}, [
          item.image ? h('img', {src: item.image, alt: ''}) : null,
          h('span', [item.name, h('small', `${item.quantity} × ${item.price}`)]),
          h('button', {
            type: 'button', disabled: !props.onRemove, 'aria-label': `${props.removeLabel}: ${item.name}`,
            onClick: () => {
              if (!props.onRemove) return;
              summary.value?.focus();
              props.onRemove(item.id);
            },
          }, props.removeLabel),
        ])),
        h('footer', {class: 'ui-nav-row'}, [h('strong', props.total), h('button', {
          type: 'button', disabled: !props.onCheckout, onClick: () => props.onCheckout?.(),
        }, props.checkoutLabel)]),
      ]);
  },
});

export const QuickAccessMenu = defineComponent({
  name: 'QuickAccessMenu',
  props: {
    items: {type: Array as PropType<readonly QuickAccessItem[]>, default: () => []},
    title: {type: String, default: 'دسترسی سریع'},
    emptyLabel: {type: String, default: 'میان‌بری وجود ندارد'},
    onAction: Function as PropType<(item: QuickAccessItem) => void>,
  },
  setup(props) {
    const {disclosure} = useDisclosure();
    return () => disclosure(props.title, 'ui-nav-shortcuts', !props.items.length ? [h('p', props.emptyLabel)] : props.items.map(item => {
      const content = [item.icon ? h('span', {'aria-hidden': 'true'}, `${item.icon} `) : null, item.label];
      return item.href && !item.disabled ? h('a', {key: item.id, href: item.href}, content) : h('button', {
        key: item.id, type: 'button', disabled: item.disabled || !props.onAction, onClick: () => props.onAction?.(item),
      }, content);
    }));
  },
});

export const NotificationMenu = defineComponent({
  name: 'NotificationMenu',
  props: {
    items: {type: Array as PropType<readonly NotificationItem[]>, default: () => []},
    unreadCount: Number,
    loading: Boolean,
    title: {type: String, default: 'اعلان‌ها'},
    markAllLabel: {type: String, default: 'خواندن همه'},
    unreadLabel: {type: String, default: 'خوانده نشده'},
    emptyLabel: {type: String, default: 'اعلانی وجود ندارد'},
    loadingLabel: {type: String, default: 'در حال بارگذاری…'},
    onSelectItem: Function as PropType<(item: NotificationItem) => void>,
    onMarkAllRead: Function as PropType<() => void>,
  },
  setup(props) {
    const {disclosure, summary} = useDisclosure();
    return () => {
      const unread = props.unreadCount ?? props.items.filter(item => !item.isRead).length;
      return disclosure([
        props.title, unread > 0 ? [' ', h('strong', unread > 99 ? '۹۹+' : String(unread))] : null,
      ], 'ui-nav-stack', [
        unread > 0 ? h('button', {
          type: 'button', disabled: !props.onMarkAllRead, onClick: () => {
            if (!props.onMarkAllRead) return;
            summary.value?.focus();
            props.onMarkAllRead();
          },
        }, props.markAllLabel) : null,
        ...(props.loading ? [h('p', {role: 'status'}, props.loadingLabel)] : props.items.length ? props.items.map(item =>
          h('button', {
            key: item.id, type: 'button', class: 'ui-nav-notice', disabled: !props.onSelectItem,
            onClick: () => props.onSelectItem?.(item),
          }, [
            item.workspaceName || item.time ? h('small', [item.workspaceName, item.time].filter(Boolean).join(' ')) : null,
            h('strong', item.title), !item.isRead ? h('small', props.unreadLabel) : null, h('span', item.message),
          ])) : [h('p', props.emptyLabel)]),
      ]);
    };
  },
});

/** Do not mount denied entries or include them in the keyboard order. */
export const WorkspaceMenu = defineComponent({
  name: 'WorkspaceMenu',
  inheritAttrs: false,
  props: {allowed: {type: Boolean, required: true}},
  setup: (props, {slots}) => () => props.allowed ? slots.default?.() : null,
});
