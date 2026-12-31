import {searchMatcher} from './search-text';
import {controlLocale} from './control-locale';

export interface BaftCommand {id: string; label: string; group?: string; keywords?: readonly string[]; disabled?: boolean}

export function commandPaletteModel(commands: readonly BaftCommand[], query: string, locale = 'fa') {
  const {fa} = controlLocale(locale);
  const text = fa ? {search: 'جست‌وجوی فرمان', close: 'بستن', empty: 'فرمانی پیدا نشد.', invalid: 'داده‌های فرمان معتبر نیستند.'}
    : {search: 'Search commands', close: 'Close', empty: 'No commands found.', invalid: 'The command data is invalid.'};
  if (!Array.isArray(commands) || commands.some(c => !c || typeof c.id !== 'string' || !c.id.trim() ||
    typeof c.label !== 'string' || !c.label.trim() || (c.group !== undefined && typeof c.group !== 'string') ||
    (c.keywords !== undefined && (!Array.isArray(c.keywords) || c.keywords.some((k: unknown) => typeof k !== 'string')))) ||
    new Set(commands.map(c => c.id)).size !== commands.length) return {text, items: [], error: text.invalid};
  const matches = searchMatcher(query);
  const items = commands.filter(c => [c.label, c.group, ...(c.keywords ?? [])].some(matches));
  return {text, items, error: null};
}

const openers = new WeakMap<HTMLDialogElement, HTMLElement | null>();
/** Keep native modal focus and restore the invoking control when the owner closes the palette. */
export function syncCommandDialog(dialog: HTMLDialogElement, open: boolean) {
  if (open && !dialog.open) {
    openers.set(dialog, dialog.ownerDocument.activeElement as HTMLElement | null);
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>('input')?.focus();
  } else if (!open && dialog.open) {
    dialog.close();
    const opener = openers.get(dialog);
    openers.delete(dialog);
    if (opener?.isConnected) opener.focus({preventScroll: true});
  }
}

/** Only an unmodified Escape dismisses the palette, leaving IME and system shortcuts alone. */
export function isCommandPaletteEscape(event: KeyboardEvent) {
  return event.key === 'Escape' && !event.isComposing && event.keyCode !== 229 &&
    !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey;
}

/** Arrow keys move among the search field and enabled commands. Enter in search runs the first result. */
export function commandPaletteKey(event: KeyboardEvent, dialog: HTMLDialogElement): string | null {
  if (event.isComposing || event.keyCode === 229 || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return null;
  const input = dialog.querySelector<HTMLInputElement>('input')!;
  const buttons = [...dialog.querySelectorAll<HTMLButtonElement>('[data-command-id]:not(:disabled)')];
  const current = event.target as HTMLElement;
  if (event.key === 'Enter' && current === input && buttons.length) {
    event.preventDefault(); return buttons[0].dataset.commandId ?? null;
  }
  const all: HTMLElement[] = [input, ...buttons], index = all.indexOf(current);
  if (index < 0) return null;
  let next: number;
  if (event.key === 'ArrowDown') next = (index + 1) % all.length;
  else if (event.key === 'ArrowUp') next = (index - 1 + all.length) % all.length;
  else if (current !== input && event.key === 'Home') next = 1;
  else if (current !== input && event.key === 'End') next = all.length - 1;
  else return null;
  event.preventDefault(); all[next]?.focus(); return null;
}
