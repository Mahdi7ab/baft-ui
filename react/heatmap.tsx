import React, {useEffect, useRef, useState} from 'react';
import {heatmapModel, type BaftHeatmapCell, type BaftHeatmapOptions} from '../shared/heatmap';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftHeatmapCell, BaftHeatmapOptions, BaftHeatmapRow} from '../shared/heatmap';

export function BaftHeatmap({onCellClick, ...options}: BaftHeatmapOptions & {onCellClick?: (cell: BaftHeatmapCell) => void}) {
  const model = heatmapModel(options);
  const scroll = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setScrollable);
    setScrollable(false);
  }, [model.hasValues]);
  return <figure className="bf-heatmap">
    <figcaption><strong>{options.label}</strong>{options.description && <span>{options.description}</span>}</figcaption>
    {!model.hasValues ? <p>{model.text.empty}</p> : <>
      {scrollable && <p className="bf-heatmap-hint">{model.text.scroll}</p>}
      <div ref={scroll} className="bf-heatmap-scroll" tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined} aria-label={scrollable ? model.text.region : undefined}>
        <table><caption className="bf-heatmap-sr">{options.label}</caption>
          <thead><tr><th scope="col">{model.text.row}</th>{options.columns.map((column, i) => <th scope="col" key={i}><bdi>{column}</bdi></th>)}</tr></thead>
          <tbody>{model.data.map((row, i) => <tr key={i}><th scope="row"><bdi>{row.label}</bdi></th>
            {row.cells.map((cell, j) => <td key={j} data-level={cell?.level}>
              {cell ? options.interactive
                ? <button type="button" aria-label={cell.label} onClick={() => onCellClick?.(cell.point)}><bdi>{cell.point.formattedValue}</bdi></button>
                : <bdi>{cell.point.formattedValue}</bdi> : <><span aria-hidden="true">—</span><span className="bf-heatmap-sr">{model.text.missing}</span></>}
            </td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="bf-heatmap-legend"><span>{model.text.low} <bdi>{model.low}</bdi></span>
        <span className="bf-heatmap-scale" aria-hidden="true">{[0, 1, 2, 3, 4].map(n => <i key={n} data-level={n}/>)}</span>
        <span>{model.text.high} <bdi>{model.high}</bdi></span>
      </div>
    </>}
  </figure>;
}
