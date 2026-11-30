import {useId, useState} from 'react';
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/menu.css';

const groups: readonly BaftMenuGroup[] = [
  {
    label: 'راهنماها', icon: icons.book, links: [],
    groups: [
      {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [
        {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},
        {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},
      ]},
    ],
  },
  {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [
    {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},
    {label: 'گالری', href: '#/gallery', icon: icons.grid},
  ]},
];

export function MenuDemo() {
  const id = useId();
  const [mode, setMode] = useState<BaftMenuMode>('open');
  return <div lang="fa" dir="rtl">
    <label htmlFor={id + '-mode'}>نمایش منو</label>
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>
      <option value="open">باز (آیکن و متن)</option>
      <option value="icons">فقط آیکن</option>
      <option value="closed">بسته</option>
    </Select>
    <BaftMenu id={id} label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" mode={mode} groups={groups}
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />
  </div>;
}
