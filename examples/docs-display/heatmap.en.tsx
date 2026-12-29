import {useState} from 'react';
import {BaftHeatmap, type BaftHeatmapCell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/heatmap.css';

const columns = ['Saturday', 'Sunday', 'Monday', 'Tuesday'];
const rows = [
  {label: 'Morning', values: [4, 8, 12, 7]},
  {label: 'Evening', values: [9, 5, null, 15]},
];
export function HeatmapDemo() {
  const [cell, setCell] = useState<BaftHeatmapCell>();
  return <div lang="en" dir="ltr" data-example="heatmap">
    <BaftHeatmap label="Orders by shift" locale="en" columns={columns} rows={rows} interactive onCellClick={setCell}/>
    <p role="status">{cell ? `${cell.row} · ${cell.column}: ${cell.formattedValue}` : 'Select a cell.'}</p>
  </div>;
}
