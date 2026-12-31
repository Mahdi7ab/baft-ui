import {isEnglishLocale} from './control-locale';

export type BaftActionBarTone = 'default' | 'primary' | 'danger';
export interface BaftActionBarItem {
  id: string;
  label: string;
  tone?: BaftActionBarTone;
  disabled?: boolean;
  /** Prevent repeat activation while the host is processing this action. */
  busy?: boolean;
}
export type BaftActionBarAlign = 'start' | 'end';

export function actionBarItems(items: readonly BaftActionBarItem[]) {
  const seen = new Set<string>();
  return items.filter(item => {
    if (!item.id?.trim() || !item.label?.trim() || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function actionBarText(locale = 'fa') {
  return isEnglishLocale(locale)
    ? {title: 'Actions', busy: 'Working…'}
    : {title: 'عملیات', busy: 'در حال انجام…'};
}
