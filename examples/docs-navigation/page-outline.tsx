import {useState} from 'react';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../../react';

const items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-fa-0",
    "label": "نمای کلی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-1",
    "label": "راه‌اندازی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-2",
    "label": "پیکربندی",
    "depth": 1
  },
  {
    "id": "docs-outline-fa-3",
    "label": "مثال‌ها",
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
  return <div lang="fa" dir="rtl">
    <BaftPageOutline label="در این صفحه" locale="fa" items={items} activeId={activeId} onNavigate={follow}/>
    {items.map(item => <section key={item.id}><h3 id={item.id} tabIndex={-1}>{item.label}</h3><p>محتوای بخش انتخاب‌شده.</p></section>)}
  </div>;
}
