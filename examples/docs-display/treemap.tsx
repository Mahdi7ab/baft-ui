import {BaftTreemap, type BaftTreemapNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/treemap.css';

const nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "محصول",
    "children": [
      {
        "id": "design",
        "label": "طراحی",
        "value": 35
      },
      {
        "id": "code",
        "label": "کد",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "عملیات",
    "value": 40
  }
];
export default function TreemapExample() {
  return <BaftTreemap label="فضای ذخیره‌سازی تیم‌ها" locale="fa" dir="rtl" nodes={nodes}/>;
}
