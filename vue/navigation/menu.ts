import {defineComponent, h, ref, watch, type PropType} from 'vue';
import {baftMenuIcons} from '../../shared/menu/icons';
import type {BaftMenuGroup, BaftMenuIcon, BaftMenuLink, BaftMenuMode, BaftMenuOrientation} from '../../shared/menu/types';

import {menuGroupContainsHref} from '../../shared/menu/groups';
export {baftMenuIcons};
export type {BaftMenuGroup, BaftMenuIcon, BaftMenuLink, BaftMenuMode, BaftMenuOrientation};

/** Shared menu glyph; labels remain HTML text even in icon mode. */
export function menuIcon(path: BaftMenuIcon, fallback = false) {
  return h('svg', {class: 'bf-menu-icon', viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false',
    'data-fallback': fallback ? 'true' : undefined}, [h('path', {d: path})]);
}

const MenuGroup = defineComponent({
  name: 'BaftMenuGroup',
  props: {
    group: {type: Object as PropType<BaftMenuGroup>, required: true},
    activeHref: String,
    icons: Boolean,
  },
  setup(props, {slots}) {
    const details = ref<HTMLDetailsElement>();
    // Only set the initial DOM attribute. Thereafter the browser owns disclosure state,
    // except when a new route needs its destination revealed.
    const initiallyOpen = props.group.defaultOpen !== false || props.activeHref !== undefined;
    watch(() => props.activeHref, href => {
      if (href !== undefined && details.value) details.value.open = true;
    }, {flush: 'post'});
    return () => h('details', {ref: details, class: 'bf-menu-group', open: initiallyOpen}, [
      h('summary', {class: 'bf-menu-summary', title: props.icons ? props.group.label : undefined}, [
        h('span', {class: 'bf-menu-label'}, props.group.label), menuIcon(props.group.icon || baftMenuIcons.folder, !props.group.icon),
        props.group.badge ? h('span', {class: 'bf-menu-badge'}, props.group.badge) : null,
      ]),
      slots.default?.(),
    ]);
  },
});

export const BaftMenu = defineComponent({
  name: 'BaftMenu',
  props: {
    label: {type: String, required: true},
    links: {type: Array as PropType<readonly BaftMenuLink[]>, default: () => []},
    groups: {type: Array as PropType<readonly BaftMenuGroup[]>, default: () => []},
    orientation: {type: String as PropType<BaftMenuOrientation>, default: 'vertical'},
    mode: {type: String as PropType<BaftMenuMode>, default: 'open'},
    currentHref: String,
    sectionHref: String,
    hidden: Boolean,
    onLinkClick: Function as PropType<(link: BaftMenuLink, event: MouseEvent) => void>,
  },
  setup(props) {
    const list = (links: readonly BaftMenuLink[]) => h('ul', {class: 'bf-menu-list'}, links.map(link => {
      const current = link.href === props.currentHref;
      return h('li', {key: link.href}, [h('a', {
        class: 'bf-menu-link', href: link.href, 'aria-current': current ? 'page' : undefined,
        'data-menu-section': !current && link.href === props.sectionHref ? 'true' : undefined,
        title: props.mode === 'icons' ? link.label : undefined,
        onClick: (e: MouseEvent) => props.onLinkClick?.(link, e),
      }, [h('span', {class: 'bf-menu-label'}, link.label), menuIcon(link.icon || baftMenuIcons.link, !link.icon),
        link.badge ? h('span', {class: 'bf-menu-badge'}, link.badge) : null])]);
    }));

    const branches = (groups: readonly BaftMenuGroup[]) => groups.map(group => h(MenuGroup, {
      key: group.label, group, icons: props.mode === 'icons',
      activeHref: menuGroupContainsHref(group, props.currentHref) ? props.currentHref : undefined,
    }, {default: () => [
      group.links.length ? list(group.links) : null,
      group.groups?.length ? h('div', {class: 'bf-menu-subgroups'}, branches(group.groups)) : null,
    ]}));

    return () => h('nav', {
      class: 'bf-menu', 'aria-label': props.label, 'data-orientation': props.orientation,
      'data-mode': props.mode, hidden: props.hidden || props.mode === 'closed',
    }, [
      props.links.length ? list(props.links) : null,
      ...branches(props.groups),
    ]);
  },
});
