/** Keep the selected tab visible without scrolling the surrounding page. */
export function observeSelectedTab(list: HTMLElement, tab: HTMLElement) {
  const reveal = () => {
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
  };
  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reveal);
  observer?.observe(list);
  observer?.observe(tab);
  const view = list.ownerDocument.defaultView;
  if (!observer) view?.addEventListener('resize', reveal);
  reveal();
  return () => { observer?.disconnect(); if (!observer) view?.removeEventListener('resize', reveal); };
}
