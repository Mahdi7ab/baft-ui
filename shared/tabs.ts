/** Reveal a tab in its own scrollport without moving the surrounding page. */
export function revealTab(list: HTMLElement, tab: HTMLElement) {
  if (!list.clientWidth || list.scrollWidth <= list.clientWidth + 1) return;
  const bounds = list.getBoundingClientRect(), selected = tab.getBoundingClientRect();
  const inset = 4;
  const left = bounds.left + list.clientLeft + inset;
  const right = bounds.left + list.clientLeft + list.clientWidth - inset;
  let delta = 0;
  if (selected.width > right - left) {
    delta = list.ownerDocument.defaultView?.getComputedStyle(list).direction === 'rtl'
      ? selected.right - right : selected.left - left;
  } else if (selected.left < left) delta = selected.left - left;
  else if (selected.right > right) delta = selected.right - right;
  if (Math.abs(delta) > 1) list.scrollLeft += delta;
}

export function focusTab(list: HTMLElement, tab: HTMLElement) {
  tab.focus({preventScroll: true});
  revealTab(list, tab);
}

/** Keep the focused tab, or the selected tab when focus is elsewhere, visible. */
export function observeSelectedTab(list: HTMLElement, tab: HTMLElement) {
  const reveal = () => {
    const focused = list.ownerDocument.activeElement;
    revealTab(list, focused && focused.parentElement === list && focused.getAttribute('role') === 'tab' ? focused as HTMLElement : tab);
  };
  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reveal);
  observer?.observe(list);
  // A preceding label can move the selected tab without resizing the tab itself.
  for (const child of Array.from(list.children)) observer?.observe(child);
  const mutations = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(records => {
    for (const record of records) {
      for (const node of Array.from(record.removedNodes)) if (node.nodeType === 1) observer?.unobserve(node as Element);
      for (const node of Array.from(record.addedNodes)) if (node.nodeType === 1) observer?.observe(node as Element);
    }
    reveal();
  });
  mutations?.observe(list, {childList: true});
  const view = list.ownerDocument.defaultView;
  if (!observer) view?.addEventListener('resize', reveal);
  reveal();
  return () => {
    observer?.disconnect(); mutations?.disconnect();
    if (!observer) view?.removeEventListener('resize', reveal);
  };
}
