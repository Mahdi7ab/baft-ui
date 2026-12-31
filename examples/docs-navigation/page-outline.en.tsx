import {useState} from 'react';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../../react';

const items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-en-0",
    "label": "Overview",
    "depth": 0
  },
  {
    "id": "docs-outline-en-1",
    "label": "Setup",
    "depth": 0
  },
  {
    "id": "docs-outline-en-2",
    "label": "Configuration",
    "depth": 1
  },
  {
    "id": "docs-outline-en-3",
    "label": "Examples",
    "depth": 0
  }
];

export function PageOutlineDemo() {
  const [activeId, setActiveId] = useState(items[0].id);
  function follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    setActiveId(id);
    document.getElementById(id)?.focus();
  }
  return <div lang="en" dir="ltr">
    <BaftPageOutline label="On this page" locale="en" items={items} activeId={activeId} onNavigate={follow}/>
    {items.map(item => <section key={item.id}><h3 id={item.id} tabIndex={-1}>{item.label}</h3><p>Selected section content.</p></section>)}
  </div>;
}
