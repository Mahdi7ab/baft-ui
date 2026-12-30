import React from 'react';
import {candlestickModel, type BaftCandle} from '../shared/candlestick-chart';
export type {BaftCandle} from '../shared/candlestick-chart';
export interface BaftCandlestickChartProps {label: string; values: readonly BaftCandle[]; locale?: string; dir?: 'rtl' | 'ltr'; unit?: string}

export function BaftCandlestickChart({label, values, locale = 'fa', dir, unit}: BaftCandlestickChartProps) {
  const m = candlestickModel(values, locale);
  return <figure className="bf-candles" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{unit && <span>{unit}</span>}</figcaption>
    {m.error !== null ? <p>{m.error}</p> : !m.rows.length ? <p>{m.text.empty}</p> : <>
      <div className="bf-candles__scroll" role="region" aria-label={label} tabIndex={0}>
        <div className="bf-candles__chart" aria-hidden="true" style={{minInlineSize: m.minWidth + 'rem'}}>
          <div className="bf-candles__axis">{m.ticks.map((tick, i) => <span key={i} dir="auto" style={{top: tick.y + '%'}}>{tick.label}</span>)}</div>
          <div className="bf-candles__plot">
            {m.ticks.map((tick, i) => <i key={i} className="bf-candles__grid" style={{top: tick.y + '%'}}/>)}
            {m.candles.map((c, i) => <div className="bf-candles__candle" key={c.date} data-direction={c.direction} style={{left: c.x + '%'}}>
              <i className="bf-candles__wick" style={{top: c.top + '%', height: c.height + '%'}}/>
              <i className="bf-candles__body" style={{top: c.bodyTop + '%', height: c.bodyHeight + '%'}}/>
            </div>)}
          </div>
          <div className="bf-candles__dates">{m.labels.map((item, i) => <span key={i} dir="auto"
            style={{left: 'clamp(2.5rem, ' + item.x + '%, calc(100% - 2.5rem))'}}>{item.label}</span>)}</div>
        </div>
      </div>
      <ul className="bf-candles__legend">{(['up', 'down', 'flat'] as const).map(direction => <li key={direction}>
        <i data-direction={direction} aria-hidden="true"/>{m.text[direction]}</li>)}</ul>
      <p className="bf-candles__hint">{m.text.scroll}</p>
      <details><summary>{m.text.details}</summary><div className="bf-candles__table" role="region" aria-label={m.text.details} tabIndex={0}><table>
        <thead><tr>{[m.text.date, m.text.open, m.text.high, m.text.low, m.text.close].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{m.rows.map(row => <tr key={row.date}><th scope="row"><time dateTime={row.date}>{row.dateLabel}</time></th>
          {[row.open, row.high, row.low, row.close].map((v, i) => <td key={i}><bdi>{v}</bdi></td>)}</tr>)}</tbody>
      </table></div></details>
    </>}
  </figure>;
}
