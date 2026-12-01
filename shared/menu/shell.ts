import type {BaftMenuMode} from './types';
import {baftMenuIcons} from './icons';

export const narrowShellQuery = '(max-width: 48rem)';
export const nextMenuMode: Record<BaftMenuMode, BaftMenuMode> = {open: 'icons', icons: 'closed', closed: 'open'};
// Draw the sidebar at the inline start (left in LTR). The shell mirrors it in RTL.
export const menuModeIcons = {
  open: 'M4 4v16 M8 12h11m-4-4 4 4-4 4',
  icons: baftMenuIcons.rail,
  closed: 'M4 4v16 M19 12H8m4-4-4 4 4 4',
} as const;
export const defaultNavigationModeLabels = {open: 'باز کردن منو', icons: 'نمایش فقط آیکن‌های منو', closed: 'بستن منو'};

type ShellLinkActivation = Pick<MouseEvent, 'button' | 'defaultPrevented' | 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey' | 'preventDefault'>;

/** Move within this shell without replacing the application's route fragment. */
export function focusShellContent(event: ShellLinkActivation, main: Pick<HTMLElement, 'focus'> | null | undefined) {
  if (!main || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  main.focus();
}
