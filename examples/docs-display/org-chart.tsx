import {useState} from 'react';
import {BaftOrgChart, type BaftOrgNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/org-chart.css';

const nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "سرپرست تیم",
    "children": [
      {
        "id": "design",
        "name": "طراحی"
      },
      {
        "id": "engineering",
        "name": "مهندسی"
      }
    ]
  }
];
export default function OrgChartExample() {
  const [selected, setSelected] = useState('design');
  return <BaftOrgChart label="ساختار تیم" locale="fa" dir="rtl" nodes={nodes} selectable selectedId={selected} onNodeSelect={setSelected}/>;
}
