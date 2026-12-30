import {BaftTreemap, type BaftTreemapNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/treemap.css';

const nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "Product",
    "children": [
      {
        "id": "design",
        "label": "Design",
        "value": 35
      },
      {
        "id": "code",
        "label": "Code",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "Operations",
    "value": 40
  }
];
export default function TreemapExample() {
  return <BaftTreemap label="Storage by team" locale="en" dir="ltr" nodes={nodes}/>;
}
