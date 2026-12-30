/** Keyboard behavior for the native disclosures and search results used by navigation. */
type NavigationKey = Pick<KeyboardEvent, 'key' | 'target' | 'defaultPrevented' | 'preventDefault' | 'stopPropagation' | 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'> & {
  isComposing?: boolean;
  nativeEvent?: {isComposing?: boolean};
};

export function dismissNavDisclosure(event: NavigationKey, details: HTMLDetailsElement) {
  if (event.key !== 'Escape' || event.defaultPrevented || !details.open) return;
  event.preventDefault();
  event.stopPropagation();
  details.open = false;
  details.querySelector<HTMLElement>(':scope > summary')?.focus();
}

/** Restore focus before an action removes a button from the disclosure. */
export function focusNavDisclosure(target: EventTarget | null) {
  (target as HTMLElement | null)?.closest('details')?.querySelector<HTMLElement>(':scope > summary')?.focus();
}

export function focusNavGuide(root: HTMLElement | null) {
  root?.querySelector<HTMLElement>(':scope > button')?.focus();
}

export function dismissNavGuide(event: NavigationKey, root: HTMLElement, open: boolean, close?: () => void) {
  if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || event.nativeEvent?.isComposing || !open || !close) return;
  event.preventDefault();
  event.stopPropagation();
  focusNavGuide(root);
  close();
}

export function focusSearchInput(root: HTMLElement | null) {
  root?.querySelector<HTMLInputElement>('input[type=search]')?.focus();
}

/** An in-flow panel must not move the next pointer target before its click fires. */
export function trackSearchPointer(root: HTMLElement) {
  const doc = root.ownerDocument, view = doc.defaultView;
  let pointer: number | null = null, pending: (() => void) | undefined, timer: number | undefined;
  const down = (event: PointerEvent) => { pointer = event.pointerId; };
  const finish = (event?: PointerEvent) => {
    if (event && pointer !== event.pointerId) return;
    pointer = null;
    if (pending && view) {
      view.clearTimeout(timer);
      timer = view.setTimeout(() => { const close = pending; pending = undefined; close?.(); }, 0);
    }
  };
  const blurWindow = () => finish();
  doc.addEventListener('pointerdown', down, true);
  doc.addEventListener('pointerup', finish, true);
  doc.addEventListener('pointercancel', finish, true);
  view?.addEventListener('blur', blurWindow);
  return {
    onBlur(related: EventTarget | null, close: () => void) {
      if (related && 'nodeType' in related && root.contains(related as Node)) return;
      const dismiss = () => { if (!root.contains(doc.activeElement)) close(); };
      if (pointer !== null) pending = dismiss;
      else dismiss();
    },
    dispose() {
      doc.removeEventListener('pointerdown', down, true);
      doc.removeEventListener('pointerup', finish, true);
      doc.removeEventListener('pointercancel', finish, true);
      view?.removeEventListener('blur', blurWindow);
      view?.clearTimeout(timer);
      pending = undefined;
    },
  };
}

export function navigateSearchResults(event: NavigationKey, root: HTMLElement, open: boolean, setOpen?: (open: boolean) => void) {
  if (event.defaultPrevented || event.isComposing || event.nativeEvent?.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const input = root.querySelector<HTMLInputElement>('input[type=search]');
  if (!input) return;
  if (event.key === 'Escape' && open && setOpen) {
    event.preventDefault();
    event.stopPropagation();
    input.focus();
    setOpen(false);
    return;
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  const fromInput = event.target === input;
  if (fromInput && event.key === 'ArrowUp') return;
  const moveFocus = () => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('.ui-nav-panel button:not(:disabled)'));
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (!fromInput && index < 0) return false;
    const next = fromInput ? buttons[0] : event.key === 'ArrowDown' ? buttons[index + 1] : buttons[index - 1] ?? input;
    if (!next) return false;
    next.focus();
    return true;
  };
  if (!open && fromInput && setOpen) {
    event.preventDefault();
    setOpen(true);
    // Controlled adapters may render the results after the event finishes.
    root.ownerDocument.defaultView?.requestAnimationFrame(() => {
      if (root.isConnected && root.ownerDocument.activeElement === input) moveFocus();
    });
  } else if (open && moveFocus()) {
    event.preventDefault();
  }
}
