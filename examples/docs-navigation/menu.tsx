import {BaftMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/menu.css';

export function MenuDemo() {
  return <BaftMenu label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" groups={[
    {label: 'راهنماها', links: [
      {label: 'منوی ناوبری', href: '#/docs/components/menu'},
      {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell'},
    ]},
    {label: 'منابع', defaultOpen: false, links: [
      {label: 'آیکن‌ها', href: '#/docs/icons'},
      {label: 'گالری', href: '#/gallery'},
    ]},
  ]} />;
}
