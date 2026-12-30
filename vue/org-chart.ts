import {defineComponent, h, type PropType, type VNode} from 'vue';
import {orgChartModel, type BaftOrgNode, type OrgNode} from '../shared/org-chart';
export type {BaftOrgNode} from '../shared/org-chart';

export const BaftOrgChart = defineComponent({name: 'BaftOrgChart',
  props: {label: {type: String, required: true}, nodes: {type: Array as PropType<readonly BaftOrgNode[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>, defaultExpandedDepth: {type: Number, default: 1},
    selectable: Boolean, selectedId: String},
  emits: {nodeSelect: (_id: string) => true},
  setup(p, {emit}) {return () => {
    const m = orgChartModel(p.nodes, p.locale, p.defaultExpandedDepth);
    const branch = (node: OrgNode): VNode => {
      const content = [h('strong', node.name), node.role ? h('span', node.role) : null];
      return h('li', {key: node.id}, [
        p.selectable ? h('button', {type: 'button', class: 'bf-org__card', disabled: node.disabled,
          'aria-pressed': p.selectedId === node.id, onClick: () => emit('nodeSelect', node.id)}, content)
          : h('div', {class: 'bf-org__card'}, content),
        node.children.length ? h('details', {open: node.depth < p.defaultExpandedDepth}, [
          h('summary', node.reports), h('ul', {class: 'bf-org__children', role: 'list'}, node.children.map(branch)),
        ]) : null,
      ]);
    };
    return h('section', {class: 'bf-org', lang: p.locale, dir: p.dir, 'aria-label': p.label}, [
      h('strong', {class: 'bf-org__title'}, p.label),
      m.error !== null ? h('p', m.error) : !m.roots.length ? h('p', m.text.empty) : [
        h('div', {class: 'bf-org__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
          h('ul', {class: 'bf-org__roots', role: 'list'}, m.roots.map(branch)),
        ]), h('p', {class: 'bf-org__hint'}, m.text.scroll),
      ],
    ]);
  };},
});
