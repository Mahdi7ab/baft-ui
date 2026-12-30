import {BaftGanttChart, type BaftGanttTask} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gantt-chart.css';

const tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "Review",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "Packing",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "Shipping",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
export default function GanttChartEnglishExample() {
  return <div lang="en" dir="ltr"><BaftGanttChart label="Order preparation schedule" locale="en" tasks={tasks}/></div>;
}
