import {useState} from 'react';
import {BaftTreeView, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-view.css';

const nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "Projects",
    "children": [
      {
        "id": "orders",
        "label": "Orders"
      },
      {
        "id": "reports",
        "label": "Reports"
      }
    ]
  },
  {
    "id": "settings",
    "label": "Settings"
  }
];

export function TreeViewDemo() {
  const nodeLabels: Record<string, string> = {projects: "Projects", orders: "Orders", reports: "Reports", settings: "Settings"};
  const [expanded, setExpanded] = useState(['projects']);
  const [selected, setSelected] = useState('orders');
  return <div lang="en" dir="ltr" data-example="tree-view">
    <BaftTreeView label="Projects" nodes={nodes} selectedId={selected} expandedIds={expanded}
      onSelectedChange={setSelected} onExpandedChange={setExpanded}/>
    <p role="status">Selected: {nodeLabels[selected]}</p>
  </div>;
}
