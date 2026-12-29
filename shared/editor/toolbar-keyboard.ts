/** Give each horizontal editor toolbar one Tab stop and support arrow navigation. */
export function toolbarKeyboard(toolbar: HTMLElement) {
  let current: HTMLButtonElement | null = null;
  const all = () => Array.from(toolbar.querySelectorAll<HTMLButtonElement>(':scope > button'));
  const enabled = () => toolbar.hidden ? [] : all().filter(button => !button.disabled);
  function sync() {
    const buttons = enabled();
    if (!current || !buttons.includes(current)) current = buttons[0] ?? null;
    for (const button of all()) button.tabIndex = button === current ? 0 : -1;
  }
  toolbar.addEventListener('focusin', event => {
    const button = event.target as HTMLButtonElement;
    if (enabled().includes(button)) { current = button; sync(); }
  });
  toolbar.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const buttons = enabled(), index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    let next: number;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = buttons.length - 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const rtl = toolbar.ownerDocument.defaultView?.getComputedStyle(toolbar).direction === 'rtl';
      const delta = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
      next = (index + delta + buttons.length) % buttons.length;
    } else return;
    event.preventDefault();
    buttons[next]?.focus();
  });
  return sync;
}
