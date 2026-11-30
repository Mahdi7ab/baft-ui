import {computed, defineComponent, h, onMounted, onUnmounted, ref, watch, type PropType, type VNodeChild} from 'vue';
import {withBaftSlots} from '../typed-slots';
import {useBaftId} from '../ids';
import {baftMenuIcons} from '../../shared/menu/icons';
import {defaultNavigationModeLabels, menuModeIcons, narrowShellQuery, nextMenuMode, themeIcons} from '../../shared/menu/shell';
import type {BaftMenuGroup, BaftMenuLink, BaftMenuMode} from '../../shared/menu/types';
import {BaftMenu, menuIcon} from './menu';

export type {BaftMenuGroup as BaftShellGroup, BaftMenuLink as BaftShellLink};
export type BaftShellTheme = 'light' | 'dark';

type ShellSlots = Partial<Record<'default' | 'brand' | 'toolbar' | 'notifications' | 'accountActions' | 'splash', () => VNodeChild>>;

export const BaftAppShell = withBaftSlots<ShellSlots>()(defineComponent({
  name: 'BaftAppShell',
  props: {
    groups: {type: Array as PropType<readonly BaftMenuGroup[]>, default: () => []},
    /** Exact href supplied by the host router; a route change closes mobile navigation. */
    currentRoute: String,
    palette: String,
    theme: String as PropType<BaftShellTheme>,
    onThemeChange: Function as PropType<(theme: BaftShellTheme) => void>,
    loading: Boolean,
    showSplash: Boolean,
    collapsibleNavigation: Boolean,
    navigationModeLabels: {
      type: Object as PropType<Readonly<Record<BaftMenuMode, string>>>, default: () => defaultNavigationModeLabels,
    },
    navigationLabel: {type: String, default: 'ناوبری'},
    themeLabel: {type: String, default: 'حالت تیره'},
    loadingLabel: {type: String, default: 'در حال بارگذاری'},
    skipLabel: {type: String, default: 'رفتن به محتوا'},
  },
  emits: {'update:theme': (_theme: BaftShellTheme) => true},
  setup(props, {slots, emit}) {
    const {id, anchor} = useBaftId();
    const navId = `${id}-nav`, mainId = `${id}-main`;
    const main = ref<HTMLElement>();
    const trigger = ref<HTMLButtonElement>();
    const side = ref<HTMLElement>();
    const narrow = ref(false);
    const expanded = ref(false);
    const desktopMode = ref<BaftMenuMode>('open');
    const mobileIcons = ref(false);
    const localTheme = ref<BaftShellTheme>('light');
    const dark = computed(() => (props.theme ?? localTheme.value) === 'dark');
    const sideMode = computed<BaftMenuMode>(() => !props.collapsibleNavigation ? 'open' : !narrow.value ? desktopMode.value
      : !expanded.value ? 'closed' : mobileIcons.value ? 'icons' : 'open');

    let media: MediaQueryList | undefined;
    const syncViewport = () => { narrow.value = media?.matches ?? false; };
    onMounted(() => {
      media = main.value?.ownerDocument.defaultView?.matchMedia?.(narrowShellQuery);
      if (!media) return;
      syncViewport();
      media.addEventListener('change', syncViewport);
    });
    onUnmounted(() => media?.removeEventListener('change', syncViewport));

    watch(() => props.currentRoute, () => {
      if (expanded.value && narrow.value && side.value?.contains(side.value.ownerDocument.activeElement)) trigger.value?.focus();
      expanded.value = false;
    });

    function closeMobile(destination?: HTMLElement) {
      if (!narrow.value || !expanded.value) return;
      expanded.value = false;
      destination?.focus();
    }
    function toggleTheme() {
      const next = dark.value ? 'light' : 'dark';
      if (props.theme === undefined) localTheme.value = next;
      emit('update:theme', next);
      props.onThemeChange?.(next);
    }

    return () => {
      const next = nextMenuMode[desktopMode.value];
      const desktopLabel = props.navigationModeLabels[next];
      const iconLabel = props.navigationModeLabels.icons;
      return h('div', {...anchor, class: 'bf-shell', 'data-palette': props.palette, 'data-theme': dark.value ? 'dark' : 'light'}, [
        props.showSplash ? h('div', {class: 'bf-shell-splash', role: 'status'}, slots.splash ? slots.splash() : props.loadingLabel) : null,
        h('div', {class: 'bf-shell-layout', hidden: props.showSplash}, [
          h('a', {class: 'bf-shell-skip', href: `#${mainId}`, onClick: (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
            event.preventDefault();
            main.value?.focus();
          }}, props.skipLabel),
          h('header', {class: 'bf-shell-header'}, [
            props.collapsibleNavigation && props.groups.length ? h('button', {
              type: 'button', class: 'bf-shell-mode bf-shell-mode-desktop', 'aria-controls': navId,
              'aria-expanded': desktopMode.value !== 'closed', 'aria-label': desktopLabel, title: desktopLabel,
              onClick: () => { desktopMode.value = next; },
            }, [menuIcon(menuModeIcons[next])]) : null,
            slots.brand?.(), slots.toolbar?.(), h('div', {class: 'bf-shell-actions'}, [
              slots.notifications?.(), slots.accountActions?.(),
              h('button', {type: 'button', class: 'bf-shell-theme', 'aria-pressed': dark.value, onClick: toggleTheme}, [
                menuIcon(themeIcons[dark.value ? 'dark' : 'light']), props.themeLabel,
              ]),
            ]),
          ]),
          props.loading ? h('progress', {class: 'bf-shell-progress', 'aria-label': props.loadingLabel}) : null,
          props.groups.length ? h('aside', {
            ref: side, class: 'bf-shell-side', 'data-mode': sideMode.value, hidden: !narrow.value && sideMode.value === 'closed',
            onKeydown: (event: KeyboardEvent) => {
              if (event.key !== 'Escape' || event.defaultPrevented || !narrow.value || !expanded.value) return;
              event.preventDefault();
              closeMobile(trigger.value);
            },
          }, [
            h('div', {class: 'bf-shell-mobile-controls'}, [
              h('button', {
                ref: trigger, type: 'button', class: 'bf-shell-toggle', 'aria-controls': navId, 'aria-expanded': expanded.value,
                onClick: () => { expanded.value = !expanded.value; },
              }, [props.collapsibleNavigation ? menuIcon(baftMenuIcons.menu) : null, h('span', props.navigationLabel)]),
              props.collapsibleNavigation && expanded.value ? h('button', {
                type: 'button', class: 'bf-shell-mode bf-shell-mode-mobile', 'aria-controls': navId,
                'aria-pressed': mobileIcons.value, 'aria-label': iconLabel, title: iconLabel,
                onClick: () => { mobileIcons.value = !mobileIcons.value; },
              }, [menuIcon(menuModeIcons.icons)]) : null,
            ]),
            h(BaftMenu, {
              id: navId, label: props.navigationLabel, 'data-expanded': String(expanded.value), mode: sideMode.value,
              hidden: narrow.value && !expanded.value, groups: props.groups, currentHref: props.currentRoute,
              onLinkClick: (_link: BaftMenuLink, event: MouseEvent) => {
                if (event.button === 0 && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                  closeMobile(main.value);
                }
              },
            }),
          ]) : null,
          h('main', {ref: main, class: 'bf-shell-main', id: mainId, tabindex: -1, 'aria-busy': props.loading}, slots.default?.()),
        ]),
      ]);
    };
  },
}));

export const PlatformAdminPageShell = withBaftSlots<Partial<Record<'default' | 'icon' | 'actions', () => VNodeChild>>>()(defineComponent({
  name: 'PlatformAdminPageShell',
  props: {
    title: {type: String, required: true},
    eyebrow: {type: String, default: 'مدیریت پلتفرم'},
    description: String,
    showHeader: {type: Boolean, default: true},
  },
  setup: (props, {slots}) => () => h('section', {class: 'baft-pattern-admin'}, [
    props.showHeader ? h('header', [
      slots.icon ? h('span', {'aria-hidden': 'true'}, slots.icon()) : null,
      h('div', [h('h1', props.title), props.eyebrow ? h('small', props.eyebrow) : null,
        props.description ? h('p', props.description) : null]),
      h('div', {class: 'baft-admin-actions'}, slots.actions?.()),
    ]) : null,
    slots.default?.(),
  ]),
}));
