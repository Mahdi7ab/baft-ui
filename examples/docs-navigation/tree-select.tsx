import {useState} from 'react';
import {BaftTreeSelect, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-select.css';
const nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'انبارها', children: [
  {id: 'tehran', label: 'تهران'}, {id: 'rasht', label: 'رشت'}, {id: 'closed', label: 'انبار بسته', disabled: true},
]}];
export default function TreeSelectExample() {
  const [selected, setSelected] = useState('tehran');
  return <div lang="fa" dir="rtl"><BaftTreeSelect label="مقصد" nodes={nodes} selectedId={selected} onSelect={setSelected} locale="fa" dir="rtl"/></div>;
}
