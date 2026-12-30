import {defineComponent, h, type PropType} from 'vue';
import {candlestickModel, type BaftCandle} from '../shared/candlestick-chart';
export type {BaftCandle} from '../shared/candlestick-chart';

export const BaftCandlestickChart = defineComponent({name: 'BaftCandlestickChart',
  props: {label: {type: String, required: true}, values: {type: Array as PropType<readonly BaftCandle[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>, unit: String},
  setup(p) {return () => {
    const m = candlestickModel(p.values, p.locale);
    return h('figure', {class: 'bf-candles', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.unit ? h('span', p.unit) : null]),
      m.error !== null ? h('p', m.error) : !m.rows.length ? h('p', m.text.empty) : [
        h('div', {class: 'bf-candles__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
          h('div', {class: 'bf-candles__chart', 'aria-hidden': 'true', style: {minInlineSize: m.minWidth + 'rem'}}, [
            h('div', {class: 'bf-candles__axis'}, m.ticks.map((tick, i) => h('span', {key: i, dir: 'auto', style: {top: tick.y + '%'}}, tick.label))),
            h('div', {class: 'bf-candles__plot'}, [
              ...m.ticks.map((tick, i) => h('i', {key: 'g' + i, class: 'bf-candles__grid', style: {top: tick.y + '%'}})),
              ...m.candles.map(c => h('div', {key: c.date, class: 'bf-candles__candle', 'data-direction': c.direction, style: {left: c.x + '%'}}, [
                h('i', {class: 'bf-candles__wick', style: {top: c.top + '%', height: c.height + '%'}}),
                h('i', {class: 'bf-candles__body', style: {top: c.bodyTop + '%', height: c.bodyHeight + '%'}}),
              ])),
            ]),
            h('div', {class: 'bf-candles__dates'}, m.labels.map((item, i) => h('span', {key: i, dir: 'auto',
              style: {left: 'clamp(2.5rem, ' + item.x + '%, calc(100% - 2.5rem))'}}, item.label))),
          ]),
        ]),
        h('ul', {class: 'bf-candles__legend'}, (['up', 'down', 'flat'] as const).map(direction => h('li', {key: direction}, [
          h('i', {'data-direction': direction, 'aria-hidden': 'true'}), m.text[direction],
        ]))),
        h('p', {class: 'bf-candles__hint'}, m.text.scroll),
        h('details', [h('summary', m.text.details), h('div', {class: 'bf-candles__table', role: 'region', 'aria-label': m.text.details, tabindex: 0}, [h('table', [
          h('thead', [h('tr', [m.text.date, m.text.open, m.text.high, m.text.low, m.text.close].map(t => h('th', {scope: 'col'}, t)))]),
          h('tbody', m.rows.map(row => h('tr', {key: row.date}, [h('th', {scope: 'row'}, [h('time', {datetime: row.date}, row.dateLabel)]),
            ...[row.open, row.high, row.low, row.close].map(v => h('td', [h('bdi', v)]))]))),
        ])])]),
      ],
    ]);
  };},
});
