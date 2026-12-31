import {defineComponent, h, onBeforeUnmount, onMounted, ref, type PropType, type VNode} from 'vue';
import {focusTreeItem, handleTreeKey, observeTreeFocus, toggleTreeId, visibleTree, type BaftTreeNode} from '../../shared/tree-view';
export type {BaftTreeNode} from '../../shared/tree-view';

export const BaftTreeView = defineComponent({
  name: 'BaftTreeView',
  props: {
    label: {type: String, required: true}, nodes: {type: Array as PropType<readonly BaftTreeNode[]>, required: true},
    selectedId: String, expandedIds: {type: Array as PropType<readonly string[]>, default: () => []},
  },
  emits: {'update:selectedId': (_id: string) => true, 'update:expandedIds': (_ids: string[]) => true},
  setup(props, {emit}) {
    const root = ref<HTMLElement | null>(null), active = ref<string>();
    let stopObserving: (() => void) | undefined;
    onMounted(() => {if (root.value) stopObserving = observeTreeFocus(root.value);});
    onBeforeUnmount(() => stopObserving?.());
    const toggle = (id: string) => emit('update:expandedIds', toggleTreeId(props.expandedIds, id));
    const select = (id: string) => emit('update:selectedId', id);
    return () => {
      const entries = visibleTree(props.nodes, props.expandedIds);
      const tabId = [active.value, props.selectedId, entries[0]?.node.id].find(id => entries.some(entry => entry.node.id === id));
      function branch(items: readonly BaftTreeNode[], level: number, parentDisabled = false): VNode[] {
        return items.map(node => {
          const hasChildren = !!node.children?.length, expanded = props.expandedIds.includes(node.id), disabled = parentDisabled || !!node.disabled;
          return h('div', {key: node.id, role: 'treeitem', 'data-tree-id': node.id, tabindex: tabId === node.id ? 0 : -1,
            'aria-level': level, 'aria-selected': props.selectedId === node.id, 'aria-expanded': hasChildren ? expanded : undefined,
            'aria-disabled': disabled || undefined, onFocus: (event: FocusEvent) => { if (event.target === event.currentTarget) active.value = node.id; }}, [
            h('div', {class: 'bf-tree-row', onClick: (event: MouseEvent) => {
              event.stopPropagation(); focusTreeItem(root.value, node.id); if (!disabled) select(node.id);
            }}, [h('span', {class: 'bf-tree-expander', 'aria-hidden': 'true', 'data-branch': hasChildren || undefined,
              'data-expanded': expanded || undefined, onClick: (event: MouseEvent) => {
                if (hasChildren) { event.stopPropagation(); focusTreeItem(root.value, node.id); if (!disabled) toggle(node.id); }
              }}), h('span', {class: 'bf-tree-label'}, node.label)]),
            hasChildren && expanded ? h('div', {role: 'group', class: 'bf-tree-group'}, branch(node.children!, level + 1, disabled)) : null,
          ]);
        });
      }
      return h('div', {ref: root, class: 'bf-tree', role: 'tree', 'aria-label': props.label,
        onKeydown: (event: KeyboardEvent) => { if (root.value) handleTreeKey(event, root.value, entries, toggle, select); }}, branch(props.nodes, 1));
    };
  },
});
