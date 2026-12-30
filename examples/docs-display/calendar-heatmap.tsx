import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar-heatmap.css';

const values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0);

export default function CalendarHeatmapExample() {
  return <div lang="fa" dir="rtl"><BaftCalendarHeatmap label="فعالیت روزانهٔ سفارش‌ها" locale="fa" year={2026} values={values}/></div>;
}
