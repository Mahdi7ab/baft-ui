import {isEnglishLocale} from '../control-locale';

export type BaftDrawerSide = 'start' | 'end';
export const drawerCloseLabel = (locale = 'fa') => isEnglishLocale(locale) ? 'Close' : 'بستن';
