import {useId, useState} from 'react';
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/menu.css';

const groups: readonly BaftMenuGroup[] = [
  {
    label: 'Guides', icon: icons.book, links: [],
    groups: [
      {label: 'Navigation and shell', icon: icons.panel, defaultOpen: false, links: [
        {label: 'Navigation menu', href: '#/docs/components/menu', icon: icons.menu},
        {label: 'App shell', href: '#/docs/components/app-shell', icon: icons.panel},
      ]},
    ],
  },
  {label: 'Resources', icon: icons.folder, defaultOpen: false, links: [
    {label: 'Icons', href: '#/docs/icons', icon: icons.shapes},
    {label: 'Gallery', href: '#/gallery', icon: icons.grid},
  ]},
];

export function MenuDemo() {
  const id = useId();
  const [mode, setMode] = useState<BaftMenuMode>('open');
  return <div lang="en" dir="ltr">
    <label htmlFor={id + '-mode'}>Menu display</label>
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>
      <option value="open">Open (icons and labels)</option>
      <option value="icons">Icons only</option>
      <option value="closed">Closed</option>
    </Select>
    <BaftMenu id={id} label="Sample navigation" currentHref="#/docs/components/menu" mode={mode} groups={groups}
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />
  </div>;
}
