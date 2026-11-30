import {computed, defineComponent, h, onMounted, onUnmounted, ref, watch, type PropType, type VNodeChild} from 'vue';
import {withBaftSlots} from '../typed-slots';
import {useBaftId} from '../ids';
import {baftMenuIcons} from '../../shared/menu/icons';
import {defaultNavigationModeLabels, menuModeIcons, narrowShellQuery, nextMenuMode} from '../../shared/menu/shell';
import type {BaftMenuGroup, BaftMenuLink, BaftMenuMode} from '../../shared/menu/types';
import {BaftMenu, menuIcon} from './menu';

import {defaultThemeModeLabels, listenForColorScheme, resolveTheme, systemDarkQuery, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
import {BaftThemeToggle} from './theme-toggle';

export type {BaftMenuGroup as BaftShellGroup, BaftMenuLink as BaftShellLink};
export type {BaftShellTheme} from '../../shared/menu/theme';

type ShellSlots = Partial<Record<'default' | 'brand' | 'toolbar' | 'notifications' | 'accountActions' | 'splash', () => VNodeChild>>;

export const BaftAppShell = withBaftSlots<ShellSlots>()(defineComponent({
  name: 'BaftAppShell',
  props: {
    groups: {type: Array as PropType<readonly BaftMenuGroup[]>, default: () => []},
    /** Exact href supplied by the host router; a route change closes mobile navigation. */
    currentRoute: String,
    palette: String,
    theme: String as PropType<BaftThemeMode>,
    onThemeChange: Function as PropType<(theme: BaftThemeMode) => void>,
    loading: Boolean,
    showSplash: Boolean,
    collapsibleNavigation: Boolean,
    navigationModeLabels: {
      type: Object as PropType<Readonly<Record<BaftMenuMode, string>>>, default: () => defaultNavigationModeLabels,
    },
    navigationLabel: {type: String, default: 'ناوبری'},
    themeLabel: {type: String, default: 'حالت نمایش'},
    themeModeLabels: {type: Object as PropType<BaftThemeModeLabels>, default: () => defaultThemeModeLabels},
    loadingLabel: {type: String, default: 'در حال بارگذاری'},
    skipLabel: {type: String, default: 'رفتن به محتوا'},
  },
  emits: {'update:theme': (_theme: BaftThemeMode) => true},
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
    const localTheme = ref<BaftThemeMode>('light');
    const mode = computed(() => props.theme ?? localTheme.value);
    const systemDark = ref(false);
    const resolvedTheme = computed(() => resolveTheme(mode.value, systemDark.value));
    const sideMode = computed<BaftMenuMode>(() => !props.collapsibleNavigation ? 'open' : !narrow.value ? desktopMode.value
      : !expanded.value ? 'closed' : mobileIcons.value ? 'icons' : 'open');

    let media: MediaQueryList | undefined;
    let stopColorScheme: (() => void) | undefined;
    const syncViewport = () => { narrow.value = media?.matches ?? false; };
    onMounted(() => {
      media = main.value?.ownerDocument.defaultView?.matchMedia?.(narrowShellQuery);
      if (media) {
        syncViewport();
        media.addEventListener('change', syncViewport);
      }
      const colorScheme = main.value?.ownerDocument.defaultView?.matchMedia?.(systemDarkQuery);
      const syncColorScheme = () => { systemDark.value = colorScheme?.matches ?? false; };
      syncColorScheme();
      stopColorScheme = listenForColorScheme(colorScheme, syncColorScheme);
    });
    onUnmounted(() => { media?.removeEventListener('change', syncViewport); stopColorScheme?.(); });

    watch(() => props.currentRoute, () => {
      if (expanded.value && narrow.value && side.value?.contains(side.value.ownerDocument.activeElement)) trigger.value?.focus();
      expanded.value = false;
    });

    function closeMobile(destination?: HTMLElement) {
      if (!narrow.value || !expanded.value) return;
      expanded.value = false;
      destination?.focus();
    }
    function changeTheme(next: BaftThemeMode) {
      if (props.theme === undefined) localTheme.value = next;
      emit('update:theme', next);
      props.onThemeChange?.(next);
    }

    return () => {
      const next = nextMenuMode[desktopMode.value];
      const desktopLabel = props.navigationModeLabels[next];
      const iconLabel = props.navigationModeLabels.icons;
      return h('div', {...anchor, class: 'bf-shell', 'data-palette': props.palette, 'data-theme': resolvedTheme.value}, [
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
              h(BaftThemeToggle, {class: 'bf-shell-theme', iconsOnly: true, label: props.themeLabel, labels: props.themeModeLabels,
                modelValue: mode.value, onValueChange: changeTheme}),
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
