import {useState} from 'react';
import {BaftTreeView, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-view.css';

const nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "پروژه‌ها",
    "children": [
      {
        "id": "orders",
        "label": "سفارش‌ها"
      },
      {
        "id": "reports",
        "label": "گزارش‌ها"
      }
    ]
  },
  {
    "id": "settings",
    "label": "تنظیمات"
  }
];

export function TreeViewDemo() {
  const nodeLabels: Record<string, string> = {projects: "پروژه‌ها", orders: "سفارش‌ها", reports: "گزارش‌ها", settings: "تنظیمات"};
  const [expanded, setExpanded] = useState(['projects']);
  const [selected, setSelected] = useState('orders');
  return <div lang="fa" dir="rtl" data-example="tree-view">
    <BaftTreeView label="پروژه‌ها" nodes={nodes} selectedId={selected} expandedIds={expanded}
      onSelectedChange={setSelected} onExpandedChange={setExpanded}/>
    <p role="status">انتخاب: {nodeLabels[selected]}</p>
  </div>;
}
