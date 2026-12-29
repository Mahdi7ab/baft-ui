import {defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {heatmapModel, type BaftHeatmapCell, type BaftHeatmapRow} from '../../shared/heatmap';
import {observeScrollOverflow} from '../../shared/scroll';

export const BaftHeatmap = defineComponent({
  name: 'BaftHeatmap',
  props: {
    label: {type: String, required: true}, description: String,
    columns: {type: Array as PropType<readonly string[]>, required: true},
    rows: {type: Array as PropType<readonly BaftHeatmapRow[]>, required: true},
    min: Number, max: Number, locale: {type: String, default: 'fa'}, interactive: Boolean,
  },
  emits: {cellClick: (_cell: BaftHeatmapCell) => true},
  setup(props, {emit}) {
    const scroll = shallowRef<HTMLElement | null>(null), scrollable = shallowRef(false);
    watch(scroll, (element, _, cleanup) => {
      if (element) cleanup(observeScrollOverflow(element, value => { scrollable.value = value; }));
      else scrollable.value = false;
    }, {flush: 'post'});
    return () => {
      const m = heatmapModel(props);
      return h('figure', {class: 'bf-heatmap'}, [
        h('figcaption', [h('strong', props.label), props.description ? h('span', props.description) : null]),
        !m.hasValues ? h('p', m.text.empty) : [
          scrollable.value ? h('p', {class: 'bf-heatmap-hint'}, m.text.scroll) : null,
          h('div', {ref: scroll, class: 'bf-heatmap-scroll', tabindex: scrollable.value ? 0 : undefined,
            role: scrollable.value ? 'region' : undefined, 'aria-label': scrollable.value ? m.text.region : undefined}, [
            h('table', [h('caption', {class: 'bf-heatmap-sr'}, props.label),
              h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.row), ...props.columns.map(column => h('th', {scope: 'col'}, [h('bdi', column)]))])]),
              h('tbody', m.data.map(row => h('tr', [h('th', {scope: 'row'}, [h('bdi', row.label)]), ...row.cells.map(cell =>
                h('td', {'data-level': cell?.level}, cell ? props.interactive
                  ? [h('button', {type: 'button', 'aria-label': cell.label, onClick: () => emit('cellClick', cell.point)}, [h('bdi', cell.point.formattedValue)])]
                  : [h('bdi', cell.point.formattedValue)] : [h('span', {'aria-hidden': 'true'}, '—'), h('span', {class: 'bf-heatmap-sr'}, m.text.missing)]))]))),
            ]),
          ]),
          h('div', {class: 'bf-heatmap-legend'}, [h('span', [m.text.low, ' ', h('bdi', m.low)]),
            h('span', {class: 'bf-heatmap-scale', 'aria-hidden': 'true'}, [0,1,2,3,4].map(n => h('i', {'data-level': n}))),
            h('span', [m.text.high, ' ', h('bdi', m.high)])]),
        ],
      ]);
    };
  },
});
