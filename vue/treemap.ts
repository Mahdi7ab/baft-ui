import {defineComponent, h, type PropType} from 'vue';
import {treemapModel, type BaftTreemapNode} from '../shared/treemap';
export type {BaftTreemapNode} from '../shared/treemap';

export const BaftTreemap = defineComponent({name: 'BaftTreemap',
  props: {label: {type: String, required: true}, nodes: {type: Array as PropType<readonly BaftTreemapNode[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = treemapModel(p.nodes, p.locale);
    return h('figure', {class: 'bf-treemap', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), m.error === null ? h('span', [m.text.total + ' ', h('bdi', m.total)]) : null]),
      m.error !== null ? h('p', m.error) : [
        m.hasArea ? h('div', {class: 'bf-treemap__plot', 'aria-hidden': 'true'}, m.tiles.map(tile =>
          h('div', {key: tile.id, class: 'bf-treemap__tile', 'data-tone': tile.tone, title: tile.path + ': ' + tile.value,
            style: {left: tile.left + '%', top: tile.top + '%', width: tile.width + '%', height: tile.height + '%'}}, [
            h('span', {class: 'bf-treemap__label', dir: 'auto'}, [h('strong', tile.label), h('small', [h('bdi', tile.value)])]),
          ]))) : h('p', m.text.empty),
        m.rows.length ? h('details', [h('summary', m.text.details), h('table', [
          h('thead', [h('tr', [m.text.name, m.text.value, m.text.share].map(t => h('th', {scope: 'col'}, t)))]),
          h('tbody', m.rows.map(row => h('tr', {key: row.id}, [
            h('th', {scope: 'row', 'aria-label': row.path, style: {paddingInlineStart: Math.min(row.depth, 4) * .5 + 'rem'}}, row.label),
            h('td', [h('bdi', row.value)]), h('td', [h('bdi', row.share)]),
          ]))),
        ])]) : null,
      ],
    ]);
  };},
});
