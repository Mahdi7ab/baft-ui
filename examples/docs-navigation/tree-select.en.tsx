import {useState} from 'react';
import {BaftTreeSelect, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-select.css';
const nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'Warehouses', children: [
  {id: 'tehran', label: 'Tehran'}, {id: 'rasht', label: 'Rasht'}, {id: 'closed', label: 'Closed warehouse', disabled: true},
]}];
export default function TreeSelectExample() {
  const [selected, setSelected] = useState('tehran');
  return <div lang="en" dir="ltr"><BaftTreeSelect label="Destination" nodes={nodes} selectedId={selected} onSelect={setSelected} locale="en" dir="ltr"/></div>;
}
