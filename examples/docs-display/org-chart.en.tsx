import {useState} from 'react';
import {BaftOrgChart, type BaftOrgNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/org-chart.css';

const nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "Team lead",
    "children": [
      {
        "id": "design",
        "name": "Design"
      },
      {
        "id": "engineering",
        "name": "Engineering"
      }
    ]
  }
];
export default function OrgChartExample() {
  const [selected, setSelected] = useState('design');
  return <BaftOrgChart label="Team structure" locale="en" dir="ltr" nodes={nodes} selectable selectedId={selected} onNodeSelect={setSelected}/>;
}
