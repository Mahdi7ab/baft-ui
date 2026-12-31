import {defineComponent, h, type PropType, type VNode} from 'vue';
import {outlineModel, isOutlineNavigation, type BaftOutlineItem, type BaftOutlineNode, type BaftOutlineNavigation} from '../shared/page-outline';
export type {BaftOutlineItem, BaftOutlineNavigation} from '../shared/page-outline';

export const BaftPageOutline = defineComponent({name: 'BaftPageOutline',
  props: {label: {type: String, required: true}, items: {type: Array as PropType<readonly BaftOutlineItem[]>, required: true},
    activeId: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {navigate: (_navigation: BaftOutlineNavigation) => true},
  setup(p, {emit}) {return () => {
    const m = outlineModel(p.items, p.activeId, p.locale);
    const list = (nodes: readonly BaftOutlineNode[]): VNode => h('ol', {role: 'list'}, nodes.map(n => h('li', {key: n.id}, [
      h('a', {href: n.href, 'aria-current': n.active ? 'location' : undefined, 'data-ancestor': n.ancestor || undefined,
        onClick: (event: MouseEvent) => {if (isOutlineNavigation(event)) emit('navigate', {id: n.id, event});}}, [h('bdi', n.label)]),
      n.children.length ? list(n.children) : null,
    ])));
    return h('nav', {class: 'bf-page-outline', 'aria-label': p.label, lang: p.locale,
      dir: p.dir ?? (p.locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr')}, [
      h('strong', {class: 'bf-page-outline__title'}, p.label),
      m.error !== null ? h('p', {class: 'bf-page-outline__empty'}, m.error) : list(m.roots),
    ]);
  };},
});
