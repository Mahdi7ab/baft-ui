import {defineComponent, h, ref, shallowRef, type PropType} from 'vue';
import {BaftTreeView} from './navigation/tree-view';
import {closeTreeSelect, treeSelectModel} from '../shared/tree-select';
import {toggleTreeId, type BaftTreeNode} from '../shared/tree-view';

export const BaftTreeSelect = defineComponent({name: 'BaftTreeSelect',
  props: {label: {type: String, required: true}, nodes: {type: Array as PropType<readonly BaftTreeNode[]>, required: true},
    selectedId: String, placeholder: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {select: (_id: string) => true},
  setup(p, {emit}) {
    const details = shallowRef<HTMLDetailsElement | null>(null), query = ref(''), expanded = ref<string[]>([]);
    const search = (next: string) => {
      const m = treeSelectModel(p.nodes, p.selectedId, next, p.locale);
      query.value = next; expanded.value = m.error !== null ? [] : next.trim() ? m.branches : m.selectedPath;
    };
    return () => {
      const m = treeSelectModel(p.nodes, p.selectedId, query.value, p.locale);
      return h('section', {class: 'bf-tree-select', lang: p.locale, dir: p.dir, 'aria-label': p.label}, [
        m.error !== null ? h('p', {role: 'status'}, m.error) : h('details', {ref: details,
          onToggle: (event: Event) => {
            if (!(event.currentTarget as HTMLDetailsElement).open) {query.value = ''; expanded.value = [];}
            else expanded.value = query.value.trim() ? m.branches : m.selectedPath;
          },
          onKeydown: (event: KeyboardEvent) => {if (event.key === 'Escape') {event.preventDefault(); closeTreeSelect(details.value);}},
        }, [
          h('summary', [h('strong', p.label), h('span', m.selectedLabel ?? p.placeholder ?? m.text.placeholder)]),
          h('div', {class: 'bf-tree-select__panel'}, [
            h('label', [m.text.search, h('input', {type: 'search', value: query.value,
              onInput: (event: Event) => search((event.target as HTMLInputElement).value)})]),
            m.nodes.length ? h(BaftTreeView as any, {label: p.label, nodes: m.nodes, expandedIds: expanded.value, selectedId: p.selectedId,
              'onUpdate:expandedIds': (ids: string[]) => {expanded.value = ids;},
              'onUpdate:selectedId': (id: string) => {
                if (!m.canSelect(id)) {expanded.value = toggleTreeId(expanded.value, id); return;}
                closeTreeSelect(details.value); emit('select', id);
              }}) : h('p', {role: 'status'}, m.text.empty),
          ]),
        ]),
      ]);
    };
  },
});
