import {baftMenuIcons as icon} from '../shared/menu/icons';

export const driveViews = {
  home: ['Home', 'خانه', icon.home],
  'my-drive': ['My Drive', 'درایو من', icon.folder],
  computers: ['Computers', 'رایانه‌ها', icon.display],
  shared: ['Shared with me', 'هم‌رسانی‌شده با من', 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-10-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8m7-8a4 4 0 0 1 0 8'],
  recent: ['Recent', 'اخیر', icon.clock],
  starred: ['Starred', 'ستاره‌دار', icon.star],
  spam: ['Spam', 'هرزنامه', icon.warning],
  trash: ['Trash', 'زباله‌دان', 'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7'],
  storage: ['Storage', 'فضای ذخیره‌سازی', 'M4 13l3-8h10l3 8v6H4zm0 0h16m-12 3h.01'],
} as const;

export type DriveView = keyof typeof driveViews;
export const driveHref = (view: DriveView = 'home') => view === 'home' ? '#/drive' : `#/drive/${view}`;
export const driveFolderHref = (item: DriveItem) => `${driveHref(item.location === 'computer' ? 'computers' : 'my-drive')}/${item.id}`;
export const driveTitle = (view: DriveView, english: boolean) => driveViews[view][english ? 0 : 1];

export function driveSidebar(english: boolean) {
  return {label: english ? 'Drive navigation' : 'منوی درایو', groups: [{
    label: english ? 'Drive' : 'درایو', icon: icon.folder,
    links: (Object.keys(driveViews) as DriveView[]).map(view => ({
      href: driveHref(view), label: driveTitle(view, english), icon: driveViews[view][2],
    })),
  }]};
}

export type DriveKind = 'folder' | 'document' | 'sheet' | 'pdf';
export type DriveLocation = 'mine' | 'shared' | 'computer';
export type DriveItem = {
  id: string; en: string; fa: string; kind: DriveKind; location: DriveLocation;
  modified: string; size: number; parent?: string; suggested?: boolean; openedAt?: string; starred?: boolean; state?: 'spam' | 'trash';
};
export const driveName = (item: DriveItem, english: boolean) => item[english ? 'en' : 'fa'];
export const sampleDriveItems: readonly DriveItem[] = [
  {id:'design', en:'Design library', fa:'کتابخانهٔ طراحی', kind:'folder', location:'mine', modified:'2026-11-18', size:0, starred:true},
  {id:'tokens', en:'Design tokens', fa:'توکن‌های طراحی', kind:'sheet', location:'mine', parent:'design', modified:'2026-11-18', size:310},
  {id:'plan', en:'Release plan', fa:'برنامهٔ انتشار', kind:'document', location:'mine', modified:'2026-12-03', size:380, starred:true, suggested:true, openedAt:'2026-12-03'},
  {id:'budget', en:'Workshop budget', fa:'بودجهٔ کارگاه', kind:'sheet', location:'mine', modified:'2026-12-02', size:760, suggested:true, openedAt:'2026-12-02'},
  {id:'checklist', en:'Launch checklist', fa:'چک‌لیست انتشار', kind:'pdf', location:'shared', modified:'2026-12-01', size:1450, suggested:true, openedAt:'2026-12-01'},
  {id:'notes', en:'Workshop notes', fa:'یادداشت‌های کارگاه', kind:'document', location:'shared', modified:'2026-11-29', size:540},
  {id:'backup', en:'Studio laptop backup', fa:'پشتیبان لپ‌تاپ استودیو', kind:'folder', location:'computer', modified:'2026-11-19', size:0},
  {id:'archive', en:'Press kit archive', fa:'آرشیو بستهٔ رسانه‌ای', kind:'pdf', location:'computer', parent:'backup', modified:'2026-11-19', size:2180},
  {id:'unsolicited', en:'Unsolicited invitation', fa:'دعوت‌نامهٔ ناخواسته', kind:'document', location:'shared', modified:'2026-11-11', size:230, state:'spam'},
  {id:'draft', en:'Previous draft', fa:'پیش‌نویس قبلی', kind:'document', location:'mine', modified:'2026-11-12', size:390, state:'trash'},
];

export function driveAncestors(item: DriveItem, items: readonly DriveItem[]): DriveItem[] {
  const path: DriveItem[] = [];
  const seen = new Set([item.id]);
  let parent = item.parent;
  while (parent && !seen.has(parent)) {
    seen.add(parent);
    const folder = items.find(entry => entry.id === parent && entry.kind === 'folder');
    if (!folder) break;
    path.unshift(folder);
    parent = folder.parent;
  }
  return path;
}

export const activeDriveItems = (items: readonly DriveItem[]) =>
  items.filter(item => !item.state && !driveAncestors(item, items).some(parent => parent.state));

export function driveItemsFor(view: DriveView, items: readonly DriveItem[], folder?: string) {
  if (view === 'trash' || view === 'spam') return items.filter(item => item.state === view);
  const active = activeDriveItems(items);
  switch (view) {
    case 'my-drive': return active.filter(item => item.location === 'mine' && item.parent === folder);
    case 'shared': return active.filter(item => item.location === 'shared');
    case 'computers': return active.filter(item => item.location === 'computer' && item.parent === folder);
    case 'starred': return active.filter(item => item.starred);
    case 'home': return active.filter(item => item.suggested);
    case 'recent': return active.flatMap(item => item.openedAt ? [{...item, openedAt:item.openedAt}] : []).sort((a,b) => b.openedAt.localeCompare(a.openedAt));
    case 'storage': return items.filter(item => item.size > 0).sort((a,b) => b.size - a.size);
  }
}
