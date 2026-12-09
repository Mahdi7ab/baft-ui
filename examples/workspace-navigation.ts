import type {BaftShellGroup} from '../react/shell';
import {baftMenuIcons as icons} from '../react/navigation/menu';
import {driveHref} from './drive-model';
import {pageHref, siteLinks} from './routes';

export const workspaceCategories = {forms: 'Forms', editing: 'Editing', data: 'Data', navigation: 'Navigation', display: 'Display', feedback: 'Feedback'} as const;
export const localizedSiteLinks = (english: boolean) => english ? siteLinks.map((link, index) =>
  ({...link, label: (['Home', 'Demo', 'Docs'] as const)[index]})) : siteLinks;
export const workspaceSiteLinks = (english: boolean) => [
  ...localizedSiteLinks(english),
  {href: pageHref('gallery'), label: english ? 'Components' : 'کامپوننت‌ها', icon: icons.grid},
  {href: driveHref(), label: english ? 'Drive' : 'درایو', icon: icons.folder},
];

export function workspaceSidebar(library: boolean, english: boolean) {
  const links = library ? [
    {href: pageHref('gallery'), label: english ? 'Component library' : 'کتابخانهٔ کامپوننت‌ها', icon: icons.grid},
    {href: pageHref('docs'), label: english ? 'Documentation' : 'مستندات', icon: icons.book},
    {href: pageHref('docs/icons'), label: english ? 'Icons' : 'آیکن‌ها', icon: icons.shapes},
    {href: pageHref('docs/tokens'), label: english ? 'Design tokens' : 'توکن‌های طراحی', icon: icons.list},
    {href: pageHref('docs/layout'), label: english ? 'Layout guide' : 'راهنمای چیدمان', icon: icons.panel},
  ] : [
    {href: pageHref('demo'), label: english ? 'Overview' : 'نمای کلی', icon: icons.home},
    {href: pageHref('orders'), label: english ? 'Orders' : 'پیگیری سفارش‌ها', icon: icons.folder},
    {href: pageHref('dispatch'), label: english ? 'Shipping' : 'هماهنگی ارسال', icon: icons.delivery},
    {href: pageHref('editor'), label: english ? 'Text editor' : 'ویرایشگر متن', icon: icons.edit},
  ];
  const group: BaftShellGroup = {
    label: library ? (english ? 'Library' : 'کتابخانه') : (english ? 'Order workspace' : 'میز عملیات سفارش'),
    icon: library ? icons.grid : icons.folder, links,
  };
  const destinations: BaftShellGroup = {
    label: library ? 'Demo' : 'Library', icon: library ? icons.folder : icons.grid,
    links: library ? [{href: pageHref('demo'), label: 'Order workspace', icon: icons.home}]
      : [{href: pageHref('gallery'), label: 'Components', icon: icons.grid},
        {href: pageHref('docs'), label: 'Documentation', icon: icons.book}],
  };
  return {label: english ? 'Workspace navigation' : (library ? 'منوی کتابخانه' : 'منوی دمو'), groups: english ? [group, destinations] : [group]};
}

export type AppLanguage = 'en' | 'fa';

export function readAppLanguage(params: URLSearchParams): AppLanguage {
  const requested = params.get('lang');
  if (requested === 'fa' || requested === 'en') return requested;
  try { return localStorage.getItem('baft.workspace.language') === 'fa' ? 'fa' : 'en'; }
  catch { return 'en'; }
}

export function saveAppLanguage(language: AppLanguage) {
  try { localStorage.setItem('baft.workspace.language', language); } catch { /* The URL still preserves the choice. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(history.state, '', url);
}
