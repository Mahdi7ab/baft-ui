import {useState} from 'react';
import {BaftHeatmap, type BaftHeatmapCell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/heatmap.css';

const columns = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'];
const rows = [
  {label: 'صبح', values: [4, 8, 12, 7]},
  {label: 'عصر', values: [9, 5, null, 15]},
];
export function HeatmapDemo() {
  const [cell, setCell] = useState<BaftHeatmapCell>();
  return <div lang="fa" dir="rtl" data-example="heatmap">
    <BaftHeatmap label="سفارش‌ها بر اساس نوبت" columns={columns} rows={rows} interactive onCellClick={setCell}/>
    <p role="status">{cell ? `${cell.row} · ${cell.column}: ${cell.formattedValue}` : 'یک خانه را انتخاب کنید.'}</p>
  </div>;
}
